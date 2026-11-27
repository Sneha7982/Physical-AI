import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Play, Pause, RotateCcw } from 'lucide-react';
import {
  buildIndustrialRobotArm,
  buildStampedMetalComponent,
  buildVisionCameraRig,
  createContactShadowDisc,
  createIndustrialMaterials,
  detectSoftwareWebGL,
} from '../three/robotArmBuilder';
import {
  computeRobotArmPose,
  generateSheetMetalPointCloud,
} from '../utils/physicalAiState';

interface VisionToRobotics3DSceneProps {
  activeStep: number;
  autoPlay: boolean;
  onToggleAutoPlay: () => void;
  onSelectStep: (step: number) => void;
}

const STEP_CAMERA_PRESETS: Array<{ pos: [number, number, number]; target: [number, number, number] }> = [
  { pos: [2.85, 2.35, 3.2], target: [0.15, 0.82, 0.05] },
  { pos: [1.55, 1.72, 2.15], target: [0.1, 0.35, 0.15] },
  { pos: [1.32, 1.42, 1.75], target: [0.05, 0.36, 0.18] },
  { pos: [3.2, 2.25, 3.35], target: [0.25, 0.72, -0.05] },
];

export function VisionToRobotics3DScene({
  activeStep,
  autoPlay,
  onToggleAutoPlay,
  onSelectStep,
}: VisionToRobotics3DSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const activeStepRef = useRef(activeStep);
  activeStepRef.current = activeStep;

  const autoPlayRef = useRef(autoPlay);
  autoPlayRef.current = autoPlay;

  const targetPresetRef = useRef<number | null>(activeStep);

  useEffect(() => {
    targetPresetRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareWebGL();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
        preserveDrawingBuffer: true,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = mount.clientWidth || 720;
    const height = mount.clientHeight || 540;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1120);
    scene.fog = new THREE.FogExp2(0x0b1120, 0.048);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 55);
    camera.position.set(...STEP_CAMERA_PRESETS[0].pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...STEP_CAMERA_PRESETS[0].target);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.update();

    const onControlStart = () => {
      targetPresetRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // Warm/cool studio 3-point lighting
    const hemi = new THREE.HemisphereLight(0xb2d0ff, 0x161d2f, 1.25);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff4e4, 2.75);
    key.position.set(4.2, 6.0, 4.0);
    key.castShadow = !isSoftwareGl;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 4;
    key.shadow.camera.bottom = -4;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.02;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x4285f4, 2.0);
    rim.position.set(-4.0, 3.0, -3.4);
    scene.add(rim);

    // Industrial optical workcell floor & grid
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f1626, roughness: 0.72, metalness: 0.24 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(14, 28, 0x3b6bc4, 0x1d2b49);
    grid.position.y = 0.008;
    scene.add(grid);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const materials = createIndustrialMaterials(isSoftwareGl, maxAnisotropy);

    // 1. Robotic arm positioned beside inspection table
    const robot = buildIndustrialRobotArm(materials);
    robot.root.position.set(-1.35, 0, -0.25);
    scene.add(robot.root);

    const armShadow = createContactShadowDisc(0.95);
    armShadow.mesh.position.set(-1.35, 0.015, -0.25);
    scene.add(armShadow.mesh);

    // 2. Overhead machine vision rig centered above source inspection station
    const cameraRig = buildVisionCameraRig(materials);
    cameraRig.root.position.set(0.0, 0, 0.2);
    scene.add(cameraRig.root);

    // 3. Source inspection station & movable stamped metal workpiece
    const workpiece = buildStampedMetalComponent(materials);
    workpiece.fixtureGroup.position.set(0.0, 0, 0.2);
    scene.add(workpiece.fixtureGroup);

    const sourceOrigin = new THREE.Vector3(0.0, 0.14, 0.2);
    workpiece.partGroup.position.copy(sourceOrigin);
    scene.add(workpiece.partGroup);

    const sourceShadow = createContactShadowDisc(1.18);
    sourceShadow.mesh.position.set(0.0, 0.015, 0.2);
    scene.add(sourceShadow.mesh);

    // 4. Target placement fixture for Stage 4 conceptual robotic positioning
    const targetStation = new THREE.Group();
    targetStation.position.set(0.92, 0, -0.26);
    const targetPlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 0.14, 1.06),
      materials.fixtureMatte,
    );
    targetPlate.position.y = 0.07;
    targetPlate.receiveShadow = true;
    targetStation.add(targetPlate);

    const targetOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.36, 0.02, 0.82)),
      new THREE.LineBasicMaterial({ color: 0x4285f4, transparent: true, opacity: 0.78 }),
    );
    targetOutline.position.y = 0.16;
    targetStation.add(targetOutline);
    scene.add(targetStation);

    const targetShadow = createContactShadowDisc(1.06);
    targetShadow.mesh.position.set(0.92, 0.015, -0.26);
    scene.add(targetShadow.mesh);

    // 5. Pose Coordinate Frame (X/Y/Z axes) shown at Stage 1 & 2
    const poseAxes = new THREE.AxesHelper(0.6);
    poseAxes.position.set(0.0, 0.28, 0.2);
    poseAxes.visible = false;
    scene.add(poseAxes);

    // 6. Procedural 3D Structured-Light Point Cloud (Stage 2 highlight)
    const cloudData = generateSheetMetalPointCloud(44, 28, 1.38, 0.84);
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute('position', new THREE.BufferAttribute(cloudData.positions, 3));
    cloudGeo.setAttribute('color', new THREE.BufferAttribute(cloudData.colors, 3));

    const cloudMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.0,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const pointCloud = new THREE.Points(cloudGeo, cloudMat);
    pointCloud.position.set(0.0, 0.22, 0.2);
    scene.add(pointCloud);

    // 7. Conceptual trajectory arc line between source and target fixtures
    const arcCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0.0, 0.26, 0.2),
      new THREE.Vector3(0.46, 0.92, -0.03),
      new THREE.Vector3(0.92, 0.26, -0.26),
    );
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcCurve.getPoints(32));
    const arcMat = new THREE.LineDashedMaterial({
      color: 0x6ba6ff,
      dashSize: 0.08,
      gapSize: 0.05,
      transparent: true,
      opacity: 0.0,
    });
    const trajectoryArc = new THREE.Line(arcGeo, arcMat);
    trajectoryArc.computeLineDistances();
    scene.add(trajectoryArc);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const _camPos = new THREE.Vector3();
    const _camTarget = new THREE.Vector3();

    let frameId = 0;
    let disposed = false;
    let isVisible = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let stage3Phase = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(() => {
              if (!disposed) frameId = requestAnimationFrame(cb);
            }, 85);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(() => {
          if (!disposed) frameId = requestAnimationFrame(cb);
        }, 95);
      }
    }

    const updateScene = (dt: number) => {
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      const step = activeStepRef.current;
      if (step === 3) {
        stage3Phase = prefersReducedMotion ? 0.52 : (stage3Phase + dt * 0.22) % 1;
      } else {
        stage3Phase = 0;
      }

      const pose = computeRobotArmPose(step, stage3Phase);
      const damp = 1 - Math.exp(-6.5 * dt);

      robot.basePivot.rotation.y = THREE.MathUtils.lerp(robot.basePivot.rotation.y, pose.baseYaw, damp);
      robot.shoulderPivot.rotation.z = THREE.MathUtils.lerp(
        robot.shoulderPivot.rotation.z,
        -pose.shoulderPitch,
        damp,
      );
      robot.elbowPivot.rotation.z = THREE.MathUtils.lerp(
        robot.elbowPivot.rotation.z,
        -pose.elbowPitch,
        damp,
      );
      robot.wristPivot.rotation.z = THREE.MathUtils.lerp(
        robot.wristPivot.rotation.z,
        pose.wristPitch - 0.72,
        damp,
      );

      const jawOffset = 0.048 + pose.gripperOpen * 0.052;
      robot.jawLeft.position.x = THREE.MathUtils.lerp(robot.jawLeft.position.x, -jawOffset, damp);
      robot.jawRight.position.x = THREE.MathUtils.lerp(robot.jawRight.position.x, jawOffset, damp);

      const targetPartX = sourceOrigin.x + pose.partX;
      const targetPartY = sourceOrigin.y + pose.partY;
      const targetPartZ = sourceOrigin.z + pose.partZ;
      workpiece.partGroup.position.x = THREE.MathUtils.lerp(workpiece.partGroup.position.x, targetPartX, damp);
      workpiece.partGroup.position.y = THREE.MathUtils.lerp(workpiece.partGroup.position.y, targetPartY, damp);
      workpiece.partGroup.position.z = THREE.MathUtils.lerp(workpiece.partGroup.position.z, targetPartZ, damp);

      cameraRig.scanCone.visible = step <= 2;
      cameraRig.scanPlane.visible = step <= 2;
      cameraRig.scanPlane.position.z = Math.sin(elapsed * 2.0) * 0.42;

      const boxMat = workpiece.detectionBox.material as THREE.LineBasicMaterial;
      const targetBoxOpacity = step === 0 ? 0.25 : step === 1 ? 0.95 : step === 2 ? 0.6 : 0.45;
      boxMat.opacity = THREE.MathUtils.lerp(boxMat.opacity, targetBoxOpacity, damp);

      poseAxes.visible = step === 1 || step === 2;

      const targetCloudOpacity = step === 2 ? 0.98 : 0.0;
      cloudMat.opacity = THREE.MathUtils.lerp(cloudMat.opacity, targetCloudOpacity, damp);
      pointCloud.visible = cloudMat.opacity > 0.02;
      pointCloud.position.y = THREE.MathUtils.lerp(
        pointCloud.position.y,
        step === 2 ? 0.42 + Math.sin(elapsed * 1.4) * 0.025 : 0.2,
        damp,
      );

      const targetArcOpacity = step === 3 ? 0.85 : 0.0;
      arcMat.opacity = THREE.MathUtils.lerp(arcMat.opacity, targetArcOpacity, damp);
      trajectoryArc.visible = arcMat.opacity > 0.02;

      if (targetPresetRef.current !== null) {
        const cfg = STEP_CAMERA_PRESETS[targetPresetRef.current] || STEP_CAMERA_PRESETS[0];
        _camPos.set(...cfg.pos);
        _camTarget.set(...cfg.target);
        const camAlpha = 1 - Math.exp(-5.0 * dt);
        camera.position.lerp(_camPos, camAlpha);
        controls.target.lerp(_camTarget, camAlpha);
        if (
          camera.position.distanceTo(_camPos) < 0.02 &&
          controls.target.distanceTo(_camTarget) < 0.02
        ) {
          targetPresetRef.current = null;
        }
      }

      controls.update();
    };

    const renderSingleFrame = () => {
      if (disposed) return;
      updateScene(0.05);
      renderer.render(scene, camera);
    };

    // Draw initial crisp frame immediately
    renderSingleFrame();

    const tick = () => {
      if (disposed || !isVisible) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      updateScene(dt);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleNow = entries[0]?.isIntersecting ?? false;
        if (visibleNow && !isVisible && !disposed) {
          isVisible = true;
          lastTime = performance.now();
          if (prefersReducedMotion) renderSingleFrame();
          else tick();
        } else if (!visibleNow) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(mount);

    const onControlsChange = () => {
      if (prefersReducedMotion) renderSingleFrame();
    };
    controls.addEventListener('change', onControlsChange);

    const onResize = () => {
      if (!mount || disposed) return;
      const w = mount.clientWidth || 720;
      const h = mount.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderSingleFrame();
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints || (obj as THREE.Line).isLine) {
          const item = obj as THREE.Mesh;
          item.geometry.dispose();
          if (Array.isArray(item.material)) item.material.forEach((m) => m.dispose());
          else item.material.dispose();
        }
      });
      materials.textures.forEach((t) => t.dispose());
      armShadow.texture.dispose();
      sourceShadow.texture.dispose();
      targetShadow.texture.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#090D16] text-white/70 text-sm p-6 text-center">
        Interactive 3D vision-to-robotics simulation requires WebGL support.
      </div>
    );
  }

  return (
    <div
      data-testid="robotics-3d-viewport"
      data-active-step={activeStep}
      className="relative w-full h-full bg-[#090D16] overflow-hidden"
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Compact Bottom Dock (solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-[#0D111B]/95 border border-white/14 px-3 py-2 max-w-[94%] shadow-2xl">
        <button
          type="button"
          onClick={onToggleAutoPlay}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#4285F4] hover:bg-[#3373E0] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {autoPlay ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              Pause Sequence
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              Auto-Play Sequence
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            targetPresetRef.current = activeStep;
            onSelectStep(0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] text-white/80 hover:text-white hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Restart
        </button>

        <span className="hidden sm:inline text-[11px] text-white/55 px-2 whitespace-nowrap">
          Conceptual 3D integration · Drag to inspect
        </span>
      </div>
    </div>
  );
}
