"use client";

/* Three.js uniforms are intentionally updated in the render loop. */
/* eslint-disable react-hooks/immutability, react-hooks/set-state-in-effect */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const vertexShader = `
attribute vec3 color;
attribute vec3 aStart;
attribute float aDelay;
attribute float aDrift;
uniform float uTime, uIntro, uYaw, uPitch, uPixelRatio, uScanY, uEyeGlow, uMobile;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float progress = clamp((uIntro * 2.2 - aDelay) / 1.6, 0.0, 1.0);
  float eased = 1.0 - pow(1.0 - progress, 3.0);
  vec3 p = mix(aStart, position, eased);
  float drift = mod(max(uTime - 2.2, 0.0) + aDelay * 6.0, 4.0);
  p.y += aDrift * drift * 0.06 * step(2.2, uTime);
  float cy = cos(uYaw), sy = sin(uYaw), cx = cos(uPitch), sx = sin(uPitch);
  p = vec3(cy*p.x + sy*p.z, p.y, -sy*p.x + cy*p.z);
  p = vec3(p.x, cx*p.y - sx*p.z, sx*p.y + cx*p.z);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float depth = clamp((p.z + 0.5), 0.0, 1.0);
  gl_PointSize = mix(1.4, 2.6, depth) * uPixelRatio;
  gl_Position = projectionMatrix * mv;
  float scan = exp(-pow((position.y - uScanY) / 0.03, 2.0));
  float eye = exp(-pow(length((position.xy - vec2(-0.149, 0.007)) / vec2(0.055, 0.035)), 2.0))
            + exp(-pow(length((position.xy - vec2(0.144, 0.007)) / vec2(0.055, 0.035)), 2.0));
  vColor = mix(color, vec3(0.475, 0.345, 1.0), (1.0-eased)*0.75);
  vColor = mix(vColor, vec3(0.475, 0.345, 1.0), scan * 0.65);
  vColor = mix(vColor, vec3(0.133, 0.796, 0.91), clamp(eye * uEyeGlow, 0.0, 1.0));
  vAlpha = mix(mix(0.35, 0.95, depth), mix(0.18, 0.45, depth), uMobile) * (1.0 - aDrift * smoothstep(0.0, 4.0, drift) * step(2.2, uTime));
}`;
const fragmentShader = `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  float alpha = 1.0 - smoothstep  (0.3, 0.5, d);
  gl_FragColor = vec4(vColor, vAlpha * alpha);
}`;

type CloudData = { geometry: THREE.BufferGeometry; count: number };
let assetPromise: Promise<ArrayBuffer> | undefined;
function loadAsset() {
  assetPromise ??= fetch("/media/hero/encomm-pointcloud-head.bin").then((response) => {
    if (!response.ok) throw new Error("Point cloud unavailable");
    return response.arrayBuffer();
  });
  return assetPromise;
}
function parseCloud(buffer: ArrayBuffer): CloudData {
  const view = new DataView(buffer);
  if (buffer.byteLength !== 216012 || view.getUint32(0, false) !== 0x45435043 || view.getUint16(4, true) !== 1 || view.getUint16(6, true) !== 0 || view.getUint32(8, true) !== 24000) throw new Error("Invalid point cloud");
  const count = window.innerWidth < 768 ? 12000 : 24000;
  const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3), starts = new Float32Array(count * 3);
  const delays = new Float32Array(count), drift = new Float32Array(count);
  let seed = 1234567;
  const random = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < 3; j++) {
      positions[i * 3 + j] = view.getInt16(12 + (i * 3 + j) * 2, true) / 32767;
      colors[i * 3 + j] = view.getUint8(12 + 24000 * 6 + i * 3 + j) / 255;
    }
    const z = random() * 2 - 1, angle = random() * Math.PI * 2, radius = 1.2 + random() * 1.2, ring = Math.sqrt(1 - z * z);
    starts.set([radius * ring * Math.cos(angle), radius * z, radius * ring * Math.sin(angle)], i * 3);
    delays[i] = random() * 0.6;
    drift[i] = random() < 0.035 ? 1 : 0;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aStart", new THREE.BufferAttribute(starts, 3));
  geometry.setAttribute("aDelay", new THREE.BufferAttribute(delays, 1));
  geometry.setAttribute("aDrift", new THREE.BufferAttribute(drift, 1));
  return { geometry, count };
}

function Cloud({ geometry, reduced, pointer }: { geometry: THREE.BufferGeometry; reduced: boolean; pointer: React.RefObject<{ x: number; y: number; active: boolean }> }) {
  const width = useThree((state) => state.size.width);
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: THREE.NormalBlending,
    uniforms: { uTime: { value: 0 }, uIntro: { value: reduced ? 1 : 0 }, uYaw: { value: 0 }, uPitch: { value: 0 }, uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) }, uScanY: { value: 10 }, uEyeGlow: { value: reduced ? 0.8 : 0 }, uMobile: { value: window.innerWidth < 768 ? 1 : 0 } },
  }), [reduced]);
  useEffect(() => { material.uniforms.uMobile!.value = window.innerWidth < 768 ? 1 : 0; }, [material, width]);
  useEffect(() => () => { material.dispose(); }, [material]);
  useFrame((_, delta) => {
    if (reduced) return;
    const u = material.uniforms;
    u.uTime!.value += Math.min(delta, 0.1);
    const t = u.uTime!.value;
    u.uIntro!.value = Math.min(t / 2.2, 1);
    u.uYaw!.value = THREE.MathUtils.damp(u.uYaw!.value, pointer.current.active ? pointer.current.x * 0.25 : 0.30 * Math.sin(0.7 * t), 3, delta);
    u.uPitch!.value = THREE.MathUtils.damp(u.uPitch!.value, pointer.current.active ? -pointer.current.y * 0.12 : 0, 3, delta);
    u.uScanY!.value = t > 2.2 ? 0.65 - (t % 2.2) / 2.2 * 1.7 : 10;
    u.uEyeGlow!.value = t > 2.2 ? 0.7 + 0.2 * Math.sin(t * 2) : 0;
  });
  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

export default function PointCloudHead({ alt }: { alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const [cloud, setCloud] = useState<CloudData | null>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let alive = true;
    const canvas = document.createElement("canvas");
    if (!canvas.getContext("webgl2") && !canvas.getContext("webgl")) { setFailed(true); return; }
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(media.matches);
    updateMotion(); media.addEventListener("change", updateMotion);
    let geometry: THREE.BufferGeometry | undefined;
    loadAsset().then((buffer) => { if (alive) { const data = parseCloud(buffer); geometry = data.geometry; setCloud(data); } }).catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; media.removeEventListener("change", updateMotion); geometry?.dispose(); };
  }, []);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let intersecting = false;
    const update = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersecting = entry?.isIntersecting ?? false; update(); });
    observer.observe(element); document.addEventListener("visibilitychange", update);
    const hero = element.closest("[data-hero-pin]") ?? element.parentElement;
    const move = (event: Event) => { const e = event as PointerEvent; const rect = hero!.getBoundingClientRect(); pointer.current = { x: THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width * 2 - 1, -1, 1), y: THREE.MathUtils.clamp((e.clientY - rect.top) / rect.height * 2 - 1, -1, 1), active: true }; };
    const leave = () => { pointer.current.active = false; };
    hero?.addEventListener("pointermove", move); hero?.addEventListener("pointerleave", leave);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); hero?.removeEventListener("pointermove", move); hero?.removeEventListener("pointerleave", leave); };
  }, []);
  return <div ref={root} style={{ width: "100%", height: "100%" }}>
    {failed ? <img className="ai-face" src="/ai-face-v2.webp" alt={alt} width="1024" height="1536" fetchPriority="high" /> : cloud && <Canvas aria-hidden="true" dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }} camera={{ position: [0, -0.2, 3], fov: 35 }} frameloop={visible ? (reduced ? "demand" : "always") : "never"} fallback={<img className="ai-face" src="/ai-face-v2.webp" alt={alt} width="1024" height="1536" fetchPriority="high" />}><Cloud geometry={cloud.geometry} reduced={reduced} pointer={pointer} /></Canvas>}
  </div>;
}
