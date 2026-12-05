// ana sayfadaki Ateş: çizimin yerine fotoğraftan üretilmiş küçük 3d model
// sayfa açılıp boşa çıkınca yükleniyor, o zamana kadar (ya da webgl yoksa) çizim duruyor
// animasyon yok: sürükleyince dönüyor, tıklayınca eskisi gibi havlıyor
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL = "ates-3d/ates.glb";
const VIEW = new THREE.Vector3(1.1, 0.45, 1.3).normalize(); // karttaki ilk açıyla aynı
const PAD = 0.1; // gölge kesilmesin diye alttan pay, css'te geri alınıyor

let renderer, scene, cam, pivot, canvas, host;
let frame = null; // modelin kamerada kapladığı alan
let dirty = false;
let lastW = 0;

function supportsGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) {
    return false;
  }
}

// masaüstünde ağacın dibindeki köpek, telefonda asmanın dibindeki. hangisi görünüyorsa
function visibleDog() {
  const dogs = document.querySelectorAll("button.dog");
  for (const d of dogs) if (d.getClientRects().length && d.offsetWidth) return d;
  return null;
}

function setup(gltf) {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  canvas = renderer.domElement;
  canvas.className = "dog-3d";
  canvas.setAttribute("aria-hidden", "true");

  scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  scene.add(new THREE.HemisphereLight(0xfff6ea, 0x8a7a6a, 0.9));
  const fill = new THREE.DirectionalLight(0xffffff, 0.6);
  fill.position.set(-2, 1.5, -1.5);
  scene.add(fill);
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(1.5, 3, 2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -0.8, right: 0.8, top: 0.8, bottom: -0.8, near: 0.1, far: 8 });
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.ShadowMaterial({ opacity: 0.22 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // modeli 1 birimlik kutuya sığdır, ayakları y=0'a, ortası dönme eksenine
  const m = gltf.scene;
  m.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    [].concat(o.material).forEach((x) => { x.metalness = 0; x.roughness = 0.85; x.envMapIntensity = 0.9; });
  });
  const b = new THREE.Box3().setFromObject(m);
  const s = b.getSize(new THREE.Vector3());
  const c = b.getCenter(new THREE.Vector3());
  const k = 1 / Math.max(s.x, s.y, s.z);
  m.scale.setScalar(k);
  m.position.set(-c.x * k, -b.min.y * k, -c.z * k);
  pivot = new THREE.Group();
  pivot.add(m);
  scene.add(pivot);

  // ortografik kamera, küçük boyutta perspektif bozulması olmasın
  cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 20);
  const target = new THREE.Vector3(0, (s.y * k) / 2, 0);
  cam.position.copy(target).addScaledVector(VIEW, 4);
  cam.lookAt(target);
  cam.updateMatrixWorld();

  // her yöne dönünce de sığsın diye: kutunun köşelerini 16 açıda kameraya izdüşür
  const half = new THREE.Vector3(s.x * k, s.y * k, s.z * k).multiplyScalar(0.5);
  const mid = new THREE.Vector3(0, half.y, 0);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const p = new THREE.Vector3();
  for (let a = 0; a < 16; a++) {
    const rot = new THREE.Matrix4().makeRotationY((a / 16) * Math.PI * 2);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      p.set(sx * half.x, sy * half.y, sz * half.z).applyMatrix4(rot).add(mid);
      p.applyMatrix4(cam.matrixWorldInverse);
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    }
  }
  // kutu gerçek köpekten iri, biraz içeri çek
  const w = (maxX - minX) * 0.86;
  const h = (maxY - minY) * 0.86;
  const cx = (minX + maxX) / 2;
  // ayaklar (ön ayak, kameraya en yakın) kutunun alt kenarına yakın duruyor
  const bottom = minY + (maxY - minY) * 0.1;
  frame = { cx, w, bottom, h };
}

function fitCamera() {
  if (!host || !frame) return;
  const cw = host.clientWidth;
  if (!cw || cw === lastW) return; // dom her kıpırdadığında baştan çizmesin
  lastW = cw;
  // genişlik dolsun, yükseklik oranla gelsin
  const ch = Math.round((cw * frame.h) / frame.w * (1 + PAD));
  renderer.setSize(cw, ch, false);
  canvas.style.width = cw + "px";
  canvas.style.height = ch + "px";
  canvas.style.marginBottom = -Math.round(ch * PAD * 0.7) + "px";
  const unitsPerPx = frame.w / cw;
  cam.left = frame.cx - frame.w / 2;
  cam.right = frame.cx + frame.w / 2;
  cam.bottom = frame.bottom - ch * PAD * unitsPerPx;
  cam.top = cam.bottom + ch * unitsPerPx;
  cam.updateProjectionMatrix();
  dirty = true;
}

// görünen köpeğe tak. ağaç yeniden çizilirse ya da telefon/masaüstü değişirse yeniden
function attach() {
  const dog = visibleDog();
  if (!dog) return;
  if (dog !== host) {
    if (host) host.classList.remove("is-3d");
    host = dog;
    host.classList.add("is-3d");
    host.appendChild(canvas);
    lastW = 0;
  }
  fitCamera();
}

function bindDrag() {
  let startX = 0, startRot = 0, dragging = false, moved = false;
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    startRot = pivot.rotation.y;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    pivot.rotation.y = startRot + dx * 0.025;
    dirty = true;
  });
  const end = () => { dragging = false; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  // sürükleme bitince köpek havlamasın, sadece tıklayınca
  canvas.addEventListener("click", (e) => {
    if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
  }, true);
}

function loop() {
  if (dirty && host) {
    renderer.render(scene, cam);
    dirty = false;
  }
  requestAnimationFrame(loop);
}

function start() {
  if (!supportsGL()) return;
  new GLTFLoader().load(MODEL, (gltf) => {
    setup(gltf);
    bindDrag();
    attach();
    let queued = false;
    const later = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; attach(); });
    };
    window.addEventListener("resize", later);
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
    loop();
  }, undefined, () => { /* model gelmezse çizim kalsın */ });
}

// ilk boyamayı yavaşlatmasın
function whenIdle() {
  if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 3000 });
  else setTimeout(start, 800);
}
if (document.readyState === "complete") whenIdle();
else window.addEventListener("load", whenIdle, { once: true });
