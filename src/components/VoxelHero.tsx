import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Voxel likeness of Nithin KS standing on a floating alpine grass block:
 * curly dark hair, aviator glasses with sky-blue reflection, neat beard, white shirt,
 * navy blazer, waving right hand, blinking eyes, mouse head-tracking, and click-to-jump!
 */
export function VoxelHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0.35, 2.35, 8.6);
    camera.lookAt(0, 1.35, 0);

    // Bright alpine daylight 3-point lighting
    scene.add(new THREE.HemisphereLight(0xdff3ff, 0x3b6e3f, 1.05));
    const sun = new THREE.DirectionalLight(0xfff6dc, 1.35);
    sun.position.set(5, 9, 6);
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

    // ---------- Floating Alpine Grass Voxel Island ----------
    const island = new THREE.Group();
    const grassTop = 0x57b357;
    const grassSide = 0x459445;
    const dirt = 0x7c5338;
    const dirtDark = 0x623f2a;
    const stone = 0x7d8a97;

    // Stepped voxel platform layers
    addVoxel(island, 0, -0.25, 0, grassTop, 4.6, 0.45, 4.2);
    addVoxel(island, 0, -0.58, 0, grassSide, 4.4, 0.25, 4.0);
    addVoxel(island, 0, -0.95, 0, dirt, 4.0, 0.55, 3.6);
    addVoxel(island, 0, -1.38, 0, dirtDark, 3.1, 0.42, 2.8);
    addVoxel(island, 0, -1.72, 0, stone, 1.9, 0.36, 1.7);

    // Tiny alpine flowers, tufts & mini pixel stone on turf
    addVoxel(island, -1.65, 0.14, 1.15, 0x3b8c3f, 0.32, 0.32, 0.32);
    addVoxel(island, -1.65, 0.34, 1.15, 0xffd166, 0.24, 0.24, 0.24);
    addVoxel(island, 1.55, 0.14, -1.05, 0x3b8c3f, 0.28, 0.28, 0.28);
    addVoxel(island, 1.55, 0.32, -1.05, 0xff6b6b, 0.24, 0.24, 0.24);
    addVoxel(island, 1.72, 0.14, 1.18, 0x9aa5b1, 0.52, 0.34, 0.44);
    addVoxel(island, -1.45, 0.1, -1.25, 0x8e99a6, 0.42, 0.24, 0.38);
    addVoxel(island, -1.0, 0.08, 1.55, 0xfff3bf, 0.22, 0.22, 0.22);

    // Tiny floating pine sprout on the back-left corner
    addVoxel(island, -1.65, 0.3, -0.85, 0x6b442a, 0.26, 0.65, 0.26);
    addVoxel(island, -1.65, 0.8, -0.85, 0x245d3b, 0.95, 0.46, 0.95);
    addVoxel(island, -1.65, 1.2, -0.85, 0x2f754a, 0.68, 0.42, 0.68);
    addVoxel(island, -1.65, 1.56, -0.85, 0x42915d, 0.38, 0.36, 0.38);

    world.add(island);

    // ---------- Nithin KS 3D Voxel Character ----------
    const char = new THREE.Group();
    char.position.y = 0.0;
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

    // Legs & sneakers
    addVoxel(char, -0.34, 0.66, 0, pants, 0.5, 1.0, 0.54);
    addVoxel(char, 0.34, 0.66, 0, pants, 0.5, 1.0, 0.54);
    addVoxel(char, -0.34, 0.14, 0.12, shoe, 0.52, 0.28, 0.72);
    addVoxel(char, 0.34, 0.14, 0.12, shoe, 0.52, 0.28, 0.72);
    // White sneaker soles
    addVoxel(char, -0.34, 0.04, 0.12, shirt, 0.54, 0.08, 0.74);
    addVoxel(char, 0.34, 0.04, 0.12, shirt, 0.54, 0.08, 0.74);

    // Torso: Navy blazer + crisp white shirt V + silver chain!
    addVoxel(char, 0, 1.66, 0, navy, 1.28, 1.12, 0.66);
    addVoxel(char, 0, 1.72, 0.31, shirt, 0.44, 0.94, 0.1);
    // Blazer lapels
    addVoxel(char, -0.34, 1.84, 0.34, navyDark, 0.26, 0.68, 0.08);
    addVoxel(char, 0.34, 1.84, 0.34, navyDark, 0.26, 0.68, 0.08);
    // Tiny collar wings & silver chain pixel accent
    addVoxel(char, -0.18, 2.16, 0.36, shirt, 0.16, 0.12, 0.08);
    addVoxel(char, 0.18, 2.16, 0.36, shirt, 0.16, 0.12, 0.08);
    addVoxel(char, 0, 2.02, 0.38, silver, 0.24, 0.07, 0.06);

    // Left arm (relaxed at side holding mini pixel laptop/notebook!)
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.82, 2.1, 0);
    addVoxel(leftArm, 0, -0.44, 0, navy, 0.36, 0.9, 0.42);
    addVoxel(leftArm, 0, -0.96, 0, skin, 0.3, 0.26, 0.32);
    char.add(leftArm);

    // Right arm (friendly waving hand!)
    const rightArm = new THREE.Group();
    rightArm.position.set(0.84, 2.1, 0);
    addVoxel(rightArm, 0, -0.44, 0, navy, 0.36, 0.9, 0.42);
    addVoxel(rightArm, 0, -0.96, 0, skin, 0.3, 0.26, 0.32);
    char.add(rightArm);

    // Neck
    addVoxel(char, 0, 2.3, 0, skin, 0.48, 0.24, 0.44);

    // Head group (tracks mouse smoothly!)
    const head = new THREE.Group();
    head.position.set(0, 2.42, 0);
    char.add(head);

    // Face block
    addVoxel(head, 0, 0.56, 0, skin, 1.32, 1.18, 1.16);
    // Ears
    addVoxel(head, -0.71, 0.52, -0.02, skin, 0.16, 0.3, 0.22);
    addVoxel(head, 0.71, 0.52, -0.02, skin, 0.16, 0.3, 0.22);

    // Neat beard & mustache
    addVoxel(head, 0, 0.14, 0.42, hair, 1.3, 0.28, 0.42);
    addVoxel(head, -0.58, 0.36, 0.36, hair, 0.18, 0.34, 0.5);
    addVoxel(head, 0.58, 0.36, 0.36, hair, 0.18, 0.34, 0.5);
    addVoxel(head, 0, 0.33, 0.59, hair, 0.52, 0.12, 0.08);
    // Subtle smile lip
    addVoxel(head, 0, 0.2, 0.61, 0x9c5b49, 0.32, 0.08, 0.06);

    // Blinking eyes behind glasses
    const eyeLeft = addVoxel(head, -0.32, 0.62, 0.58, 0x11151b, 0.14, 0.16, 0.06);
    const eyeRight = addVoxel(head, 0.32, 0.62, 0.58, 0x11151b, 0.14, 0.16, 0.06);

    // Eyebrows
    addVoxel(head, -0.32, 0.84, 0.58, hair, 0.34, 0.08, 0.06);
    addVoxel(head, 0.32, 0.84, 0.58, hair, 0.34, 0.08, 0.06);

    // Nose
    addVoxel(head, 0, 0.48, 0.62, 0xb87f57, 0.16, 0.2, 0.14);

    // Signature Aviator Glasses with crisp blue-reflective voxel tint!
    const leftLens = new THREE.Mesh(
      boxGeo,
      new THREE.MeshLambertMaterial({ color: lens, transparent: true, opacity: 0.46 })
    );
    leftLens.position.set(-0.32, 0.62, 0.65);
    leftLens.scale.set(0.42, 0.34, 0.05);
    head.add(leftLens);

    const rightLens = new THREE.Mesh(
      boxGeo,
      new THREE.MeshLambertMaterial({ color: lens, transparent: true, opacity: 0.46 })
    );
    rightLens.position.set(0.32, 0.62, 0.65);
    rightLens.scale.set(0.42, 0.34, 0.05);
    head.add(rightLens);
    disposables.push(leftLens.material, rightLens.material);

    // Glasses frames (top bar, double aviator bridge, bottom & outer rims)
    addVoxel(head, 0, 0.78, 0.67, glassesFrame, 1.18, 0.06, 0.06);
    addVoxel(head, 0, 0.68, 0.67, glassesFrame, 0.26, 0.05, 0.06);
    addVoxel(head, -0.32, 0.44, 0.67, glassesFrame, 0.46, 0.05, 0.06);
    addVoxel(head, 0.32, 0.44, 0.67, glassesFrame, 0.46, 0.05, 0.06);
    addVoxel(head, -0.55, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    addVoxel(head, -0.1, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    addVoxel(head, 0.1, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    addVoxel(head, 0.55, 0.62, 0.67, glassesFrame, 0.06, 0.38, 0.06);
    // Temple arms
    addVoxel(head, -0.68, 0.66, 0.32, glassesFrame, 0.06, 0.06, 0.68);
    addVoxel(head, 0.68, 0.66, 0.32, glassesFrame, 0.06, 0.06, 0.68);

    // Fluffy curly voxel hair crown (matches Nithin's signature curls!)
    addVoxel(head, 0, 1.24, -0.02, hair, 1.48, 0.36, 1.32);
    addVoxel(head, 0, 1.42, 0.04, hairHi, 1.12, 0.26, 1.06);
    addVoxel(head, -0.45, 1.4, -0.1, hair, 0.54, 0.28, 0.72);
    addVoxel(head, 0.42, 1.38, 0.12, hairHi, 0.56, 0.28, 0.78);
    addVoxel(head, -0.25, 1.1, 0.56, hair, 0.42, 0.22, 0.28);
    addVoxel(head, 0.24, 1.08, 0.56, hairHi, 0.44, 0.24, 0.28);
    addVoxel(head, 0.58, 1.02, 0.36, hair, 0.36, 0.36, 0.42);
    // Back & side hair volume
    addVoxel(head, 0, 0.78, -0.58, hair, 1.44, 0.96, 0.34);
    addVoxel(head, -0.7, 0.92, -0.08, hair, 0.26, 0.72, 1.06);
    addVoxel(head, 0.7, 0.92, -0.08, hair, 0.26, 0.72, 1.06);
    // Top curly tufts
    addVoxel(head, -0.12, 1.56, 0.22, hair, 0.38, 0.18, 0.36);
    addVoxel(head, 0.28, 1.54, -0.18, hairHi, 0.36, 0.18, 0.34);

    // Floating celebratory voxel sparkles (pop on click!)
    const sparkles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
    const spawnSparkles = () => {
      const cols = [0xffd166, 0x70d6ff, 0xff70a6, 0xa9e5bb, 0xffffff];
      for (let i = 0; i < 14; i++) {
        const m = new THREE.Mesh(boxGeo, getMat(cols[i % cols.length]));
        m.scale.setScalar(0.16 + Math.random() * 0.1);
        m.position.set(
          (Math.random() - 0.5) * 1.4,
          1.8 + Math.random() * 1.6,
          (Math.random() - 0.5) * 1.0
        );
        world.add(m);
        sparkles.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 3.8,
            2.2 + Math.random() * 2.8,
            (Math.random() - 0.5) * 2.4
          ),
          life: 1.0,
        });
      }
    };

    // Interactive mouse tracking & click-to-jump
    let mouseX = 0;
    let mouseY = 0;
    let jumpVel = 0;
    let jumpY = 0;
    let spinVel = 0;
    let spinY = -0.22;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onClick = () => {
      if (jumpY < 0.05) {
        jumpVel = 6.2;
        spinVel = 7.8;
        spawnSparkles();
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let last = performance.now();
    const start = last;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) * 0.001));
      last = now;
      const t = (now - start) * 0.001;

      if (!prefersReducedMotion) {
        // Gentle floating alpine island bob
        world.position.y = Math.sin(t * 1.45) * 0.14;

        // Friendly waving right arm!
        rightArm.rotation.z = 2.45 + Math.sin(t * 4.8) * 0.34;
        leftArm.rotation.z = -0.14 + Math.sin(t * 1.8) * 0.06;

        // Periodic blink
        const blinkCycle = t % 3.8;
        const eyeScaleY = blinkCycle > 3.62 ? 0.16 : 1.0;
        eyeLeft.scale.y = 0.16 * eyeScaleY;
        eyeRight.scale.y = 0.16 * eyeScaleY;
      }

      // Click jump physics
      if (jumpY > 0 || jumpVel !== 0) {
        jumpVel -= 18 * dt;
        jumpY += jumpVel * dt;
        if (jumpY <= 0) {
          jumpY = 0;
          jumpVel = 0;
        }
      }
      char.position.y = jumpY;

      // Spin decay back to hero angle
      spinVel *= Math.exp(-3.4 * dt);
      spinY += spinVel * dt;
      if (Math.abs(spinVel) < 0.05) {
        spinY += (-0.22 + mouseX * 0.28 - spinY) * (1 - Math.exp(-5 * dt));
      }
      world.rotation.y = spinY;

      // Smooth head tracking toward cursor
      head.rotation.y += (mouseX * 0.36 - head.rotation.y) * (1 - Math.exp(-7 * dt));
      head.rotation.x += (mouseY * 0.18 - head.rotation.x) * (1 - Math.exp(-7 * dt));

      // Update sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life -= dt * 1.1;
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
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="voxel-canvas" aria-label="Interactive 3D voxel character of Nithin KS — click to jump" />;
}
