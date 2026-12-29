var b=globalThis.document?.getElementById?.("solo-assets"),{files:U={},groups:v={}}=b?.type==="application/json"&&b.textContent?JSON.parse(b.textContent):{},I=Object.keys(U);function j(e,n){return"/play/"+n+e}function h(e){let n=U[e]?.[0];return n?j(e,n):e}function A(e){return U[e]?.[1]}function P(e){if(Object.hasOwn(v,e))return v[e].map(n=>I[n])}var x;function M(e){return x=e,n=>{x===e&&(x=void 0),e.clear(n)}}
// Cap concurrent downloads so a large preload cannot starve other HTTP/2 streams.
function T({size = A, url = h, request = fetch} = {}) {
  const entries = new Map();
  let onProgress, playing = false, active = 0;

  function progress() {
    if (!onProgress) return;
    let loaded = 0, total = 0;
    for (const item of entries.values()) {
      loaded += item.loaded;
      total += item.size;
    }
    onProgress(loaded, total);
  }

  async function transfer(path, item) {
    const {signal} = item.controller;
    const chunks = [];
    for (let attempt = 0; ; attempt++) {
      signal.throwIfAborted();
      const offset = item.loaded;
      const resume = offset > 0 && offset < item.size;
      try {
        const response = await request(url(path), {
          signal, priority: item.demand ? 'auto' : 'low',
          cache: attempt ? 'no-store' : 'force-cache',
          headers: resume ? {Range: 'bytes=' + offset + '-'} : {}
        });
        if (!response.ok) {
          const error = new Error('Asset unavailable: ' + path + ' (' + response.status + ')');
          error.status = response.status;
          throw error;
        }
        if (response.status === 206) {
          const expected = 'bytes ' + offset + '-' + (item.size - 1) + '/' + item.size;
          if (!resume || response.headers.get('Content-Range') !== expected) {
            chunks.length = item.loaded = 0;
            await response.body?.cancel();
            throw new Error('Unexpected content range for ' + path);
          }
        } else {
          // A server may ignore Range and return the whole file.
          chunks.length = item.loaded = 0;
        }
        const reader = response.body.getReader();
        try {
          for (;;) {
            const {value, done} = await reader.read();
            if (done) break;
            chunks.push(value);
            item.loaded += value.byteLength;
            progress();
          }
        } finally {
          reader.releaseLock();
        }
        if (item.loaded !== item.size) throw new Error('Incomplete asset: ' + path);
        return new Blob(chunks, {type: response.headers.get('Content-Type') || ''});
      } catch (error) {
        signal.throwIfAborted();
        if (attempt >= 3 || (error.status < 500 && ![408, 429].includes(error.status))) throw error;
        await new Promise(resolve => setTimeout(resolve, 250 * 2 ** attempt));
      }
    }
  }

  function pump() {
    while (active < 4) {
      let next;
      for (const item of entries.values()) {
        if (item.started) continue;
        next ??= item;
        if (item.demand) { next = item; break; }
      }
      if (!next) return;
      next.started = true;
      active++;
      transfer(next.path, next).then(next.resolve, next.reject).finally(() => {
        active--;
        pump();
      });
    }
  }

  function enqueue(path, demand = false) {
    let item = entries.get(path);
    if (!item) {
      const bytes = size(path);
      if (!bytes) return;
      item = {path, size: bytes, loaded: 0, controller: new AbortController(), demand};
      item.ready = new Promise((resolve, reject) => Object.assign(item, {resolve, reject}));
      item.ready.catch(() => {
        if (entries.get(path) === item) entries.delete(path);
      });
      entries.set(path, item);
      pump();
    }
    if (demand) item.demand = true;
    return item.ready;
  }

  function retain(keep, force = false) {
    for (const [path, item] of entries) {
      if (keep.has(path) || (item.demand && !force)) continue;
      entries.delete(path);
      item.controller.abort();
      if (!item.started) item.reject(item.controller.signal.reason);
    }
  }

  return {
    retain(paths) { retain(new Set(paths)); },
    select(paths, report) {
      playing = !!report;
      onProgress = undefined;
      const keep = new Set(paths);
      retain(keep);
      for (const path of keep) enqueue(path);
      onProgress = report;
      progress();
    },
    read(path) {
      if (playing || entries.has(path)) return enqueue(path, true);
    },
    clear(force = false) {
      onProgress = undefined;
      playing = false;
      retain(new Set(), force);
      // Finish already demanded reads even when queued at the end of preloading.
      for (const [path, item] of entries) item.ready.finally(() => {
        if (entries.get(path) === item) entries.delete(path);
      }).catch(() => {});
    }
  };
}
async function B(e,n){n?.throwIfAborted();let a=x?.read(e);if(!a)return fetch(h(e),{signal:n});if(!n)return new Response(await a);let s,i=new Promise((l,d)=>{s=()=>d(n.reason),n.addEventListener("abort",s,{once:!0})});try{return new Response(await Promise.race([a,i]))}finally{n.removeEventListener("abort",s)}}async function G(e,n){let a=x?.read(n);if(!a)return e.loadAsync(h(n));let s=URL.createObjectURL(await a);try{return await e.loadAsync(s)}catch{return e.loadAsync(h(n))}finally{URL.revokeObjectURL(s)}}function L(e){let n=new DataView(e);if(e.byteLength<8||n.getUint32(0,!0)!==826758980||n.getUint32(4,!0)!==2701641405)return e;if(e.byteLength<16)throw new RangeError("Incomplete geometry header");let a=n.getUint32(8,!0),s=n.getUint32(12,!0),i=16+12*s;if(!s||i+a!==e.byteLength)throw new RangeError("Invalid geometry size");let l=new Uint8Array(e,i),d=new DataView(e.slice(i)),g=0;for(let c=16;c<i;c+=12){let u=n.getUint32(c,!0),t=n.getUint32(c+4,!0),o=n.getUint16(c+8,!0),r=n.getUint16(c+10,!0);if(u<g||!t||!o||t%o||r!==2&&r!==4||u+r*t>a)throw new RangeError("Invalid geometry range");g=u+r*t;let f=u;for(let w=0;w<o;w++){let y=0;for(let p=w;p<t;p+=o){let m=l[f]|l[f+t]<<8;r===4&&(m|=l[f+2*t]<<16|l[f+3*t]<<24),f++,y=y+(m>>>1^-(m&1))|0,r===4?d.setUint32(u+4*p,y,!0):d.setUint16(u+2*p,y,!0)}}}return d.buffer}function R(e){return e.startsWith("cast/")&&e.endsWith(".poses")||e.startsWith("motions/")&&e.endsWith(".bin")}function S(e){let n=new DataView(e);if(e.byteLength<4)return e;let a=n.getUint32(0,!0);if(a!==827348804&&a!==844126020)return e;if(e.byteLength<12)throw new RangeError("Incomplete pose header");let s=n.getUint32(4,!0),i=n.getUint32(8,!0);if(!s||e.byteLength!==12+i*4)throw new RangeError("Invalid pose data");let l=new Uint8Array(e),d=new DataView(new ArrayBuffer(i*4)),g=12;for(let c=0;c<Math.min(s,i);c++){let u=0,t=0;for(let o=c;o<i;o+=s){let r=l[g]|l[g+i]<<8|l[g+2*i]<<16|l[g+3*i]<<24;g++,t=t+(r>>>1^-(r&1))|0,u=u+t|0,d.setUint32(o*4,u,!0)}}if(a===844126020){let c=new Int32Array(d.buffer),u=new Float32Array(d.buffer);for(let t=0;t<i;t++)u[t]=c[t]===-2147483648?-0:c[t]/16384}return d.buffer}var z=!1,k=import.meta.assetRoot||"/assets/",_=e=>k+e+(z?".webp":".jpg");async function E(e,n){let a=await B(k+e,n);if(!a.ok)throw new Error("Asset unavailable: "+e);return a}async function q(e,n){return(await E(e+".json",n)).json()}async function H(e,n){let a=z||!0,s=await E(e+(a?".pack":""),n);return a?D(s,R(e)):s.arrayBuffer()}async function D(e,n){let a=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return n?S(a):L(a)}export{h as a,A as b,P as c,M as d,T as e,B as f,G as g,z as h,k as i,_ as j,E as k,q as l,H as m,D as n};
