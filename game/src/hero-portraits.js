import {paths,linear,radial,circle,path} from './svg-shapes.js';
// Original hero miniatures, drawn for the table's two engraved portrait frames.
// Paint and clip IDs belong to one hero, so both inline SVGs can share the DOM.
export function heroPortrait(side,difficulty='normal'){
 const keeper=side==='ai',id=keeper?'hero-ashen':'hero-moonward';
 const trim=keeper?({easy:'#76d8b5',normal:'#f0d38c',hard:'#b99cff'}[difficulty]||'#f0d38c'):null;
 const paint=name=>`url(#${id}-${name})`;
 return `<svg class="hero-portrait-art" viewBox="0 0 144 164" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
 <defs>
  ${linear(id+"-metal",[[keeper?'#fff0bb':'#effff8'],[keeper?trim:'#70a6b3',.25],[keeper?trim:'#d7f3e7',.5],[keeper?'#74502d':'#416579',.75],[keeper?trim:'#a4cfcf',1]],1,1,0,0)}
  ${linear(id+"-sky",[[keeper?'#342333':'#1e244b'],[keeper?'#8e4934':'#397b85',1]],.3,1)}
  ${linear(id+"-cloth",[[keeper?'#82706b':'#819fc3'],[keeper?'#443c49':'#344b7f',.35],[keeper?'#171e2b':'#182b4b',1]],1,.6)}
  ${linear(id+"-skin",[[keeper?'#b9afa0':'#ffe2be'],[keeper?'#847f80':'#dca799',.6],[keeper?'#e6c999':'#946978',1]],1,.4)}
  ${radial(id+"-glow",[[keeper?trim:'#caf7ec',null,.8],[keeper?trim:'#a4ebee',1,0]])}
  <clipPath id="${id}-window">${path("M72 20C56 32 26 31 26 55v75q46 25 92 0V55c0-24-30-23-46-35z")}</clipPath>
 </defs>
 ${path("M72 5C58 21 16 20 16 54v82q56 33 112 0V54c0-34-42-33-56-49z","#101e29","#080f18",5)}
 ${path("M72 5C58 21 16 20 16 54v82q56 33 112 0V54c0-34-42-33-56-49z","none",paint('metal'),4)}
 <g clip-path="${paint('window')}">
  ${path("M20 17h104v134H20Z",paint('sky'))}
  ${keeper?ashenKeeperPortrait(paint):moonwardDuelistPortrait(paint)}
 </g>
 <g fill="none" stroke="${paint('metal')}" stroke-linecap="round" stroke-linejoin="round">
  ${paths([
  ["M72 20C56 32 26 31 26 55v75q46 25 92 0V55c0-24-30-23-46-35z",null,null,2.5],
  ["M65 17C46 28 21 27 21 53v80q51 28 102 0V53c0-26-25-25-44-36",null,null,.65],
  ["M17 49Q4 44 7 61q2 9 10 2m-1 8Q2 68 8 83l8 9M128 49q13-5 10 12-2 9-10 2m0 8q14-3 8 12l-8 9",null,null,2],
  ["M16 105l-7 10 7 17m112-27 7 10-7 17M35 143q7-8 16 1m58-1q-7-8-16 1M53 148l8-4m30 4-8-4",null,null,1.4]
 ])}
 </g>
 <g fill="${paint('metal')}">${path("M72 0l7 10-7 12-7-12Zm0 142 8 9-8 12-8-12Z")}${circle(21,97,2)}${circle(123,97,2)}${circle(38,31,1.8)}${circle(106,31,1.8)}</g>
 ${path("M72 5l3 5-3 5-3-5Zm0 143 4 7-4 5-4-5Z",keeper?'#e99956':'#94e1d6')}
 </svg>`;
}

// An ash-streaked hood, weathered face and beard, lit from a crooked lantern staff.
function ashenKeeperPortrait(paint){return `
 ${path("M29 108V50l11-12 10 11v61m38 2V38l9-12 10 14v74","none","#f1ba7826",3)}
 ${circle(104,65,36,paint('glow'))}
 ${paths([
  ["M18 146l11-37 20-15 34-2 24 18 14 36Z",paint('cloth')],
  ["M31 137l10-27 17-11-3 44m31-44 7 17 9 27","none","#9a8073",2],
  ["M36 97q-5-27 7-49Q53 29 67 31 90 46 91 75l-7 28-18-7-14 10z",paint('cloth'),"#a38c77",1.3],
  ["M43 88q0-31 22-45Q83 59 83 88L68 105z","#161e2a"],
  ["M51 63l14-9 12 10-1 20-11 15-12-14Z",paint('skin')],
  ["M48 63l16-13 17 14-7-4-10 2-11 4Z","#202331"],
  ["M53 71l8-1m8 0 6 1",null,"#f3d697",2],
  ["M64 68l-3 13 7 1m-12 3 8 3 9-5","none","#554c52",1.3],
  ["M53 82l5 6 6 2 9-6 4-7-1 18-12 15-10-17Z","#d0c4ae"],
  ["M58 90l6 13 7-13m-8 0 1 10","none","#817b7c",1.3],
  ["M42 80l-2 16 10-5m35-19-2 27-12 11m-25-4 10 12-9 23m24-26 8 26","none","#b49b7a",1.5],
  ["M55 119l11-4 9 4-9 8Z","#d7ae68","#382c31",2]
 ])}${circle(66,120,2.5,"#b45e3d")}
 ${paths([
  ["M102 149l4-111q1-9 7-7","none","#34262b",6],
  ["M102 149l4-111q1-9 7-7","none","#d1a263",2.5],
  ["M102 47v-5q4-5 8 0v5","none","#ffe1a0",1.5],
  ["M93 52l7-7h12l7 7-5 25H98Z","#3d2f32","#ecc176",2],
  ["M98 54h16l-3 20h-10Z","#ed9a40"],
  ["M106 55q9 11 0 17-8-4 0-17Z","#fff5be"],
  ["M94 52h24m-12 1v21m-7 5h14m-7 0v5",null,"#f2cf86",1.5],
  ["M82 116l9 5 14-7-3-9-12 5-8-1Z",paint('cloth'),"#a18b77"],
  ["M96 108l4-5 7 1 2 7-7 4-5-2Z",paint('skin')],
  ["M101 106l5 1m-5 3 5 1",null,"#695654"]
 ])}
 <g fill="#ffdf9b">${path("M33 67l2-4 1 4-2 3Zm53-27 1-3 2 3-2 3Z")}${circle(33,95,1)}${circle(89,85,1.2)}</g>`;}

// A silver-haired duelist with moon circlet, etched armor and an upright rapier.
function moonwardDuelistPortrait(paint){return `
 ${circle(46,49,30,paint('glow'))}
 ${path("M49 30a19 19 0 1 0 9 33 22 22 0 0 1-9-33z","#e0efce")}
 <g fill="#e9ffe6">${path("M91 37l1-4 1 4 4 1-4 1-1 4-1-4-4-1ZM35 78l1-3 1 3 3 1-3 1-1 3-1-3-3-1Z")}${circle(82,29,1)}${circle(105,85,1)}</g>
 ${paths([
  ["M20 149l13-43 22-16 31 4 28 29 9 26Z",paint('cloth')],
  ["M43 91q-9-12 1-34-3-20 20-23 24-1 28 24L80 84l-1 20z","#1a2a43"],
  ["M65 81l-4 20 17 6 6-13-9-16Z",paint('skin')],
  ["M60 50l18-6 10 15-2 10 6 7-8 3-3 9-12 1-13-16Z",paint('skin')],
  ["M49 77Q35 52 54 39q21-16 33 7l6 12-16-9-13 6-7 21 6 17-16-8Z","#c7d9dc"],
  ["M49 72q-3-19 12-29m-7 35q-5-16 9-28m-1-10q15-8 23 6","none","#7797af",2],
  ["M60 56l10-6 14 4","none","#e4dcac",2],
  ["M74 48l4 5-4 5-4-5Z","#80dad9","#efffec"],
  ["M76 65l7-1m-3 13 5 1",null,"#664d62",1.5],
  ["M77 65h3",null,"#17364e",2],
  ["M55 93l14 13 16-12 11 16-9 34H47l-7-32Z","#326b7d","#adc8c8",1.5],
  ["M44 100l-11 4-9 20 26-3 9-14Zm40 0 11 2 13 17-21 4-9-17Z",paint('metal'),"#223d56",1.5],
  ["M32 116l13-4m45-2l10 5m-42-4l11 11 13-13M69 122v21m-16-7l16-6 14 5","none","#b4e3d5",1.2],
  ["M73 108a5 5 0 1 0 3 8 6 6 0 0 1-3-8Z","#f4e6b3"],
  ["M35 125l10 21m-14-18 7 18",null,"#96a9c9",2],
  ["M91 131l11-26 8-68-6 13-6 53-10 27Z","#e6fff4","#568494",.8],
  ["M100 103l9-62",null,"#fff8ce"],
  ["M88 105q15 10 28 5m-18-5q-5 12 3 15m-3-11-8 25","none","#e5cc90",2.8],
  ["M84 125l8-8 7 3-2 11-10 6-10-5Z",paint('skin'),"#6e687f"],
  ["M90 121l5 2m-7 2 6 3",null,"#9b7c85"],
  ["M62 138l17-13 12 11-8 10H61Z","#507d91","#b5d8d0",1.5]
 ])}`;}
