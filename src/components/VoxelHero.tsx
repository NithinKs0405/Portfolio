import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Voxel likeness of Nithin KS standing on the alpine meadow.
 * Click anywhere in the hero background to make him walk straight to that spot,
 * or click directly on him to make him jump with voxel sparkles!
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
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 2.45, 9.5);
    camera.lookAt(0, 2.38, 0);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();

    // Compute exact pixel height of Nithin's sneaker soles (world y=0) and eyes (y=3.04) from canvas bottom
    const soleNdc = new THREE.Vector3(0, 0, 0).project(camera);
    const soleOffsetFromBottomPx = ((soleNdc.y + 1) * 0.5) * height;
    const eyeNdc = new THREE.Vector3(0, 3.04, 0).project(camera);
    const headOffsetFromBottomPx = ((eyeNdc.y + 1) * 0.5) * height;

    // Bright alpine daylight 3-point lighting matching the Lauterbrunnen valley
    scene.add(new THREE.HemisphereLight(0xe6f6ff, 0x4f9a3e, 1.15));
    const sun = new THREE.DirectionalLight(0xfff8e1, 1.4);
    sun.position.set(5, 10, 7);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0x8ecae6, 0.55);
    fill.position.set(-5, 3, 4);
    scene.add(fill);

    const disposables: { dispose: () => void }[] = [];
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    disposables.push(boxGeo);

    const matCache = new Map<number, THREE.MeshLambertMaterial>();
    const getMat = (color: number) => {
      let m = matCache.get(color);
      if (!m) {
        m = new THREE.MeshLambertMaterial({ color });
        matCache.set(color, m);
        disposables.push(m);
      }
      return m;
    };

    const addVoxel = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      color: number,
      sx = 1,
      sy = 1,
      sz = 1
    ) => {
      const mesh = new THREE.Mesh(boxGeo, getMat(color));
      mesh.position.set(x, y, z);
      mesh.scale.set(sx, sy, sz);
      parent.add(mesh);
      return mesh;
    };

    const world = new THREE.Group();
    scene.add(world);

    // Soft elliptical ground contact shadow on the meadow turf
    const shadowGeo = new THREE.CircleGeometry(1.05, 24);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x1a3816,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.02, 0);
    shadow.scale.set(1.05, 0.62, 1);
    scene.add(shadow);
    disposables.push(shadowGeo, shadowMat);

    // ---------- Nithin KS 3D Voxel Character ----------
    const char = new THREE.Group();
    char.position.y = 0;
    world.add(char);

    const skin = 0xc99268;
    const hair = 0x1e1a18;
    const hairHi = 0x332b26;
    const navy = 0x1e2b45;
    const navyDark = 0x141d2f;
    const shirt = 0xf4f4f0;
    const pants = 0x252d3a;
    const shoe = 0x181c22;
    const glassesFrame = 0x20262e;
    const lens = 0x68b5ff;
    const silver = 0xcfd6de;

    // Articulated Left Leg (pivoted at hip y = 1.12)
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.34, 1.12, 0);
    addVoxel(leftLeg, 0, -0.46, 0, pants, 0.5, 0.96, 0.54);
    addVoxel(leftLeg, 0, -0.98, 0.12, shoe, 0.52, 0.28, 0.72);
    addVoxel(leftLeg, 0, -1.08, 0.12, shirt, 0.54, 0.08, 0.74);
    char.add(leftLeg);

    // Articulated Right Leg (pivoted at hip y = 1.12)
    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.34, 1.12, 0);
    addVoxel(rightLeg, 0, -0.46, 0, pants, 0.5, 0.96, 0.54);
    addVoxel(rightLeg, 0, -0.98, 0.12, shoe, 0.52, 0.28, 0.72);
    addVoxel(rightLeg, 0, -1.08, 0.12, shirt, 0.54, 0.08, 0.74);
    char.add(rightLeg);

    // Torso: Navy blazer + crisp white shirt V + silver chain
    addVoxel(char, 0, 1.66, 0, navy, 1.28, 1.12, 0.66);
    addVoxel(char, 0, 1.72, 0.31, shirt, 0.44, 0.94, 0.1);
    addVoxel(char, -0.34, 1.84, 0.34, navyDark, 0.26, 0.68, 0.08);
    addVoxel(char, 0.34, 1.84, 0.34, navyDark, 0.26, 0.68, 0.08);
    addVoxel(char, -0.18, 2.16, 0.36, shirt, 0.16, 0.12, 0.08);
    addVoxel(char, 0.18, 2.16, 0.36, shirt, 0.16, 0.12, 0.08);
    addVoxel(char, 0, 2.02, 0.38, silver, 0.24, 0.07, 0.06);

    // Left arm
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.82, 2.1, 0);
    addVoxel(leftArm, 0, -0.44, 0, navy, 0.36, 0.9, 0.42);
    addVoxel(leftArm, 0, -0.96, 0, skin, 0.3, 0.26, 0.32);
    char.add(leftArm);

    // Right arm (swings while walking, waves when idle)
    const rightArm = new THREE.Group();
    rightArm.position.set(0.84, 2.1, 0);
    addVoxel(rightArm, 0, -0.44, 0, navy, 0.36, 0.9, 0.42);
    addVoxel(rightArm, 0, -0.96, 0, skin, 0.3, 0.26, 0.32);
    char.add(rightArm);

    // Neck
    addVoxel(char, 0, 2.3, 0, skin, 0.48, 0.24, 0.44);

    // Head group
    const head = new THREE.Group();
    head.position.set(0, 2.42, 0);
    char.add(head);

    addVoxel(head, 0, 0.56, 0, skin, 1.32, 1.18, 1.16);
    addVoxel(head, -0.71, 0.52, -0.02, skin, 0.16, 0.3, 0.22);
    addVoxel(head, 0.71, 0.52, -0.02, skin, 0.16, 0.3, 0.22);

    // Neat beard & mustache
    addVoxel(head, 0, 0.14, 0.42, hair, 1.3, 0.28, 0.42);
    addVoxel(head, -0.58, 0.36, 0.36, hair, 0.18, 0.34, 0.5);
    addVoxel(head, 0.58, 0.36, 0.36, hair, 0.18, 0.34, 0.5);
    addVoxel(head, 0, 0.33, 0.59, hair, 0.52, 0.12, 0.08);
    addVoxel(head, 0, 0.2, 0.61, 0x9c5b49, 0.32, 0.08, 0.06);

    // Blinking eyes behind glasses
    const eyeLeft = addVoxel(head, -0.32, 0.62, 0.58, 0x11151b, 0.14, 0.16, 0.06);
    const eyeRight = addVoxel(head, 0.32, 0.62, 0.58, 0x11151b, 0.14, 0.16, 0.06);

    addVoxel(head, -0.32, 0.84, 0.58, hair, 0.34, 0.08, 0.06);
    addVoxel(head, 0.32, 0.84, 0.58, hair, 0.34, 0.08, 0.06);
    addVoxel(head, 0, 0.48, 0.62, 0xb87f57, 0.16, 0.2, 0.14);

    // Signature Aviator Glasses
    const leftLensMat = new THREE.MeshLambertMaterial({ color: lens, transparent: true, opacity: 0.46 });
    const rightLensMat = new THREE.MeshLambertMaterial({ color: lens, transparent: true, opacity: 0.46 });
    const leftLens = new THREE.Mesh(boxGeo, leftLensMat);
    leftLens.position.set(-0.32, 0.62, 0.65);
    leftLens.scale.set(0.42, 0.34, 0.05);
    head.add(leftLens);
    const rightLens = new THREE.Mesh(boxGeo, rightLensMat);
    rightLens.position.set(0.32, 0.62, 0.65);
    rightLens.scale.set(0.42, 0.34, 0.05);
    head.add(rightLens);
    disposables.push(leftLensMat, rightLensMat);

    addVoxel(head, 0, 0.78, 0.67, glassesFrame, 1.18, 0.06, 0.06);
    addVoxel(head, 0, 0.68, 0.67, glassesFrame, 0.26, 0.05, 0.06);
    addVoxel(head, -0.32, 0.44, 0.67, glassesFrame, 0.46, 0.05, 0.06);
    addVoxel(head, 0.32, 0.44, 0.67, glassesFrame, 0.46, 0.05, 0.06);
    addVoxel(head, -0.55, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    addVoxel(head, -0.1, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    addVoxel(head, 0.1, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    addVoxel(head, 0.55, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    addVoxel(head, -0.68, 0.66, 0.32, glassesFrame, 0.06, 0.06, 0.68);
    addVoxel(head, 0.68, 0.66, 0.32, glassesFrame, 0.06, 0.06, 0.68);

    // Curly voxel hair crown
    addVoxel(head, 0, 1.24, -0.02, hair, 1.48, 0.36, 1.32);
    addVoxel(head, 0, 1.42, 0.04, hairHi, 1.12, 0.26, 1.06);
    addVoxel(head, -0.45, 1.4, -0.1, hair, 0.54, 0.28, 0.72);
    addVoxel(head, 0.42, 1.38, 0.12, hairHi, 0.56, 0.28, 0.78);
    addVoxel(head, -0.25, 1.1, 0.56, hair, 0.42, 0.22, 0.28);
    addVoxel(head, 0.24, 1.08, 0.56, hairHi, 0.44, 0.24, 0.28);
    addVoxel(head, 0.58, 1.02, 0.36, hair, 0.36, 0.36, 0.42);
    addVoxel(head, 0, 0.78, -0.58, hair, 1.44, 0.96, 0.34);
    addVoxel(head, -0.7, 0.92, -0.08, hair, 0.26, 0.72, 1.06);
    addVoxel(head, 0.7, 0.92, -0.08, hair, 0.26, 0.72, 1.06);
    addVoxel(head, -0.12, 1.56, 0.22, hair, 0.38, 0.18, 0.36);
    addVoxel(head, 0.28, 1.54, -0.18, hairHi, 0.36, 0.18, 0.34);

    // Celebratory sparkles on jump
    const sparkles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
    const spawnSparkles = () => {
      const cols = [0xffd166, 0x70d6ff, 0xff70a6, 0xa9e5bb, 0xffffff];
      for (let i = 0; i < 12; i++) {
        const m = new THREE.Mesh(boxGeo, getMat(cols[i % cols.length]));
        m.scale.setScalar(0.16 + Math.random() * 0.1);
        m.position.set(
          (Math.random() - 0.5) * 1.4,
          1.8 + Math.random() * 1.8,
          (Math.random() - 0.5) * 0.9
        );
        world.add(m);
        sparkles.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 3.4,
            2.2 + Math.random() * 2.5,
            (Math.random() - 0.5) * 2.0
          ),
          life: 1.0,
        });
      }
    };

    // Walking, jumping & brief greeting-wave state (NO autonomous roaming)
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
    let waveTimer = 0; // relaxed arms at sides by default; waves briefly on click/arrival!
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

    // Keep initial greeting visible briefly then fade out cleanly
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
      // SVG meadow turf is at y=728 (28px above image bottom 756)
      // SVG bridge deck surface is a quadratic Bezier cresting at y=712 (16px higher)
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
      // Ignore clicks on buttons, links, hero card, or directly on the character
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

    // Listen strictly inside the character-height walking zone (not the sky/cliffs above)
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

      // Move ONLY toward clicked target position — relaxed Minecraft-style stroll speed
      const dist = targetPx - currentPx;
      const isWalking = !prefersReducedMotion && Math.abs(dist) > 2;

      if (isWalking) {
        const speed = 175; // crisp readable stroll matching reference video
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

      // Pin Nithin's exact sneaker soles (soleOffsetFromBottomPx) straight onto the grass/bridge deck
      const charCenterX = currentPx + width / 2;
      const deckHeightPx = getDeckHeightPx(charCenterX);
      const walkerYOffset = deckHeightPx - soleOffsetFromBottomPx;

      walker.style.transform = `translate3d(${Math.round(currentPx)}px, ${-Math.round(walkerYOffset)}px, 0)`;

      // True crisp 90-degree side profile while walking (like reference video), smoothly turning front when stopped
      const targetYaw = isWalking ? dir * (Math.PI * 0.5) : 0;
      yaw += (targetYaw - yaw) * (1 - Math.exp(-11 * dt));
      world.rotation.y = yaw;

      // Classic Minecraft-style voxel walk vs relaxed arms-at-sides idle stance!
      if (isWalking) {
        const swing = Math.sin(walkPhase);
        leftLeg.rotation.x = swing * 0.72;
        rightLeg.rotation.x = -swing * 0.72;
        // Opposite arm swings naturally with each stride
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
        // Calm idle arms straight down at sides (matching video), with brief friendly wave only on click!
        if (waveTimer > 0) {
          waveTimer = Math.max(0, waveTimer - dt);
          leftArm.rotation.z += (-0.08 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (2.4 + Math.sin(t * 9.0) * 0.32 - rightArm.rotation.z) * settle;
        } else {
          leftArm.rotation.z += (-0.04 + Math.sin(t * 2.1) * 0.025 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (0.04 - Math.sin(t * 2.1) * 0.025 - rightArm.rotation.z) * settle;
        }
      }

      // Expressive head rotation tracking the cursor when stopped; faces cleanly forward along walk path when moving
      const headLerp = 1 - Math.exp(-11 * dt);
      if (!prefersReducedMotion && !isWalking && hasPointer) {
        const walkerRect = walker.getBoundingClientRect();
        const headScreenX = walkerRect.left + width / 2;
        const headScreenY = walkerRect.bottom - headOffsetFromBottomPx - jumpY * 43;
        const dx = pointerX - headScreenX;
        const dy = pointerY - headScreenY;
        const desiredYaw = Math.max(-0.78, Math.min(0.78, Math.atan2(dx, 240)));
        const desiredPitch = Math.max(-0.28, Math.min(0.28, Math.atan2(dy, 300)));
        head.rotation.y += (desiredYaw - head.rotation.y) * headLerp;
        head.rotation.x += (desiredPitch - head.rotation.x) * headLerp;
      } else if (isWalking) {
        // Crisp profile head straight ahead with tiny natural nod per step
        head.rotation.y += (0 - head.rotation.y) * headLerp;
        head.rotation.x += (Math.sin(walkPhase * 2) * 0.03 - head.rotation.x) * headLerp;
      } else {
        head.rotation.y += (0 - head.rotation.y) * headLerp;
        head.rotation.x += (0 - head.rotation.x) * headLerp;
      }

      // Periodic blink
      const blinkCycle = t % 3.8;
      const eyeScaleY = blinkCycle > 3.62 ? 0.16 : 1.0;
      eyeLeft.scale.y = 0.16 * eyeScaleY;
      eyeRight.scale.y = 0.16 * eyeScaleY;

      // Jump physics + subtle crisp walk bob + gentle idle breathing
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

      // Ground contact shadow
      const shadowScale = Math.max(0.55, 1.05 - char.position.y * 0.14);
      shadow.scale.set(shadowScale, shadowScale * 0.6, 1);
      shadowMat.opacity = Math.max(0.14, 0.32 - char.position.y * 0.05);

      // Sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life -= dt * 1.15;
        sp.vel.y -= 6.5 * dt;
        sp.mesh.position.addScaledVector(sp.vel, dt);
        sp.mesh.rotation.x += dt * 5;
        sp.mesh.rotation.y += dt * 4;
        sp.mesh.scale.setScalar(Math.max(0.001, sp.life * 0.2));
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
        aria-label="3D voxel character of Nithin KS — click along the meadow path to walk there, or click the character to jump"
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
