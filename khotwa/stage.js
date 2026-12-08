/* خطوة - عرض حذاء ثلاثي الأبعاد يلف لوحده ويمكن سحبه للتدوير.
   لو وضعتي ملف نموذج حقيقي باسم images/model.glb يظهر بدل الحذاء المبني بالأشكال. */
(function () {
  'use strict';
  var host = document.getElementById('stage');
  if (!host) return;

  function fallback() {
    host.insertAdjacentHTML('afterbegin', '<svg class="stage__fallback" viewBox="0 0 120 80" aria-hidden="true"><path d="M10 48C10 40 16 34 24 34L40 30C46 22 54 22 60 30C66 38 80 40 96 46C108 50 112 54 112 60L112 64L10 64Z" fill="#e5705f" stroke="#3a3a40" stroke-width="1.5"/><path d="M10 58h102v7H10z" fill="#fff" stroke="#3a3a40" stroke-width="1.5"/></svg>');
  }
  var T = window.THREE, renderer;
  if (!T) { fallback(); return; }
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { fallback(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.setAttribute('aria-label', 'حذاء ثلاثي الأبعاد، اسحبي لتدويره');
  host.insertBefore(renderer.domElement, host.firstChild);

  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 2.4, 8.4);
  scene.add(new T.HemisphereLight(0xffffff, 0x8a8a80, 0.75));
  var key = new T.DirectionalLight(0xffffff, 0.7); key.position.set(3, 6, 5); scene.add(key);
  var rim = new T.DirectionalLight(0xffffff, 0.4); rim.position.set(-4, 2, -5); scene.add(rim);

  /* ---------- الحذاء: مبني من أشكال بسيطة ---------- */
  var group = new T.Group(); scene.add(group);
  var shoe = new T.Group(); group.add(shoe);
  var upperMat = new T.MeshStandardMaterial({ color: 0xe5705f, roughness: 0.78, side: T.DoubleSide });
  var whiteMat = new T.MeshStandardMaterial({ color: 0xf6f3ee, roughness: 0.6, side: T.DoubleSide });
  var darkMat = new T.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.9, side: T.DoubleSide });

  function heightAt(x) { var t = Math.min(1, Math.max(0, (x + 0.9) / 1.9)); return 1.15 - 0.7 * t * t * (3 - 2 * t); }
  function radiusAt(x) { return x < 0.2 ? 0.64 : Math.max(0.2, 0.64 - (x - 0.2) * 0.22); }
  function yTop(x) { return 0.05 + radiusAt(x) * heightAt(x); }
  function lathe(points) {
    var g = new T.LatheGeometry(points.map(function (p) { return new T.Vector2(p[0], p[1]); }), 56);
    g.rotateZ(-Math.PI / 2);
    var pos = g.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      y = y > 0 ? y * heightAt(x) : Math.max(y * 0.3, -0.12);
      pos.setXYZ(i, x, y, z * 0.92);
    }
    g.computeVertexNormals(); return g;
  }
  var upper = new T.Mesh(lathe([[0, -1.68], [0.3, -1.62], [0.5, -1.45], [0.6, -1.1], [0.64, -0.6], [0.64, 0], [0.62, 0.5], [0.56, 1.0], [0.46, 1.45], [0.28, 1.78], [0.08, 1.92], [0, 1.94]]), upperMat);
  var heelCap = new T.Mesh(lathe([[0.32, -1.66], [0.5, -1.48], [0.6, -1.22]]), whiteMat);
  var toeCap = new T.Mesh(lathe([[0.5, 1.35], [0.36, 1.68], [0.17, 1.86], [0.04, 1.95]]), whiteMat);
  [upper, heelCap, toeCap].forEach(function (m) { m.position.set(0.02, 0.05, 0); shoe.add(m); });
  heelCap.scale.set(1, 1, 1.03); toeCap.scale.set(1, 1, 1.03);

  var outline = new T.Shape();
  outline.moveTo(-1.65, 0);
  outline.bezierCurveTo(-1.65, 0.62, -0.9, 0.7, -0.3, 0.62);
  outline.bezierCurveTo(0.4, 0.55, 0.9, 0.75, 1.5, 0.62);
  outline.bezierCurveTo(2.0, 0.5, 2.05, -0.5, 1.5, -0.62);
  outline.bezierCurveTo(0.9, -0.75, 0.4, -0.55, -0.3, -0.62);
  outline.bezierCurveTo(-0.9, -0.7, -1.65, -0.62, -1.65, 0);
  function slab(depth, mat, y, k) {
    var m = new T.Mesh(new T.ExtrudeGeometry(outline, { depth: depth, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 }), mat);
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.scale.set(k, k, 1); shoe.add(m);
  }
  slab(0.17, whiteMat, -0.2, 1);
  slab(0.07, darkMat, -0.28, 0.985);

  var collarMat = new T.MeshStandardMaterial({ color: 0x4a4a52, roughness: 0.9 });
  var collar = new T.Mesh(new T.TorusGeometry(0.37, 0.07, 16, 40), collarMat);
  collar.rotation.x = Math.PI / 2; collar.rotation.y = 0.0; collar.scale.set(1, 1, 1); collar.position.set(-0.95, yTop(-0.95) - 0.02, 0); collar.scale.y = 0.85; shoe.add(collar);
  var hole = new T.Mesh(new T.CircleGeometry(0.34, 32), new T.MeshBasicMaterial({ color: 0x1b1b20 }));
  hole.rotation.x = -Math.PI / 2; hole.position.set(-0.95, yTop(-0.95) - 0.03, 0); hole.scale.y = 0.85; shoe.add(hole);

  var tongue = new T.Mesh(new T.BoxGeometry(1.0, 0.06, 0.46), whiteMat);
  tongue.position.set(-0.08, yTop(-0.08) + 0.02, 0); tongue.rotation.z = -0.3; shoe.add(tongue);
  [-0.38, -0.12, 0.14, 0.4, 0.66].forEach(function (x) {
    var lace = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 0.44, 10), whiteMat);
    lace.rotation.x = Math.PI / 2; lace.rotation.y = 0; lace.rotation.z = 0;
    lace.position.set(x, yTop(x) + 0.05, 0); shoe.add(lace);
  });

  shoe.position.set(-0.15, 0.2, 0); shoe.rotation.y = -0.55;

  var sc = document.createElement('canvas'); sc.width = sc.height = 128; var sx = sc.getContext('2d');
  var g = sx.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(0,0,0,.34)'); g.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = g; sx.fillRect(0, 0, 128, 128);
  var shadow = new T.Mesh(new T.PlaneGeometry(5.6, 5.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.32; scene.add(shadow);
  group.position.y = 0.3; group.scale.setScalar(0.92);

  /* ---------- نموذج حقيقي اختياري ---------- */
  var colorsBox = document.getElementById('stage-colors');
  if (T.GLTFLoader) {
    new T.GLTFLoader().load('images/model.glb', function (gltf) {
      var m = gltf.scene, box = new T.Box3().setFromObject(m), size = box.getSize(new T.Vector3()), mid = box.getCenter(new T.Vector3());
      var k = 3.6 / Math.max(size.x, size.y, size.z); m.scale.setScalar(k); m.position.sub(mid.multiplyScalar(k));
      group.remove(shoe); group.add(m); if (colorsBox) colorsBox.hidden = true;
    }, undefined, function () { /* لا يوجد نموذج: نكمل بالحذاء المبني */ });
  }

  /* ---------- التحكم ---------- */
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var controls = null;
  if (T.OrbitControls) {
    controls = new T.OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.autoRotate = !still; controls.autoRotateSpeed = 2.4; controls.rotateSpeed = 0.9;
    controls.update(); var pa = controls.getPolarAngle(); controls.minPolarAngle = controls.maxPolarAngle = pa;
    var resume; controls.addEventListener('start', function () { controls.autoRotate = false; clearTimeout(resume); host.classList.add('is-drag'); });
    controls.addEventListener('end', function () { host.classList.remove('is-drag'); if (!still) resume = setTimeout(function () { controls.autoRotate = true; }, 2500); });
  } else if (!still) { group.userData.spin = true; }

  if (colorsBox) colorsBox.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    upperMat.color.set(b.dataset.hex);
    colorsBox.querySelectorAll('button').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  });

  /* ---------- الرسم ---------- */
  function size() { var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.9 ? 42 : 32; camera.updateProjectionMatrix(); }
  var visible = true;
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(host); else window.addEventListener('resize', size);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(host);
  size();
  (function loop() {
    requestAnimationFrame(loop); if (!visible) return;
    if (controls) controls.update(); else if (group.userData.spin) group.rotation.y += 0.012;
    renderer.render(scene, camera);
  })();
})();
