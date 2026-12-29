"use client";

import { useEffect, useRef } from "react";

/* ───────────── tweakables ─────────────
   FISH_PITCH      radians. Nose still points up -> more negative (-0.6). Nose points down -> less negative (-0.3).
*/
const FISH_PITCH = -0.45;

/* ───────────── background (deep ocean) ───────────── */
const backgroundVertexShader = `
varying vec2 v_uv;
void main() {
    v_uv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const backgroundFragmentShader = `
precision mediump float;
uniform float u_time;
uniform float u_aspect;
uniform vec2 u_pointer;
varying vec2 v_uv;

float seabedP(float x) {
    return -0.36 + sin(x * 2.6) * 0.03 + sin(x * 6.1) * 0.012;
}

void main() {
    vec2 p = (v_uv - 0.5) * vec2(u_aspect, 1.0);
    float time = u_time;

    // deep navy water, lighter toward the surface
    float depth = smoothstep(-0.5, 0.5, p.y);
    vec3 color = mix(vec3(0.002, 0.012, 0.045), vec3(0.008, 0.10, 0.25), depth);
    color += vec3(0.0, 0.04, 0.09) * smoothstep(0.1, 0.5, p.y);

    // slanted god rays from the surface
    vec2 rp = vec2(p.x + p.y * 0.55, p.y);
    float r1 = pow(max(0.0, sin(rp.x * 11.0 + sin(time * 0.17 + rp.y * 2.5) * 1.4 + time * 0.10)), 6.0);
    float r2 = pow(max(0.0, sin(rp.x * 23.0 - time * 0.08 + sin(rp.y * 4.0 - time * 0.2))), 10.0);
    float rayMask = smoothstep(-0.35, 0.5, p.y);
    color += vec3(0.05, 0.20, 0.32) * (r1 * 0.22 + r2 * 0.12) * rayMask;

    // surface shimmer
    float shimmer = sin(p.x * 18.0 + time * 0.9) * sin(p.x * 7.0 - time * 0.6);
    color += vec3(0.08, 0.28, 0.42) * smoothstep(0.40, 0.5, p.y) * (0.5 + 0.5 * shimmer) * 0.5;

    // seabed with moving caustics
    float bed = seabedP(p.x);
    float sand = 1.0 - smoothstep(bed - 0.006, bed + 0.006, p.y);
    float below = clamp((bed - p.y) * 3.0, 0.0, 1.0);
    vec3 sandColor = mix(vec3(0.02, 0.10, 0.17), vec3(0.003, 0.02, 0.05), below);
    float caustic = pow(max(0.0, sin(p.x * 26.0 + sin(p.y * 19.0 + time * 0.5) * 2.0) * sin(p.y * 22.0 - p.x * 9.0 - time * 0.6)), 6.0);
    sandColor += vec3(0.06, 0.25, 0.32) * caustic * 0.35 * (1.0 - below);
    color = mix(color, sandColor, sand);

    // haze hugging the seabed
    color += vec3(0.0, 0.06, 0.10) * exp(-abs(p.y - bed - 0.08) * 9.0) * 0.5 * (1.0 - sand);

    // pointer-following light
    float glow = exp(-length(p - vec2(u_pointer.x * u_aspect * 0.35, 0.42 + u_pointer.y * 0.1)) * 2.2) * 0.2;
    color += vec3(0.07, 0.26, 0.38) * glow;

    // vignette
    float vig = 1.0 - smoothstep(0.25, 1.05, length(p * vec2(0.8, 1.25)));
    color *= mix(0.55, 1.0, vig);

    gl_FragColor = vec4(color, 1.0);
}
`;

/* ───────────── 3D seagrass (instanced blades, swayed on the GPU) ───────────── */
const SEABED_GLSL = `
float seabedW(float wx) {
    float px = wx * 0.5;
    return 2.0 * (-0.36 + sin(px * 2.6) * 0.03 + sin(px * 6.1) * 0.012);
}
`;

const grassVertexShader = `
attribute vec3 aRoot;    // x: -1..1 (scaled by aspect), y: offset, z: layer depth
attribute vec4 aParams;  // height, width, phase, lean
uniform float uGrassTime;
uniform float uAspect;
uniform vec2 uFish;
varying vec2 vUv;
varying float vShade;
varying float vWx;
${SEABED_GLSL}
void main() {
    float t = uv.y;
    float h = aParams.x;
    float bend = t * t;
    float wx = aRoot.x * uAspect;
    float baseY = seabedW(wx) + aRoot.y;
    float ph = aParams.z;

    float swell = sin(uGrassTime * 0.8 + wx * 1.1 + ph) * 0.6
                + sin(uGrassTime * 1.9 + wx * 2.3 + ph * 2.0 + t * 3.0) * 0.25;
    float flutter = sin(uGrassTime * 3.1 + ph * 3.0 + t * 7.0) * 0.025 * t;
    float dx = (swell * 0.2 + aParams.w * 0.3 + flutter) * h * bend;

    // blades part gently as the fish swims over them
    vec2 d = (vec2(wx, baseY + t * h * 0.8) - uFish) * vec2(1.4, 0.9);
    dx += clamp(d.x * 3.0, -1.0, 1.0) * exp(-dot(d, d) * 2.5) * 0.32 * h * bend;

    vec3 pos;
    pos.x = wx + position.x * aParams.y + dx;
    pos.y = baseY + t * h - dx * dx * 0.5 / h;
    pos.z = aRoot.z;

    vUv = uv;
    vShade = fract(sin(ph * 12.9898) * 43758.5453);
    vWx = wx;
    gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.0);
}
`;

const grassFragmentShader = `
precision mediump float;
uniform float uGrassTime;
uniform vec3 uRootColor;
uniform vec3 uTipColor;
uniform vec3 uFogColor;
uniform float uFog;
varying vec2 vUv;
varying float vShade;
varying float vWx;
void main() {
    float t = vUv.y;
    float mid = 1.0 - abs(vUv.x);
    vec3 col = mix(uRootColor, uTipColor, pow(t, 0.8));
    col *= 0.7 + 0.3 * mid;                         // centre rib
    col *= mix(0.65, 1.15, vShade);                 // per-blade variation
    col += vec3(0.05, 0.22, 0.26) * pow(t, 3.0) * 0.5; // surface light on tips
    col += vec3(0.04, 0.15, 0.18) * max(0.0, sin(vWx * 9.0 + uGrassTime * 0.7 + t * 5.0)) * 0.25; // caustic sweep
    col = mix(col, uFogColor, uFog);
    gl_FragColor = vec4(col, 1.0);
}
`;

const auraVertexShader = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const auraFragmentShader = `
precision mediump float;
uniform float uPulse;
varying vec2 vUv;
void main() {
    vec2 q = (vUv - 0.5) * vec2(1.0, 1.5) * 2.0;
    float r = length(q);
    float a = exp(-r * r * 3.2) * (0.22 + 0.10 * uPulse);
    gl_FragColor = vec4(0.10, 0.55, 0.75, a);
}
`;

const GRASS_LAYERS = [
    { count: 120, clumps: 14, spread: 0.10, z: -1.2, h: [0.22, 0.5], w: 0.03, root: [0.01, 0.09, 0.13], tip: [0.04, 0.3, 0.36], fog: 0.62, drop: 0.03 },
    { count: 90, clumps: 12, spread: 0.08, z: -0.55, h: [0.3, 0.68], w: 0.036, root: [0.01, 0.11, 0.14], tip: [0.05, 0.42, 0.44], fog: 0.35, drop: 0.05 },
    { count: 34, clumps: 8, spread: 0.06, z: 0.8, h: [0.25, 0.5], w: 0.05, root: [0.0, 0.05, 0.08], tip: [0.03, 0.26, 0.3], fog: 0.0, drop: 0.08 },
];

/* ───────────── helpers ───────────── */
function disposeObject(root: any) {
    root.traverse((object: any) => {
        object.geometry?.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.filter(Boolean).forEach((material: any) => {
            Object.values(material).forEach((value: any) => value?.isTexture && value.dispose());
            material.dispose();
        });
    });
}

function makeBubbleTexture(THREE: any) {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, "rgba(255,255,255,0.10)");
    grd.addColorStop(0.7, "rgba(255,255,255,0.18)");
    grd.addColorStop(0.88, "rgba(255,255,255,0.9)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
}

function createBladeGeometry(THREE: any, segments = 7) {
    const pos: number[] = [];
    const uvs: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const taper = Math.max(0, 1 - Math.pow(t, 1.6));
        pos.push(-0.5 * taper, t, 0, 0.5 * taper, t, 0);
        uvs.push(-1, t, 1, t);
    }
    for (let i = 0; i < segments; i++) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
        idx.push(a, b, c, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    return geo;
}

export default function FishAnimation() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let cancelled = false;
        let cleanup = () => {};
        const start = async () => {
        const [THREE, fbxLoaderModule, gltfLoaderModule] = await Promise.all([
            import("three"),
            import("three/examples/jsm/loaders/FBXLoader.js"),
            import("three/examples/jsm/loaders/GLTFLoader.js"),
        ]);
        if (cancelled) return;
        const { FBXLoader } = fbxLoaderModule;
        const { GLTFLoader } = gltfLoaderModule;

        let renderer: any;
        try {
            renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
        } catch {
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
        renderer.outputEncoding = THREE.sRGBEncoding;

        const scene: any = new THREE.Scene();
        const camera: any = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
        camera.position.z = 10;

        /* background */
        const backgroundMaterial: any = new THREE.ShaderMaterial({
            uniforms: {
                u_time: { value: 0 },
                u_aspect: { value: 1 },
                u_pointer: { value: new THREE.Vector2(0, 0) },
            },
            vertexShader: backgroundVertexShader,
            fragmentShader: backgroundFragmentShader,
            depthWrite: false,
            depthTest: false,
        });
        const background = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), backgroundMaterial);
        background.position.z = -8;
        background.renderOrder = -1000;
        scene.add(background);

        /* seagrass */
        const grassShared = {
            uGrassTime: { value: 0 },
            uAspect: { value: 1 },
            uFish: { value: new THREE.Vector2(0, 0) },
        };
        GRASS_LAYERS.forEach((cfg) => {
            const base = createBladeGeometry(THREE);
            const geo: any = new THREE.InstancedBufferGeometry();
            geo.index = base.index;
            geo.setAttribute("position", base.attributes.position);
            geo.setAttribute("uv", base.attributes.uv);
            geo.instanceCount = cfg.count;
            const roots = new Float32Array(cfg.count * 3);
            const params = new Float32Array(cfg.count * 4);
            const clumps = Array.from({ length: cfg.clumps }, () => Math.random() * 2 - 1);
            for (let i = 0; i < cfg.count; i++) {
                const c = clumps[Math.floor(Math.random() * clumps.length)];
                const x = Math.random() < 0.65
                    ? c + (Math.random() + Math.random() - 1) * cfg.spread
                    : Math.random() * 2.1 - 1.05;
                roots.set([THREE.MathUtils.clamp(x, -1.05, 1.05), -Math.random() * cfg.drop, cfg.z + Math.random() * 0.08], i * 3);
                params.set([
                    cfg.h[0] + Math.random() * (cfg.h[1] - cfg.h[0]),
                    cfg.w * (0.7 + Math.random() * 0.6),
                    Math.random() * Math.PI * 2,
                    Math.random() - 0.5,
                ], i * 4);
            }
            geo.setAttribute("aRoot", new THREE.InstancedBufferAttribute(roots, 3));
            geo.setAttribute("aParams", new THREE.InstancedBufferAttribute(params, 4));
            const mat = new THREE.ShaderMaterial({
                uniforms: {
                    ...grassShared,
                    uRootColor: { value: new THREE.Vector3(...cfg.root) },
                    uTipColor: { value: new THREE.Vector3(...cfg.tip) },
                    uFogColor: { value: new THREE.Vector3(0.01, 0.07, 0.17) },
                    uFog: { value: cfg.fog },
                },
                vertexShader: grassVertexShader,
                fragmentShader: grassFragmentShader,
                side: THREE.DoubleSide,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.frustumCulled = false;
            scene.add(mesh);
        });

        /* lights */
        scene.add(new THREE.HemisphereLight(0x7fd8ff, 0x041c30, 1.5));
        const keyLight = new THREE.DirectionalLight(0xd4f8ff, 2.4);
        keyLight.position.set(-2.5, 4, 5);
        scene.add(keyLight);
        const blueLight = new THREE.PointLight(0x168cff, 3.2, 7);
        blueLight.position.set(1.5, 0.8, 2.5);
        scene.add(blueLight);
        const fishRimLight = new THREE.PointLight(0x4dd9ff, 5, 4);
        const fishWarmLight = new THREE.PointLight(0xffa24d, 3, 3.5);
        scene.add(fishRimLight, fishWarmLight);

        const aspect = { value: 1 };
        const section = canvas.closest(".ca-cta-area");
        const fishPath: any = new THREE.Group();
        fishPath.position.z = 0.15;
        const fishOrientation: any = new THREE.Group();
        fishPath.add(fishOrientation);
        scene.add(fishPath);

        /* soft glow halo behind the fish */
        const aura: any = new THREE.Mesh(
            new THREE.PlaneGeometry(2.6, 1.8),
            new THREE.ShaderMaterial({
                uniforms: { uPulse: { value: 0 } },
                vertexShader: auraVertexShader,
                fragmentShader: auraFragmentShader,
                transparent: true,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            }),
        );
        aura.position.z = -0.2;
        scene.add(aura);

        const bubbleRig: any = new THREE.Group();
        scene.add(bubbleRig);
        const bubbleActors: Array<{ model: any; x: number; y: number; speed: number; phase: number }> = [];
        const mixers: any[] = [];
        let fishMixer: any = null;
        const fishMaterials: any[] = [];
        let swimPhase = 0;
        const scrollState = { target: 0, current: 0, lastY: window.scrollY, lastAt: performance.now() };
        const scrollProgressState = { current: 0 };
        let scrollResetTimer = 0;

        const bubbleTexture = makeBubbleTexture(THREE);

        /* ambient floating particles */
        const particlePositions = new Float32Array(72 * 3);
        for (let i = 0; i < 72; i++) {
            particlePositions[i * 3] = Math.random() * 2 - 1;
            particlePositions[i * 3 + 1] = Math.random() * 2 - 1;
            particlePositions[i * 3 + 2] = Math.random() * 1.4 - 1.2;
        }
        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
        scene.add(new THREE.Points(particleGeometry, new THREE.PointsMaterial({
            color: 0xb7efff, size: 0.02, map: bubbleTexture, transparent: true, opacity: 0.55, depthWrite: false,
        })));

        /* bubbles streaming from the mouth */
        const TRAIL = 28;
        const trailPositions = new Float32Array(TRAIL * 3);
        const trailLife = new Float32Array(TRAIL);
        for (let i = 0; i < TRAIL; i++) {
            trailLife[i] = -Math.random() * 3;
            trailPositions[i * 3 + 1] = -5;
        }
        const trailGeometry = new THREE.BufferGeometry();
        trailGeometry.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3));
        scene.add(new THREE.Points(trailGeometry, new THREE.PointsMaterial({
            color: 0xdff8ff, size: 0.05, map: bubbleTexture, transparent: true, opacity: 0.85, depthWrite: false,
        })));

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let disposed = false;

        const normalizeModel = (model: any, targetWidth: number, orientation?: any) => {
            if (orientation) model.quaternion.premultiply(orientation);
            model.updateMatrixWorld(true);
            const bounds = new THREE.Box3().setFromObject(model);
            const size = bounds.getSize(new THREE.Vector3());
            model.position.sub(bounds.getCenter(new THREE.Vector3()));
            const wrapper = new THREE.Group();
            wrapper.add(model);
            wrapper.scale.setScalar(targetWidth / Math.max(size.x, size.y, size.z));
            return wrapper;
        };

        const prepareFishMaterial = (m: any) => {
            // lit PBR material so lights actually affect the fish (unlit materials ignore lights)
            const std = m.isMeshStandardMaterial ? m : new THREE.MeshStandardMaterial({
                map: m.map ?? null,
                color: m.color ?? 0xffffff,
                normalMap: m.normalMap ?? null,
                alphaMap: m.alphaMap ?? null,
                transparent: m.transparent,
                opacity: m.opacity,
                alphaTest: m.alphaTest,
            });
            std.side = THREE.DoubleSide;
            std.roughness = Math.min(std.roughness ?? 0.5, 0.5);
            std.metalness = Math.min(std.metalness ?? 0, 0.2);
            std.emissive.set(0x1f7fa8);
            if (std.map) std.emissiveMap = std.map;
            std.emissiveIntensity = 0.12;
            std.needsUpdate = true;
            fishMaterials.push(std);
            return std;
        };

        const fishLoader = new GLTFLoader();
        fishLoader.load(
            "/assets/models/fish/betta_splendens.glb",
            (gltf: any) => {
                const fish = gltf.scene;
                if (disposed) {
                    disposeObject(fish);
                    return;
                }

                fish.traverse((object: any) => {
                    if (object.isMesh && !object.isSkinnedMesh) object.visible = false;
                    if (object.isLight) object.visible = false;
                });

                const skinned: any[] = [];
                fish.traverse((object: any) => { if (object.isSkinnedMesh) skinned.push(object); });
                skinned.forEach((object) => {
                    object.material = Array.isArray(object.material)
                        ? object.material.map(prepareFishMaterial)
                        : prepareFishMaterial(object.material);
                });

                // The GLB's length is local Y, dorsal direction is +Z, and thickness is X.
                // Rotate that basis so length is horizontal and the dorsal fin points up.
                const fishBasisRotation = new THREE.Quaternion()
                    .setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)
                    .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2));
                // that basis leaves the head pointing UP -> turn it so the head points RIGHT
                fishBasisRotation.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -Math.PI / 2));
                const fishModel = normalizeModel(fish, 1.4, fishBasisRotation);
                fishOrientation.add(fishModel);
                const mobileLayout = aspect.value < 1.2;
                fishPath.scale.setScalar(mobileLayout ? 0.68 : 1);
                fishPath.position.y = mobileLayout ? -0.42 : -0.14;

                if (gltf.animations?.length) {
                    const mixer = new THREE.AnimationMixer(fish);
                    const action = mixer.clipAction(gltf.animations[0]);
                    action.setLoop(THREE.LoopRepeat, Infinity);
                    action.play();
                    mixers.push(mixer);
                    fishMixer = mixer;
                }

                if (reducedMotion.matches) renderer.render(scene, camera);
            },
            undefined,
            (error: unknown) => console.error("Unable to load the underwater fish model.", error),
        );

        const bubbleLoader = new FBXLoader();
        bubbleLoader.setResourcePath("/assets/models/bubble/");
        bubbleLoader.load(
            "/assets/models/bubble/Torus Abstract Shape 6.fbx",
            (bubble: any) => {
                if (disposed) {
                    disposeObject(bubble);
                    return;
                }

                bubble.traverse((object: any) => {
                    if (!object.isMesh) return;
                    const materials = Array.isArray(object.material) ? object.material : [object.material];
                    materials.forEach((material: any) => {
                        material.color?.set(0x8cecff);
                        material.specular?.set(0xe8fbff);
                        material.shininess = 120;
                        material.transparent = true;
                        material.opacity = 0.62;
                        material.depthWrite = false;
                    });
                });

                const original = normalizeModel(bubble, 0.2);
                [
                    { x: 0.4, y: -0.55, scale: 0.7, speed: 0.11, phase: 0.0 },
                    { x: 0.48, y: -0.2, scale: 0.42, speed: 0.16, phase: 1.8 },
                ].forEach(({ x, y, scale, speed, phase }, index) => {
                    const model = index === 0 ? original : original.clone(true);
                    model.scale.multiplyScalar(scale);
                    model.position.z = 0.35 + index * 0.08;
                    bubbleRig.add(model);
                    bubbleActors.push({ model, x, y, speed, phase });

                    if (bubble.animations?.length) {
                        const mixer = new THREE.AnimationMixer(model);
                        mixer.clipAction(bubble.animations[0]).play();
                        mixers.push(mixer);
                    }
                });

                if (reducedMotion.matches) renderer.render(scene, camera);
            },
            undefined,
            (error: unknown) => console.error("Unable to load the underwater bubble model.", error),
        );

        let pointerX = 0;
        let pointerY = 0;
        let frameId = 0;
        let visible = false;
        let previousTime = 0;
        const startTime = performance.now();

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            aspect.value = rect.width / rect.height;
            camera.left = -aspect.value;
            camera.right = aspect.value;
            camera.updateProjectionMatrix();
            background.scale.x = aspect.value;
            backgroundMaterial.uniforms.u_aspect.value = aspect.value;
            grassShared.uAspect.value = aspect.value;
            const mobileLayout = aspect.value < 1.2;
            fishPath.scale.setScalar(mobileLayout ? 0.68 : 1);
            fishPath.position.y = mobileLayout ? -0.42 : -0.14;
            bubbleActors.forEach(({ model, x }) => { model.position.x = aspect.value * x; });
            renderer.setSize(rect.width, rect.height, false);
            if (reducedMotion.matches) renderer.render(scene, camera);
        };

        const getSectionProgress = () => {
            if (!section) return 0.5;
            const bounds = section.getBoundingClientRect();
            return THREE.MathUtils.clamp(
                (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height),
                0,
                1,
            );
        };

        const onScroll = () => {
            const now = performance.now();
            const y = window.scrollY;
            const seconds = Math.max((now - scrollState.lastAt) / 1000, 0.016);
            scrollState.target = THREE.MathUtils.clamp((y - scrollState.lastY) / seconds / 1500, -1, 1);
            scrollState.lastY = y;
            scrollState.lastAt = now;
            window.clearTimeout(scrollResetTimer);
            scrollResetTimer = window.setTimeout(() => { scrollState.target = 0; }, 110);
        };

        const animate = (now: number) => {
            const elapsed = (now - startTime) / 1000;
            const delta = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
            previousTime = now;
            scrollState.current = THREE.MathUtils.damp(scrollState.current, scrollState.target, 5.5, delta);
            backgroundMaterial.uniforms.u_time.value = elapsed;
            backgroundMaterial.uniforms.u_pointer.value.set(pointerX, pointerY);
            grassShared.uGrassTime.value = elapsed;

            const mobileLayout = aspect.value < 1.2;
            const scrollProgress = reducedMotion.matches ? 0.5 : getSectionProgress();
            scrollProgressState.current = THREE.MathUtils.damp(scrollProgressState.current, scrollProgress, 6, delta);
            const easedProgress = scrollProgressState.current * scrollProgressState.current * (3 - 2 * scrollProgressState.current);
            const fishScale = mobileLayout ? 0.68 : 1;
            const fishHalfWidth = 0.7 * fishScale;
            const fishStartX = -aspect.value + fishHalfWidth;
            const fishEndX = aspect.value - fishHalfWidth;

            // tail beats faster while the page is scrolling
            const burst = Math.abs(scrollState.current);
            swimPhase += delta * (6 + burst * 8);

            const fx = THREE.MathUtils.lerp(fishStartX, fishEndX, easedProgress) + Math.sin(elapsed * 0.5) * 0.05 * fishScale;
            const fy = (mobileLayout ? -0.42 : -0.14) + (Math.sin(elapsed * 1.1) * 0.022 + Math.sin(swimPhase) * 0.006) * fishScale;
            fishPath.position.x = fx;
            fishPath.position.y = fy;
            grassShared.uFish.value.set(fx, fy);

            if (fishMixer) fishMixer.timeScale = THREE.MathUtils.clamp(1.3 + scrollState.current * 1.2, 0.5, 2.5);
            mixers.forEach((mixer) => mixer.update(delta));

            // levelled body (FISH_PITCH) + gentle swim sway + lean into scroll/pointer
            fishOrientation.rotation.z = FISH_PITCH + Math.sin(swimPhase * 0.5) * 0.04 + scrollState.current * 0.12 - pointerY * 0.12;
            fishOrientation.rotation.y = Math.sin(elapsed * 0.8) * 0.08 + pointerX * 0.05;

            // pulsing glow
            const pulse = Math.sin(elapsed * 1.8) * 0.5 + 0.5;
            fishMaterials.forEach((m) => { m.emissiveIntensity = 0.1 + pulse * 0.12; });
            aura.position.set(fx, fy, -0.2);
            aura.scale.setScalar(fishScale);
            aura.material.uniforms.uPulse.value = pulse;

            // lights follow the fish
            fishRimLight.position.set(fx + 0.6 + Math.sin(elapsed * 1.4) * 0.3, fy + 0.5, 1.2);
            fishRimLight.intensity = 5 + Math.sin(elapsed * 2.2) * 1.4;
            fishWarmLight.position.set(fx - 0.5, fy - 0.2 + Math.cos(elapsed * 1.1) * 0.2, 1);
            keyLight.position.x = -2.5 + Math.sin(elapsed * 0.4) * 1.5;
            blueLight.intensity = 3.2 + Math.sin(elapsed * 1.6) * 0.8;

            // bubbles from the mouth (head is on the right)
            const headX = fx + 0.62 * fishScale;
            for (let i = 0; i < TRAIL; i++) {
                trailLife[i] -= delta * 0.5;
                if (trailLife[i] <= -2) {
                    trailLife[i] = 1;
                    trailPositions[i * 3] = headX + Math.random() * 0.04;
                    trailPositions[i * 3 + 1] = fy + 0.02 + Math.random() * 0.05;
                    trailPositions[i * 3 + 2] = 0.4;
                } else if (trailLife[i] > 0) {
                    trailPositions[i * 3] += Math.sin(elapsed * 3 + i) * 0.0008;
                    trailPositions[i * 3 + 1] += delta * (0.12 + (i % 4) * 0.03);
                } else {
                    trailPositions[i * 3 + 1] = -5;
                }
            }
            trailGeometry.attributes.position.needsUpdate = true;

            bubbleActors.forEach(({ model, x, y, speed, phase }) => {
                model.position.x = aspect.value * x + Math.sin(elapsed * 0.7 + phase) * 0.035;
                model.position.y = ((y + elapsed * speed + 1.1) % 1.65) - 0.82;
                model.rotation.x = Math.sin(elapsed * 0.8 + phase) * 0.12;
                model.rotation.y = elapsed * 0.22 + phase;
                model.rotation.z = Math.sin(elapsed * 0.55 + phase) * 0.1;
            });

            const positions = particleGeometry.attributes.position.array as Float32Array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] += 0.0003 + (i % 5) * 0.00008;
                if (positions[i + 1] > 1) positions[i + 1] = -1;
            }
            particleGeometry.attributes.position.needsUpdate = true;
            renderer.render(scene, camera);

            if (visible && !reducedMotion.matches && !document.hidden) frameId = requestAnimationFrame(animate);
        };

        const setVisible = (nextVisible: boolean) => {
            visible = nextVisible;
            cancelAnimationFrame(frameId);
            if (visible) {
                if (reducedMotion.matches) renderer.render(scene, camera);
                else frameId = requestAnimationFrame(animate);
            }
        };

        resize();
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        const intersectionObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "120px" });
        intersectionObserver.observe(canvas);

        const onPointerMove = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            pointerX = (event.clientX - rect.left) / rect.width - 0.5;
            pointerY = (event.clientY - rect.top) / rect.height - 0.5;
        };
        const onVisibilityChange = () => setVisible(visible);
        const onMotionChange = () => setVisible(visible);
        canvas.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        document.addEventListener("visibilitychange", onVisibilityChange);
        reducedMotion.addEventListener("change", onMotionChange);

        cleanup = () => {
            disposed = true;
            cancelAnimationFrame(frameId);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            canvas.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("scroll", onScroll);
            window.clearTimeout(scrollResetTimer);
            document.removeEventListener("visibilitychange", onVisibilityChange);
            reducedMotion.removeEventListener("change", onMotionChange);
            mixers.forEach((mixer) => mixer.stopAllAction());
            disposeObject(scene);
            renderer.dispose();
        };
        };

        void start().catch((error) => console.error("Unable to initialize the fish animation.", error));
        return () => {
            cancelled = true;
            cleanup();
        };
    }, []);

    return <canvas ref={canvasRef} className="ca-cta-webgl" aria-hidden="true" />;
}
