import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * Interactive softly-shaded 3D stylized character of Nithin KS that blends naturally
 * into the sunlit Lauterbrunnen alpine valley background (smooth rounded edges,
 * warm sky/meadow bounce lighting, subtle gradient textures, zero harsh jagged pixelation).
 */
export function VoxelHero() {
  const walkerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const walkZoneRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState("hi! i'm nithin");
  const [showBubble, setShowBubble] = useState(true);

  useEffect(() => {
    const walker = walkerRef.current;
    const container = canvasHostRef.current;
    const marker = markerRef.current;
    const walkZone = walkZoneRef.current;
    if (!walker || !container || !walkZone) return;

    const heroSection = walker.closest('.alpine-hero') as HTMLElement | null;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = 220;
    const height = 250;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Slightly pulled-back camera so Nithin harmonizes in scale with the wooden bridge & chalets
    const camera = new THREE.PerspectiveCamera(33, width / height, 0.1, 40);
    camera.position.set(0, 2.52, 10.7);
    camera.lookAt(0, 2.38, 0);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();

    // Compute exact pixel height of Nithin's sneaker soles (world y=0) and eyes (y=3.04) from canvas bottom
    const soleNdc = new THREE.Vector3(0, 0, 0).project(camera);
    const soleOffsetFromBottomPx = ((soleNdc.y + 1) * 0.5) * height;
    const eyeNdc = new THREE.Vector3(0, 3.04, 0).project(camera);
    const headOffsetFromBottomPx = ((eyeNdc.y + 1) * 0.5) * height;

    // Warm sunlit alpine lighting + emerald meadow bounce light matching hero-valley.jpg
    scene.add(new THREE.HemisphereLight(0xd9f1ff, 0x62ab48, 1.32));
    const sun = new THREE.DirectionalLight(0xfff0c8, 1.5);
    sun.position.set(6, 11, 7);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9bd2ff, 0.62);
    fill.position.set(-6, 4, 5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xfff8e6, 0.42);
    rim.position.set(0, 4, -6);
    scene.add(rim);

    const disposables: { dispose: () => void }[] = [];

    // Soft painted vertical-gradient texture helper so surfaces feel sunlit & organic, not flat plastic
    const makeSoftTexture = (topHex: string, botHex: string) => {
      const c = document.createElement('canvas');
      c.width = 32;
      c.height = 32;
      const ctx = c.getContext('2d')!;
      const g = ctx.createLinearGradient(0, 0, 0, 32);
      g.addColorStop(0, topHex);
      g.addColorStop(1, botHex);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 32, 32);
      // Very subtle soft grain for painterly harmony with the alpine valley
      for (let i = 0; i < 48; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.035)';
        ctx.fillRect(Math.random() * 32, Math.random() * 32, 2, 2);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      disposables.push(tex);
      return tex;
    };

    const matCache = new Map<string, THREE.MeshStandardMaterial>();
    const getMat = (color: number, botColor?: number, roughness = 0.86, metalness = 0.02) => {
      const key = `${color}_${botColor ?? ''}_${roughness}_${metalness}`;
      let m = matCache.get(key);
      if (!m) {
        if (botColor !== undefined) {
          const topHex = `#${color.toString(16).padStart(6, '0')}`;
          const botHex = `#${botColor.toString(16).padStart(6, '0')}`;
          m = new THREE.MeshStandardMaterial({
            map: makeSoftTexture(topHex, botHex),
            roughness,
            metalness,
          });
        } else {
          m = new THREE.MeshStandardMaterial({ color, roughness, metalness });
        }
        matCache.set(key, m);
        disposables.push(m);
      }
      return m;
    };

    // Smooth chamfered rounded-box geometry for every body part (eliminates harsh raw cube edges!)
    const roundedGeoCache = new Map<string, RoundedBoxGeometry>();
    const addPart = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      sx: number,
      sy: number,
      sz: number,
      radiusRatio = 0.14
    ) => {
      const r = Math.min(sx, sy, sz) * radiusRatio;
      const gKey = `${sx.toFixed(2)}_${sy.toFixed(2)}_${sz.toFixed(2)}_${r.toFixed(3)}`;
      let geo = roundedGeoCache.get(gKey);
      if (!geo) {
        geo = new RoundedBoxGeometry(sx, sy, sz, 2, r);
        roundedGeoCache.set(gKey, geo);
        disposables.push(geo);
      }
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };

    const world = new THREE.Group();
    scene.add(world);

    // Warm soft green-tinted contact shadow matching the sunlit alpine turf & wooden bridge
    const shadowGeo = new THREE.CircleGeometry(1.02, 28);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x203b1c,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.02, 0);
    shadow.scale.set(1.04, 0.56, 1);
    scene.add(shadow);
    disposables.push(shadowGeo, shadowMat);

    // Harmonized sunlit daylight palette matched to hero-valley.jpg
    const skinMat = getMat(0xe0a980, 0xc78d64, 0.84);
    const noseMat = getMat(0xc98f66, 0xb87e57, 0.86);
    const hairMat = getMat(0x2e2521, 0x1e1815, 0.92);
    const hairHiMat = getMat(0x473830, 0x2e241f, 0.9);
    const navyMat = getMat(0x2b3f63, 0x1c2a44, 0.82);
    const navyDarkMat = getMat(0x1f2f4a, 0x152035, 0.84);
    const shirtMat = getMat(0xf8f6f0, 0xe2dfd7, 0.86);
    const pantsMat = getMat(0x364457, 0x26303f, 0.88);
    const shoeMat = getMat(0x232933, 0x171b22, 0.72);
    const glassesFrameMat = getMat(0x252c36, undefined, 0.45, 0.35);
    const silverMat = getMat(0xdce2ea, undefined, 0.3, 0.65);
    const cheekMat = new THREE.MeshBasicMaterial({
      color: 0xe68a73,
      transparent: true,
      opacity: 0.22,
    });
    const eyeMat = getMat(0x151921, undefined, 0.35);
    const lipMat = getMat(0xa86452, undefined, 0.8);
    disposables.push(cheekMat);

    // ---------- Stylized 3D Nithin KS ----------
    const char = new THREE.Group();
    char.position.y = 0;
    world.add(char);

    // Articulated Left Leg (pivoted at hip y = 1.12)
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.32, 1.12, 0);
    addPart(leftLeg, 0, -0.46, 0, pantsMat, 0.48, 0.96, 0.52, 0.16);
    addPart(leftLeg, 0, -0.97, 0.11, shoeMat, 0.5, 0.27, 0.7, 0.2);
    addPart(leftLeg, 0, -1.08, 0.11, shirtMat, 0.52, 0.08, 0.72, 0.22);
    char.add(leftLeg);

    // Articulated Right Leg (pivoted at hip y = 1.12)
    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.32, 1.12, 0);
    addPart(rightLeg, 0, -0.46, 0, pantsMat, 0.48, 0.96, 0.52, 0.16);
    addPart(rightLeg, 0, -0.97, 0.11, shoeMat, 0.5, 0.27, 0.7, 0.2);
    addPart(rightLeg, 0, -1.08, 0.11, shirtMat, 0.52, 0.08, 0.72, 0.22);
    char.add(rightLeg);

    // Torso: tailored sunlit navy blazer + white shirt + lapels + silver chain
    addPart(char, 0, 1.66, 0, navyMat, 1.24, 1.12, 0.64, 0.14);
    addPart(char, 0, 1.72, 0.29, shirtMat, 0.44, 0.94, 0.1, 0.18);
    addPart(char, -0.32, 1.84, 0.32, navyDarkMat, 0.26, 0.68, 0.09, 0.18);
    addPart(char, 0.32, 1.84, 0.32, navyDarkMat, 0.26, 0.68, 0.09, 0.18);
    addPart(char, -0.17, 2.16, 0.33, shirtMat, 0.17, 0.12, 0.09, 0.22);
    addPart(char, 0.17, 2.16, 0.33, shirtMat, 0.17, 0.12, 0.09, 0.22);
    addPart(char, 0, 2.02, 0.36, silverMat, 0.24, 0.06, 0.05, 0.3);

    // Left arm
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.79, 2.1, 0);
    addPart(leftArm, 0, -0.44, 0, navyMat, 0.35, 0.9, 0.4, 0.2);
    addPart(leftArm, 0, -0.95, 0, skinMat, 0.29, 0.25, 0.3, 0.28);
    char.add(leftArm);

    // Right arm
    const rightArm = new THREE.Group();
    rightArm.position.set(0.79, 2.1, 0);
    addPart(rightArm, 0, -0.44, 0, navyMat, 0.35, 0.9, 0.4, 0.2);
    addPart(rightArm, 0, -0.95, 0, skinMat, 0.29, 0.25, 0.3, 0.28);
    char.add(rightArm);

    // Neck
    addPart(char, 0, 2.3, 0, skinMat, 0.46, 0.24, 0.42, 0.24);

    // Head group
    const head = new THREE.Group();
    head.position.set(0, 2.42, 0);
    char.add(head);

    // Smooth softly rounded face
    addPart(head, 0, 0.56, 0, skinMat, 1.3, 1.16, 1.14, 0.18);
    addPart(head, -0.69, 0.52, -0.02, skinMat, 0.16, 0.3, 0.22, 0.32);
    addPart(head, 0.69, 0.52, -0.02, skinMat, 0.16, 0.3, 0.22, 0.32);

    // Soft warm cheek accents
    addPart(head, -0.42, 0.42, 0.56, cheekMat, 0.18, 0.1, 0.04, 0.4);
    addPart(head, 0.42, 0.42, 0.56, cheekMat, 0.18, 0.1, 0.04, 0.4);

    // Neat beard & mustache
    addPart(head, 0, 0.14, 0.4, hairMat, 1.26, 0.28, 0.42, 0.22);
    addPart(head, -0.56, 0.35, 0.34, hairMat, 0.18, 0.34, 0.48, 0.24);
    addPart(head, 0.56, 0.35, 0.34, hairMat, 0.18, 0.34, 0.48, 0.24);
    addPart(head, 0, 0.32, 0.56, hairMat, 0.52, 0.12, 0.09, 0.26);
    addPart(head, 0, 0.2, 0.58, lipMat, 0.32, 0.08, 0.07, 0.32);

    // Blinking eyes behind glasses
    const eyeLeft = addPart(head, -0.31, 0.62, 0.56, eyeMat, 0.14, 0.16, 0.06, 0.3);
    const eyeRight = addPart(head, 0.31, 0.62, 0.56, eyeMat, 0.14, 0.16, 0.06, 0.3);

    addPart(head, -0.31, 0.84, 0.56, hairMat, 0.34, 0.08, 0.06, 0.32);
    addPart(head, 0.31, 0.84, 0.56, hairMat, 0.34, 0.08, 0.06, 0.32);
    addPart(head, 0, 0.48, 0.59, noseMat, 0.16, 0.2, 0.14, 0.32);

    // Signature Aviator Glasses with soft alpine-sky reflective lenses
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x76c4ff,
      transparent: true,
      opacity: 0.42,
      roughness: 0.14,
      metalness: 0.35,
    });
    disposables.push(lensMat);
    addPart(head, -0.31, 0.62, 0.63, lensMat, 0.41, 0.33, 0.04, 0.2);
    addPart(head, 0.31, 0.62, 0.63, lensMat, 0.41, 0.33, 0.04, 0.2);

    addPart(head, 0, 0.78, 0.65, glassesFrameMat, 1.16, 0.055, 0.055, 0.3);
    addPart(head, 0, 0.68, 0.65, glassesFrameMat, 0.26, 0.045, 0.055, 0.3);
    addPart(head, -0.31, 0.45, 0.65, glassesFrameMat, 0.45, 0.045, 0.055, 0.3);
    addPart(head, 0.31, 0.45, 0.65, glassesFrameMat, 0.45, 0.045, 0.055, 0.3);
    addPart(head, -0.53, 0.62, 0.65, glassesFrameMat, 0.055, 0.36, 0.055, 0.3);
    addPart(head, -0.1, 0.62, 0.65, glassesFrameMat, 0.055, 0.36, 0.055, 0.3);
    addPart(head, 0.1, 0.62, 0.65, glassesFrameMat, 0.055, 0.36, 0.055, 0.3);
    addPart(head, 0.53, 0.62, 0.65, glassesFrameMat, 0.055, 0.36, 0.055, 0.3);
    addPart(head, -0.66, 0.66, 0.31, glassesFrameMat, 0.055, 0.055, 0.66, 0.3);
    addPart(head, 0.66, 0.66, 0.31, glassesFrameMat, 0.055, 0.055, 0.66, 0.3);

    // Soft sculpted curly hair crown
    addPart(head, 0, 1.22, -0.02, hairMat, 1.44, 0.36, 1.28, 0.28);
    addPart(head, 0, 1.4, 0.04, hairHiMat, 1.1, 0.28, 1.04, 0.34);
    addPart(head, -0.44, 1.38, -0.08, hairMat, 0.54, 0.3, 0.72, 0.36);
    addPart(head, 0.42, 1.36, 0.12, hairHiMat, 0.56, 0.3, 0.76, 0.36);
    addPart(head, -0.25, 1.08, 0.54, hairMat, 0.42, 0.24, 0.28, 0.36);
    addPart(head, 0.24, 1.06, 0.54, hairHiMat, 0.44, 0.26, 0.28, 0.36);
    addPart(head, 0.56, 1.0, 0.34, hairMat, 0.36, 0.36, 0.42, 0.34);
    addPart(head, 0, 0.78, -0.56, hairMat, 1.4, 0.94, 0.34, 0.26);
    addPart(head, -0.68, 0.9, -0.08, hairMat, 0.26, 0.7, 1.04, 0.28);
    addPart(head, 0.68, 0.9, -0.08, hairMat, 0.26, 0.7, 1.04, 0.28);
    addPart(head, -0.14, 1.54, 0.2, hairMat, 0.38, 0.2, 0.38, 0.4);
    addPart(head, 0.26, 1.52, -0.16, hairHiMat, 0.36, 0.2, 0.36, 0.4);

    // Celebratory sparkles on click-jump
    const sparkleGeo = new RoundedBoxGeometry(0.18, 0.18, 0.18, 1, 0.04);
    disposables.push(sparkleGeo);
    const sparkles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
    const spawnSparkles = () => {
      const cols = [0xffd166, 0x70d6ff, 0xff70a6, 0xa9e5bb, 0xffffff];
      for (let i = 0; i < 12; i++) {
        const m = new THREE.Mesh(sparkleGeo, getMat(cols[i % cols.length], undefined, 0.5));
        m.position.set(
          (Math.random() - 0.5) * 1.3,
          1.8 + Math.random() * 1.7,
          (Math.random() - 0.5) * 0.8
        );
        world.add(m);
        sparkles.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 3.2,
            2.2 + Math.random() * 2.4,
            (Math.random() - 0.5) * 1.8
          ),
          life: 1.0,
        });
      }
    };

    // Walking, jumping & brief wave state (NO autonomous roaming)
    const getStageW = () => walker.parentElement?.clientWidth || window.innerWidth;
    const clampX = (px: number) => {
      const maxX = Math.max(0, getStageW() - width);
      return Math.max(0, Math.min(maxX, px));
    };

    let currentPx = clampX(getStageW() * 0.24);
    let targetPx = currentPx;
    let dir = 1;
    let walkPhase = 0;
    let yaw = 0;
    let jumpVel = 0;
    let jumpY = 0;
    let waveTimer = 0;
    let pointerX = 0;
    let pointerY = 0;
    let hasPointer = false;
    let bubbleTimer: number | null = null;
    const bubbles = ["hi! i'm nithin", 'building rag & agents', 'ai & ds builder'];
    let bubbleIdx = 0;

    const showMessage = (msg: string, duration = 2200) => {
      setBubble(msg);
      setShowBubble(true);
      if (bubbleTimer) window.clearTimeout(bubbleTimer);
      if (duration > 0) {
        bubbleTimer = window.setTimeout(() => setShowBubble(false), duration);
      }
    };

    bubbleTimer = window.setTimeout(() => setShowBubble(false), 3800);

    // Exact grass & wooden bridge deck height above the hero bottom edge (in px)
    const getDeckHeightPx = (centerX: number) => {
      const heroRect = heroSection?.getBoundingClientRect();
      const stageW = getStageW();
      const heroH = heroRect?.height || window.innerHeight;
      const coverScale = Math.max(stageW / 1344, heroH / 756);
      const offsetX = (stageW - 1344 * coverScale) / 2;
      const bridgeStart = offsetX + 520 * coverScale;
      const bridgeEnd = offsetX + 805 * coverScale;
      let yImg = 728;
      if (centerX > bridgeStart && centerX < bridgeEnd) {
        const u = (centerX - bridgeStart) / (bridgeEnd - bridgeStart);
        yImg = 728 - 4 * u * (1 - u) * 16;
      }
      return (756 - yImg) * coverScale;
    };

    const onHeroClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest('.hero-card') ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.voxel-walker')
      ) {
        return;
      }

      const stage = walker.parentElement;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const clickedCenterX = e.clientX - rect.left;
      targetPx = clampX(clickedCenterX - width / 2);

      if (prefersReducedMotion) {
        currentPx = targetPx;
        return;
      }

      if (Math.abs(targetPx - currentPx) > 4) {
        dir = targetPx >= currentPx ? 1 : -1;
        setShowBubble(false);
        if (marker) {
          const targetCenter = targetPx + width / 2;
          marker.style.left = `${Math.round(targetCenter)}px`;
          marker.style.bottom = `${Math.round(getDeckHeightPx(targetCenter) - 5)}px`;
          marker.classList.add('is-active');
        }
      }
    };

    const onWalkerClick = (e: MouseEvent) => {
      e.stopPropagation();
      if (jumpY < 0.05) {
        jumpVel = 6.2;
        waveTimer = 1.6;
        spawnSparkles();
        showMessage('woohoo!', 1400);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      hasPointer = true;
    };

    const onPointerLeave = () => {
      hasPointer = false;
    };

    const onResize = () => {
      currentPx = clampX(currentPx);
      targetPx = clampX(targetPx);
    };

    walkZone.addEventListener('click', onHeroClick);
    walker.addEventListener('click', onWalkerClick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let last = performance.now();
    const start = last;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) * 0.001));
      last = now;
      const t = (now - start) * 0.001;

      const dist = targetPx - currentPx;
      const isWalking = !prefersReducedMotion && Math.abs(dist) > 2;

      if (isWalking) {
        const speed = 175;
        const step = Math.sign(dist) * Math.min(Math.abs(dist), speed * dt);
        currentPx += step;
        dir = Math.sign(dist);
        walkPhase += dt * 7.8;
        waveTimer = 0;
        if (Math.abs(targetPx - currentPx) <= 2) {
          currentPx = targetPx;
          marker?.classList.remove('is-active');
          bubbleIdx = (bubbleIdx + 1) % bubbles.length;
          showMessage(bubbles[bubbleIdx], 2600);
        }
      } else {
        currentPx = targetPx;
      }

      const charCenterX = currentPx + width / 2;
      const deckHeightPx = getDeckHeightPx(charCenterX);
      const walkerYOffset = deckHeightPx - soleOffsetFromBottomPx;
      walker.style.transform = `translate3d(${Math.round(currentPx)}px, ${-Math.round(walkerYOffset)}px, 0)`;

      // Crisp 90° side profile while walking, smoothly facing front when stopped
      const targetYaw = isWalking ? dir * (Math.PI * 0.5) : 0;
      yaw += (targetYaw - yaw) * (1 - Math.exp(-11 * dt));
      world.rotation.y = yaw;

      if (isWalking) {
        const swing = Math.sin(walkPhase);
        leftLeg.rotation.x = swing * 0.72;
        rightLeg.rotation.x = -swing * 0.72;
        leftArm.rotation.x = -swing * 0.68;
        rightArm.rotation.x = swing * 0.68;
        leftArm.rotation.z = -0.06;
        rightArm.rotation.z = 0.06;
      } else {
        const settle = 1 - Math.exp(-11 * dt);
        leftLeg.rotation.x *= 1 - settle;
        rightLeg.rotation.x *= 1 - settle;
        leftArm.rotation.x *= 1 - settle;
        rightArm.rotation.x *= 1 - settle;
        if (waveTimer > 0) {
          waveTimer = Math.max(0, waveTimer - dt);
          leftArm.rotation.z += (-0.08 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (2.4 + Math.sin(t * 9.0) * 0.32 - rightArm.rotation.z) * settle;
        } else {
          leftArm.rotation.z += (-0.04 + Math.sin(t * 2.1) * 0.025 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (0.04 - Math.sin(t * 2.1) * 0.025 - rightArm.rotation.z) * settle;
        }
      }

      // Expressive head tracking toward pointer when idle
      const headLerp = 1 - Math.exp(-11 * dt);
      if (!prefersReducedMotion && !isWalking && hasPointer) {
        const walkerRect = walker.getBoundingClientRect();
        const headScreenX = walkerRect.left + width / 2;
        const headScreenY = walkerRect.bottom - headOffsetFromBottomPx - jumpY * 39;
        const dx = pointerX - headScreenX;
        const dy = pointerY - headScreenY;
        const desiredYaw = Math.max(-0.78, Math.min(0.78, Math.atan2(dx, 240)));
        const desiredPitch = Math.max(-0.28, Math.min(0.28, Math.atan2(dy, 300)));
        head.rotation.y += (desiredYaw - head.rotation.y) * headLerp;
        head.rotation.x += (desiredPitch - head.rotation.x) * headLerp;
      } else if (isWalking) {
        head.rotation.y += (0 - head.rotation.y) * headLerp;
        head.rotation.x += (Math.sin(walkPhase * 2) * 0.03 - head.rotation.x) * headLerp;
      } else {
        head.rotation.y += (0 - head.rotation.y) * headLerp;
        head.rotation.x += (0 - head.rotation.x) * headLerp;
      }

      // Periodic blink
      const blinkCycle = t % 3.8;
      const eyeScaleY = blinkCycle > 3.62 ? 0.18 : 1.0;
      eyeLeft.scale.y = eyeScaleY;
      eyeRight.scale.y = eyeScaleY;

      // Jump physics + gentle stride hop & idle breathing
      if (jumpY > 0 || jumpVel !== 0) {
        jumpVel -= 18 * dt;
        jumpY += jumpVel * dt;
        if (jumpY <= 0) {
          jumpY = 0;
          jumpVel = 0;
        }
      }
      const strideBob = isWalking ? Math.abs(Math.sin(walkPhase)) * 0.1 : Math.sin(t * 2.2) * 0.02;
      char.position.y = jumpY + strideBob;

      const shadowScale = Math.max(0.55, 1.04 - char.position.y * 0.14);
      shadow.scale.set(shadowScale, shadowScale * 0.56, 1);
      shadowMat.opacity = Math.max(0.12, 0.28 - char.position.y * 0.05);

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life -= dt * 1.15;
        sp.vel.y -= 6.5 * dt;
        sp.mesh.position.addScaledVector(sp.vel, dt);
        sp.mesh.rotation.x += dt * 5;
        sp.mesh.rotation.y += dt * 4;
        sp.mesh.scale.setScalar(Math.max(0.001, sp.life));
        if (sp.life <= 0) {
          world.remove(sp.mesh);
          sparkles.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      walkZone.removeEventListener('click', onHeroClick);
      walker.removeEventListener('click', onWalkerClick);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      if (bubbleTimer) window.clearTimeout(bubbleTimer);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div
        ref={walkZoneRef}
        className="voxel-walk-zone"
        aria-label="Click along this meadow path to walk Nithin here"
      />
      <div ref={markerRef} className="voxel-target-marker" aria-hidden="true" />
      <div
        ref={walkerRef}
        className="voxel-walker"
        role="button"
        tabIndex={0}
        aria-label="3D character of Nithin KS — click along the meadow path to walk there, or click the character to jump"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            walkerRef.current?.click();
          }
        }}
      >
        <div className={`voxel-bubble ${showBubble ? 'is-visible' : ''}`}>
          {bubble}
        </div>
        <div ref={canvasHostRef} className="voxel-walker-canvas" />
      </div>
    </>
  );
}
