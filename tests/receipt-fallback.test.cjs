// Run with node --test tests/receipt-fallback.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

function element() {
  return {children: [], appendChild(v) { this.children.push(v); },
    setAttribute(k, v) { this[k] = v; }, classList: new Set()};
}

async function render({webgl = true, data = true, feed = true, rejected = false, renderer = false}) {
  const body = element(), status = element();
  const document = {
    body, getElementById: id => id === 'feed-counts' ? status : null,
    getElementsByTagName: () => [], createElement: () => ({...element(), getContext: () => webgl})
  };
  const window = {document};
  if (renderer) {
    window.THREE = {Scene: class {}, FogExp2: class {},
      PerspectiveCamera: class { position = { set() {} }; },
      WebGLRenderer: class { constructor() { throw Error('context refused'); } }};
  }
  if (data) window.RECEIPT_DATA = {nodes: [{label: '<snapshot>', kind: 'lap'}], edges: []};
  if (feed) window.SZLReceiptFeed = {
    loadAll: async () => { if (rejected) throw Error('offline'); return {map: {}, feed: {}}; },
    figureForSpace: () => ({display: 'UNKNOWN', evidence: 'UNKNOWN', reason: 'SPACE_UNMAPPED'}),
    mappingEntry: () => null, spaceId: () => 'fixture'
  };
  vm.runInNewContext(script, {document, window, THREE: window.THREE, SZLReceiptFeed: window.SZLReceiptFeed,
    innerWidth: 400, innerHeight: 800}, {timeout: 1500});
  await new Promise(resolve => setImmediate(resolve));
  assert.ok(body.classList.has('snapshot-mode'));
  assert.match(status.textContent, /UNKNOWN/);
  return {list: body.children[0], status};
}

for (const [name, opts] of Object.entries({
  'CDN unavailable': {}, 'WebGL unavailable': {webgl: false},
  'renderer initialization failure': {renderer: true}
})) {
  test(name, async () => {
    const {list, status} = await render(opts);
    assert.equal(list.children[2].children[0].textContent, '<snapshot> (lap)');
    assert.equal(status['data-reason'], 'SPACE_UNMAPPED');
    assert.equal(status['data-evidence'], 'UNKNOWN');
  });
}

test('missing snapshot does not invent counts', async () => {
  const {list} = await render({data: false});
  assert.match(list.children[1].textContent, /counts are UNKNOWN/);
  assert.equal(list.children.length, 2);
});

test('absent and failed clients leave the snapshot available', async () => {
  for (const opts of [{feed: false}, {rejected: true}]) {
    const {list} = await render(opts);
    assert.match(list.children[1].textContent, /1 node ·/);
  }
});
