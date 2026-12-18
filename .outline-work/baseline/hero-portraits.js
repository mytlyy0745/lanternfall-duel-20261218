// Original hero miniatures, drawn for the table's two engraved portrait frames.
// Paint and clip IDs belong to one hero, so both inline SVGs can share the DOM.
export function heroPortrait(side,difficulty='normal'){
 const keeper=side==='ai',id=keeper?'hero-ashen':'hero-moonward';
 const trim=keeper?({easy:'#76d8b5',normal:'#f0d38c',hard:'#b99cff'}[difficulty]||'#f0d38c'):null;
 const paint=name=>`url(#${id}-${name})`;
 return `<svg class="hero-portrait-art" viewBox="0 0 144 164" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
 <defs>
  <linearGradient id="${id}-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${keeper?'#fff0bb':'#effff8'}"/><stop offset=".25" stop-color="${keeper?trim:'#70a6b3'}"/><stop offset=".5" stop-color="${keeper?trim:'#d7f3e7'}"/><stop offset=".75" stop-color="${keeper?'#74502d':'#416579'}"/><stop offset="1" stop-color="${keeper?trim:'#a4cfcf'}"/></linearGradient>
  <linearGradient id="${id}-sky" x2=".3" y2="1"><stop stop-color="${keeper?'#342333':'#1e244b'}"/><stop offset="1" stop-color="${keeper?'#8e4934':'#397b85'}"/></linearGradient>
  <linearGradient id="${id}-cloth" x2="1" y2=".6"><stop stop-color="${keeper?'#82706b':'#819fc3'}"/><stop offset=".35" stop-color="${keeper?'#443c49':'#344b7f'}"/><stop offset="1" stop-color="${keeper?'#171e2b':'#182b4b'}"/></linearGradient>
  <linearGradient id="${id}-skin" x2="1" y2=".4"><stop stop-color="${keeper?'#b9afa0':'#ffe2be'}"/><stop offset=".6" stop-color="${keeper?'#847f80':'#dca799'}"/><stop offset="1" stop-color="${keeper?'#e6c999':'#946978'}"/></linearGradient>
  <radialGradient id="${id}-glow"><stop stop-color="${keeper?trim:'#caf7ec'}" stop-opacity=".8"/><stop offset="1" stop-color="${keeper?trim:'#a4ebee'}" stop-opacity="0"/></radialGradient>
  <clipPath id="${id}-window"><path d="M72 20C56 32 26 31 26 55v75q46 25 92 0V55C118 31 88 32 72 20Z"/></clipPath>
 </defs>
 <path d="M72 5C58 21 16 20 16 54v82q56 33 112 0V54C128 20 86 21 72 5Z" fill="#101e29" stroke="#080f18" stroke-width="5"/>
 <path d="M72 5C58 21 16 20 16 54v82q56 33 112 0V54C128 20 86 21 72 5Z" fill="none" stroke="${paint('metal')}" stroke-width="4"/>
 <g clip-path="${paint('window')}">
  <path d="M20 17h104v134H20Z" fill="${paint('sky')}"/>
  ${keeper?ashenKeeperPortrait(paint):moonwardDuelistPortrait(paint)}
 </g>
 <g fill="none" stroke="${paint('metal')}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M72 20C56 32 26 31 26 55v75q46 25 92 0V55C118 31 88 32 72 20Z" stroke-width="2.5"/>
  <path d="M65 17C46 28 21 27 21 53v80q51 28 102 0V53c0-26-25-25-44-36" stroke-width=".65"/>
  <path d="M17 49Q4 44 7 61q2 9 10 2M16 71Q2 68 8 83l8 9m112-43q13-5 10 12-2 9-10 2m0 8q14-3 8 12l-8 9" stroke-width="2"/>
  <path d="M16 105l-7 10 7 17m112-27 7 10-7 17M35 143q7-8 16 1m58-1q-7-8-16 1M53 148l8-4m30 4-8-4" stroke-width="1.4"/>
 </g>
 <g fill="${paint('metal')}"><path d="M72 0l7 10-7 12-7-12Zm0 142 8 9-8 12-8-12Z"/><circle cx="21" cy="97" r="2"/><circle cx="123" cy="97" r="2"/><circle cx="38" cy="31" r="1.8"/><circle cx="106" cy="31" r="1.8"/></g>
 <path d="M72 5l3 5-3 5-3-5Zm0 143 4 7-4 5-4-5Z" fill="${keeper?'#e99956':'#94e1d6'}"/>
 </svg>`;
}

// An ash-streaked hood, weathered face and beard, lit from a crooked lantern staff.
function ashenKeeperPortrait(paint){return `
 <path d="M29 108V50l11-12 10 11v61m38 2V38l9-12 10 14v74" fill="none" stroke="#f1ba7826" stroke-width="3"/>
 <circle cx="104" cy="65" r="36" fill="${paint('glow')}"/>
 <path d="M18 146l11-37 20-15 34-2 24 18 14 36Z" fill="${paint('cloth')}"/>
 <path d="M31 137l10-27 17-11-3 44m31-44 7 17 9 27" fill="none" stroke="#9a8073" stroke-width="2"/>
 <path d="M36 97Q31 70 43 48q10-19 24-17 23 15 24 44l-7 28-18-7-14 10Z" fill="${paint('cloth')}" stroke="#a38c77" stroke-width="1.3"/>
 <path d="M43 88Q43 57 65 43q18 16 18 45L68 105Z" fill="#161e2a"/>
 <path d="M51 63l14-9 12 10-1 20-11 15-12-14Z" fill="${paint('skin')}"/>
 <path d="M48 63l16-13 17 14-7-4-10 2-11 4Z" fill="#202331"/>
 <path d="M53 71l8-1m8 0 6 1" stroke="#f3d697" stroke-width="2"/>
 <path d="M64 68l-3 13 7 1m-12 3 8 3 9-5" fill="none" stroke="#554c52" stroke-width="1.3"/>
 <path d="M53 82l5 6 6 2 9-6 4-7-1 18-12 15-10-17Z" fill="#d0c4ae"/>
 <path d="M58 90l6 13 7-13m-8 0 1 10" fill="none" stroke="#817b7c" stroke-width="1.3"/>
 <path d="M42 80l-2 16 10-5m35-19-2 27-12 11m-25-4 10 12-9 23m24-26 8 26" fill="none" stroke="#b49b7a" stroke-width="1.5"/>
 <path d="M55 119l11-4 9 4-9 8Z" fill="#d7ae68" stroke="#382c31" stroke-width="2"/><circle cx="66" cy="120" r="2.5" fill="#b45e3d"/>
 <path d="M102 149l4-111q1-9 7-7" fill="none" stroke="#34262b" stroke-width="6"/>
 <path d="M102 149l4-111q1-9 7-7" fill="none" stroke="#d1a263" stroke-width="2.5"/>
 <path d="M102 47v-5q4-5 8 0v5" fill="none" stroke="#ffe1a0" stroke-width="1.5"/>
 <path d="M93 52l7-7h12l7 7-5 25H98Z" fill="#3d2f32" stroke="#ecc176" stroke-width="2"/>
 <path d="M98 54h16l-3 20h-10Z" fill="#ed9a40"/><path d="M106 55q9 11 0 17-8-4 0-17Z" fill="#fff5be"/>
 <path d="M94 52h24m-12 1v21m-7 5h14m-7 0v5" stroke="#f2cf86" stroke-width="1.5"/>
 <path d="M82 116l9 5 14-7-3-9-12 5-8-1Z" fill="${paint('cloth')}" stroke="#a18b77"/>
 <path d="M96 108l4-5 7 1 2 7-7 4-5-2Z" fill="${paint('skin')}"/><path d="M101 106l5 1m-5 3 5 1" stroke="#695654"/>
 <g fill="#ffdf9b"><path d="M33 67l2-4 1 4-2 3Zm53-27 1-3 2 3-2 3Z"/><circle cx="33" cy="95" r="1"/><circle cx="89" cy="85" r="1.2"/></g>`;}

// A silver-haired duelist with moon circlet, etched armor and an upright rapier.
function moonwardDuelistPortrait(paint){return `
 <circle cx="46" cy="49" r="30" fill="${paint('glow')}"/>
 <path d="M49 30a19 19 0 1 0 9 33A22 22 0 0 1 49 30Z" fill="#e0efce"/>
 <g fill="#e9ffe6"><path d="M91 37l1-4 1 4 4 1-4 1-1 4-1-4-4-1ZM35 78l1-3 1 3 3 1-3 1-1 3-1-3-3-1Z"/><circle cx="82" cy="29" r="1"/><circle cx="105" cy="85" r="1"/></g>
 <path d="M20 149l13-43 22-16 31 4 28 29 9 26Z" fill="${paint('cloth')}"/>
 <path d="M43 91Q34 79 44 57q-3-20 20-23 24-1 28 24L80 84l-1 20Z" fill="#1a2a43"/>
 <path d="M65 81l-4 20 17 6 6-13-9-16Z" fill="${paint('skin')}"/>
 <path d="M60 50l18-6 10 15-2 10 6 7-8 3-3 9-12 1-13-16Z" fill="${paint('skin')}"/>
 <path d="M49 77Q35 52 54 39q21-16 33 7l6 12-16-9-13 6-7 21 6 17-16-8Z" fill="#c7d9dc"/>
 <path d="M49 72q-3-19 12-29m-7 35q-5-16 9-28m-1-10q15-8 23 6" fill="none" stroke="#7797af" stroke-width="2"/>
 <path d="M60 56l10-6 14 4" fill="none" stroke="#e4dcac" stroke-width="2"/><path d="M74 48l4 5-4 5-4-5Z" fill="#80dad9" stroke="#efffec"/>
 <path d="M76 65l7-1m-3 13 5 1" stroke="#664d62" stroke-width="1.5"/><path d="M77 65h3" stroke="#17364e" stroke-width="2"/>
 <path d="M55 93l14 13 16-12 11 16-9 34H47l-7-32Z" fill="#326b7d" stroke="#adc8c8" stroke-width="1.5"/>
 <path d="M44 100l-11 4-9 20 26-3 9-14Zm40 0 11 2 13 17-21 4-9-17Z" fill="${paint('metal')}" stroke="#223d56" stroke-width="1.5"/>
 <path d="M32 116l13-4m45-2 10 5M58 111l11 11 13-13m-13 13v21m-16-7 16-6 14 5" fill="none" stroke="#b4e3d5" stroke-width="1.2"/>
 <path d="M73 108a5 5 0 1 0 3 8 6 6 0 0 1-3-8Z" fill="#f4e6b3"/>
 <path d="M35 125l10 21m-14-18 7 18" stroke="#96a9c9" stroke-width="2"/>
 <path d="M91 131l11-26 8-68-6 13-6 53-10 27Z" fill="#e6fff4" stroke="#568494" stroke-width=".8"/><path d="M100 103l9-62" stroke="#fff8ce"/>
 <path d="M88 105q15 10 28 5m-18-5q-5 12 3 15m-3-11-8 25" fill="none" stroke="#e5cc90" stroke-width="2.8"/>
 <path d="M84 125l8-8 7 3-2 11-10 6-10-5Z" fill="${paint('skin')}" stroke="#6e687f"/><path d="M90 121l5 2m-7 2 6 3" stroke="#9b7c85"/>
 <path d="M62 138l17-13 12 11-8 10H61Z" fill="#507d91" stroke="#b5d8d0" stroke-width="1.5"/>`;}
