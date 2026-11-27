import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, ScanLine, Play, Pause } from 'lucide-react';
import {
  buildIndustrialRobotArm,
  buildStampedMetalComponent,
  buildVisionCameraRig,
  createContactShadowDisc,
  createIndustrialMaterials,
  detectSoftwareWebGL,
} from '../three/robotArmBuilder';

type CameraPreset = 'overview' | 'vision' | 'gripper';

const PRESET_VIEWS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [3.65, 2.35, 3.85], target: [0.35, 0.92, 0.05] },
  vision: { pos: [1.55, 1.88, 2.15], target: [0.65, 0.42, 0.1] },
  gripper: { pos: [0.55, 1.48, 2.4], target: [-0.25, 1.05, 0.0] },
};

export function HeroPhysicalAIScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scanActive, setScanActive] = useState(true);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [dockExpanded, setDockExpanded] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const scanActiveRef = useRef(scanActive);
  scanActiveRef.current = scanActive;

  const presetRef = useRef<CameraPreset | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);

  const handlePresetChange = (preset: CameraPreset) => {
    setCameraPreset(preset);
    presetRef.current = preset;
    requestRenderRef.current?.();
  };

  useEffect(() => {
    const mount = containerRef.current;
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
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = mount.clientWidth || 720;
    const height = mount.clientHeight || 580;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1120);
    scene.fog = new THREE.FogExp2(0x0b1120, 0.048);

    // Mandatory studio environment map for metallic & brushed steel reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(...PRESET_VIEWS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...PRESET_VIEWS.overview.target);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minAzimuthAngle = -Math.PI * 0.45;
    controls.maxAzimuthAngle = Math.PI * 0.48;
    controls.update();

    const onControlStart = () => {
      presetRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // 3-point warm/cool studio lighting rig calibrated for crisp industrial readability
    const hemiLight = new THREE.HemisphereLight(0xb2d0ff, 0x161d2f, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e4, 2.85);
    keyLight.position.set(4.5, 6.4, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4285f4, 2.1);
    rimLight.position.set(-4.2, 3.4, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x9ec5ff, 0.9);
    fillLight.position.set(-1.5, 2.5, 4.5);
    scene.add(fillLight);

    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0f1626,
      roughness: 0.72,
      metalness: 0.24,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Precision technical floor grid slightly offset to prevent Z-fighting
    const grid = new THREE.GridHelper(14, 28, 0x3b6bc4, 0x1d2b49);
    grid.position.y = 0.008;
    scene.add(grid);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const materials = createIndustrialMaterials(isSoftwareGl, maxAnisotropy);

    // Assemble Hero Subject 1: Composite 6-axis industrial robotic arm
    const robot = buildIndustrialRobotArm(materials);
    robot.root.position.set(-0.98, 0, -0.1);
    scene.add(robot.root);

    const armShadow = createContactShadowDisc(0.95);
    armShadow.mesh.position.set(-0.98, 0.015, -0.1);
    scene.add(armShadow.mesh);

    // Assemble Hero Subject 2: Overhead industrial machine vision camera rig
    const cameraRig = buildVisionCameraRig(materials);
    cameraRig.root.position.set(0.88, 0, 0.14);
    scene.add(cameraRig.root);

    // Assemble Hero Subject 3: Stamped brushed sheet metal component on inspection fixture
    const workpiece = buildStampedMetalComponent(materials);
    workpiece.fixtureGroup.position.set(0.88, 0, 0.14);
    workpiece.fixtureGroup.add(workpiece.partGroup);
    scene.add(workpiece.fixtureGroup);

    const fixtureShadow = createContactShadowDisc(1.22);
    fixtureShadow.mesh.position.set(0.88, 0.015, 0.14);
    scene.add(fixtureShadow.mesh);

    // Visual data conduit connecting machine vision camera to robotic arm controller base
    const linkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.88, 2.25, -0.66),
      new THREE.Vector3(0.18, 1.9, -0.92),
      new THREE.Vector3(-0.52, 1.0, -0.74),
      new THREE.Vector3(-0.98, 0.42, -0.1),
    ]);
    const conduitGeo = new THREE.TubeGeometry(linkCurve, 32, 0.016, 8, false);
    const conduitMat = new THREE.MeshBasicMaterial({
      color: 0x5d9cff,
      transparent: true,
      opacity: 0.6,
    });
    const conduit = new THREE.Mesh(conduitGeo, conduitMat);
    scene.add(conduit);

    // Traveling optical signal pulses along the camera-to-arm link
    const pulseGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xcce4ff });
    const pulses = [0, 0.33, 0.66].map(() => {
      const m = new THREE.Mesh(pulseGeo, pulseMat);
      scene.add(m);
      return m;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pre-allocated scratch vectors (zero per-frame GC)
    const _targetCamPos = new THREE.Vector3();
    const _targetLook = new THREE.Vector3();
    const _pulsePoint = new THREE.Vector3();

    let frameId = 0;
    let disposed = false;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;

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
      if (scanActiveRef.current && !prefersReducedMotion) {
        elapsed += dt;
      }

      const breath = Math.sin(elapsed * 0.72);
      const targetYaw = -0.14 + Math.sin(elapsed * 0.45) * 0.18;
      const targetShoulder = 0.08 + breath * 0.06;
      const targetElbow = 0.56 - breath * 0.08;
      const targetWrist = 0.72 + Math.cos(elapsed * 0.72) * 0.05;

      const dampFactor = 1 - Math.exp(-6 * dt);
      robot.basePivot.rotation.y = THREE.MathUtils.lerp(robot.basePivot.rotation.y, targetYaw, dampFactor);
      robot.shoulderPivot.rotation.z = THREE.MathUtils.lerp(robot.shoulderPivot.rotation.z, -targetShoulder, dampFactor);
      robot.elbowPivot.rotation.z = THREE.MathUtils.lerp(robot.elbowPivot.rotation.z, -targetElbow, dampFactor);
      robot.wristPivot.rotation.z = THREE.MathUtils.lerp(robot.wristPivot.rotation.z, targetWrist - 0.75, dampFactor);

      const scanZ = Math.sin(elapsed * 1.65) * 0.44;
      cameraRig.scanPlane.position.z = scanZ;
      cameraRig.scanCone.visible = scanActiveRef.current;
      cameraRig.scanPlane.visible = scanActiveRef.current;

      const boxMat = workpiece.detectionBox.material as THREE.LineBasicMaterial;
      boxMat.opacity = scanActiveRef.current ? 0.65 + Math.sin(elapsed * 2.4) * 0.25 : 0.3;

      for (let i = 0; i < pulses.length; i++) {
        const u = (elapsed * 0.28 + i / pulses.length) % 1;
        linkCurve.getPointAt(u, _pulsePoint);
        pulses[i].position.copy(_pulsePoint);
        pulses[i].visible = scanActiveRef.current;
      }

      if (presetRef.current) {
        const cfg = PRESET_VIEWS[presetRef.current];
        _targetCamPos.set(...cfg.pos);
        _targetLook.set(...cfg.target);
        const camAlpha = 1 - Math.exp(-5.5 * dt);
        camera.position.lerp(_targetCamPos, camAlpha);
        controls.target.lerp(_targetLook, camAlpha);
        if (
          camera.position.distanceTo(_targetCamPos) < 0.02 &&
          controls.target.distanceTo(_targetLook) < 0.02
        ) {
          presetRef.current = null;
        }
      }

      controls.update();
    };

    // Initial deterministic hero pose + immediate crisp frame
    robot.basePivot.rotation.y = -0.14;
    robot.shoulderPivot.rotation.z = -0.08;
    robot.elbowPivot.rotation.z = -0.56;
    robot.wristPivot.rotation.z = -0.03;
    updateScene(0.016);
    renderer.render(scene, camera);

    const renderOnce = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      updateScene(dt);
      renderer.render(scene, camera);
    };

    requestRenderRef.current = renderOnce;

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
        const visibleNow = entries[0]?.isIntersecting ?? true;
        if (visibleNow && !isVisible && !disposed) {
          isVisible = true;
          lastTime = performance.now();
          if (!prefersReducedMotion) tick();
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
      if (prefersReducedMotion) renderOnce();
    };
    controls.addEventListener('change', onControlsChange);

    if (!prefersReducedMotion) {
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    const onResize = () => {
      if (!mount || disposed) return;
      const w = mount.clientWidth || 720;
      const h = mount.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderOnce();
    };

    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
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
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });
      materials.textures.forEach((t) => t.dispose());
      armShadow.texture.dispose();
      fixtureShadow.texture.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#0B1120] text-white/70 text-sm">
        Interactive 3D Physical AI visualization unavailable on this browser.
      </div>
    );
  }

  return (
    <div
      data-testid="hero-3d-viewport"
      data-scan-active={scanActive ? 'true' : 'false'}
      data-camera-preset={cameraPreset}
      className="relative w-full h-full overflow-hidden bg-[#0B1120]"
    >
      {/* Dedicated isolated WebGL mount container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Minimal top-left scene caption (unboxed text, zero viewport occlusion) */}
      <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2 text-[11px] font-medium text-white/65">
        <ScanLine className="w-3.5 h-3.5 text-[#4285F4]" aria-hidden="true" />
        <span>Conceptual Physical AI scene · Drag to orbit</span>
      </div>

      {/* Collapsible compact single-row bottom control dock (solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[96%]">
        <button
          type="button"
          onClick={() => setDockExpanded((prev) => !prev)}
          aria-expanded={dockExpanded}
          className="inline-flex items-center gap-1.5 rounded-t-xl bg-[#0E1320]/96 border border-b-0 border-white/14 px-3 py-1 text-[11px] font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
        >
          {dockExpanded ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              Hide Controls
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              3D Controls
            </>
          )}
        </button>

        {dockExpanded && (
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 rounded-2xl bg-[#0D121E]/96 border border-white/14 px-2 py-1.5 shadow-2xl">
            {(['overview', 'vision', 'gripper'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handlePresetChange(preset)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cameraPreset === preset
                    ? 'bg-[#4285F4] text-white'
                    : 'bg-white/[0.05] text-white/75 hover:text-white hover:bg-white/[0.1]'
                }`}
              >
                {preset === 'overview'
                  ? 'Overview'
                  : preset === 'vision'
                    ? 'Vision Rig'
                    : 'Arm'}
              </button>
            ))}

            <span aria-hidden="true" className="hidden sm:block w-px h-4 bg-white/15 mx-0.5" />

            <button
              type="button"
              onClick={() => setScanActive((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] text-white/85 hover:text-white hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {scanActive ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#4285F4]" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#4285F4]" aria-hidden="true" />
                  Scan
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handlePresetChange('overview')}
              aria-label="Reset 3D camera view"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] text-white/75 hover:text-white hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
