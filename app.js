/* cdn-provisioning probe 2026-11-26 */
// SZL Receipt Constellation — three.js WebGL renderer (static, no build step)
(function () {
  var webglAvailable = false;
  try {
    var probeCanvas = document.createElement('canvas');
    webglAvailable = !!(probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl'));
  } catch (probeError) {
    webglAvailable = false;
  }
  // honest fallback: real counts and nodes, no synthetic 3D
  function renderFallback() {
    var data = window.RECEIPT_DATA;
    if (!data || !Array.isArray(data.nodes)) {
      var missing = document.createElement('p');
      missing.textContent = '3D view unavailable: receipt data failed to load (window.RECEIPT_DATA missing).';
      document.body.appendChild(missing);
      return;
    }
    var counts = Object.create(null), kinds = [], kindCounts = [];
    data.nodes.forEach(function (n) {
      if (!Object.prototype.hasOwnProperty.call(counts, n.kind)) kinds.push(n.kind);
      counts[n.kind] = (counts[n.kind] || 0) + 1;
    });
    kinds.forEach(function (kind) { kindCounts.push(kind + ': ' + counts[kind]); });
    var fallback = document.createElement('div');
    var heading = document.createElement('h1');
    heading.textContent = '3D view unavailable in this browser (no WebGL)';
    fallback.appendChild(heading);
    var summary = document.createElement('p');
    summary.textContent = 'stamp: ' + data.stamp + ' · source: ' + data.source +
      ' · nodes by kind: ' + kindCounts.join(', ') + ' · edges: ' + data.edges.length;
    fallback.appendChild(summary);
    var list = document.createElement('ul');
    data.nodes.forEach(function (n) {
      var item = document.createElement('li');
      item.textContent = n.label + ' (' + n.kind + ')';
      list.appendChild(item);
    });
    fallback.appendChild(list);
    document.body.appendChild(fallback);
  }
  if (!webglAvailable) { renderFallback(); return; }
  var D = window.RECEIPT_DATA;
  var KIND_COLOR = { publish: '#FFD21E', artifact: '#5B8DFF', lap: '#B486FF', dataset: '#48C9A9', space: '#FF7D6B' };
  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b1220, 0.028);
  var camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 400);
  camera.position.set(0, 6, 42);
  var canvasesBeforeRenderer = Array.prototype.slice.call(document.getElementsByTagName('canvas'));
  try {
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  } catch (rendererError) {
    var canvasesAfterRenderer = document.getElementsByTagName('canvas');
    for (var i = canvasesAfterRenderer.length - 1; i >= 0; i--) {
      var canvas = canvasesAfterRenderer[i];
      if (canvasesBeforeRenderer.indexOf(canvas) === -1 && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    }
    renderFallback();
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(0x0b1220, 1);
  document.body.appendChild(renderer.domElement);
  // glow sprite texture (canvas radial gradient)
  function glowTex(hex) {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, '#ffffff');
    gr.addColorStop(0.25, hex);
    gr.addColorStop(1, 'rgba(11,18,32,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    var t = new THREE.CanvasTexture(c); return t;
  }
  var texCache = {};
  function texFor(kind) { if (!texCache[kind]) texCache[kind] = glowTex(KIND_COLOR[kind] || '#5B8DFF'); return texCache[kind]; }
  // deterministic layered layout by kind
  var SHELL = { publish: 0, artifact: 10, lap: 22, dataset: 33, space: 30 };
  var counters = {};
  function posFor(n, i) {
    var s = SHELL[n.kind] !== undefined ? SHELL[n.kind] : 20;
    if (n.kind === 'publish' && n.id === 'p_graphv3') return new THREE.Vector3(0, 0, 0);
    counters[n.kind] = (counters[n.kind] || 0) + 1;
    var k = counters[n.kind], total = 14;
    var a = k * 2.39996; // golden-angle spiral
    var y = (k % 7 - 3) * (n.kind === 'lap' ? 2.6 : 1.7);
    return new THREE.Vector3(Math.cos(a) * s, y, Math.sin(a) * s);
  }
  var nodeMeshes = [], nodeObjs = [], byId = {};
  D.nodes.forEach(function (n, i) {
    var size = n.kind === 'publish' ? 3.2 : n.kind === 'lap' ? 2.4 : 1.9;
    var mat = new THREE.SpriteMaterial({ map: texFor(n.kind), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    var sp = new THREE.Sprite(mat); sp.scale.set(size, size, 1);
    sp.position.copy(posFor(n, i));
    scene.add(sp); nodeMeshes.push(sp);
    var core = new THREE.Mesh(new THREE.SphereGeometry(size * 0.16, 12, 12), new THREE.MeshBasicMaterial({ color: KIND_COLOR[n.kind] || '#5B8DFF' }));
    core.position.copy(sp.position); scene.add(core);
    nodeObjs.push(sp, core);
    byId[n.id] = n; byId[n.id].vec = sp.position;
  });
  // edges
  D.edges.forEach(function (e) {
    var a = byId[e.from] && byId[e.from].vec, b = byId[e.to] && byId[e.to].vec;
    if (!a || !b) return;
    var geo = new THREE.BufferGeometry().setFromPoints([a, b]);
    var col = new THREE.Color(KIND_COLOR[byId[e.from].kind] || '#5B8DFF');
    var mat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: e.kind === 'supersedes' ? 0.75 : 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
    if (e.kind === 'supersedes' || e.kind === 'concurrent (assets preserved, no stomps)') mat.color.set('#FF7D6B');
    scene.add(new THREE.Line(geo, mat));
  });
  // ambient starfield
  (function () {
    var g = new THREE.BufferGeometry(), pts = [];
    for (var i = 0; i < 420; i++) pts.push((Math.sin(i * 12.9898) * 43758.5453 % 1) * 160 - 80, (Math.sin(i * 78.233) * 12543.12 % 1) * 90 - 45, (Math.sin(i * 3.71) * 9999.7 % 1) * 160 - 80);
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0x22305a, size: 0.35, transparent: true, opacity: 0.7 })));
  })();
  // HUD counts
  var pubs = D.nodes.filter(function (n) { return n.kind === 'publish'; }).length;
  // draft (Inti, rebased to v1.1): the graph is a static snapshot. This Space is UNMAPPED in
  // space_node_map.json (named source SZLHOLDINGS/wave-logs returns 401 anonymously), so every
  // feed figure is UNKNOWN.
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  document.getElementById('counts').innerHTML =
    'graph snapshot: <b>' + esc(D.nodes.length) + '</b> nodes · <b>' + esc(D.edges.length) + '</b> edges · <b>' + esc(pubs) + '</b> publish nodes · snapshot ' + esc(D.stamp);
  // interaction: hand-rolled orbit + zoom
  var rotX = 0.34, rotY = 0, dist = 42, dragging = false, px = 0, py = 0, auto = true, t0 = Date.now();
  function onDown(ev) { dragging = true; auto = false; px = ev.clientX; py = ev.clientY; }
  function onMove(ev) {
    if (!dragging) return;
    rotY += (ev.clientX - px) * 0.005; rotX += (ev.clientY - py) * 0.005;
    rotX = Math.max(-1.35, Math.min(1.35, rotX));
    px = ev.clientX; py = ev.clientY;
  }
  function onUp() { dragging = false; setTimeout(function () { auto = true; }, 4000); }
  addEventListener('mousedown', onDown); addEventListener('mousemove', onMove); addEventListener('mouseup', onUp);
  addEventListener('touchstart', function (ev) { onDown(ev.touches[0]); }, { passive: true });
  addEventListener('touchmove', function (ev) { onMove(ev.touches[0]); }, { passive: true });
  addEventListener('touchend', onUp);
  addEventListener('wheel', function (ev) { dist = Math.max(16, Math.min(90, dist + ev.deltaY * 0.04)); }, { passive: true });
  // hover tooltip + click detail (raycaster)
  var ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), hovered = null;
  var tip = document.createElement('div'); tip.className = 'tip'; document.body.appendChild(tip);
  function nodeAt(cx, cy) {
    mouse.x = (cx / innerWidth) * 2 - 1; mouse.y = -(cy / innerHeight) * 2 + 1;
    ray.setFromCamera(mouse, camera);
    var hits = ray.intersectObjects(nodeMeshes);
    if (hits.length) return { n: hits[0].object, id: nodeMeshes.indexOf(hits[0].object) };
    return null;
  }
  addEventListener('mousemove', function (ev) {
    var h = nodeAt(ev.clientX, ev.clientY);
    document.body.style.cursor = h ? 'pointer' : 'default';
    if (h) {
      var n = D.nodes[h.id];
      tip.style.display = 'block'; tip.style.left = (ev.clientX + 14) + 'px'; tip.style.top = (ev.clientY + 10) + 'px';
      tip.innerHTML = '<b>' + n.label + '</b><br><span>' + n.kind + (n.sha ? ' · ' + String(n.sha).slice(0, 12) : '') + '</span>';
    } else tip.style.display = 'none';
  });

  /* C2 (Sumaq): qualify user-visible snapshot notes. Do not mutate D / data.js. */
  function snapshotDisplay(n) {
    var o = JSON.parse(JSON.stringify(n));
    var prefix = "Snapshot note (2026-11-26), not a live receipt: ";
    if (typeof o.note === "string") {
      var note = o.note;
      if (o.id === "a_census" || /57 models \/ 176 datasets \/ 79 spaces/.test(note) || /models 57 \/ datasets 176/.test(note)) {
        note = "Hub inventory is not mapped on this Space — UNKNOWN. A later Hub listing (REPORTED, not a receipt) was 91 models / 170 datasets / 76 Spaces.";
      } else if (/KHIPU-R2/.test(note) && /14\.08/.test(note)) {
        note = "Score-like Khipu figures are UNKNOWN here. Khipu model: HOLD (abstention 2/6); not promoted.";
      } else {
        // Dec 14 fix: "live-API" must not become "recorded in this snapshot-API"; and the
        // snapshot's own VERIFIED labels are the source report's claim, not re-checked here.
        note = note.replace(/\blive-API\b/gi, "API")
                   .replace(/\bVERIFIED\b/g, "reported as verified by its source report; not re-checked on this Space")
                   .replace(/re-measured/gi, "re-checked in this snapshot")
                   .replace(/\bmeasured\b/gi, "recorded in this snapshot")
                   .replace(/\blive\b/gi, "recorded in this snapshot");
      }
      o.note = prefix + note;
    }
    return o;
  }

  addEventListener('click', function (ev) {
    var h = nodeAt(ev.clientX, ev.clientY);
    if (!h) return;
    var n = D.nodes[h.id], d = document.getElementById('detail');
    document.getElementById('d-title').textContent = n.label;
    // C2: the click-through shows a display copy. data.js itself is not edited (snapshot bytes unchanged).
    document.getElementById('d-body').textContent = JSON.stringify(snapshotDisplay(n), null, 1);
    d.style.display = 'block';
  });
  addEventListener('resize', function () {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight);
  });
  // render loop
  function tick() {
    requestAnimationFrame(tick);
    var t = (Date.now() - t0) * 0.001;
    if (auto) rotY += 0.0012;
    var cx = Math.cos(rotY) * dist, cz = Math.sin(rotY) * dist;
    camera.position.set(cx * Math.cos(rotX), Math.sin(rotX) * dist, cz * Math.cos(rotX));
    camera.lookAt(0, 0, 0);
    var pulse = 1 + 0.06 * Math.sin(t * 2.1);
    nodeMeshes.forEach(function (m, i) { if (D.nodes[i] && D.nodes[i].kind === 'publish') m.scale.set(3.2 * pulse, 3.2 * pulse, 1); });
    renderer.render(scene, camera);
  }
  tick();
  // Live receipt-feed line (fail closed -> UNKNOWN). UNMAPPED: do not show receipt_counts from another dataset.
  if (window.SZLReceiptFeed) {
    SZLReceiptFeed.loadAll().then(function (pair) {
      var el = document.getElementById('feed-counts');
      if (!el) return;
      var fig = SZLReceiptFeed.figureForSpace(pair.feed, pair.map, SZLReceiptFeed.spaceId(), 'receipt_counts', 'receipts_folder_json_files');
      var basis = (pair.map && SZLReceiptFeed.mappingEntry(pair.map, SZLReceiptFeed.spaceId()) || {}).basis || 'this Space is UNMAPPED';
      el.textContent = 'receipt feed: ' + fig.display +
        ' (' + (fig.reason || 'SPACE_UNMAPPED') + ': ' + basis + ')';
      el.setAttribute('data-reason', fig.reason || 'SPACE_UNMAPPED');
      el.setAttribute('data-evidence', fig.evidence);
    });
  } else {
    var elMissing = document.getElementById('feed-counts');
    if (elMissing) elMissing.textContent = 'receipt feed: UNKNOWN (client unavailable). This Space is UNMAPPED.';
  }
})();