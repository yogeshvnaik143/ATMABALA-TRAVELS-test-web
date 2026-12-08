import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Maximize2, Minimize2, RotateCcw } from 'lucide-react';

type CameraPreset = 'overview' | 'fleet' | 'temple' | 'exploded';
type VehicleFinish = 'pearl' | 'silver' | 'graphite' | 'ember';
type LightingMood = 'golden' | 'daylight' | 'dusk';

const FINISH_COLORS: Record<VehicleFinish, { label: string; hex: number; swatch: string }> = {
  pearl: { label: 'Pearl White', hex: 0xf1f5f9, swatch: '#F1F5F9' },
  silver: { label: 'Coastal Silver', hex: 0x94a3b8, swatch: '#94A3B8' },
  graphite: { label: 'Carbon Graphite', hex: 0x1e293b, swatch: '#1E293B' },
  ember: { label: 'Ember Accent', hex: 0xff6500, swatch: '#FF6500' },
};

const CAMERA_PRESETS: Record<
  CameraPreset,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { label: 'Coastal Overview', pos: [11.2, 5.4, 11.2], target: [-1.4, 1.4, -0.8] },
  fleet: { label: 'Touring Fleet 3D', pos: [4.8, 2.25, 5.2], target: [0, 1.05, 0.8] },
  temple: { label: 'Temple Headland', pos: [1.5, 4.4, 6.2], target: [-6.4, 2.5, -2.6] },
  exploded: { label: 'Exploded Chassis', pos: [5.4, 3.1, 5.6], target: [0, 1.65, 0.8] },
};

const LIGHTING_CONFIGS: Record<
  LightingMood,
  {
    label: string;
    skyHex: number;
    fogHex: number;
    keyHex: number;
    keyIntensity: number;
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    exposure: number;
  }
> = {
  golden: {
    label: 'Golden Hour',
    skyHex: 0x161d2e,
    fogHex: 0x161d2e,
    keyHex: 0xffc682,
    keyIntensity: 2.5,
    hemiSky: 0x6ea8e5,
    hemiGround: 0x3b2d22,
    hemiIntensity: 0.9,
    exposure: 1.12,
  },
  daylight: {
    label: 'Daylight IPS',
    skyHex: 0xcfe2f5,
    fogHex: 0xcfe2f5,
    keyHex: 0xfff5e4,
    keyIntensity: 2.2,
    hemiSky: 0xdbeafe,
    hemiGround: 0x64748b,
    hemiIntensity: 1.05,
    exposure: 1.05,
  },
  dusk: {
    label: 'Coastal Dusk',
    skyHex: 0x070b14,
    fogHex: 0x070b14,
    keyHex: 0xff9b54,
    keyIntensity: 1.9,
    hemiSky: 0x3b5998,
    hemiGround: 0x151822,
    hemiIntensity: 0.75,
    exposure: 1.08,
  },
};

function createAsphaltTextures(maxAnisotropy: number) {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cctx = colorCanvas.getContext('2d')!;
  cctx.fillStyle = '#232832';
  cctx.fillRect(0, 0, size, size);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4200; i++) {
    const x = (i * 73) % size;
    const y = (i * 137 + Math.floor(i / 4)) % size;
    const shade = 28 + (i % 22);
    cctx.fillStyle = `rgb(${shade},${shade + 3},${shade + 7})`;
    cctx.fillRect(x, y, 2, 2);

    const b = 96 + (i % 64);
    bctx.fillStyle = `rgb(${b},${b},${b})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Crisp highway edge lines + dashed yellow-white center markings
  cctx.fillStyle = '#cbd5e1';
  cctx.fillRect(14, 0, 5, size);
  cctx.fillRect(size - 19, 0, 5, size);
  cctx.fillStyle = '#f59e0b';
  cctx.fillRect(size * 0.485, 16, size * 0.03, 92);
  cctx.fillRect(size * 0.485, 148, size * 0.03, 92);

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.wrapT = THREE.RepeatWrapping;
  colorTex.repeat.set(1, 7);
  colorTex.anisotropy = maxAnisotropy;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(1, 7);
  bumpTex.anisotropy = maxAnisotropy;

  return { colorTex, bumpTex };
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 14, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0,0,0,0.72)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.3)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _tempColor = new THREE.Color();

export function Gokarna3DShowcase() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [finish, setFinish] = useState<VehicleFinish>('pearl');
  const [lighting, setLighting] = useState<LightingMood>('golden');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [webglLost, setWebglLost] = useState(false);

  const stateRef = useRef({
    preset: 'overview' as CameraPreset,
    finish: 'pearl' as VehicleFinish,
    lighting: 'golden' as LightingMood,
    transitionActive: false,
    applyExternalUpdate: null as null | (() => void),
  });

  useEffect(() => {
    stateRef.current.preset = preset;
    stateRef.current.finish = finish;
    stateRef.current.lighting = lighting;
    stateRef.current.transitionActive = true;
    stateRef.current.applyExternalUpdate?.();
  }, [preset, finish, lighting]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 960;
    const height = container.clientHeight || 500;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglLost(true);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = LIGHTING_CONFIGS.golden.exposure;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglLost(true);
    };
    const handleContextRestored = () => setWebglLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const initialLight = LIGHTING_CONFIGS[stateRef.current.lighting];
    scene.background = new THREE.Color(initialLight.skyHex);
    scene.fog = new THREE.FogExp2(initialLight.fogHex, 0.019);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 180);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.minDistance = 4.2;
    controls.maxDistance = 26;
    controls.enablePan = false;
    controls.update();

    controls.addEventListener('start', () => {
      stateRef.current.transitionActive = false;
    });

    // 3-Point Coastal Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(
      initialLight.hemiSky,
      initialLight.hemiGround,
      initialLight.hemiIntensity
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(initialLight.keyHex, initialLight.keyIntensity);
    keyLight.position.set(14, 18, 10);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 48;
    const d = 15;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.7);
    rimLight.position.set(-12, 8, -10);
    scene.add(rimLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const { colorTex: asphaltColor, bumpTex: asphaltBump } = createAsphaltTextures(maxAniso);
    const shadowTex = createContactShadowTexture();
    textures.push(asphaltColor, asphaltBump, shadowTex);

    // 1. Cleanly Layered Coastal Geography (Zero overlapping faces or buried wheels)
    // Arabian Sea at y = -0.22
    const seaGeo = new THREE.PlaneGeometry(200, 200, 1, 1);
    const seaMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b526e,
      roughness: 0.14,
      metalness: 0.14,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
    });
    const sea = new THREE.Mesh(seaGeo, seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -0.22;
    sea.receiveShadow = true;
    scene.add(sea);
    geometries.push(seaGeo);
    materials.push(seaMat);

    // Coastal Sand Shoreline (Top at y = 0.08 — cleanly BELOW road deck)
    const sandGeo = new THREE.BoxGeometry(18, 0.3, 44);
    const sandMat = new THREE.MeshStandardMaterial({
      color: 0xd1b386,
      roughness: 0.88,
      metalness: 0.02,
    });
    const sandShore = new THREE.Mesh(sandGeo, sandMat);
    sandShore.position.set(-2.5, -0.07, 0);
    sandShore.receiveShadow = true;
    scene.add(sandShore);
    geometries.push(sandGeo);
    materials.push(sandMat);

    // Inland Laterite Temple Headland Terrace (Strictly West of highway: x <= -3.2, Top at y = 0.68)
    const cliffGeo = new THREE.BoxGeometry(12, 0.76, 36);
    const cliffMat = new THREE.MeshStandardMaterial({
      color: 0x6b4432,
      roughness: 0.9,
      metalness: 0.03,
      bumpMap: asphaltBump,
      bumpScale: 0.04,
    });
    const headland = new THREE.Mesh(cliffGeo, cliffMat);
    headland.position.set(-9.2, 0.3, -2);
    headland.receiveShadow = true;
    scene.add(headland);
    geometries.push(cliffGeo);
    materials.push(cliffMat);

    // Coastal Grass Slope along Headland Top (y = 0.71)
    const grassGeo = new THREE.BoxGeometry(11.6, 0.06, 35.6);
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0x355e3b,
      roughness: 0.88,
      metalness: 0.02,
    });
    const headlandGrass = new THREE.Mesh(grassGeo, grassMat);
    headlandGrass.position.set(-9.2, 0.71, -2);
    headlandGrass.receiveShadow = true;
    scene.add(headlandGrass);
    geometries.push(grassGeo);
    materials.push(grassMat);

    // Elevated Coastal Highway Deck at x = 0, top flush at y = 0.28
    const ROAD_TOP_Y = 0.28;
    const roadGeo = new THREE.BoxGeometry(4.8, 0.2, 36);
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: asphaltColor,
      bumpMap: asphaltBump,
      bumpScale: 0.015,
      roughness: 0.78,
      metalness: 0.05,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.position.set(0, ROAD_TOP_Y - 0.1, 0);
    road.receiveShadow = true;
    scene.add(road);
    geometries.push(roadGeo);
    materials.push(roadMat);

    // Concrete Coastal Kerbs flanking the asphalt highway
    const kerbGeo = new THREE.BoxGeometry(0.22, 0.24, 36);
    const kerbMat = new THREE.MeshStandardMaterial({
      color: 0xdbe2ea,
      roughness: 0.65,
      metalness: 0.06,
    });
    const kerbEast = new THREE.Mesh(kerbGeo, kerbMat);
    kerbEast.position.set(2.51, ROAD_TOP_Y - 0.02, 0);
    kerbEast.castShadow = true;
    kerbEast.receiveShadow = true;
    const kerbWest = new THREE.Mesh(kerbGeo, kerbMat);
    kerbWest.position.set(-2.51, ROAD_TOP_Y - 0.02, 0);
    kerbWest.castShadow = true;
    kerbWest.receiveShadow = true;
    scene.add(kerbEast, kerbWest);
    geometries.push(kerbGeo);
    materials.push(kerbMat);

    // 2. COMPOSITE 11-PART PROCEDURAL TOURING MUV (Grounded flush at ROAD_TOP_Y)
    const vehicleGroup = new THREE.Group();
    vehicleGroup.position.set(0, ROAD_TOP_Y, 0.8);
    scene.add(vehicleGroup);

    const vehicleShadowGeo = new THREE.PlaneGeometry(3.3, 5.7);
    const vehicleShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    const vehicleShadow = new THREE.Mesh(vehicleShadowGeo, vehicleShadowMat);
    vehicleShadow.rotation.x = -Math.PI / 2;
    vehicleShadow.position.y = 0.015;
    vehicleGroup.add(vehicleShadow);
    geometries.push(vehicleShadowGeo);
    materials.push(vehicleShadowMat);

    const bodyPaintMat = new THREE.MeshPhysicalMaterial({
      color: FINISH_COLORS[stateRef.current.finish].hex,
      metalness: 0.45,
      roughness: 0.24,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.72,
      metalness: 0.15,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.86,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.16,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: 0xfff8dc,
      emissive: 0xffd580,
      emissiveIntensity: 1.5,
      roughness: 0.1,
    });
    const taillightMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: 0x16191f,
      roughness: 0.88,
      metalness: 0.04,
    });
    materials.push(
      bodyPaintMat,
      darkTrimMat,
      glassMat,
      chromeMat,
      headlightMat,
      taillightMat,
      tireMat
    );

    const chassisSub = new THREE.Group();
    const cabinSub = new THREE.Group();
    const roofRackSub = new THREE.Group();
    const wheelsSub = new THREE.Group();
    vehicleGroup.add(chassisSub, cabinSub, roofRackSub, wheelsSub);

    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.15, 0.36);
    bodyShape.lineTo(2.15, 0.36);
    bodyShape.lineTo(2.22, 0.72);
    bodyShape.lineTo(1.82, 0.96);
    bodyShape.lineTo(1.2, 1.04);
    bodyShape.lineTo(-1.95, 1.04);
    bodyShape.lineTo(-2.18, 0.92);
    bodyShape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 1.66,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 3,
    });
    bodyGeo.center();
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyPaintMat);
    bodyMesh.rotation.y = Math.PI / 2;
    bodyMesh.position.set(0, 0.74, 0);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    chassisSub.add(bodyMesh);
    geometries.push(bodyGeo);

    const sillGeo = new THREE.BoxGeometry(1.88, 0.18, 4.46);
    const sillMesh = new THREE.Mesh(sillGeo, darkTrimMat);
    sillMesh.position.set(0, 0.4, 0);
    sillMesh.castShadow = true;
    chassisSub.add(sillMesh);
    geometries.push(sillGeo);

    const grilleGeo = new THREE.BoxGeometry(1.24, 0.34, 0.14);
    const grilleMesh = new THREE.Mesh(grilleGeo, chromeMat);
    grilleMesh.position.set(0, 0.68, 2.24);
    chassisSub.add(grilleMesh);
    geometries.push(grilleGeo);

    const lampGeo = new THREE.BoxGeometry(0.32, 0.14, 0.12);
    const lampL = new THREE.Mesh(lampGeo, headlightMat);
    lampL.position.set(-0.68, 0.76, 2.23);
    const lampR = new THREE.Mesh(lampGeo, headlightMat);
    lampR.position.set(0.68, 0.76, 2.23);
    chassisSub.add(lampL, lampR);
    geometries.push(lampGeo);

    const tailGeo = new THREE.BoxGeometry(1.52, 0.14, 0.1);
    const tailMesh = new THREE.Mesh(tailGeo, taillightMat);
    tailMesh.position.set(0, 0.88, -2.23);
    chassisSub.add(tailMesh);
    geometries.push(tailGeo);

    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-1.82, 0);
    cabinShape.lineTo(1.06, 0);
    cabinShape.lineTo(0.45, 0.64);
    cabinShape.lineTo(-1.58, 0.64);
    cabinShape.closePath();

    const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
      depth: 1.44,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2,
    });
    cabinGeo.center();
    const cabinGlass = new THREE.Mesh(cabinGeo, glassMat);
    cabinGlass.rotation.y = Math.PI / 2;
    cabinGlass.position.set(0, 1.4, -0.32);
    cabinGlass.castShadow = true;
    cabinSub.add(cabinGlass);
    geometries.push(cabinGeo);

    const roofGeo = new THREE.BoxGeometry(1.52, 0.1, 2.28);
    const roofMesh = new THREE.Mesh(roofGeo, bodyPaintMat);
    roofMesh.position.set(0, 1.76, -0.52);
    roofMesh.castShadow = true;
    cabinSub.add(roofMesh);
    geometries.push(roofGeo);

    const mirrorGeo = new THREE.BoxGeometry(0.24, 0.12, 0.16);
    const mirrorL = new THREE.Mesh(mirrorGeo, bodyPaintMat);
    mirrorL.position.set(-1.02, 1.14, 0.74);
    const mirrorR = new THREE.Mesh(mirrorGeo, bodyPaintMat);
    mirrorR.position.set(1.02, 1.14, 0.74);
    cabinSub.add(mirrorL, mirrorR);
    geometries.push(mirrorGeo);

    const railGeo = new THREE.CylinderGeometry(0.035, 0.035, 2.05, 10);
    railGeo.rotateX(Math.PI / 2);
    const railL = new THREE.Mesh(railGeo, chromeMat);
    railL.position.set(-0.62, 1.88, -0.52);
    const railR = new THREE.Mesh(railGeo, chromeMat);
    railR.position.set(0.62, 1.88, -0.52);
    const crossGeo = new THREE.BoxGeometry(1.26, 0.04, 0.1);
    const cross1 = new THREE.Mesh(crossGeo, darkTrimMat);
    cross1.position.set(0, 1.9, -0.1);
    const cross2 = new THREE.Mesh(crossGeo, darkTrimMat);
    cross2.position.set(0, 1.9, -1.05);
    roofRackSub.add(railL, railR, cross1, cross2);
    geometries.push(railGeo, crossGeo);

    const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.26, 24);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.28, 16);
    rimGeo.rotateZ(Math.PI / 2);
    const wheelOffsets: Array<[number, number, number]> = [
      [-0.92, 0.38, 1.32],
      [0.92, 0.38, 1.32],
      [-0.92, 0.38, -1.36],
      [0.92, 0.38, -1.36],
    ];
    wheelOffsets.forEach(([wx, wy, wz]) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, wy, wz);
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.castShadow = true;
      const rim = new THREE.Mesh(rimGeo, chromeMat);
      wGroup.add(tire, rim);
      wheelsSub.add(wGroup);
    });
    geometries.push(tireGeo, rimGeo);

    // 3. COMPOSITE 7-PART GOKARNA TEMPLE GOPURAM ON HEADLAND (Grounded at y = 0.74)
    const templeGroup = new THREE.Group();
    templeGroup.position.set(-6.6, 0.74, -2.6);
    scene.add(templeGroup);

    const lateriteMat = new THREE.MeshStandardMaterial({
      color: 0x8d4a34,
      roughness: 0.85,
      metalness: 0.04,
      bumpMap: asphaltBump,
      bumpScale: 0.03,
    });
    const creamStoneMat = new THREE.MeshStandardMaterial({
      color: 0xe7dfd1,
      roughness: 0.72,
      metalness: 0.04,
    });
    const terracottaMat = new THREE.MeshStandardMaterial({
      color: 0xb44c2e,
      roughness: 0.65,
      metalness: 0.08,
    });
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.6,
    });
    materials.push(lateriteMat, creamStoneMat, terracottaMat, goldMat);

    const plinthGeo = new THREE.BoxGeometry(4.0, 0.52, 4.0);
    const plinth = new THREE.Mesh(plinthGeo, lateriteMat);
    plinth.position.y = 0.26;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    templeGroup.add(plinth);
    geometries.push(plinthGeo);

    const hallGeo = new THREE.BoxGeometry(2.9, 1.5, 2.9);
    const hall = new THREE.Mesh(hallGeo, creamStoneMat);
    hall.position.y = 1.26;
    hall.castShadow = true;
    hall.receiveShadow = true;
    templeGroup.add(hall);
    geometries.push(hallGeo);

    const eavesGeo = new THREE.CylinderGeometry(1.25, 2.55, 0.78, 4);
    eavesGeo.rotateY(Math.PI / 4);
    const eaves = new THREE.Mesh(eavesGeo, terracottaMat);
    eaves.position.y = 2.38;
    eaves.castShadow = true;
    templeGroup.add(eaves);
    geometries.push(eavesGeo);

    const tierGeo = new THREE.CylinderGeometry(0.68, 1.35, 0.95, 4);
    tierGeo.rotateY(Math.PI / 4);
    const tier = new THREE.Mesh(tierGeo, creamStoneMat);
    tier.position.y = 3.22;
    tier.castShadow = true;
    templeGroup.add(tier);
    geometries.push(tierGeo);

    const kalashaPoints = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.24, 0.14),
      new THREE.Vector2(0.28, 0.34),
      new THREE.Vector2(0.14, 0.56),
      new THREE.Vector2(0.06, 0.76),
      new THREE.Vector2(0.01, 0.92),
    ];
    const kalashaGeo = new THREE.LatheGeometry(kalashaPoints, 18);
    const kalasha = new THREE.Mesh(kalashaGeo, goldMat);
    kalasha.position.y = 3.68;
    kalasha.castShadow = true;
    templeGroup.add(kalasha);
    geometries.push(kalashaGeo);

    const pillarGeo = new THREE.CylinderGeometry(0.11, 0.13, 1.5, 12);
    [
      [-1.65, 1.26, 1.65],
      [1.65, 1.26, 1.65],
      [-1.65, 1.26, -1.65],
      [1.65, 1.26, -1.65],
    ].forEach(([px, py, pz]) => {
      const p = new THREE.Mesh(pillarGeo, lateriteMat);
      p.position.set(px, py, pz);
      p.castShadow = true;
      templeGroup.add(p);
    });
    geometries.push(pillarGeo);

    // 4. INSTANCED COCONUT PALMS WITH ARCHED FROND BLADES (Zero camera sightline occlusion)
    const palmCoords: Array<[number, number, number]> = [
      [-11.2, 0.74, -8.5], [-8.8, 0.74, -9.2], [-5.2, 0.74, -8.8], [-11.8, 0.74, -4.4],
      [-11.4, 0.74, 0.8], [-9.4, 0.74, 3.6], [-6.8, 0.74, 4.8], [-4.8, 0.74, 6.2],
      [-10.2, 0.74, 7.6], [-5.6, 0.74, -6.4], [-12.2, 0.74, -1.6], [-9.8, 0.74, -6.2],
      [4.2, 0.08, -10.5], [4.6, 0.08, -7.2], [4.4, 0.08, -4.2], [-4.4, 0.74, -10.8],
      [-7.6, 0.74, 8.8], [4.5, 0.08, -13.5], [-4.4, 0.74, 9.6], [-8.2, 0.74, -12.4],
    ];
    const palmCount = palmCoords.length;

    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.22, 1.35, 0.06),
      new THREE.Vector3(0.48, 2.75, 0.12),
      new THREE.Vector3(0.65, 3.95, 0.16),
    ]);
    const trunkGeo = new THREE.TubeGeometry(trunkCurve, 10, 0.1, 7, false);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x6b4f3a,
      roughness: 0.92,
      metalness: 0.02,
    });

    // Arched palm frond blade geometry instanced 6 blades per palm
    const frondCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.65, 0.28, 0),
      new THREE.Vector3(1.35, 0.08, 0),
      new THREE.Vector3(1.85, -0.38, 0),
    ]);
    const frondGeo = new THREE.TubeGeometry(frondCurve, 8, 0.12, 5, false);
    frondGeo.scale(1, 0.28, 1.65);
    const frondMat = new THREE.MeshStandardMaterial({
      color: 0x2f7d46,
      roughness: 0.72,
      metalness: 0.02,
    });
    geometries.push(trunkGeo, frondGeo);
    materials.push(trunkMat, frondMat);

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, palmCount);
    const frondsPerPalm = 6;
    const frondInst = new THREE.InstancedMesh(frondGeo, frondMat, palmCount * frondsPerPalm);
    trunkInst.castShadow = !isSoftwareGl;
    frondInst.castShadow = !isSoftwareGl;

    let frondIndex = 0;
    palmCoords.forEach(([x, y, z], i) => {
      const s = 0.88 + ((i * 37) % 28) / 100;
      const yaw = (i * 1.17) % (Math.PI * 2);
      _dummy.position.set(x, y, z);
      _dummy.rotation.set(0, yaw, 0);
      _dummy.scale.set(s, s, s);
      _dummy.updateMatrix();
      trunkInst.setMatrixAt(i, _dummy.matrix);

      const crownX = x + Math.cos(yaw) * 0.65 * s + Math.sin(yaw) * 0.16 * s;
      const crownZ = z - Math.sin(yaw) * 0.65 * s + Math.cos(yaw) * 0.16 * s;

      for (let f = 0; f < frondsPerPalm; f++) {
        const angle = yaw + (f / frondsPerPalm) * Math.PI * 2;
        _dummy.position.set(crownX, y + 3.9 * s, crownZ);
        _dummy.rotation.set(0.08, angle, 0.06);
        _dummy.scale.set(s, s, s);
        _dummy.updateMatrix();
        frondInst.setMatrixAt(frondIndex, _dummy.matrix);

        _tempColor.setHSL(0.36 + ((i + f) % 4) * 0.014, 0.46, 0.27 + (f % 2) * 0.04);
        frondInst.setColorAt(frondIndex, _tempColor);
        frondIndex++;
      }
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    frondInst.instanceMatrix.needsUpdate = true;
    if (frondInst.instanceColor) frondInst.instanceColor.needsUpdate = true;
    trunkInst.computeBoundingSphere();
    frondInst.computeBoundingSphere();
    scene.add(trunkInst, frondInst);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let explodeFactor = 0;
    const syncMaterialsAndLight = () => {
      const lc = LIGHTING_CONFIGS[stateRef.current.lighting];
      (scene.background as THREE.Color).setHex(lc.skyHex);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(lc.fogHex);
      }
      keyLight.color.setHex(lc.keyHex);
      keyLight.intensity = lc.keyIntensity;
      hemiLight.color.setHex(lc.hemiSky);
      hemiLight.groundColor.setHex(lc.hemiGround);
      hemiLight.intensity = lc.hemiIntensity;
      renderer.toneMappingExposure = lc.exposure;
      bodyPaintMat.color.setHex(FINISH_COLORS[stateRef.current.finish].hex);
    };

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepScene(dt: number) {
      syncMaterialsAndLight();
      const targetExplode = stateRef.current.preset === 'exploded' ? 1 : 0;
      explodeFactor = isSoftwareGl
        ? targetExplode
        : THREE.MathUtils.damp(explodeFactor, targetExplode, 5.5, dt);

      cabinSub.position.y = explodeFactor * 0.72;
      roofRackSub.position.y = explodeFactor * 1.48;
      wheelsSub.position.y = -explodeFactor * 0.04;
      wheelsSub.children.forEach((w, idx) => {
        const baseX = wheelOffsets[idx][0];
        w.position.x = baseX + Math.sign(baseX) * explodeFactor * 0.42;
      });

      let needsMore = Math.abs(explodeFactor - targetExplode) > 0.005;

      if (stateRef.current.transitionActive) {
        const p = CAMERA_PRESETS[stateRef.current.preset];
        _camTargetPos.set(...p.pos);
        _camTargetLook.set(...p.target);
        if (isSoftwareGl) {
          camera.position.copy(_camTargetPos);
          controls.target.copy(_camTargetLook);
          stateRef.current.transitionActive = false;
        } else {
          const alpha = 1 - Math.exp(-5.2 * dt);
          camera.position.lerp(_camTargetPos, alpha);
          controls.target.lerp(_camTargetLook, alpha);
          if (
            camera.position.distanceTo(_camTargetPos) < 0.03 &&
            controls.target.distanceTo(_camTargetLook) < 0.03
          ) {
            stateRef.current.transitionActive = false;
          } else {
            needsMore = true;
          }
        }
      }

      controls.update();
      return needsMore;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
        lastTime = now;
        const keepGoing = stepScene(dt);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || keepGoing) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    stateRef.current.applyExternalUpdate = requestRender;
    controls.addEventListener('change', requestRender);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      disposed = true;
      stateRef.current.applyExternalUpdate = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-50 bg-[#05080F]'
          : 'relative w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0A0E17] dark:border-white/10'
      }
    >
      <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-3">
        <div className="rounded-lg border border-white/15 bg-[#0A0E17]/90 px-3 py-1.5 text-xs text-slate-200">
          <span className="font-display font-bold text-white">Gokarna 3D Fleet &amp; Coastal Stage</span>
          <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
          <span className="tabular-data text-slate-300">Drag to Orbit · Scroll to Zoom</span>
        </div>
      </div>

      <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPreset('overview')}
          aria-label="Reset 3D camera view"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0E17]/90 text-slate-200 transition-colors hover:border-white/30 hover:text-white"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setFullscreen((v) => !v)}
          aria-label={fullscreen ? 'Exit 3D fullscreen view' : 'Expand 3D scene fullscreen'}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0E17]/90 text-slate-200 transition-colors hover:border-white/30 hover:text-white"
        >
          {fullscreen ? (
            <Minimize2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        ref={mountRef}
        data-testid="gokarna-3d-canvas"
        data-preset={preset}
        data-finish={finish}
        data-lighting={lighting}
        className={fullscreen ? 'h-screen w-screen' : 'h-[400px] w-full sm:h-[460px] lg:h-[500px]'}
      />

      {webglLost && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0A0E17]/95 p-6 text-center text-white">
          <p className="font-display text-base font-bold">3D Viewport Paused</p>
          <p className="mt-1 max-w-md text-xs text-slate-400">
            WebGL context is unavailable on this display. Reload or explore our full fleet and coastal packages below.
          </p>
        </div>
      )}

      {/* Single-Row Collapsible Bottom Control Dock (No backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex flex-col items-center px-3">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          aria-expanded={!dockCollapsed}
          className="pointer-events-auto mb-1 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#0A0E17]/95 px-3 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:text-white"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show 3D Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto flex w-full max-w-[980px] flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#0A0E17]/95 px-3 py-2 text-xs text-slate-200 shadow-xl lg:flex-nowrap">
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="3D Camera Views">
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPreset(key)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    preset === key
                      ? 'bg-[#FF6500] text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Fleet Exterior Finish">
              <span className="hidden text-[11px] text-slate-400 xl:inline">Finish</span>
              {(Object.keys(FINISH_COLORS) as VehicleFinish[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFinish(key)}
                  aria-label={`Set fleet finish to ${FINISH_COLORS[key].label}`}
                  title={FINISH_COLORS[key].label}
                  className={`h-5 w-5 rounded-full border-2 transition-transform ${
                    finish === key
                      ? 'scale-110 border-[#FF6500]'
                      : 'border-white/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: FINISH_COLORS[key].swatch }}
                />
              ))}
            </div>

            <div className="flex items-center gap-1" role="group" aria-label="Coastal Lighting">
              {(Object.keys(LIGHTING_CONFIGS) as LightingMood[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLighting(key)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    lighting === key
                      ? 'bg-white text-slate-900'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {LIGHTING_CONFIGS[key].label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
