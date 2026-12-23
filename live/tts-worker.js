// The book's live voice: Kokoro-82M (8-bit) run in the reader's browser.
// The page sends phoneme token ids, made from the same scripts and phonemes as the recordings; this worker returns 24 kHz audio.
// The model is kept in the browser's own storage after the first download, so later visits start at once.
importScripts("ort.wasm.min.js");
ort.env.wasm.wasmPaths = new URL("./", self.location.href).href;
ort.env.wasm.numThreads = 1;

// name in the browser's store, size once unpacked, file as served (gzip), its size
const PARTS = [["model_q8.part0", 30800000, "model_q8.gz0", 22208051], ["model_q8.part1", 30800000, "model_q8.gz1", 18702892], ["model_q8.part2", 30761116, "model_q8.gz2", 22114432]];
const TOTAL = PARTS.reduce((s, p) => s + p[1], 0);
let session = null, loading = null, gen = 0, chain = Promise.resolve();
const voices = {};

// a small key-value store in IndexedDB; any failure just means no cache
function idb() {
  return new Promise((res) => {
    try { const r = indexedDB.open("nle-live-voice", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("files");
      r.onsuccess = () => res(r.result); r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
}
function idbGet(db, k) { return new Promise((res) => { if (!db) return res(null); try { const q = db.transaction("files").objectStore("files").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }); }
function idbPut(db, k, v) { return new Promise((res) => { if (!db) return res(); try { const t = db.transaction("files", "readwrite"); t.objectStore("files").put(v, k); t.oncomplete = () => res(); t.onerror = () => res(); } catch (e) { res(); } }); }

async function fetchBytes(url, onBytes) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("could not fetch " + url + " (HTTP " + r.status + ")");
  if (!r.body) { const b = new Uint8Array(await r.arrayBuffer()); onBytes(b.length); return b; }
  const reader = r.body.getReader(), chunks = []; let n = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); n += value.length; onBytes(value.length); }
  const out = new Uint8Array(n); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; } return out;
}

// unpack a gzip file; bytes that arrive already unpacked are returned as they are
async function unpack(b) {
  if (b[0] !== 0x1f || b[1] !== 0x8b) return b;
  if (typeof DecompressionStream === "undefined") throw new Error("this browser is too old to unpack the voice model");
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}

async function load() {
  const t0 = performance.now(), db = await idb(); let got = 0, cached = 0;
  const model = new Uint8Array(TOTAL); let o = 0;
  for (const [name, size, file, packed] of PARTS) {
    let b = await idbGet(db, name + ":" + size);
    if (b && b.byteLength === size) { b = new Uint8Array(b); cached += size; got += size; postMessage({ type: "progress", bytes: got, total: TOTAL, cached: true }); }
    else { const from = got;
      b = await fetchBytes(file, (k) => { got = Math.min(from + size, got + k * size / packed); postMessage({ type: "progress", bytes: Math.round(got), total: TOTAL }); });
      b = await unpack(b); got = from + size;
      if (b.length !== size) throw new Error("the voice model did not arrive whole");
      await idbPut(db, name + ":" + size, b.buffer); }
    model.set(b, o); o += b.length;
  }
  ort.env.wasm.wasmBinary = (await unpack(await fetchBytes("ort-wasm.gz0", () => {}))).buffer;
  const t1 = performance.now();
  session = await ort.InferenceSession.create(model, { executionProviders: ["wasm"], graphOptimizationLevel: "all" });
  postMessage({ type: "loaded", cached: cached === TOTAL, download_ms: t1 - t0, init_ms: performance.now() - t1 });
}

async function voice(name) {
  if (!voices[name]) {
    const db = await idb(); let b = await idbGet(db, "voice:" + name);
    if (!b) { b = (await fetchBytes("voices/" + name + ".bin", () => {})).buffer; await idbPut(db, "voice:" + name, b); }
    voices[name] = new Float32Array(b);
  }
  return voices[name];
}

async function say(msg) {
  if (msg.gen < gen) { postMessage({ type: "audio", id: msg.id, skipped: true }); return; }
  if (!session) await (loading || (loading = load()));
  const v = await voice(msg.voice), n = msg.ids.length;
  const ids = BigInt64Array.from([0, ...msg.ids, 0].map((x) => BigInt(x)));
  const row = Math.min(Math.max(n, 0), 509);
  const feeds = {
    input_ids: new ort.Tensor("int64", ids, [1, ids.length]),
    style: new ort.Tensor("float32", v.slice(row * 256, row * 256 + 256), [1, 256]),
    speed: new ort.Tensor("float32", new Float32Array([msg.speed || 1]), [1]),
  };
  const t = performance.now(), out = await session.run(feeds), audio = out.waveform.data;
  postMessage({ type: "audio", id: msg.id, audio, ms: performance.now() - t }, [audio.buffer]);
}

onmessage = (e) => {
  const m = e.data;
  if (m.type === "load") { (loading || (loading = load())).catch((err) => { loading = null; postMessage({ type: "error", fatal: true, message: String(err && err.message || err) }); }); }
  else if (m.type === "gen") gen = m.gen;
  else if (m.type === "say") chain = chain.then(() => say(m)).catch((err) => postMessage({ type: "error", id: m.id, fatal: !session, message: String(err && err.message || err) }));
};
