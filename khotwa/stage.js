/* خطوة - حذاء حقيقي ثلاثي الأبعاد (images/shoe.glb) يلف لوحده ويمكن سحبه بالإصبع أو الماوس.
   النموذج: "Materials Variants Shoe" - Shopify - CC BY 4.0 */
(function () {
  'use strict';
  var host = document.getElementById('stage');
  if (!host) return;
  host.classList.add('is-loading');
  host.insertAdjacentHTML('afterbegin', '<div class="stage__loader" aria-hidden="true"><i></i></div>');
  var T = window.THREE, renderer;
  if (!T || !T.GLTFLoader) { host.classList.remove('is-loading'); return; }
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { host.classList.remove('is-loading'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute('aria-label', 'حذاء ثلاثي الأبعاد، اسحبي لتدويره');
  host.insertBefore(renderer.domElement, host.firstChild);

  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 1.2, 7);
  scene.add(new T.HemisphereLight(0xffffff, 0x9a9a92, 1.0));
  var key = new T.DirectionalLight(0xffffff, 1.2); key.position.set(3, 6, 5); scene.add(key);
  var fill = new T.DirectionalLight(0xffffff, 0.6); fill.position.set(-5, 2, 3); scene.add(fill);
  var rim = new T.DirectionalLight(0xffffff, 0.7); rim.position.set(-3, 3, -5); scene.add(rim);

  var group = new T.Group(); scene.add(group);

  new T.GLTFLoader().load('images/shoe.glb', function (g) {
    var m = g.scene;
    var box = new T.Box3().setFromObject(m), size = box.getSize(new T.Vector3()), c = box.getCenter(new T.Vector3());
    var k = 3.4 / Math.max(size.x, size.y, size.z);
    m.scale.setScalar(k);
    m.position.set(-c.x * k, -c.y * k, -c.z * k);
    group.add(m);
    host.classList.remove('is-loading');
    host.classList.add('is-ready');
  }, undefined, function () { host.classList.remove('is-loading'); });

  var controls = new T.OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minPolarAngle = controls.maxPolarAngle = Math.PI / 2.15;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotate = !reduce; controls.autoRotateSpeed = 2.2;
  var resume;
  controls.addEventListener('start', function () { controls.autoRotate = false; clearTimeout(resume); host.classList.add('is-drag'); });
  controls.addEventListener('end', function () { host.classList.remove('is-drag'); if (!reduce) resume = setTimeout(function () { controls.autoRotate = true; }, 2500); });

  function size() {
    var w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  size(); window.addEventListener('resize', size);
  var visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(host);
  (function loop() { requestAnimationFrame(loop); if (!visible) return; controls.update(); renderer.render(scene, camera); })();
})();
