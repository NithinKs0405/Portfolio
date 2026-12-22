import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Helper to draw crisp hand-painted pixel-art canvas textures (Minecraft/voxel style)
 * onto clean 6-part character geometry — zero protruding overlapping rods, zero shimmer,
 * matching the exact warm sunlit palette & pixel aesthetic of hero-valley.jpg!
 */
function makeCanvasTex(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
  disposables: { dispose: () => void }[]
) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  // Crisp clean pixel texels with light linear softening only if shrunk, preventing jagged aliasing
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.needsUpdate = true;
  disposables.push(tex);
  return tex;
}

function makeMat(tex: THREE.CanvasTexture, disposables: { dispose: () => void }[]) {
  const mat = new THREE.MeshLambertMaterial({ map: tex });
  disposables.push(mat);
  return mat;
}

/**
 * Builds the 6-material array for a Three.js BoxGeometry:
 * [+X (right), -X (left), +Y (top), -Y (bottom), +Z (front), -Z (back)]
 */
function fillGrid(ctx: CanvasRenderingContext2D, rows: string[], palette: Record<string, string>) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      const col = palette[ch];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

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

    const width = 200;
    const height = 220;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
    camera.position.set(0, 1.92, 7.6);
    camera.lookAt(0, 1.72, 0);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();

    // Dynamic projection of sneaker soles (world y=0) & eye center (world y=2.16)
    const soleNdc = new THREE.Vector3(0, 0, 0).project(camera);
    const soleOffsetFromBottomPx = ((soleNdc.y + 1) * 0.5) * height;
    const eyeNdc = new THREE.Vector3(0, 2.16, 0).project(camera);
    const headOffsetFromBottomPx = ((eyeNdc.y + 1) * 0.5) * height;

    // Warm balanced alpine daylight lighting matching hero-valley.jpg
    scene.add(new THREE.HemisphereLight(0xeef7ff, 0x6cb04d, 1.45));
    const sun = new THREE.DirectionalLight(0xfff4d4, 0.85);
    sun.position.set(4, 8, 6);
    scene.add(sun);

    const disposables: { dispose: () => void }[] = [];

    // Harmonized sunlit pixel palette for Nithin KS
    const P: Record<string, string> = {
      h: '#2c221d', // dark curly hair base
      H: '#3f3129', // warm sunlit hair highlight
      k: '#1c1512', // deep curl shadow
      s: '#d7a178', // warm skin base
      S: '#e2b08a', // sunlit skin highlight
      d: '#bd835b', // skin shadow / nose
      b: '#2b221e', // beard / brows
      e: '#161b24', // eyes
      g: '#2a3340', // aviator glasses frame
      l: '#7fc7ff', // sky-blue reflective lens
      L: '#bfe4ff', // lens glint
      m: '#9e5d4c', // subtle smile lip
      n: '#253654', // navy blazer
      N: '#31476d', // blazer highlight
      c: '#1a273d', // blazer lapel shadow
      w: '#f7f5f0', // crisp white shirt
      W: '#dedad0', // shirt crease shadow
      a: '#cbd2db', // silver chain
      p: '#2f3b4c', // slate trousers
      P: '#3c4b60', // trouser highlight
      o: '#1d222b', // dark sneaker upper
      O: '#2d3440', // sneaker highlight
      u: '#f2efe7', // sneaker white sole
    };

    const tex = (rows: string[]) =>
      makeCanvasTex(rows[0].length, rows.length, (ctx) => fillGrid(ctx, rows, P), disposables);

    // ---- 1. HEAD (clean 12x12 painted pixel cube — curly hair, aviator glasses, beard, smile!) ----
    const headFront = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'hssssssssssh',
      'sbbsSssSsbbs',
      'gggggggggggg',
      'gLlLggggLlLg',
      'gleLgddgLelg',
      'ggggsdsdgggg',
      'sbssbbbbssbs',
      'sbsbmmmmbsbs',
      'sbbbbbbbbbbs',
    ]);

    const headSideR = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'hHkHhkHsssss',
      'hkhHhkHsssbs',
      'hHkHhkgggggg',
      'hkhHhdssssss',
      'hHkHhdssssss',
      'hkhHhhssssss',
      'hkhHhhsssbbs',
      'hkHhhbsbbbbs',
      'hhhhbbbbbbbs',
    ]);

    const headSideL = tex([
      'HhkHhHhkHhHk',
      'hkHhHkHhHkHh',
      'hHkHhkHhHkhH',
      'sssssHhkHkhH',
      'sbsssHhkHhkh',
      'ggggggkHkhHh',
      'ssssssdhHkhH',
      'ssssssdhHkhH',
      'sssssshhHkhH',
      'sbssshhhHkhH',
      'sbbbbsbhHkhH',
      'sbbbbbbbhhhh',
    ]);

    const headBack = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'hHkHhkHhHkhH',
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'hHkHhkHhHkhH',
      'kHhHkhHhHkhH',
      'hkhHkhhkHhkh',
      'hkhhkkhhkkhh',
      'ksskksskkssk',
    ]);

    const headTop = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'hHkHhkHhHkhH',
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'hHkHhkHhHkhH',
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'kHhHkhHhHkhH',
    ]);

    const headBottom = tex(Array(12).fill('bbbbssssbbbb'));

    const headMats = [
      makeMat(headSideR, disposables), // +X
      makeMat(headSideL, disposables), // -X
      makeMat(headTop, disposables),   // +Y
      makeMat(headBottom, disposables),// -Y
      makeMat(headFront, disposables), // +Z
      makeMat(headBack, disposables),  // -Z
    ];

    // ---- 2. TORSO (10x10 clean navy blazer + crisp white shirt + silver chain) ----
    const torsoFront = tex([
      'NNcnwwncNN',
      'nncwaawcnc',
      'nncwWWwcnn',
      'nncwWWwcnn',
      'nNcwWWwcNn',
      'nncwWWwcnn',
      'nnccwwccnn',
      'nNncwwcnNn',
      'nnnccccnnn',
      'nnnnnnnnnn',
    ]);
    const torsoBack = tex([
      'NNnNnNnNNN',
      'nNnNnNnNnn',
      'nNnNnNnNnn',
      'nnnnnnnnnn',
      'nNnnnnnnNn',
      'nnnnnnnnnn',
      'nnnnnnnnnn',
      'cccccccccc',
      'nncnnnnncn',
      'nnnnnnnnnn',
    ]);
    const torsoSide = tex(Array(10).fill('nNnnNn'));
    const torsoTop = tex(Array(6).fill('nnNwwNnn'.slice(0, 8)));
    const torsoBot = tex(Array(6).fill('cccccccc'));

    const torsoMats = [
      makeMat(torsoSide, disposables),
      makeMat(torsoSide, disposables),
      makeMat(torsoTop, disposables),
      makeMat(torsoBot, disposables),
      makeMat(torsoFront, disposables),
      makeMat(torsoBack, disposables),
    ];

    // ---- 3. ARMS (4x9 navy sleeve + crisp warm hand) ----
    const armSide = tex([
      'NNnN',
      'nNnn',
      'nnnn',
      'nNnn',
      'nnnn',
      'nNnn',
      'ccwc',
      'sSsd',
      'sdsd',
    ]);
    const armTop = tex(Array(4).fill('nNNn'));
    const armBot = tex(Array(4).fill('sSss'));
    const armMats = [
      makeMat(armSide, disposables),
      makeMat(armSide, disposables),
      makeMat(armTop, disposables),
      makeMat(armBot, disposables),
      makeMat(armSide, disposables),
      makeMat(armSide, disposables),
    ];

    // ---- 4. LEGS (4x9 slate trousers + crisp dark sneaker + white sole) ----
    const legFront = tex([
      'pPpP',
      'pPpp',
      'pppp',
      'pPpp',
      'pppp',
      'pPpp',
      'oOOo',
      'oOOo',
      'uuuu',
    ]);
    const legSide = tex([
      'pPpP',
      'pPpp',
      'pppp',
      'pPpp',
      'pppp',
      'pPpp',
      'oOOo',
      'Oooo',
      'uuuu',
    ]);
    const legTop = tex(Array(4).fill('pppp'));
    const legBot = tex(Array(4).fill('uuuu'));
    const legMats = [
      makeMat(legSide, disposables),
      makeMat(legSide, disposables),
      makeMat(legTop, disposables),
      makeMat(legBot, disposables),
      makeMat(legFront, disposables),
      makeMat(legSide, disposables),
    ];

    // Soft elliptical ground contact shadow matched to meadow turf
    const shadowGeo = new THREE.CircleGeometry(0.76, 24);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x1e3c19,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.015, 0);
    shadow.scale.set(1.06, 0.52, 1);
    scene.add(shadow);
    disposables.push(shadowGeo, shadowMat);

    // Build ultra-clean 6-box voxel character
    const world = new THREE.Group();
    scene.add(world);
    const char = new THREE.Group();
    world.add(char);

    const legGeo = new THREE.BoxGeometry(0.42, 0.88, 0.46);
    const torsoGeo = new THREE.BoxGeometry(0.92, 0.94, 0.48);
    const armGeo = new THREE.BoxGeometry(0.36, 0.9, 0.42);
    const headGeo = new THREE.BoxGeometry(1.12, 1.06, 1.06);
    disposables.push(legGeo, torsoGeo, armGeo, headGeo);

    // Legs (pivoted cleanly at hip y = 0.88; soles sit EXACTLY at y = 0.00!)
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.23, 0.88, 0);
    const leftLegMesh = new THREE.Mesh(legGeo, legMats);
    leftLegMesh.position.y = -0.44;
    leftLeg.add(leftLegMesh);
    char.add(leftLeg);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.23, 0.88, 0);
    const rightLegMesh = new THREE.Mesh(legGeo, legMats);
    rightLegMesh.position.y = -0.44;
    rightLeg.add(rightLegMesh);
    char.add(rightLeg);

    // Torso
    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMats);
    torsoMesh.position.set(0, 1.35, 0);
    char.add(torsoMesh);

    // Arms (pivoted cleanly at shoulder y = 1.78)
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.64, 1.78, 0);
    const leftArmMesh = new THREE.Mesh(armGeo, armMats);
    leftArmMesh.position.y = -0.42;
    leftArm.add(leftArmMesh);
    char.add(leftArm);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.64, 1.78, 0);
    const rightArmMesh = new THREE.Mesh(armGeo, armMats);
    rightArmMesh.position.y = -0.42;
    rightArm.add(rightArmMesh);
    char.add(rightArm);

    // Head (pivoted cleanly at neck y = 1.82)
    const head = new THREE.Group();
    head.position.set(0, 1.82, 0);
    const headMesh = new THREE.Mesh(headGeo, headMats);
    headMesh.position.y = 0.53;
    head.add(headMesh);
    char.add(head);

    // Celebratory sparkles on click-jump
    const sparkleGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    disposables.push(sparkleGeo);
    const sparkles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
    const spawnSparkles = () => {
      const cols = [0xffd166, 0x70d6ff, 0xff70a6, 0xa9e5bb, 0xffffff];
      for (let i = 0; i < 10; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: cols[i % cols.length] });
        disposables.push(mat);
        const m = new THREE.Mesh(sparkleGeo, mat);
        m.position.set(
          (Math.random() - 0.5) * 1.1,
          1.4 + Math.random() * 1.4,
          (Math.random() - 0.5) * 0.6
        );
        world.add(m);
        sparkles.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 2.8,
            1.9 + Math.random() * 2.0,
            (Math.random() - 0.5) * 1.5
          ),
          life: 1.0,
        });
      }
    };

    // Click-to-walk state (NO autonomous roaming!)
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

    const showMessage = (msg: string, duration = 2400) => {
      setBubble(msg);
      setShowBubble(true);
      if (bubbleTimer) window.clearTimeout(bubbleTimer);
      if (duration > 0) {
        bubbleTimer = window.setTimeout(() => setShowBubble(false), duration);
      }
    };

    bubbleTimer = window.setTimeout(() => setShowBubble(false), 3800);

    // Exact grass & wooden bridge deck height above hero bottom edge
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
        jumpVel = 5.4;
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

      // True crisp 90° side profile while walking, smoothly facing front when stopped
      const targetYaw = isWalking ? dir * (Math.PI * 0.5) : 0;
      yaw += (targetYaw - yaw) * (1 - Math.exp(-11 * dt));
      world.rotation.y = yaw;

      if (isWalking) {
        const swing = Math.sin(walkPhase);
        leftLeg.rotation.x = swing * 0.72;
        rightLeg.rotation.x = -swing * 0.72;
        leftArm.rotation.x = -swing * 0.68;
        rightArm.rotation.x = swing * 0.68;
        leftArm.rotation.z = -0.05;
        rightArm.rotation.z = 0.05;
      } else {
        const settle = 1 - Math.exp(-11 * dt);
        leftLeg.rotation.x *= 1 - settle;
        rightLeg.rotation.x *= 1 - settle;
        leftArm.rotation.x *= 1 - settle;
        rightArm.rotation.x *= 1 - settle;
        if (waveTimer > 0) {
          waveTimer = Math.max(0, waveTimer - dt);
          leftArm.rotation.z += (-0.06 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (2.35 + Math.sin(t * 9.0) * 0.3 - rightArm.rotation.z) * settle;
        } else {
          leftArm.rotation.z += (-0.03 + Math.sin(t * 2.1) * 0.02 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (0.03 - Math.sin(t * 2.1) * 0.02 - rightArm.rotation.z) * settle;
        }
      }

      // Expressive pointer head tracking when idle; clean profile nod while walking
      const headLerp = 1 - Math.exp(-11 * dt);
      if (!prefersReducedMotion && !isWalking && hasPointer) {
        const walkerRect = walker.getBoundingClientRect();
        const headScreenX = walkerRect.left + width / 2;
        const headScreenY = walkerRect.bottom - headOffsetFromBottomPx - jumpY * 46;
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

      // Jump physics + crisp walk bob + subtle idle breathing
      if (jumpY > 0 || jumpVel !== 0) {
        jumpVel -= 17 * dt;
        jumpY += jumpVel * dt;
        if (jumpY <= 0) {
          jumpY = 0;
          jumpVel = 0;
        }
      }
      const strideBob = isWalking ? Math.abs(Math.sin(walkPhase)) * 0.08 : Math.sin(t * 2.2) * 0.018;
      char.position.y = jumpY + strideBob;

      const shadowScale = Math.max(0.55, 1.06 - char.position.y * 0.14);
      shadow.scale.set(shadowScale, shadowScale * 0.52, 1);
      shadowMat.opacity = Math.max(0.12, 0.28 - char.position.y * 0.05);

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life -= dt * 1.15;
        sp.vel.y -= 6.0 * dt;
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
