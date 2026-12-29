import{createGamepadBindings as y}from"../input/gamepad-bindings-PLOQpSJa.js";import{a as m,f as M}from"../skills/fusion-6m5-uhi0.js";import{createKeyboardBindings as k}from"../input/keyboard-D_9w7y0F.js";import{volumePreference as s,soundPreference as f}from"../audio/mixer-S6fcNot2.js";import{reserveSkills as b}from"../config/rules-DQTklLhL.js";var n=Object.entries({attack:"普通攻击",arc:"Skill 1",sky:"Skill 2",guard:"格挡反击",dash:"冲刺",roll:"Roll",ult:"终结技",lastLight:"Skill 3",undertow:"Skill 4"}).map(([e,o])=>({id:e,name:o})),h=n.filter(e=>b.includes(e.id)),c=["swap",...h.map(({id:e})=>m(e))];function G(e,o,t,a){let i=e?M(e,o,t):n,l=o?M(o,e,a).filter(r=>r.reserve):h;return[...i.map(r=>({...r,id:r.binding??r.id})),...l.map(r=>({...r,id:m(r.binding??r.id),name:"II · "+r.name}))]}var v=["forward","back","left","right","orbit","lock","jump","audio","menu","restart",...n.map(({id:e})=>e),...c];function I(e=globalThis){return k({benchmark:!1,browser:e,profile:{storageKey:"duskward.solo.keys.v1",actions:v,added:c}})}function O(e=globalThis){return y({browser:e,profile:{storageKey:"duskward.solo.gamepad.v1",actions:v,added:c}})}var u={volume:.7,music:1,effects:.5,voices:.5},Z=["music","effects","voices"];function P(e){let o=Object.fromEntries(Z.map(L=>[L,s(void 0,"solo.level."+L,u[L])])),t=Object.fromEntries(Z.map(L=>[L,f(L==="voices"?L:"solo."+L)])),a=s(void 0,"volume",u.volume),i;function l(){i&&(i.setLevels({music:t.music?o.music:0,effects:t.effects?o.effects:0,voices:o.voices}),i.speech!==t.voices&&i.toggleVoices(),i.volume!==a&&i.setVolume(a,{persist:!1}))}function r(L){if(L==="volume")return e.toggle();t[L]=!t[L],(!i||L!=="voices")&&f(L==="voices"?L:"solo."+L,t[L]),l()}function p(L,g){let d=Math.max(0,Math.min(1,g));L==="volume"?(a=d,s(a)):(o[L]=d,s(d,"solo.level."+L)),l()}return{get volume(){return a},get speech(){return t.voices},get sound(){return e.sound},level:L=>L==="volume"?a:o[L],enabled:L=>L==="volume"?e.sound:t[L],toggle:r,setLevel:p,toggleSound:e.toggle,toggleVoices:()=>r("voices"),setVolume:L=>p("volume",L),attach(L){i=L,l()}}}function E(e,o,t){return e==="easy"?[]:["bow","sword-shield","spear","scythe","greatsword"].filter(a=>a!==o&&a!==t).slice(0,e==="hard"?2:3)}var H=`
  <path d="M-23 -27H23L17 -21H-17ZM-17 21H17L23 27H-23Z"/>
  <path d="M-15 -19H15Q14 -6 3 0Q14 7 15 19H-15Q-14 7 -3 0Q-14 -6 -15 -19Z"/>
  <path fill="#201716" d="M-12 -17H12Q9 -5 0 -2Q-9 -5 -12 -17ZM-12 17Q-10 6 0 2Q10 6 12 17Z"/>
  <path d="M-8 -12H8L0 -3ZM-10 16L0 9L10 16ZM-1 1H1V7H-1Z"/>`,Q=`
  <path d="M-31 -13L-15 -5L-19 -21L-6 -7L0 -25L6 -7L19 -21L15 -5L31 -13L20 14Q0 8 -20 14Z"/>
  <path fill="#673717" d="M-26 -8L-11 2L-15 -13L-3 -1L0 -16L3 -1L15 -13L11 2L26 -8L18 10L0 7L-18 10Z"/>
  <path d="M-21 16L0 12L21 16L19 21L0 18L-19 21ZM0 -14L7 1L0 14L-7 1ZM-16 0L-12 4L-16 8L-20 4ZM16 0L12 4L16 8L20 4ZM0 -38L5 -31L0 -24L-5 -31Z"/>
  <path fill="#fff9dd" d="M0 -14V12L-6 1ZM0 -38V-24L-5 -31Z"/>`,w=`
  <path d="M-3 -26L-16 -21L-24 -8L-21 12L-13 16L-10 23L-5 24L-6 15L-2 14L-6 5L-1 -5L-9 -9L-4 -14Z"/>
  <path d="M1 -26L16 -19L24 -6L20 13L13 16L10 25L4 26L6 16L1 14L-1 5L5 -7L-3 -11L0 -15Z"/>
  <path fill="#2e0d10" d="M-21 -6L-6 0L-12 6L-19 4ZM20 -5L5 2L11 7L18 5ZM0 6L5 14H-5Z"/>
  <path d="M-19 -14L-31 -19L-37 -33L-35 -13L-18 -6ZM17 -13L29 -18L33 -25L33 -11L18 -5ZM-3 18H1L0 28L-3 26ZM36 -32L39 -37L37 -27ZM-9 28L-6 30L-10 36Z"/>`,V={pause:`
    <path d="M-138 0L-77 -2L-65 -7L-54 0L-65 7L-77 2ZM-47 -5L-42 0L-47 5L-52 0Z"/>
    <path fill="none" stroke="currentColor" opacity=".65" d="M-118 -5H-82L-65 -13L-51 -6M-118 5H-82L-65 13L-51 6"/>
    <path d="M-100 0L-84 -5V5ZM-25 -20L-19 -18V18L-25 20L-22 15V-15Z"/>`,victory:`
    <path d="M-139 -33Q-101 -19 -55 -21L-34 -10L-58 -15Q-112 -11 -139 -33Z"/>
    <path d="M-127 -18Q-98 -10 -58 -12L-35 -4L-62 -6Q-106 -3 -127 -18Z"/>
    <path d="M-114 -5L-63 -3L-34 2L-63 2Q-96 8 -114 -5Z"/>
    <path d="M-96 8L-59 5L-34 8Q-71 9 -74 16Z M-79 21L-52 12L-33 13L-64 24ZM-63 29L-32 17L-44 27L-57 33Z"/>
    <path fill="none" stroke="currentColor" d="M-120 -33L-83 -26L-54 -26L-36 -17M-95 16L-80 18M-43 -37L-32 -26"/>
    <path d="M-88 -32L-84 -28L-88 -24L-92 -28ZM-54 -35L-49 -28L-54 -21L-59 -28Z"/>`,defeat:`
    <path d="M-123 25L-91 3L-84 6ZM-85 0L-69 -9L-37 -16L-65 -3L-76 5Z"/>
    <path d="M-111 32L-89 15L-80 11L-88 21ZM-79 10L-60 -2L-35 -9L-62 7L-77 17Z"/>
    <path d="M-85 32L-72 18L-56 7L-36 -1L-64 22ZM-66 33L-41 9L-35 9L-52 28Z"/>
    <path d="M-108 4L-98 0L-106 8ZM-98 26L-94 34L-99 39ZM-75 30L-71 34L-78 38ZM-44 28L-32 16L-41 33Z"/>
    <path fill="none" stroke="currentColor" opacity=".6" d="M-104 0L-87 -8L-81 -7M-76 -10L-61 -18L-44 -21"/>`},S={pause:H,victory:Q,defeat:w},x=Array.from({length:48},(e,o)=>'<path transform="rotate('+o*7.5+')" d="M0 -37v'+(o%3?2:5)+'"/>').join("");function T(e,o=S[e]){let t=V[e];return`<svg viewBox="-160 -51 320 102" fill="url(#crestMetal)" aria-hidden="true">
    <defs>
      <linearGradient id="crestMetal" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="var(--burnish)"/><stop offset=".38" stop-color="var(--shine)"/>
        <stop offset=".68" stop-color="currentColor"/><stop offset="1" stop-color="var(--burnish)"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="currentColor">
      <circle r="40" opacity=".58"/><circle r="31" opacity=".42"/>
      <g opacity=".75">${x}</g>
      <path d="M-158 0H-42M42 0H158" opacity=".45"/>
    </g>
    <path d="M0 -51L4 -41L0 -35L-4 -41ZM0 51L4 41L0 35L-4 41ZM-158 0L-153 -3L-148 0L-153 3ZM158 0L153 -3L148 0L153 3Z"/>
    ${t}<g transform="scale(-1 1)">${t}</g>${o}
  </svg>`}export{G as bindingGroups,I as createSoloKeys,O as createSoloPad,P as d,E as reservedSkills,T as weaponIcon};
