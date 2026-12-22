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

function makeMat(
  tex: THREE.CanvasTexture,
  disposables: { dispose: () => void }[],
  transparent = false
) {
  const mat = new THREE.MeshLambertMaterial({
    map: tex,
    transparent,
    alphaTest: transparent ? 0.5 : 0,
  });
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
 * Exact chibi 3D voxel character matching the 3 uploaded reference angles:
 * - Chunky textured warm-brown messy hair + layered fringe bangs + crown tuft
 * - Tall dark-brown oval eyes with crisp 1px white glints, warm brows, rosy cheeks,
 *   tiny L-shaped nose, and small centered mouth
 * - Dark charcoal-black sweater with crisp white shirt collar peek at neckline
 * - Compact arms with warm tan hands, short deep-navy jeans, light-grey/white sneaker soles
 * - Smooth 90° side-profile click-to-walk (strictly inside meadow band + over bridge deck),
 *   relaxed arms-at-sides idle, pointer-tracking head rotation, and jump + sparkles!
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
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 40);
    camera.position.set(0, 1.38, 6.7);
    camera.lookAt(0, 1.18, 0);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();

    // Dynamic projection of sneaker soles (y=0) & eye center (y=1.68)
    const soleNdc = new THREE.Vector3(0, 0, 0).project(camera);
    const soleOffsetFromBottomPx = ((soleNdc.y + 1) * 0.5) * height;
    const eyeNdc = new THREE.Vector3(0, 1.68, 0).project(camera);
    const headOffsetFromBottomPx = ((eyeNdc.y + 1) * 0.5) * height;

    // Bright daylight lighting matching the reference close-up screenshots
    scene.add(new THREE.HemisphereLight(0xf6faff, 0x86c74f, 1.48));
    const sun = new THREE.DirectionalLight(0xfff5dc, 0.78);
    sun.position.set(3, 8, 6);
    scene.add(sun);

    const disposables: { dispose: () => void }[] = [];

    // Exact pixel palette sampled from the 3 uploaded character screenshots
    const P: Record<string, string> = {
      h: '#4d3219', // warm brown hair base
      H: '#634224', // sunlit brown highlight
      d: '#352010', // dark hair curl shadow
      k: '#26160a', // deepest curl shadow
      s: '#c7a17d', // warm tan-peach skin base
      S: '#d4b18e', // light skin highlight
      n: '#aa8460', // ear / side shade / nose shadow
      a: '#946b48', // deeper nose / ear crease
      r: '#c98377', // soft rosy cheek blush
      e: '#261c17', // tall dark-brown eye
      W: '#ffffff', // crisp white eye glint
      b: '#54381f', // warm soft eyebrow
      m: '#a36255', // small centered mouth
      M: '#b57467', // lower lip highlight
      t: '#171a20', // dark charcoal-black sweater
      T: '#232831', // sweater subtle fold highlight
      c: '#0e1015', // deep sweater hem/seam
      w: '#dcdad2', // crisp off-white collar peek
      f: '#efede6', // bright collar glint
      p: '#1e2a3d', // deep navy trousers/jeans
      P: '#283850', // jeans highlight
      j: '#141d2b', // jeans shadow
      u: '#c6c5be', // crisp light-grey sneaker sole
      U: '#e5e4dd', // sneaker top white accent
      v: '#94938c', // sneaker sole bottom edge
    };

    const tex = (rows: string[]) =>
      makeCanvasTex(rows[0].length, rows.length, (ctx) => fillGrid(ctx, rows, P), disposables);

    // ---- 1. HEAD (14x12 front, 12x12 sides/back — exact match to the 3 screenshots!) ----
    const headFront = tex([
      'dHhHdhHhHdhHhH',
      'hHdHhHdHhHdHhH',
      'HhdHhhdHhdHhhd',
      'hdhHdhshdhHdhS',
      'hssbbssssbbssh',
      'ssSWeSSssWeSss',
      'ssseesssseesss',
      'ssseessnnessss',
      'srrsssnassssrr',
      'ssssssmmmsssss',
      'sssssssMssssss',
      'sssssSSSSsssss',
    ]);

    // Right side (+X, visible when walking right -> faces right!)
    const headSideR = tex([
      'dHhHdhHhHdhH',
      'hHdHhHdHhHdH',
      'HhdHhhdHhdHh',
      'hdHhHdHhHsss',
      'hHdHhHdHssss',
      'hdhHdhhSssss',
      'hHdhdhSssass',
      'hdhhdhSsnass',
      'hkhkdhSsssss',
      'hkhkssSsssss',
      'ksssssSSSSss',
      'snssssSSSSsn',
    ]);

    // Left side (-X, visible when walking left -> faces left!)
    const headSideL = tex([
      'HhHdhHhHdhHd',
      'HdHhHdHhHdHh',
      'hHdHhdHhdHhH',
      'sssHhHdHhHdh',
      'ssssHhdHhHdh',
      'ssssShhdHhHd',
      'ssassShdhHdH',
      'ssansShdhhdh',
      'sssssShdkhkh',
      'sssssSsskhkh',
      'ssSSSSsssssk',
      'nsSSSSssssns',
    ]);

    const headBack = tex([
      'dHhHdhHhHdhHhH',
      'hHdHhHdHhHdHhH',
      'HhdHhhdHhdHhhd',
      'hdHhhdHhdHhhdh',
      'dHhHdhHhHdhHhH',
      'hHdHhHdHhHdHhH',
      'HhdHhhdHhdHhhd',
      'hdhdkhdkhdkhdh',
      'dkhdhhdkhhdkhd',
      'dhkssdkhdksskh',
      'knsssknnkssskn',
      'ssssssssssssss',
    ]);

    const headTop = tex([
      'dHhHdhHhHdhHhH',
      'hHdHhHdHhHdHhH',
      'HhdHhhdHhdHhhd',
      'hdHhhdHhdHhhdh',
      'dHhHdhHhHdhHhH',
      'hHdHhHdHhHdHhH',
      'HhdHhhdHhdHhhd',
      'hdHhhdHhdHhhdh',
      'dHhHdhHhHdhHhH',
      'hHdHhHdHhHdHhH',
      'HhdHhhdHhdHhhd',
      'dHhHdhHhHdhHhH',
    ]);

    const headBot = tex(Array(10).fill('sssnnnnnnnnsss'));

    const headMats = [
      makeMat(headSideR, disposables), // +X
      makeMat(headSideL, disposables), // -X
      makeMat(headTop, disposables),   // +Y
      makeMat(headBot, disposables),   // -Y
      makeMat(headFront, disposables), // +Z
      makeMat(headBack, disposables),  // -Z
    ];

    // Subtle outer hair-fringe cap (gives the exact messy layered bangs & crown silhouette!)
    const fringeFront = tex([
      'dHhHdhHhHdhHhH',
      'hHdHhHdHhHdHhH',
      'HhdHhhdHhdHhhd',
      'hd.Hdh.h..H.h.',
      'h..d...d..h..d',
      '..............',
      '..............',
      '..............',
      '..............',
      '..............',
      '..............',
      '..............',
    ]);
    const fringeSideR = tex([
      'dHhHdhHhHdhH',
      'hHdHhHdHhHdH',
      'HhdHhhdHhdHh',
      'hdHhHdHhH...',
      'hHdHhH..d...',
      'h.h.d.......',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
    ]);
    const fringeSideL = tex([
      'HhHdhHhHdhHd',
      'HdHhHdHhHdHh',
      'hHdHhdHhdHhH',
      '...HhHdHhHdh',
      '...d..HhHdhH',
      '.......d.h.h',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
    ]);
    const emptyFace = tex(Array(12).fill('..............'));

    const fringeMats = [
      makeMat(fringeSideR, disposables, true),
      makeMat(fringeSideL, disposables, true),
      makeMat(headTop, disposables, true),
      makeMat(emptyFace, disposables, true),
      makeMat(fringeFront, disposables, true),
      makeMat(headBack, disposables, true),
    ];

    // ---- 2. DARK CHARCOAL SWEATER WITH WHITE COLLAR PEEK ----
    const torsoFront = tex([
      'twwfwwsswwfw',
      'tttwfssssfwt',
      'ttTtwwffwwTt',
      'tttttttttttt',
      'tTttttttttTt',
      'ttTTTTTTTttt',
      'tttttttttttt',
      'tccttttttctt',
    ]);
    const torsoBack = tex([
      'ttTTttTTttTT',
      'tttttttttttt',
      'tTttttttttTt',
      'tttttttttttt',
      'tttTTTTTTttt',
      'tttttttttttt',
      'tttttttttttt',
      'cccccccccccc',
    ]);
    const torsoSide = tex(Array(8).fill('tTtt'));
    const torsoTop = tex(Array(4).fill('twwfwwsswwfw'));
    const torsoBot = tex(Array(4).fill('cccccccccccc'));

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
      'tTt',
      'ttt',
      'tTt',
      'ttt',
      'ttt',
      'ccc',
      'sSs',
      'sns',
    ]);
    const armMats = [
      makeMat(armFace, disposables),
      makeMat(armFace, disposables),
      makeMat(tex(Array(3).fill('tTt')), disposables),
      makeMat(tex(Array(3).fill('sns')), disposables),
      makeMat(armFace, disposables),
      makeMat(armFace, disposables),
    ];

    // ---- 4. SHORT NAVY JEANS & LIGHT-GREY/WHITE SNEAKER SOLES ----
    const legFace = tex([
      'pPp',
      'ppp',
      'pPp',
      'pjp',
      'UUU',
      'uvv',
    ]);
    const legMats = [
      makeMat(legFace, disposables),
      makeMat(legFace, disposables),
      makeMat(tex(Array(3).fill('ppp')), disposables),
      makeMat(tex(Array(3).fill('vvv')), disposables),
      makeMat(legFace, disposables),
      makeMat(legFace, disposables),
    ];

    const toeMat = makeMat(
      tex([
        'UUU',
        'uvv',
      ]),
      disposables
    );

    // Thin flat crisp olive contact shadow directly under sneaker soles (matches close-ups!)
    const shadowGeo = new THREE.PlaneGeometry(1.16, 0.36);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x3f701e,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, 0.01, 0);
    scene.add(shadow);
    disposables.push(shadowGeo, shadowMat);

    // Assemble cute compact chibi character matching exact screenshot proportions
    const world = new THREE.Group();
    scene.add(world);
    const char = new THREE.Group();
    world.add(char);

    const legGeo = new THREE.BoxGeometry(0.32, 0.46, 0.36);
    const toeGeo = new THREE.BoxGeometry(0.31, 0.14, 0.13);
    const torsoGeo = new THREE.BoxGeometry(0.68, 0.68, 0.38);
    const armGeo = new THREE.BoxGeometry(0.24, 0.66, 0.32);
    const headGeo = new THREE.BoxGeometry(1.18, 0.94, 0.98);
    const capGeo = new THREE.BoxGeometry(1.24, 0.98, 1.04);
    disposables.push(legGeo, toeGeo, torsoGeo, armGeo, headGeo, capGeo);

    // Legs pivoted at hip y = 0.46 (soles sit EXACTLY at y = 0.00!)
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.17, 0.46, 0);
    const leftLegM = new THREE.Mesh(legGeo, legMats);
    leftLegM.position.y = -0.23;
    const leftToe = new THREE.Mesh(toeGeo, toeMat);
    leftToe.position.set(0, -0.39, 0.22);
    leftLeg.add(leftLegM, leftToe);
    char.add(leftLeg);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.17, 0.46, 0);
    const rightLegM = new THREE.Mesh(legGeo, legMats);
    rightLegM.position.y = -0.23;
    const rightToe = new THREE.Mesh(toeGeo, toeMat);
    rightToe.position.set(0, -0.39, 0.22);
    rightLeg.add(rightLegM, rightToe);
    char.add(rightLeg);

    // Torso (sweater width 0.68 + two slim arms 0.24 each = 1.16, matching head width 1.18!)
    const torso = new THREE.Mesh(torsoGeo, torsoMats);
    torso.position.set(0, 0.8, 0);
    char.add(torso);

    // Arms pivoted at shoulder y = 1.12
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.46, 1.12, 0);
    const leftArmM = new THREE.Mesh(armGeo, armMats);
    leftArmM.position.y = -0.31;
    leftArm.add(leftArmM);
    char.add(leftArm);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.46, 1.12, 0);
    const rightArmM = new THREE.Mesh(armGeo, armMats);
    rightArmM.position.y = -0.31;
    rightArm.add(rightArmM);
    char.add(rightArm);

    // Big cute chibi head + subtle hair-fringe cap + crown tuft
    const head = new THREE.Group();
    head.position.set(0, 1.14, 0);
    const headM = new THREE.Mesh(headGeo, headMats);
    headM.position.y = 0.47;
    const capM = new THREE.Mesh(capGeo, fringeMats);
    capM.position.y = 0.5;
    const tuftGeo = new THREE.BoxGeometry(0.18, 0.1, 0.18);
    const tuftMat = new THREE.MeshLambertMaterial({ color: 0x4d3219 });
    const tuft = new THREE.Mesh(tuftGeo, tuftMat);
    tuft.position.set(-0.18, 1.02, 0.08);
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
        m.position.set((Math.random() - 0.5) * 0.9, 1.1 + Math.random() * 1.1, (Math.random() - 0.5) * 0.5);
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
      shadowMat.opacity = Math.max(0.16, 0.4 - char.position.y * 0.08);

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
