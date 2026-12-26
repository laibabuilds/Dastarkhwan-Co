import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ChevronDown, ChevronUp, RotateCcw, Image as ImageIcon, Box } from 'lucide-react';
import { BRAND_IMAGES } from '../data/images';
import { SafeImage } from '../components/SafeImage';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

type LightingPreset = 'candlelight' | 'dusk' | 'studio';
type CameraPreset = 'overview' | 'handi' | 'overhead' | 'drink';
type DrinkModel = 'chai' | 'coldbrew';

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  overview: { pos: [3.9, 2.75, 4.45], target: [0.05, 0.34, 0.05], label: 'Overview' },
  handi: { pos: [0.75, 1.65, 2.55], target: [-0.42, 0.48, 0.08], label: 'Copper Handi' },
  overhead: { pos: [0.05, 5.45, 0.55], target: [0.0, 0.22, 0.05], label: 'Overhead' },
  drink: { pos: [2.95, 1.48, 1.75], target: [1.46, 0.52, 0.08], label: 'Beverage' },
};

const LIGHTING_PRESETS: Record<
  LightingPreset,
  {
    label: string;
    bg: number;
    fog: number;
    keyColor: number;
    keyIntensity: number;
    keyPos: [number, number, number];
    fillColor: number;
    fillIntensity: number;
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    rimColor: number;
    rimIntensity: number;
    exposure: number;
  }
> = {
  candlelight: {
    label: 'Candlelight',
    bg: 0x1a1412,
    fog: 0x1a1412,
    keyColor: 0xffcb8c,
    keyIntensity: 3.1,
    keyPos: [3.8, 4.2, 3.4],
    fillColor: 0xa6bad6,
    fillIntensity: 0.72,
    hemiSky: 0x8fa0ba,
    hemiGround: 0x452819,
    hemiIntensity: 0.8,
    rimColor: 0xe69554,
    rimIntensity: 2.15,
    exposure: 1.12,
  },
  dusk: {
    label: 'Golden Dusk',
    bg: 0x1e1615,
    fog: 0x1e1615,
    keyColor: 0xffa66e,
    keyIntensity: 3.25,
    keyPos: [-4.4, 3.4, 3.6],
    fillColor: 0x99add1,
    fillIntensity: 0.82,
    hemiSky: 0x91a6c9,
    hemiGround: 0x4c2d1f,
    hemiIntensity: 0.92,
    rimColor: 0xf6e6cf,
    rimIntensity: 1.85,
    exposure: 1.15,
  },
  studio: {
    label: 'Studio Crisp',
    bg: 0x241d19,
    fog: 0x241d19,
    keyColor: 0xfff5e8,
    keyIntensity: 2.85,
    keyPos: [4.2, 5.8, 4.0],
    fillColor: 0xd9e3f0,
    fillIntensity: 0.95,
    hemiSky: 0xe4ebf5,
    hemiGround: 0x523f34,
    hemiIntensity: 1.12,
    rimColor: 0xffdcba,
    rimIntensity: 1.65,
    exposure: 1.08,
  },
};

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

function createWoodTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#2d1f18';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 180; i++) {
      const y = (i / 180) * 512;
      ctx.strokeStyle =
        i % 3 === 0
          ? 'rgba(84, 56, 39, 0.42)'
          : i % 2 === 0
          ? 'rgba(54, 36, 25, 0.48)'
          : 'rgba(18, 12, 10, 0.55)';
      ctx.lineWidth = 1 + (i % 4);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 512; x += 64) {
        ctx.lineTo(x, y + Math.sin(x * 0.015 + i * 0.32) * 5);
      }
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSlateTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 280);
    grad.addColorStop(0, '#322925');
    grad.addColorStop(1, '#201916');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1400; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const a = 0.04 + Math.random() * 0.1;
      ctx.fillStyle = i % 2 === 0 ? `rgba(214,197,179,${a})` : `rgba(12,9,8,${a + 0.08})`;
      ctx.fillRect(x, y, 2 + (i % 3), 1 + (i % 2));
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createHammeredMaps(maxAnisotropy: number): {
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 256;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 256;
  const rCtx = roughCanvas.getContext('2d');

  if (bCtx && rCtx) {
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 512, 256);
    rCtx.fillStyle = '#383838';
    rCtx.fillRect(0, 0, 512, 256);

    for (let i = 0; i < 520; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 256;
      const r = 5 + Math.random() * 10;

      const bg = bCtx.createRadialGradient(x, y, 0, x, y, r);
      bg.addColorStop(0, '#444444');
      bg.addColorStop(0.72, '#c8c8c8');
      bg.addColorStop(1, '#808080');
      bCtx.fillStyle = bg;
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();

      const rg = rCtx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, '#2a2a2a');
      rg.addColorStop(0.72, '#5e5e5e');
      rg.addColorStop(1, '#3a3a3a');
      rCtx.fillStyle = rg;
      rCtx.beginPath();
      rCtx.arc(x, y, r, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.anisotropy = maxAnisotropy;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.wrapS = roughness.wrapT = THREE.RepeatWrapping;
  roughness.anisotropy = maxAnisotropy;

  return { bump, roughness };
}

function createGravyTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    grad.addColorStop(0, '#c65422');
    grad.addColorStop(0.65, '#9d3616');
    grad.addColorStop(1, '#5d1c0c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 95; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.random() * 210;
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(242, 148, 56, 0.36)' : 'rgba(130, 32, 12, 0.42)';
      ctx.beginPath();
      ctx.arc(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 6 + Math.random() * 18, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 52; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.random() * 170;
      ctx.fillStyle = '#3d6f32';
      ctx.beginPath();
      ctx.ellipse(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 8, 4, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#efd292';
    ctx.lineWidth = 3;
    for (let i = 0; i < 20; i++) {
      const cx = 256 + (Math.random() - 0.5) * 145;
      const cy = 256 + (Math.random() - 0.5) * 145;
      const ang = Math.random() * Math.PI;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(ang) * 16, cy - Math.sin(ang) * 16);
      ctx.lineTo(cx + Math.cos(ang) * 16, cy + Math.sin(ang) * 16);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createNaanTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#dfb986';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 44; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 82, 34, 0.4)' : 'rgba(65, 39, 18, 0.44)';
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * 256,
        Math.random() * 256,
        6 + Math.random() * 14,
        4 + Math.random() * 8,
        Math.random(),
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    for (let i = 0; i < 34; i++) {
      ctx.fillStyle = '#3f6e33';
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 5, 2.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 126);
    grad.addColorStop(0, 'rgba(0,0,0,0.68)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.32)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

function createChaiFoamTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
    grad.addColorStop(0, '#e39ea6');
    grad.addColorStop(1, '#c87b86');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 88;
      ctx.fillStyle = i % 3 === 0 ? '#7fb052' : '#527a30';
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 3 + Math.random() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 75;
      ctx.fillStyle = '#9c2d4a';
      ctx.beginPath();
      ctx.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 7, 4, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export default function PlatterScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const [useStaticFallback, setUseStaticFallback] = useState(false);
  const [lighting, setLighting] = useState<LightingPreset>('candlelight');
  const [cameraView, setCameraView] = useState<CameraPreset>('overview');
  const [drinkModel, setDrinkModel] = useState<DrinkModel>('chai');
  const [autoSpin, setAutoSpin] = useState(!prefersReduced);
  const [hudExpanded, setHudExpanded] = useState(true);

  const lightingRef = useRef<LightingPreset>(lighting);
  const autoSpinRef = useRef<boolean>(autoSpin);
  const drinkRef = useRef<DrinkModel>(drinkModel);
  const transitionActiveRef = useRef<boolean>(false);
  const activeCameraPresetRef = useRef<CameraPreset>('overview');
  const requestRenderRef = useRef<() => void>(() => {});
  const applyLightingRef = useRef<(preset: LightingPreset) => void>(() => {});
  const applyDrinkRef = useRef<(drink: DrinkModel) => void>(() => {});

  useEffect(() => {
    lightingRef.current = lighting;
    applyLightingRef.current(lighting);
    requestRenderRef.current();
  }, [lighting]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
    requestRenderRef.current();
  }, [autoSpin]);

  useEffect(() => {
    drinkRef.current = drinkModel;
    applyDrinkRef.current(drinkModel);
    requestRenderRef.current();
  }, [drinkModel]);

  useEffect(() => {
    if (useStaticFallback) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseStaticFallback(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1412);
    scene.fog = new THREE.FogExp2(0x1a1412, 0.045);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.85;
    controls.enablePan = false;
    controls.minDistance = 2.45;
    controls.maxDistance = 7.4;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI * 0.44;
    controls.update();

    // 3-point warm key + soft cool fill + warm copper rim light
    const hemiLight = new THREE.HemisphereLight(0x8fa0ba, 0x452819, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffcb8c, 3.1);
    keyLight.position.set(3.8, 4.2, 3.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 4.0;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xa6bad6, 0.72);
    fillLight.position.set(-4.0, 2.8, 3.6);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xe69554, 2.15);
    rimLight.position.set(-4.2, 2.9, -3.8);
    scene.add(rimLight);

    // Studio softboxes for realistic curved reflections on hammered copper (GPU only)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softKey = new THREE.RectAreaLight(0xffe1b8, 3.2, 3.8, 2.0);
      softKey.position.set(3.2, 3.4, 2.2);
      softKey.lookAt(-0.2, 0.4, 0.0);
      scene.add(softKey);

      const softRim = new THREE.RectAreaLight(0xe89958, 2.4, 3.2, 1.4);
      softRim.position.set(-3.0, 2.4, -2.6);
      softRim.lookAt(-0.3, 0.5, 0.0);
      scene.add(softRim);
    }

    // Shared procedural PBR textures & materials
    const woodTex = createWoodTexture(maxAnisotropy);
    const slateTex = createSlateTexture(maxAnisotropy);
    const hammered = createHammeredMaps(maxAnisotropy);
    const gravyTex = createGravyTexture(maxAnisotropy);
    const naanTex = createNaanTexture(maxAnisotropy);
    const shadowTex = createContactShadowTexture();
    const chaiFoamTex = createChaiFoamTexture(maxAnisotropy);

    const matTable = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.64,
      metalness: 0.05,
    });
    const matSlate = new THREE.MeshStandardMaterial({
      map: slateTex,
      bumpMap: slateTex,
      bumpScale: 0.014,
      roughness: 0.84,
      metalness: 0.08,
    });
    const matCopper = new THREE.MeshPhysicalMaterial({
      color: 0xcc7742,
      metalness: 0.94,
      roughness: 0.22,
      roughnessMap: hammered.roughness,
      bumpMap: hammered.bump,
      bumpScale: 0.03,
      clearcoat: 0.28,
      clearcoatRoughness: 0.35,
      envMapIntensity: 1.35,
    });
    const matBrass = new THREE.MeshPhysicalMaterial({
      color: 0xd9a857,
      metalness: 0.92,
      roughness: 0.2,
      anisotropy: 0.72,
      envMapIntensity: 1.25,
    });
    const matGravy = new THREE.MeshPhysicalMaterial({
      map: gravyTex,
      roughness: 0.2,
      metalness: 0.04,
      clearcoat: 0.72,
      clearcoatRoughness: 0.22,
    });
    const matNaan = new THREE.MeshStandardMaterial({
      map: naanTex,
      bumpMap: naanTex,
      bumpScale: 0.018,
      roughness: 0.88,
      metalness: 0.0,
    });
    const matKebab = new THREE.MeshStandardMaterial({
      color: 0x5c2f1b,
      roughness: 0.68,
      metalness: 0.04,
    });
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0xf4ede4,
      roughness: 0.06,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.9,
      ior: 1.52,
      thickness: 0.45,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 1.0,
      clearcoat: 1.0,
      depthWrite: false,
    });

    // Wide tabletop surface
    const tablePlane = new THREE.Mesh(new THREE.CircleGeometry(14, 64), matTable);
    tablePlane.rotation.x = -Math.PI / 2;
    tablePlane.position.y = 0;
    tablePlane.receiveShadow = true;
    scene.add(tablePlane);

    const platterGroup = new THREE.Group();
    scene.add(platterGroup);

    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.75,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.015;
    platterGroup.add(contactShadow);

    // Circular Speckled Slate Platter + Anisotropic Brass Rim
    const board = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.44, 0.14, 72), matSlate);
    board.position.y = 0.07;
    board.castShadow = true;
    board.receiveShadow = true;
    platterGroup.add(board);

    const brassRim = new THREE.Mesh(new THREE.TorusGeometry(2.36, 0.036, 18, 96), matBrass);
    brassRim.rotation.x = Math.PI / 2;
    brassRim.position.y = 0.14;
    platterGroup.add(brassRim);

    // Hammered Copper Karahi Handi (high-segment LatheGeometry)
    const handiGroup = new THREE.Group();
    handiGroup.position.set(-0.42, 0.14, 0.08);
    platterGroup.add(handiGroup);

    const handiProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.56, 0.01),
      new THREE.Vector2(0.9, 0.16),
      new THREE.Vector2(1.08, 0.44),
      new THREE.Vector2(1.15, 0.68),
      new THREE.Vector2(1.22, 0.75),
      new THREE.Vector2(1.19, 0.79),
      new THREE.Vector2(1.1, 0.77),
      new THREE.Vector2(1.02, 0.56),
      new THREE.Vector2(0.75, 0.18),
      new THREE.Vector2(0.0, 0.08),
    ];
    const handiGeo = new THREE.LatheGeometry(handiProfile, 72);
    handiGeo.computeVertexNormals();
    const handiMesh = new THREE.Mesh(handiGeo, matCopper);
    handiMesh.castShadow = true;
    handiMesh.receiveShadow = true;
    handiGroup.add(handiMesh);

    const gravyDisc = new THREE.Mesh(new THREE.CircleGeometry(1.04, 56), matGravy);
    gravyDisc.rotation.x = -Math.PI / 2;
    gravyDisc.position.y = 0.6;
    handiGroup.add(gravyDisc);

    const matMeat = new THREE.MeshPhysicalMaterial({
      color: 0x6f2d15,
      roughness: 0.36,
      metalness: 0.04,
      clearcoat: 0.4,
    });
    const meatPositions: [number, number, number, number][] = [
      [-0.32, 0.62, 0.12, 0.18],
      [0.24, 0.63, -0.22, 0.2],
      [0.08, 0.61, 0.34, 0.17],
      [-0.14, 0.62, -0.35, 0.16],
      [0.42, 0.61, 0.12, 0.14],
    ];
    meatPositions.forEach(([x, y, z, r]) => {
      const piece = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 2), matMeat);
      piece.position.set(x, y, z);
      piece.scale.set(1.25, 0.68, 0.95);
      piece.rotation.y = x * 3;
      piece.castShadow = true;
      handiGroup.add(piece);
    });

    const matChili = new THREE.MeshPhysicalMaterial({
      color: 0x3b6e24,
      roughness: 0.28,
      clearcoat: 0.55,
    });
    for (let i = 0; i < 2; i++) {
      const chili = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.36, 8, 16), matChili);
      chili.position.set(i === 0 ? -0.15 : 0.28, 0.66, i === 0 ? -0.05 : 0.2);
      chili.rotation.set(Math.PI / 2, 0.25, i === 0 ? 0.8 : -0.5);
      handiGroup.add(chili);
    }

    // Riveted brass handles mounted flush to handi wall
    [-1, 1].forEach((side) => {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.34), matBrass);
      bracket.position.set(side * 1.14, 0.64, 0);
      handiGroup.add(bracket);

      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.036, 14, 32, Math.PI), matBrass);
      handle.position.set(side * 1.16, 0.72, 0);
      handle.rotation.z = side === 1 ? -0.55 : 0.55;
      handle.rotation.x = 0.2;
      handle.castShadow = true;
      handiGroup.add(handle);
    });

    // Brass Plate with 3 Charcoal Seekh Kebabs
    const kebabGroup = new THREE.Group();
    kebabGroup.position.set(0.22, 0.14, 1.38);
    platterGroup.add(kebabGroup);

    const sidePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.66, 0.06, 48), matBrass);
    sidePlate.position.y = 0.03;
    sidePlate.castShadow = true;
    sidePlate.receiveShadow = true;
    kebabGroup.add(sidePlate);

    for (let i = -1; i <= 1; i++) {
      const skewer = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.74, 10, 20), matKebab);
      skewer.rotation.z = Math.PI / 2;
      skewer.rotation.y = 0.14;
      skewer.position.set(0, 0.125, i * 0.22);
      skewer.castShadow = true;
      kebabGroup.add(skewer);
    }

    const limeMat = new THREE.MeshStandardMaterial({ color: 0xa1bd45, roughness: 0.48 });
    const lime = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.08, 18, 1, false, 0, Math.PI),
      limeMat
    );
    lime.position.set(0.46, 0.1, 0.28);
    lime.rotation.set(0.3, 0.6, Math.PI / 2);
    kebabGroup.add(lime);

    // Blistered Garlic Naan Stack
    const naanGroup = new THREE.Group();
    naanGroup.position.set(-1.32, 0.14, -1.02);
    platterGroup.add(naanGroup);

    for (let i = 0; i < 2; i++) {
      const naan = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.56, 0.055, 32), matNaan);
      naan.scale.set(1.22, 1, 0.88);
      naan.position.set(i * 0.12, 0.055 + i * 0.065, i * 0.14);
      naan.rotation.set(i * 0.08, i * 0.45, -i * 0.06);
      naan.castShadow = true;
      naan.receiveShadow = true;
      naanGroup.add(naan);
    }

    // Switchable Beverage Model (Sculpted LatheGeometry Kashmiri Chai vs Iced Cold Brew)
    const drinkAnchor = new THREE.Group();
    drinkAnchor.position.set(1.48, 0.14, 0.08);
    platterGroup.add(drinkAnchor);

    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.46, 0.045, 48), matBrass);
    saucer.position.y = 0.0225;
    saucer.castShadow = true;
    saucer.receiveShadow = true;
    drinkAnchor.add(saucer);

    const chaiGroup = new THREE.Group();
    drinkAnchor.add(chaiGroup);
    const cupProfile = [
      new THREE.Vector2(0.0, 0.045),
      new THREE.Vector2(0.24, 0.045),
      new THREE.Vector2(0.31, 0.18),
      new THREE.Vector2(0.39, 0.45),
      new THREE.Vector2(0.41, 0.68),
      new THREE.Vector2(0.375, 0.69),
      new THREE.Vector2(0.34, 0.45),
      new THREE.Vector2(0.22, 0.12),
      new THREE.Vector2(0.0, 0.12),
    ];
    const cupGeo = new THREE.LatheGeometry(cupProfile, 48);
    cupGeo.computeVertexNormals();
    const cupMatClay = new THREE.MeshStandardMaterial({
      color: 0x7b3c29,
      roughness: 0.72,
      metalness: 0.06,
    });
    const cupBody = new THREE.Mesh(cupGeo, cupMatClay);
    cupBody.castShadow = true;
    chaiGroup.add(cupBody);

    const cupRim = new THREE.Mesh(new THREE.CylinderGeometry(0.422, 0.405, 0.14, 48, 1, true), matCopper);
    cupRim.position.y = 0.63;
    chaiGroup.add(cupRim);

    const cupHandle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.026, 12, 24, Math.PI * 1.2), matBrass);
    cupHandle.position.set(0.39, 0.44, 0);
    cupHandle.rotation.z = -Math.PI * 0.55;
    chaiGroup.add(cupHandle);

    const chaiTop = new THREE.Mesh(
      new THREE.CircleGeometry(0.382, 40),
      new THREE.MeshStandardMaterial({ map: chaiFoamTex, roughness: 0.38 })
    );
    chaiTop.rotation.x = -Math.PI / 2;
    chaiTop.position.y = 0.655;
    chaiGroup.add(chaiTop);

    const cinnamonStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.42, 14),
      new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.85 })
    );
    cinnamonStick.position.set(0.16, 0.76, -0.08);
    cinnamonStick.rotation.set(0.25, 0.2, -0.45);
    chaiGroup.add(cinnamonStick);

    // Tall Iced Cardamom Cold Brew Glass
    const coldBrewGroup = new THREE.Group();
    coldBrewGroup.visible = false;
    drinkAnchor.add(coldBrewGroup);

    const liquidDark = new THREE.Mesh(
      new THREE.CylinderGeometry(0.31, 0.27, 0.84, 32),
      new THREE.MeshPhysicalMaterial({ color: 0x24130b, roughness: 0.12, clearcoat: 0.7 })
    );
    liquidDark.position.y = 0.46;
    coldBrewGroup.add(liquidDark);

    const creamSwirl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.312, 0.305, 0.32, 32),
      new THREE.MeshStandardMaterial({ color: 0xe8d5bf, roughness: 0.22 })
    );
    creamSwirl.position.y = 0.98;
    coldBrewGroup.add(creamSwirl);

    const glassOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.3, 1.26, 36, 1, false), matGlass);
    glassOuter.position.y = 0.67;
    glassOuter.renderOrder = 2;
    coldBrewGroup.add(glassOuter);

    const iceMat = new THREE.MeshPhysicalMaterial({
      color: 0xeff4f8,
      roughness: 0.1,
      transparent: true,
      opacity: 0.7,
      clearcoat: 1.0,
    });
    for (let i = 0; i < 3; i++) {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), iceMat);
      cube.position.set((i - 1) * 0.12, 1.16 + (i % 2) * 0.05, i === 1 ? 0.08 : -0.06);
      cube.rotation.set(i * 0.4, i * 0.8, 0.2);
      coldBrewGroup.add(cube);
    }

    const starAnise = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.03, 8),
      new THREE.MeshStandardMaterial({ color: 0x472311, roughness: 0.82 })
    );
    starAnise.position.set(-0.08, 1.26, 0.08);
    starAnise.rotation.x = 0.25;
    coldBrewGroup.add(starAnise);

    // Subtle rising steam particles above handi
    const steamCount = 12;
    const steamGeo = new THREE.SphereGeometry(0.11, 8, 8);
    const steamMat = new THREE.MeshBasicMaterial({
      color: 0xf4ede4,
      transparent: true,
      opacity: 0.065,
      depthWrite: false,
    });
    const steamGroup = new THREE.Group();
    steamGroup.position.set(-0.42, 0.85, 0.08);
    const steamData: { mesh: THREE.Mesh; phase: number; radius: number }[] = [];
    for (let i = 0; i < steamCount; i++) {
      const puff = new THREE.Mesh(steamGeo, steamMat);
      const phase = i / steamCount;
      steamData.push({ mesh: puff, phase, radius: 0.18 + (i % 3) * 0.14 });
      steamGroup.add(puff);
    }
    platterGroup.add(steamGroup);

    const applyLighting = (preset: LightingPreset) => {
      const cfg = LIGHTING_PRESETS[preset];
      scene.background = new THREE.Color(cfg.bg);
      scene.fog = new THREE.FogExp2(cfg.fog, 0.045);
      keyLight.color.setHex(cfg.keyColor);
      keyLight.intensity = cfg.keyIntensity;
      keyLight.position.set(...cfg.keyPos);
      fillLight.color.setHex(cfg.fillColor);
      fillLight.intensity = cfg.fillIntensity;
      hemiLight.color.setHex(cfg.hemiSky);
      hemiLight.groundColor.setHex(cfg.hemiGround);
      hemiLight.intensity = cfg.hemiIntensity;
      rimLight.color.setHex(cfg.rimColor);
      rimLight.intensity = cfg.rimIntensity;
      renderer.toneMappingExposure = cfg.exposure;
    };
    applyLightingRef.current = applyLighting;
    applyLighting(lightingRef.current);

    const applyDrink = (drink: DrinkModel) => {
      chaiGroup.visible = drink === 'chai';
      coldBrewGroup.visible = drink === 'coldbrew';
    };
    applyDrinkRef.current = applyDrink;
    applyDrink(drinkRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    let elapsedSteam = 0;
    const renderFrame = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsedSteam += dt;

      if (autoSpinRef.current && !isSoftwareGl) {
        platterGroup.rotation.y += dt * 0.14;
      }

      for (let i = 0; i < steamData.length; i++) {
        const s = steamData[i];
        const t = (s.phase + elapsedSteam * 0.22) % 1;
        s.mesh.position.set(
          Math.cos(t * 5 + i) * s.radius,
          t * 1.15,
          Math.sin(t * 4 + i) * s.radius * 0.8
        );
        s.mesh.scale.setScalar(0.65 + t * 1.3);
      }

      if (transitionActiveRef.current) {
        const preset = CAMERA_PRESETS[activeCameraPresetRef.current];
        _targetCamPos.set(...preset.pos);
        _targetLookAt.set(...preset.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5.2, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 5.2, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 5.2, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 5.2, dt);

        if (
          camera.position.distanceTo(_targetCamPos) < 0.04 &&
          controls.target.distanceTo(_targetLookAt) < 0.04
        ) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const shouldContinue = (autoSpinRef.current || transitionActiveRef.current) && !isSoftwareGl;
      if (shouldContinue) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    let renderBusy = false;
    let renderDirty = false;
    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        if (disposed) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        if (transitionActiveRef.current) {
          const preset = CAMERA_PRESETS[activeCameraPresetRef.current];
          _targetCamPos.set(...preset.pos);
          _targetLookAt.set(...preset.target);
          camera.position.copy(_targetCamPos);
          controls.target.copy(_targetLookAt);
          transitionActiveRef.current = false;
        }
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty) {
            requestRender();
          } else if (autoSpinRef.current && !isSoftwareGl) {
            frameId = requestAnimationFrame(renderFrame);
          }
        };
        if (isSoftwareGl && dt >= 0) afterDraw(done);
        else done();
      });
    };
    requestRenderRef.current = requestRender;

    const onControlStart = () => {
      transitionActiveRef.current = false;
    };
    const onControlChange = () => {
      if (isSoftwareGl || !autoSpinRef.current) requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(100, entry.contentRect.width);
      const h = Math.max(100, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    if (isSoftwareGl) {
      requestRender();
    } else {
      frameId = requestAnimationFrame(renderFrame);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      woodTex.dispose();
      slateTex.dispose();
      hammered.bump.dispose();
      hammered.roughness.dispose();
      gravyTex.dispose();
      naanTex.dispose();
      shadowTex.dispose();
      chaiFoamTex.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [useStaticFallback]);

  const selectCamera = (preset: CameraPreset) => {
    setCameraView(preset);
    activeCameraPresetRef.current = preset;
    transitionActiveRef.current = true;
    requestRenderRef.current();
  };

  if (useStaticFallback) {
    return (
      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#261d19] shadow-2xl">
        <SafeImage
          src={BRAND_IMAGES.heroFeast}
          alt="Static photograph of Dastarkhwan & Co. hammered copper karahi, seekh kebabs, garlic naan, and biryani"
          containerClassName="w-full h-full"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#1a1412]/90 via-[#1a1412]/45 to-transparent flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-[#f4ede4]">
            Viewing high-resolution studio photo fallback
          </span>
          <button
            type="button"
            onClick={() => setUseStaticFallback(false)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c] transition-colors cursor-pointer"
          >
            <Box className="w-3.5 h-3.5" />
            <span>Switch to Interactive 3D</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] lg:h-[560px] rounded-2xl bg-[#1a1412] shadow-[0_26px_64px_-24px_rgba(0,0,0,0.8)] overflow-hidden select-none">
      {/* Isolated WebGL canvas mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D platter displaying hammered copper Mutton Karahi, Seekh Kebabs, Garlic Naan, and beverage. Drag to rotate, scroll to zoom."
      />

      {/* Minimal top-left hint (no clutter, no pulsing dot) */}
      <div className="pointer-events-none absolute top-4 left-4 rounded-lg bg-[#261d19]/92 px-3.5 py-2 text-xs text-[#d6c5b3]">
        Interactive 3D Table · Drag to rotate · Scroll to zoom
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(920px,calc(100%-24px))] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setHudExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-[11px] font-medium tracking-wide bg-[#261d19]/95 text-[#d6c5b3] hover:text-[#f4ede4] transition-colors cursor-pointer"
          aria-expanded={hudExpanded}
        >
          {hudExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          <span>{hudExpanded ? 'Hide Controls' : 'Show Controls'}</span>
        </button>

        {hudExpanded && (
          <div className="w-full rounded-xl rounded-t-none bg-[#261d19]/95 px-4 py-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 text-xs shadow-2xl">
            {/* Camera presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[#a49282] mr-1">View</span>
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectCamera(key)}
                  className={[
                    'px-2.5 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap',
                    cameraView === key
                      ? 'bg-[#c87d4b] text-[#1a1412] font-semibold'
                      : 'bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4]',
                  ].join(' ')}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              ))}
            </div>

            {/* Lighting presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[#a49282] mr-1">Light</span>
              {(Object.keys(LIGHTING_PRESETS) as LightingPreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLighting(key)}
                  className={[
                    'px-2.5 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap',
                    lighting === key
                      ? 'bg-[#e0a458] text-[#1a1412] font-semibold'
                      : 'bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4]',
                  ].join(' ')}
                >
                  {LIGHTING_PRESETS[key].label}
                </button>
              ))}
            </div>

            {/* Drink toggle & utilities */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDrinkModel((d) => (d === 'chai' ? 'coldbrew' : 'chai'))}
                className="px-2.5 py-1.5 rounded-md bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4] transition-colors cursor-pointer whitespace-nowrap"
              >
                Cup: {drinkModel === 'chai' ? 'Kashmiri Chai' : 'Cold Brew'}
              </button>
              <button
                type="button"
                onClick={() => setAutoSpin((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{autoSpin ? 'Pause Spin' : 'Auto Spin'}</span>
              </button>
              <button
                type="button"
                onClick={() => setUseStaticFallback(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ImageIcon className="w-3 h-3" />
                <span>Photo View</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
