import * as THREE from 'three';

export interface RobotArmRig {
  root: THREE.Group;
  basePivot: THREE.Group;
  shoulderPivot: THREE.Group;
  elbowPivot: THREE.Group;
  wristPivot: THREE.Group;
  jawLeft: THREE.Mesh;
  jawRight: THREE.Mesh;
}

export interface VisionCameraRig {
  root: THREE.Group;
  scanCone: THREE.Mesh;
  scanPlane: THREE.Mesh;
  ringEmitter: THREE.Mesh;
}

export interface IndustrialMaterialSet {
  ceramicWhite: THREE.MeshStandardMaterial;
  darkGraphite: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshPhysicalMaterial;
  veractBlueAnodized: THREE.MeshStandardMaterial;
  cableRubber: THREE.MeshStandardMaterial;
  opticalGlass: THREE.MeshPhysicalMaterial;
  fixtureMatte: THREE.MeshStandardMaterial;
  textures: THREE.Texture[];
}

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2') || probe.getContext('webgl');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

export function createBrushedMetalTextures(maxAnisotropy: number): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 256;

  // Linear brushed bump + roughness map
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d');

  if (bCtx && rCtx && aCtx) {
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = '#5a5a5a';
    rCtx.fillRect(0, 0, size, size);

    aCtx.fillStyle = '#d4dae3';
    aCtx.fillRect(0, 0, size, size);

    // Deterministic seeded streaks so textures never flicker across builds
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let y = 0; y < size; y++) {
      const shade = Math.floor(110 + rand() * 38);
      bCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
      bCtx.fillRect(0, y, size, 1);

      const rShade = Math.floor(76 + rand() * 44);
      rCtx.fillStyle = `rgb(${rShade},${rShade},${rShade})`;
      rCtx.fillRect(0, y, size, 1);

      const aShade = Math.floor(204 + rand() * 24);
      aCtx.fillStyle = `rgb(${aShade - 4},${aShade},${aShade + 6})`;
      aCtx.fillRect(0, y, size, 1);
    }

    // Subtle micro cross-grain highlights
    for (let i = 0; i < 60; i++) {
      const x = Math.floor(rand() * size);
      const y = Math.floor(rand() * size);
      const len = Math.floor(20 + rand() * 90);
      bCtx.fillStyle = 'rgba(220,220,220,0.22)';
      bCtx.fillRect(x, y, len, 1);
    }
  }

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.RepeatWrapping;
  albedo.anisotropy = maxAnisotropy;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.anisotropy = maxAnisotropy;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.wrapS = THREE.RepeatWrapping;
  roughness.wrapT = THREE.RepeatWrapping;
  roughness.anisotropy = maxAnisotropy;

  return { albedo, bump, roughness };
}

export function createIndustrialMaterials(
  isSoftwareGl: boolean,
  maxAnisotropy: number,
): IndustrialMaterialSet {
  const { albedo, bump, roughness } = createBrushedMetalTextures(maxAnisotropy);

  const ceramicWhite = new THREE.MeshStandardMaterial({
    color: 0xe6ebf3,
    roughness: 0.42,
    metalness: 0.16,
  });

  const darkGraphite = new THREE.MeshStandardMaterial({
    color: 0x1b202b,
    roughness: 0.68,
    metalness: 0.42,
  });

  const brushedSteel = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: albedo,
    bumpMap: bump,
    bumpScale: 0.008,
    roughnessMap: roughness,
    roughness: 0.28,
    metalness: 0.88,
    clearcoat: 0.18,
    clearcoatRoughness: 0.25,
  });

  const veractBlueAnodized = new THREE.MeshStandardMaterial({
    color: 0x4285f4,
    roughness: 0.24,
    metalness: 0.72,
    emissive: 0x12327a,
    emissiveIntensity: 0.35,
  });

  const cableRubber = new THREE.MeshStandardMaterial({
    color: 0x12151c,
    roughness: 0.88,
    metalness: 0.05,
  });

  const opticalGlass = new THREE.MeshPhysicalMaterial({
    color: 0x8ec2ff,
    metalness: 0.05,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.42 : 0.92,
    ior: 1.55,
    thickness: 0.3,
    clearcoat: 1.0,
    depthWrite: false,
  });

  const fixtureMatte = new THREE.MeshStandardMaterial({
    color: 0x141821,
    roughness: 0.78,
    metalness: 0.26,
  });

  return {
    ceramicWhite,
    darkGraphite,
    brushedSteel,
    veractBlueAnodized,
    cableRubber,
    opticalGlass,
    fixtureMatte,
    textures: [albedo, bump, roughness],
  };
}

export function createContactShadowDisc(radius: number): {
  mesh: THREE.Mesh;
  texture: THREE.CanvasTexture;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }

  const texture = new THREE.CanvasTexture(canvas);
  const geo = new THREE.CircleGeometry(radius, 32);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    opacity: 0.58,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.015;
  return { mesh, texture };
}

function createExtrudedArmLink(length: number, widthBottom: number, widthTop: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-widthBottom * 0.5, 0);
  shape.lineTo(widthBottom * 0.5, 0);
  shape.lineTo(widthTop * 0.5, length);
  shape.lineTo(-widthTop * 0.5, length);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.028,
    bevelThickness: 0.028,
  });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

/**
 * Builds a composite 12-part 6-axis industrial robotic arm grounded flush at y = 0.
 */
export function buildIndustrialRobotArm(materials: IndustrialMaterialSet): RobotArmRig {
  const root = new THREE.Group();

  // 1. Turned pedestal base (LatheGeometry) flush on ground
  const baseProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.54, 0.0),
    new THREE.Vector2(0.54, 0.08),
    new THREE.Vector2(0.45, 0.14),
    new THREE.Vector2(0.36, 0.42),
    new THREE.Vector2(0.34, 0.48),
    new THREE.Vector2(0.0, 0.48),
  ];
  const baseGeo = new THREE.LatheGeometry(baseProfile, 28);
  const baseMesh = new THREE.Mesh(baseGeo, materials.darkGraphite);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  root.add(baseMesh);

  // Bolt ring accents on base flange
  const boltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.03, 10);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const bolt = new THREE.Mesh(boltGeo, materials.brushedSteel);
    bolt.position.set(Math.cos(angle) * 0.47, 0.085, Math.sin(angle) * 0.47);
    root.add(bolt);
  }

  // 2. Rotating waist turret (J1)
  const basePivot = new THREE.Group();
  basePivot.position.set(0, 0.48, 0);
  root.add(basePivot);

  const turretRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.36, 0.06, 28),
    materials.veractBlueAnodized,
  );
  turretRing.position.y = 0.03;
  basePivot.add(turretRing);

  const turretHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.34, 0.32, 24),
    materials.ceramicWhite,
  );
  turretHousing.position.y = 0.22;
  turretHousing.castShadow = true;
  basePivot.add(turretHousing);

  // Side shoulder servo drum
  const shoulderDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.46, 24),
    materials.darkGraphite,
  );
  shoulderDrum.rotation.x = Math.PI / 2;
  shoulderDrum.position.set(0.06, 0.38, 0);
  shoulderDrum.castShadow = true;
  basePivot.add(shoulderDrum);

  const shoulderCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.49, 20),
    materials.veractBlueAnodized,
  );
  shoulderCap.rotation.x = Math.PI / 2;
  shoulderCap.position.set(0.06, 0.38, 0);
  basePivot.add(shoulderCap);

  // 3. Lower Arm Linkage (J2)
  const shoulderPivot = new THREE.Group();
  shoulderPivot.position.set(0.06, 0.38, 0);
  basePivot.add(shoulderPivot);

  const lowerArmGeo = createExtrudedArmLink(1.36, 0.3, 0.23, 0.22);
  const lowerArm = new THREE.Mesh(lowerArmGeo, materials.ceramicWhite);
  lowerArm.castShadow = true;
  lowerArm.receiveShadow = true;
  shoulderPivot.add(lowerArm);

  // Machined brushed aluminum side plate on lower arm
  const sidePlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.96, 0.29),
    materials.brushedSteel,
  );
  sidePlate.position.set(0, 0.68, 0);
  shoulderPivot.add(sidePlate);

  // Curved flexible conduit hose along lower arm (TubeGeometry)
  const lowerCableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 0.05, 0.14),
    new THREE.Vector3(-0.26, 0.55, 0.18),
    new THREE.Vector3(-0.22, 1.12, 0.15),
    new THREE.Vector3(-0.12, 1.36, 0.1),
  ]);
  const lowerCable = new THREE.Mesh(
    new THREE.TubeGeometry(lowerCableCurve, 20, 0.026, 8, false),
    materials.cableRubber,
  );
  shoulderPivot.add(lowerCable);

  // 4. Elbow Harmonic Joint & Forearm (J3)
  const elbowPivot = new THREE.Group();
  elbowPivot.position.set(0, 1.36, 0);
  shoulderPivot.add(elbowPivot);

  const elbowDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.38, 24),
    materials.darkGraphite,
  );
  elbowDrum.rotation.x = Math.PI / 2;
  elbowDrum.castShadow = true;
  elbowPivot.add(elbowDrum);

  const elbowRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.41, 20),
    materials.veractBlueAnodized,
  );
  elbowRing.rotation.x = Math.PI / 2;
  elbowPivot.add(elbowRing);

  const forearmGeo = createExtrudedArmLink(1.18, 0.22, 0.15, 0.16);
  const forearm = new THREE.Mesh(forearmGeo, materials.ceramicWhite);
  forearm.rotation.z = -Math.PI / 2;
  forearm.castShadow = true;
  forearm.receiveShadow = true;
  elbowPivot.add(forearm);

  const forearmMotor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.13, 0.34, 18),
    materials.darkGraphite,
  );
  forearmMotor.rotation.z = Math.PI / 2;
  forearmMotor.position.set(0.32, 0.08, 0);
  elbowPivot.add(forearmMotor);

  // Forearm cable loop
  const upperCableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.08, 0.12, 0.12),
    new THREE.Vector3(0.45, 0.22, 0.14),
    new THREE.Vector3(0.95, 0.14, 0.1),
    new THREE.Vector3(1.16, 0.02, 0.06),
  ]);
  const upperCable = new THREE.Mesh(
    new THREE.TubeGeometry(upperCableCurve, 18, 0.02, 8, false),
    materials.cableRubber,
  );
  elbowPivot.add(upperCable);

  // 5. Wrist Articulation & Precision Parallel Gripper (J4/J5/J6)
  const wristPivot = new THREE.Group();
  wristPivot.position.set(1.18, 0, 0);
  elbowPivot.add(wristPivot);

  const wristHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.24, 20),
    materials.darkGraphite,
  );
  wristHousing.rotation.x = Math.PI / 2;
  wristPivot.add(wristHousing);

  const flangeCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.095, 0.16, 20),
    materials.brushedSteel,
  );
  flangeCollar.position.set(0, -0.14, 0);
  wristPivot.add(flangeCollar);

  const gripperBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.09, 0.14),
    materials.darkGraphite,
  );
  gripperBody.position.set(0, -0.25, 0);
  gripperBody.castShadow = true;
  wristPivot.add(gripperBody);

  const gripperAccent = new THREE.Mesh(
    new THREE.BoxGeometry(0.29, 0.024, 0.145),
    materials.veractBlueAnodized,
  );
  gripperAccent.position.set(0, -0.22, 0);
  wristPivot.add(gripperAccent);

  const jawGeo = new THREE.BoxGeometry(0.038, 0.21, 0.08);
  const jawLeft = new THREE.Mesh(jawGeo, materials.brushedSteel);
  jawLeft.position.set(-0.085, -0.39, 0);
  jawLeft.castShadow = true;
  wristPivot.add(jawLeft);

  const jawRight = new THREE.Mesh(jawGeo, materials.brushedSteel);
  jawRight.position.set(0.085, -0.39, 0);
  jawRight.castShadow = true;
  wristPivot.add(jawRight);

  return {
    root,
    basePivot,
    shoulderPivot,
    elbowPivot,
    wristPivot,
    jawLeft,
    jawRight,
  };
}

/**
 * Builds a composite overhead industrial machine vision camera head on a gantry mount
 * with LED ring-light and volumetric scanning beam.
 */
export function buildVisionCameraRig(materials: IndustrialMaterialSet): VisionCameraRig {
  const root = new THREE.Group();

  // Structural aluminum gantry post
  const post = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 2.55, 0.09),
    materials.darkGraphite,
  );
  post.position.set(0, 1.275, -0.82);
  post.castShadow = true;
  root.add(post);

  // Horizontal cantilever arm
  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.08, 0.92),
    materials.brushedSteel,
  );
  arm.position.set(0, 2.48, -0.4);
  root.add(arm);

  // Matte-black camera sensor body
  const cameraBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.24, 0.28),
    materials.darkGraphite,
  );
  cameraBody.position.set(0, 2.32, 0);
  cameraBody.castShadow = true;
  root.add(cameraBody);

  // Blue anodized cooling fin strip
  const accentStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.295, 0.03, 0.295),
    materials.veractBlueAnodized,
  );
  accentStrip.position.set(0, 2.37, 0);
  root.add(accentStrip);

  // Turned optical lens barrel (LatheGeometry)
  const lensProfile = [
    new THREE.Vector2(0.08, 0.0),
    new THREE.Vector2(0.11, 0.0),
    new THREE.Vector2(0.11, 0.08),
    new THREE.Vector2(0.095, 0.14),
    new THREE.Vector2(0.125, 0.18),
    new THREE.Vector2(0.125, 0.22),
    new THREE.Vector2(0.075, 0.22),
  ];
  const lensBarrel = new THREE.Mesh(
    new THREE.LatheGeometry(lensProfile, 24),
    materials.brushedSteel,
  );
  lensBarrel.rotation.x = Math.PI;
  lensBarrel.position.set(0, 2.2, 0);
  root.add(lensBarrel);

  // Optical glass element
  const lensGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.074, 0.074, 0.02, 20),
    materials.opticalGlass,
  );
  lensGlass.position.set(0, 1.98, 0);
  root.add(lensGlass);

  // Ring light emitter
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xaad0ff,
  });
  const ringEmitter = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.015, 10, 28),
    ringMat,
  );
  ringEmitter.rotation.x = Math.PI / 2;
  ringEmitter.position.set(0, 1.97, 0);
  root.add(ringEmitter);

  // Volumetric structured-light scan frustum
  const scanConeMat = new THREE.MeshBasicMaterial({
    color: 0x4285f4,
    transparent: true,
    opacity: 0.095,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const scanCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.88, 1.82, 4, 1, true),
    scanConeMat,
  );
  scanCone.rotation.y = Math.PI / 4;
  scanCone.position.set(0, 1.06, 0);
  root.add(scanCone);

  // Sweeping laser scan plane
  const scanPlaneMat = new THREE.MeshBasicMaterial({
    color: 0x6ba6ff,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const scanPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 0.025),
    scanPlaneMat,
  );
  scanPlane.rotation.x = -Math.PI / 2;
  scanPlane.position.set(0, 0.29, 0);
  root.add(scanPlane);

  return {
    root,
    scanCone,
    scanPlane,
    ringEmitter,
  };
}

/**
 * Builds a precision stamped sheet-metal industrial component resting on a fixture plate.
 */
export function buildStampedMetalComponent(materials: IndustrialMaterialSet): {
  fixtureGroup: THREE.Group;
  partGroup: THREE.Group;
  detectionBox: THREE.LineSegments;
} {
  const fixtureGroup = new THREE.Group();

  // Matte charcoal precision fixture base plate flush on y = 0
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.14, 1.18),
    materials.fixtureMatte,
  );
  plate.position.y = 0.07;
  plate.receiveShadow = true;
  plate.castShadow = true;
  fixtureGroup.add(plate);

  // 4 stainless datum alignment pins
  const pinGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.12, 12);
  const pinOffsets: Array<[number, number]> = [
    [-0.72, -0.44],
    [0.72, -0.44],
    [-0.72, 0.44],
    [0.72, 0.44],
  ];
  for (const [px, pz] of pinOffsets) {
    const pin = new THREE.Mesh(pinGeo, materials.brushedSteel);
    pin.position.set(px, 0.18, pz);
    fixtureGroup.add(pin);
  }

  // Removable stamped metal component group
  const partGroup = new THREE.Group();
  partGroup.position.set(0, 0.14, 0);

  // Main beveled stamped automotive bracket silhouette
  const outer = new THREE.Shape();
  outer.moveTo(-0.62, -0.36);
  outer.lineTo(0.42, -0.36);
  outer.lineTo(0.62, -0.14);
  outer.lineTo(0.62, 0.34);
  outer.lineTo(-0.46, 0.34);
  outer.lineTo(-0.62, 0.18);
  outer.closePath();

  const hole = new THREE.Path();
  hole.absarc(0.24, 0.02, 0.12, 0, Math.PI * 2, true);
  outer.holes.push(hole);

  const partGeo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.07,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.018,
    bevelThickness: 0.018,
  });
  partGeo.rotateX(-Math.PI / 2);

  const mainShell = new THREE.Mesh(partGeo, materials.brushedSteel);
  mainShell.position.y = 0.018;
  mainShell.castShadow = true;
  mainShell.receiveShadow = true;
  partGroup.add(mainShell);

  // Raised stamped structural rib
  const rib = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.065, 0.18),
    materials.brushedSteel,
  );
  rib.position.set(-0.18, 0.11, -0.05);
  rib.castShadow = true;
  partGroup.add(rib);

  // Subtle embossed sensor boss
  const boss = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.12, 0.06, 20),
    materials.brushedSteel,
  );
  boss.position.set(-0.36, 0.11, 0.16);
  partGroup.add(boss);

  // Wireframe detection bounding box around the component
  const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.36, 0.24, 0.82));
  const detectionBox = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({
      color: 0x4285f4,
      transparent: true,
      opacity: 0.85,
    }),
  );
  detectionBox.position.set(0, 0.13, 0);
  partGroup.add(detectionBox);

  return { fixtureGroup, partGroup, detectionBox };
}
