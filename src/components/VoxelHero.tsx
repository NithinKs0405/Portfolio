import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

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
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  disposables.push(tex);
  return tex;
}

function makeMat(tex: THREE.CanvasTexture, disposables: { dispose: () => void }[], transparent = false) {
  const mat = new THREE.MeshLambertMaterial({ map: tex, transparent, alphaTest: transparent ? 0.5 : 0 });
  disposables.push(mat);
  return mat;
}

function fillGrid(ctx: CanvasRenderingContext2D, rows: string[], palette: Record<string, string>) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const col = palette[row[x]];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

/**
 * Chibi 3D voxel likeness of Nithin KS styled directly after the close-up reference:
 * big wide cute head with subtle curly hair cap layer, tall crisp eyes with white glint,
 * rosy cheeks, neat beard + subtle aviator glasses, compact dark blazer with white shirt
 * collar peek, short dark trousers, and crisp protruding white sneaker toe caps.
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

    const width = 180;
    const height = 210;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 40);
    camera.position.set(0, 1.48, 6.8);
    camera.lookAt(0, 1.24, 0);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();

    // Dynamic projection of sneaker soles (y=0) & eye center (y=1.82)
    const soleNdc = new THREE.Vector3(0, 0, 0).project(camera);
    const soleOffsetFromBottomPx = ((soleNdc.y + 1) * 0.5) * height;
    const eyeNdc = new THREE.Vector3(0, 1.82, 0).project(camera);
    const headOffsetFromBottomPx = ((eyeNdc.y + 1) * 0.5) * height;

    // Warm balanced alpine daylight lighting matching the meadow & close-up reference
    scene.add(new THREE.HemisphereLight(0xf3f9ff, 0x73bc47, 1.38));
    const sun = new THREE.DirectionalLight(0xfff5db, 0.88);
    sun.position.set(4, 9, 6);
    scene.add(sun);

    const disposables: { dispose: () => void }[] = [];

    // Exact warm sunlit pixel palette matching reference close-up + Nithin KS features
    const P: Record<string, string> = {
      h: '#3d2817', // rich warm dark-brown hair
      H: '#543922', // sunlit hair highlight
      k: '#26170c', // deep hair curl shadow
      s: '#c59c78', // warm natural skin base
      S: '#d2ad8b', // sunlit skin highlight
      d: '#a67b58', // ear / nose / chin shadow
      r: '#c98074', // soft rosy cheek blush
      e: '#1f1b18', // crisp dark vertical eye
      W: '#ffffff', // cute eye glint dot
      m: '#a86455', // subtle small mouth
      b: '#352418', // neat subtle beard/mustache
      g: '#2b2f38', // slim aviator frame
      l: '#88c9f7', // gentle sky-blue tinted lens
      n: '#181c22', // sleek dark charcoal-navy blazer
      N: '#232933', // blazer subtle crease highlight
      c: '#11141a', // blazer dark seam
      w: '#e8e5dc', // crisp white shirt collar peek
      p: '#1b2638', // dark navy trousers
      P: '#25344d', // trouser highlight
      o: '#1a2029', // dark shoe top
      u: '#dfded8', // crisp light-grey/white sneaker sole
      U: '#b8b7b0', // sneaker sole edge shade
    };

    const tex = (rows: string[]) =>
      makeCanvasTex(rows[0].length, rows.length, (ctx) => fillGrid(ctx, rows, P), disposables);

    // ---- 1. CHIBI HEAD (clean 12x10 cube matching close-up proportions) ----
    const headFront = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'hHkHhsshhHkh',
      'hssbssssbssh',
      'ssgWlgglWgss',
      'ssglelglenss',
      'ssggsdSgggss',
      'srsbbssbbsrs',
      'sssbmmmmbsss',
      'ssbbbbbbbbss',
    ]);
    const headSideR = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'hHkHhHkHhHkh',
      'hHkHhkHsssss',
      'hkhHhkggggss',
      'hHkHhksdssss',
      'hkhHhhsssdss',
      'hkhHhhssssss',
      'hkHhhbsbbbss',
      'hhkssbbbbsss',
    ]);
    const headSideL = tex([
      'HhkHhHhkHhHk',
      'hkHhHkHhHkHh',
      'hHkHhkHhHkhH',
      'sssssHhkHkhH',
      'ssggggkhHkhH',
      'ssssdskHkhHh',
      'ssdssshhHkhH',
      'sssssshhHkhH',
      'ssbbbsbhhHkh',
      'sssbbbbsskhh',
    ]);
    const headBack = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
      'hHkHhkHhHkhH',
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'HkhHhkHhHkHh',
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
    const headBot = tex(Array(10).fill('ssbbbbbbbbss'));

    const headMats = [
      makeMat(headSideR, disposables),
      makeMat(headSideL, disposables),
      makeMat(headTop, disposables),
      makeMat(headBot, disposables),
      makeMat(headFront, disposables),
      makeMat(headBack, disposables),
    ];

    // Subtle thin textured hair-fringe cap (gives exact cute top tuft & bangs silhouette!)
    const bangsFront = tex([
      'kHhHkhHhHkhH',
      'hH kH hH kHh',
      '.h..H..h..k.',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
    ]);
    const bangsSideR = tex([
      'kHhHkhHhHkhH',
      'hHkHhHkHhHkh',
      'hHkHhHkH.h.k',
      'hHkHhk......',
      'hkhHh.......',
      '............',
      '............',
      '............',
      '............',
      '............',
    ]);
    const bangsSideL = tex([
      'HhkHhHhkHhHk',
      'hkHhHkHhHkHh',
      'k.h.HkHhHkhH',
      '......khHkhH',
      '.......hHkhH',
      '............',
      '............',
      '............',
      '............',
      '............',
    ]);
    const transparentTex = tex(Array(10).fill('............'));
    const bangsMats = [
      makeMat(bangsSideR, disposables, true),
      makeMat(bangsSideL, disposables, true),
      makeMat(headTop, disposables, true),
      makeMat(transparentTex, disposables, true),
      makeMat(bangsFront, disposables, true),
      makeMat(headBack, disposables, true),
    ];

    // ---- 2. COMPACT DARK BLAZER TORSO WITH WHITE COLLAR PEEK ----
    const torsoFront = tex([
      'nnwwsswwnn',
      'nnnwWwwnnn',
      'nNnwWwnNnn',
      'nnncwcnnnn',
      'nNnnnnnNnn',
      'nnnNNnnnnn',
      'nnnnnnnnnn',
      'nccnnnnccn',
    ]);
    const torsoBack = tex([
      'nNnnnnnnNn',
      'nnnnnnnnnn',
      'nNnnnnnnNn',
      'nnnnnnnnnn',
      'nnnNNnnnnn',
      'nnnnnnnnnn',
      'cccccccccc',
      'nnnnnnnnnn',
    ]);
    const torsoSide = tex(Array(8).fill('nNnn'));
    const torsoTop = tex(Array(4).fill('nnwwsswwnn'));
    const torsoBot = tex(Array(4).fill('cccccccc'));

    const torsoMats = [
      makeMat(torsoSide, disposables),
      makeMat(torsoSide, disposables),
      makeMat(torsoTop, disposables),
      makeMat(torsoBot, disposables),
      makeMat(torsoFront, disposables),
      makeMat(torsoBack, disposables),
    ];

    // ---- 3. COMPACT SLEEVES & HANDS ----
    const armFace = tex([
      'nNn',
      'nnn',
      'nNn',
      'nnn',
      'ccc',
      'sSs',
      'sds',
    ]);
    const armMats = [
      makeMat(armFace, disposables),
      makeMat(armFace, disposables),
      makeMat(tex(Array(3).fill('nNn')), disposables),
      makeMat(tex(Array(3).fill('sSs')), disposables),
      makeMat(armFace, disposables),
      makeMat(armFace, disposables),
    ];

    // ---- 4. SHORT TROUSERS & CRISP WHITE SNEAKERS ----
    const legFace = tex([
      'pPp',
      'ppp',
      'pPp',
      'ppp',
      'oOo',
      'uuu',
    ]);
    const legMats = [
      makeMat(legFace, disposables),
      makeMat(legFace, disposables),
      makeMat(tex(Array(3).fill('ppp')), disposables),
      makeMat(tex(Array(3).fill('UUU')), disposables),
      makeMat(legFace, disposables),
      makeMat(legFace, disposables),
    ];

    const shoeToeMat = makeMat(
      tex([
        'ooo',
        'uUu',
      ]),
      disposables
    );

    // Thin flat crisp olive shadow strip right underneath sneaker soles (matches close-up!)
    const shadowGeo = new THREE.PlaneGeometry(1.18, 0.42);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x3f6e21,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.01, 0);
    scene.add(shadow);
    disposables.push(shadowGeo, shadowMat);

    // Assemble cute compact chibi character
    const world = new THREE.Group();
    scene.add(world);
    const char = new THREE.Group();
    world.add(char);

    const legGeo = new THREE.BoxGeometry(0.32, 0.56, 0.38);
    const toeGeo = new THREE.BoxGeometry(0.31, 0.18, 0.14);
    const torsoGeo = new THREE.BoxGeometry(0.76, 0.72, 0.42);
    const armGeo = new THREE.BoxGeometry(0.28, 0.66, 0.34);
    const headGeo = new THREE.BoxGeometry(1.26, 0.96, 1.06);
    const capGeo = new THREE.BoxGeometry(1.34, 1.02, 1.14);
    disposables.push(legGeo, toeGeo, torsoGeo, armGeo, headGeo, capGeo);

    // Legs pivoted at hip y = 0.56 (sneaker soles sit EXACTLY at y = 0.00!)
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.18, 0.56, 0);
    const leftLegM = new THREE.Mesh(legGeo, legMats);
    leftLegM.position.y = -0.28;
    const leftToe = new THREE.Mesh(toeGeo, shoeToeMat);
    leftToe.position.set(0, -0.47, 0.24);
    leftLeg.add(leftLegM, leftToe);
    char.add(leftLeg);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.18, 0.56, 0);
    const rightLegM = new THREE.Mesh(legGeo, legMats);
    rightLegM.position.y = -0.28;
    const rightToe = new THREE.Mesh(toeGeo, shoeToeMat);
    rightToe.position.set(0, -0.47, 0.24);
    rightLeg.add(rightLegM, rightToe);
    char.add(rightLeg);

    // Torso
    const torso = new THREE.Mesh(torsoGeo, torsoMats);
    torso.position.set(0, 0.92, 0);
    char.add(torso);

    // Arms pivoted at shoulder y = 1.24
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.5, 1.24, 0);
    const leftArmM = new THREE.Mesh(armGeo, armMats);
    leftArmM.position.y = -0.32;
    leftArm.add(leftArmM);
    char.add(leftArm);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.5, 1.24, 0);
    const rightArmM = new THREE.Mesh(armGeo, armMats);
    rightArmM.position.y = -0.32;
    rightArm.add(rightArmM);
    char.add(rightArm);

    // Big cute chibi head + subtle hair-tuft outer layer
    const head = new THREE.Group();
    head.position.set(0, 1.28, 0);
    const headM = new THREE.Mesh(headGeo, headMats);
    headM.position.y = 0.48;
    const capM = new THREE.Mesh(capGeo, bangsMats);
    capM.position.y = 0.51;
    // Tiny signature hair tuft on crown
    const tuftGeo = new THREE.BoxGeometry(0.24, 0.12, 0.22);
    const tuftMat = new THREE.MeshLambertMaterial({ color: 0x3d2817 });
    const tuft = new THREE.Mesh(tuftGeo, tuftMat);
    tuft.position.set(-0.22, 1.06, 0.08);
    disposables.push(tuftGeo, tuftMat);
    head.add(headM, capM, tuft);
    char.add(head);

    // Celebratory sparkles on click-jump
    const sparkleGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    disposables.push(sparkleGeo);
    const sparkles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
    const spawnSparkles = () => {
      const cols = [0xffd166, 0x70d6ff, 0xff70a6, 0xa9e5bb, 0xffffff];
      for (let i = 0; i < 10; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: cols[i % cols.length] });
        disposables.push(mat);
        const m = new THREE.Mesh(sparkleGeo, mat);
        m.position.set((Math.random() - 0.5) * 1.0, 1.2 + Math.random() * 1.2, (Math.random() - 0.5) * 0.5);
        world.add(m);
        sparkles.push({
          mesh: m,
          vel: new THREE.Vector3((Math.random() - 0.5) * 2.4, 1.7 + Math.random() * 1.8, (Math.random() - 0.5) * 1.2),
          life: 1.0,
        });
      }
    };

    // Click-to-walk state (NO autonomous roaming!)
    const getStageW = () => walker.parentElement?.clientWidth || window.innerWidth;
    const clampX = (px: number) => Math.max(0, Math.min(Math.max(0, getStageW() - width), px));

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
      targetPx = clampX(e.clientX - rect.left - width / 2);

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
        jumpVel = 4.9;
        waveTimer = 1.5;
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
        leftArm.rotation.x = -swing * 0.65;
        rightArm.rotation.x = swing * 0.65;
        leftArm.rotation.z = -0.04;
        rightArm.rotation.z = 0.04;
      } else {
        const settle = 1 - Math.exp(-11 * dt);
        leftLeg.rotation.x *= 1 - settle;
        rightLeg.rotation.x *= 1 - settle;
        leftArm.rotation.x *= 1 - settle;
        rightArm.rotation.x *= 1 - settle;
        if (waveTimer > 0) {
          waveTimer = Math.max(0, waveTimer - dt);
          leftArm.rotation.z += (-0.05 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (2.35 + Math.sin(t * 9.0) * 0.28 - rightArm.rotation.z) * settle;
        } else {
          leftArm.rotation.z += (-0.02 + Math.sin(t * 2.0) * 0.015 - leftArm.rotation.z) * settle;
          rightArm.rotation.z += (0.02 - Math.sin(t * 2.0) * 0.015 - rightArm.rotation.z) * settle;
        }
      }

      // Expressive pointer head tracking when idle; clean profile nod while walking
      const headLerp = 1 - Math.exp(-11 * dt);
      if (!prefersReducedMotion && !isWalking && hasPointer) {
        const walkerRect = walker.getBoundingClientRect();
        const headScreenX = walkerRect.left + width / 2;
        const headScreenY = walkerRect.bottom - headOffsetFromBottomPx - jumpY * 50;
        const dx = pointerX - headScreenX;
        const dy = pointerY - headScreenY;
        const desiredYaw = Math.max(-0.78, Math.min(0.78, Math.atan2(dx, 240)));
        const desiredPitch = Math.max(-0.26, Math.min(0.26, Math.atan2(dy, 300)));
        head.rotation.y += (desiredYaw - head.rotation.y) * headLerp;
        head.rotation.x += (desiredPitch - head.rotation.x) * headLerp;
      } else if (isWalking) {
        head.rotation.y += (0 - head.rotation.y) * headLerp;
        head.rotation.x += (Math.sin(walkPhase * 2) * 0.025 - head.rotation.x) * headLerp;
      } else {
        head.rotation.y += (0 - head.rotation.y) * headLerp;
        head.rotation.x += (0 - head.rotation.x) * headLerp;
      }

      // Jump physics + gentle stride hop & idle breathing
      if (jumpY > 0 || jumpVel !== 0) {
        jumpVel -= 16 * dt;
        jumpY += jumpVel * dt;
        if (jumpY <= 0) {
          jumpY = 0;
          jumpVel = 0;
        }
      }
      const strideBob = isWalking ? Math.abs(Math.sin(walkPhase)) * 0.06 : Math.sin(t * 2.1) * 0.012;
      char.position.y = jumpY + strideBob;

      const shadowScale = Math.max(0.55, 1.0 - char.position.y * 0.16);
      shadow.scale.set(shadowScale, 1, 1);
      shadowMat.opacity = Math.max(0.16, 0.42 - char.position.y * 0.08);

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life -= dt * 1.15;
        sp.vel.y -= 5.8 * dt;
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
