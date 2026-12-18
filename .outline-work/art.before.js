// Original Tide card paintings and suit dispatch. Broad value planes survive thumbnail scale.
import {thornCardIllustration,starCardIllustration} from './grove-astral-art.js';
import {emberCardIllustration} from './ember-art.js';
export function cardIllustration(c,uid='art'){
 if(c.suit==='Tide')return tideCardIllustration(c.art,uid);
 if(c.suit==='Thorn')return thornCardIllustration(c.art,uid);
 if(c.suit==='Star')return starCardIllustration(c.art,uid);
 return emberCardIllustration(c.art,uid);
}
// Tide scenes use their own coastlines and subjects, with instance-scoped SVG paint.
function tideCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-tide',paint=name=>'url(#'+id+'-'+name+')';
 const scenes={squire:tideSquireScene,oracle:mistOracleScene,current:deepCurrentScene,knight:waveKnightScene,leviathan:leviathanLanternScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  <linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="#040d23"/><stop offset=".55" stop-color="#173c60"/><stop offset="1" stop-color="#548d9a"/></linearGradient>
  <linearGradient id="${id}-water" x2=".25" y2="1"><stop stop-color="#3a9ca9"/><stop offset=".45" stop-color="#15546d"/><stop offset="1" stop-color="#061e36"/></linearGradient>
  <linearGradient id="${id}-steel" x2="1" y2=".7"><stop stop-color="#e0f9ea"/><stop offset=".4" stop-color="#8ccdd0"/><stop offset=".48" stop-color="#3b809c"/><stop offset="1" stop-color="#19485f"/></linearGradient>
  <linearGradient id="${id}-cloak" x2="1" y2="1"><stop stop-color="#84f3de"/><stop offset=".3" stop-color="#248c9c"/><stop offset=".62" stop-color="#174969"/><stop offset="1" stop-color="#081c3d"/></linearGradient>
  <linearGradient id="${id}-wave" x2=".7" y2="1"><stop stop-color="#bcffe2"/><stop offset=".25" stop-color="#53c7c6"/><stop offset=".65" stop-color="#177a98"/><stop offset="1" stop-color="#123457"/></linearGradient>
  <radialGradient id="${id}-glow"><stop stop-color="#fff6c1" stop-opacity=".85"/><stop offset=".38" stop-color="#a7ffe3" stop-opacity=".32"/><stop offset="1" stop-color="#70ead9" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}-pearl" cx=".35" cy=".3"><stop stop-color="#ffffff"/><stop offset=".5" stop-color="#eaffc9"/><stop offset="1" stop-color="#4ccac7"/></radialGradient>
  <radialGradient id="${id}-aura"><stop stop-color="#80ffed" stop-opacity=".5"/><stop offset=".5" stop-color="#3aa9d0" stop-opacity=".22"/><stop offset="1" stop-color="#1761a3" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}-shield" x2="1" y2=".7"><stop stop-color="#58bec8"/><stop offset=".48" stop-color="#1d6a88"/><stop offset=".5" stop-color="#123959"/><stop offset="1" stop-color="#071e3b"/></linearGradient>
  <clipPath id="${id}-reflection"><path d="M0 92h160v24H0z"/></clipPath>
 </defs>
 <rect width="160" height="116" fill="${paint('sky')}"/>
 <circle cx="125" cy="22" r="24" fill="${paint('glow')}"/><circle cx="125" cy="22" r="10" fill="#e3f6d8"/>
 <path d="M2 52l17-8 13 4 12-12 14 14 20-9 17 10 17-5 19 7 29-11v27H0z" fill="#163c53"/>
 <path d="M0 59q37-7 79 0t81-2v59H0z" fill="${paint('water')}"/>
 <path d="M119 63h12m-17 6h21m-19 7h20m-23 8h27m-30 9h33m-39 12h42" stroke="#c5f4d8" stroke-width="1.6" opacity=".4"/>
 <path d="M0 15q34-12 64 3t96-5M0 35q24-8 46-2m60 10 54-9" fill="none" stroke="#6caec3" stroke-width="2" opacity=".18"/>
 <ellipse cx="79" cy="47" rx="66" ry="53" fill="${paint('aura')}"/>
 <path d="M27 7l22 64L84 6z" fill="#b3ffeb" opacity=".045"/>
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint,id)}</g>
 <path d="M3 106h20m8 4h18m61 1h17m10-10h18M6 70h13m124-5h12" fill="none" stroke="#9cddd1" opacity=".5"/>
 </svg>`;
}

// Shallow, compressed reflections keep the subject readable in a 160 × 116 window.
function tideSubjectReflection(subject,id){
 return `<g clip-path="url(#${id}-reflection)" opacity=".3"><use href="#${id}-subject" transform="translate(0 136.16) scale(1 -.48)"/></g><g id="${id}-subject">${subject}</g>`;
}

function tideSquireScene(paint,id){
 const subject=`
 <path d="M73 42Q46 48 39 85l28-8 18 13 12-47z" fill="${paint('cloak')}" stroke="#66ced0"/>
 <path d="M78 70l-9 21h-9l10-28m16 4 9 22 12 3-3 4H89L77 76" fill="#132c46" stroke="#85c6c8" stroke-width="2"/>
 <path d="M69 43l12-5 15 8-6 25-21-2z" fill="${paint('steel')}" stroke="#b8ece0"/>
 <path d="M77 44l4 12 9-12m-18 18 17 2" fill="none" stroke="#e4cc84" stroke-width="1.6"/>
 <path d="M72 24q9-12 19-1l1 13-9 7-11-8z" fill="${paint('steel')}" stroke="#d4f3df"/>
 <path d="M75 28h16l-2 8-8 3-6-5z" fill="#d2b89a"/><path d="M74 28h18m-10 1v4" stroke="#23425a" stroke-width="2"/>
 <path d="M78 20q-8-7-17-1l9 2-5 5 13-3" fill="#71d5cb"/>
 <path d="M91 47l12 13 8-5" fill="none" stroke="#82bbbf" stroke-width="7"/><path d="M110 18v76" stroke="#d9bd7c" stroke-width="2.5"/>
 <path d="M110 9l-5 12 5 6 5-6z" fill="#e8f9d5"/><circle cx="110" cy="35" r="15" fill="${paint('glow')}"/>
 <path d="M114 28h9l2 4-2 10h-8l-2-10z" fill="#ffe8a0" stroke="#9c894c"/><path d="M119 28v-5h-9m9 8v8" fill="none" stroke="#c3a866"/>
 <path d="M48 48l25-5 3 29-17 15-17-19z" fill="${paint('shield')}" stroke="#c8e7cf" stroke-width="2"/>
 <path d="M47 62q8-11 18-3l-5 1q-8-1-8 7 9-7 18 1l-10 10-11-9" fill="#74d6d2"/><path d="M48 51l19-4" stroke="#ead197"/>
 <path d="M72 46l8 13-8 7zm10 12 9-11-4 19-5 2z" fill="#e0ffef" opacity=".55"/>
 <path d="M57 45Q43 59 43 75l10-10 6-17m29 24 6 16 8 3" fill="none" stroke="#102d4b" stroke-width="3"/>
 <path d="M73 24l7-5 9 4M70 45l-2 18M49 49l-5 18 13 15M105 20l5-11" fill="none" stroke="#e2fff3" stroke-width="2"/>
 <path d="M58 50l3 6m-4 17 3 4m17-47h4" stroke="#fff4ba" stroke-width="1.7"/>
 <circle cx="119" cy="34" r="18" fill="${paint('glow')}"/><path d="M117 31h4v8h-4z" fill="#fffde2"/>`;
 return `<path d="M0 44l17-5v-9h12v10l9 4v20H0z" fill="#0b2b43"/><path d="M20 33v12" stroke="#a2d5ce" opacity=".5"/>
 <path d="M0 87l30-6 14 9 17-2 8 9-37 7H0z" fill="#0b2c41"/><path d="M6 88l22-4 13 8m-10 7 19-5" fill="none" stroke="#54898e"/>
 ${tideSubjectReflection(subject,id)}
 <path d="M49 98q31 7 64-1m-53 7h14m7 3h21" fill="none" stroke="#b7e2c5" opacity=".65"/>`;
}

function mistOracleScene(paint,id){
 const subject=`
 <path d="M67 46Q50 56 43 88l26-7 12 11 35-4-14-41z" fill="${paint('cloak')}" stroke="#8bdbd0"/>
 <path d="M72 57L61 87l18-9 14 12-5-34" fill="#102e50"/><path d="M61 82l-9 5m41-3 12 2" stroke="#c9d7a5"/>
 <path d="M59 46q-3-24 21-35 25 13 23 35l-22-9z" fill="${paint('cloak')}" stroke="#a5e9d3" stroke-width="1.5"/>
 <path d="M67 37l14-17 14 19-8 13H75z" fill="#112b49"/><path d="M75 36h14l-3 12-5 4-6-5" fill="#b1d6cd"/>
 <path d="M77 40h8m-5 0 1 5" fill="none" stroke="#305d73"/><path d="M80 25l3 5-3 4-3-4z" fill="#fff0ae"/>
 <path d="M68 48L53 64l16 8m24-23 15 15-15 8" fill="none" stroke="#5cafa9" stroke-width="8"/>
 <circle cx="81" cy="62" r="29" fill="${paint('glow')}"/><circle cx="81" cy="62" r="12" fill="${paint('pearl')}" stroke="#e6ffda"/>
 <path d="M73 61q7-9 15 0-7 8-15 0z" fill="none" stroke="#469f9e"/><circle cx="81" cy="61" r="2" fill="#247a90"/>
 <path d="M65 69l7 4 5-2m19-2-7 4-5-2" fill="none" stroke="#d3e4bc" stroke-width="3"/>
 <path d="M58 39q-16 0-15 14m61-15q16 0 15 14" fill="none" stroke="#98e4d5" opacity=".8"/>`;
 return `<path d="M14 78V33q0-18 18-18h6v8h-6q-10 0-10 12v43m106-3V40q0-11 11-15l12-2v8l-10 2q-6 2-6 9v33" fill="#1c485c" stroke="#568e9a"/>
 <path d="M27 30h-7m123 10h-9M4 81q25-13 47-5m62 3q25-15 48-4" fill="none" stroke="#9ed7d4" opacity=".45"/>
 <ellipse cx="81" cy="94" rx="46" ry="10" fill="none" stroke="#8ae1d5" opacity=".7"/>
 ${tideSubjectReflection(subject,id)}
 <path d="M42 99q38 14 79 0m-61 9h42m-32-7h22" fill="none" stroke="#ccf8d6" opacity=".65"/>
 <path d="M26 59l2-3 2 3-2 3zm95-11 2-4 2 4-2 3zM48 23l1-3 2 3-2 2z" fill="#e9f4c0"/>`;
}

function deepCurrentScene(paint){
 return `<path d="M0 60q19-4 38 5l-15 33L0 92z" fill="#092c47"/>
 <path d="M0 106C25 103 22 68 43 37 65 3 122 5 139 36c15 28-9 49-34 44 22-4 25-22 15-34-15-18-46-7-48 15-3 28 43 35 88 23v32H0z" fill="${paint('wave')}" stroke="#81dfda" stroke-width="1.5"/>
 <path d="M39 73C42 34 73 14 106 24c24 7 31 33 12 45 9-17-4-30-21-29-22 0-35 19-27 35 6 13 27 18 46 17-28 13-66 2-77-19z" fill="#0b3c5b"/>
 <path d="M30 86C44 53 43 35 67 25c20-10 47-8 59 11l-11-6 3 9-13-9-2 7-10-8-7 8-4-6-14 9-3-5-13 16" fill="#d1ffe3"/>
 <path d="M37 91Q48 63 56 52m-6 43q8-12 11-21m51 19q20 0 33-6M65 102q35 13 70 1" fill="none" stroke="#80dfd2" stroke-width="2"/>
 <ellipse cx="87" cy="69" rx="27" ry="31" fill="${paint('glow')}"/>
 <path d="M81 51q0-9 7-9t7 9m-17 0h20l-3 5H81zm3 25h14l3 4H78z" fill="#bcba80" stroke="#ffe9a9" stroke-width="1.3"/>
 <path d="M81 56h14l-2 19H83z" fill="${paint('pearl')}"/><path d="M87 56v19m-5-15h12m-11 11h10" stroke="#b5bb83"/>
 <path d="M84 84h9m-13 5h16m-12 5h13m-14 6h20" stroke="#e6f5b8" stroke-width="2" opacity=".7"/>
 <path d="M15 28l-4 4m24-13-2-5m15 6 1-7m-9 24-6-1m27-22 3-5" stroke="#bcf7e1" stroke-width="2"/>
 <g fill="none" stroke="#a4ecdc"><circle cx="69" cy="72" r="2"/><circle cx="106" cy="51" r="2.5"/><circle cx="101" cy="43" r="1.2"/><circle cx="118" cy="98" r="2"/></g>
 <path d="M0 116V97l7 10 2-19 6 24 10-14-4 18m139 0V94l-7 12-2-21-5 24-8-8 4 15" fill="#08283b"/>`;
}

function waveKnightScene(paint,id){
 const subject=`
 <path d="M87 36q22 1 37 27l-16-3 9 15-31-13z" fill="${paint('cloak')}" stroke="#6ed3d0"/>
 <path d="M69 65l-11 21-13 5 2 4 17-3 17-21m6-3 13 18 12 2-1 5-17-1-17-17" fill="${paint('steel')}" stroke="#b5e9db" stroke-width="1.5"/>
 <path d="M65 40l16-7 17 10-6 24-14 9-17-11z" fill="${paint('steel')}" stroke="#c3f4e5" stroke-width="1.5"/>
 <path d="M74 43l7 7 9-7-4 17-8 5z" fill="#285b75"/><path d="M65 63l26 3m-18-7 13 2" stroke="#e9d79c" stroke-width="2"/>
 <path d="M67 20l13-9 16 8-2 18-14 6-12-8z" fill="${paint('steel')}" stroke="#c5f5e5" stroke-width="1.5"/>
 <path d="M69 26l24 1-3 5-18-1z" fill="#0e3049"/><path d="M81 15v20m-8-10 15 1" stroke="#b8f5df" stroke-width="1.5"/>
 <path d="M77 13Q91-2 109 11L96 9l6 8-18-3" fill="#70d6d0"/>
 <path d="M95 44l12 10 9-9" fill="none" stroke="#8fc9cc" stroke-width="8"/><path d="M110 82l15-63" stroke="#e2d699" stroke-width="3"/>
 <path d="M125 7l-6 19 5 8 7-6 2-16-5 9-2-3z" fill="#ddffed"/><path d="M118 35l11 3" stroke="#a6e1d4" stroke-width="2"/>
 <path d="M43 46l22-7 7 29-16 16-18-15z" fill="${paint('shield')}" stroke="#d0ecd5" stroke-width="2"/>
 <path d="M43 61q10-10 20 0l-5-1q-9 1-10 9 6-4 13-1l-6 8-10-8" fill="#a4ede0"/><path d="M45 48l15-5" stroke="#e5ce8b"/>
 <path d="M67 43l7 5-6 12zm15 9 8-8-5 16-7 8zM69 20l10-6-3 10z" fill="#edfff2" opacity=".7"/>
 <path d="M86 39l10 6-7 17-4 2zM61 83l13-17 4 7-14 17z" fill="#102e4e" opacity=".7"/>
 <path d="M93 42l14 11 8 13-15-9M47 51l7-3-7 14 5 11-9-6z" fill="#83e6df" opacity=".4"/>
 <path d="M68 21l12-10 12 6M65 42l-4 21M44 47l-6 22 16 13M58 86l-10 5" fill="none" stroke="#dbfff2" stroke-width="2.4"/>
 <path d="M74 28h6m5 0h4" stroke="#a8ffec" stroke-width="2"/>
 <circle cx="125" cy="22" r="23" fill="${paint('glow')}"/><path d="M125 9l-5 17 4 5m-3 8-7 29" fill="none" stroke="#f4ffe8" stroke-width="2"/>
 <path d="M77 50l4 4 5-5-5 12z" fill="#79e8dc"/><circle cx="81" cy="55" r="2" fill="#f0ffe6"/>`;
 return `<path d="M0 55l17-10 8 13 17-7 9 10H0zm132-4 8-11 20 8v14h-28z" fill="#10344d"/>
 <path d="M0 98q19 4 33-14t32-8q-11 2-9 12 15 14 43 5t61-5v28H0z" fill="${paint('wave')}"/>
 ${tideSubjectReflection(subject,id)}
 <path d="M0 100q22 4 35-13 14-14 23-8l-8 3q-2 13 19 17 30 8 60-6l31-1" fill="none" stroke="#d3ffe8" stroke-width="3"/>
 <path d="M28 107q15-12 24-9m25 8q24 1 42-6m-91-24-3-5m11 2 2-6m-18 17-5-2" fill="none" stroke="#93e5d8" stroke-width="1.8"/>`;
}

function leviathanLanternScene(paint,id){
 const subject=`
 <path d="M21 84Q-2 48 20 35q14-7 26 8-17-5-20 8-4 14 15 21z" fill="${paint('cloak')}" stroke="#87d7cf" stroke-width="1.5"/>
 <path d="M19 38l-9-9 17 3 10-9 2 14-8 12z" fill="${paint('steel')}"/>
 <path d="M27 79Q42 55 69 53l9-15 10 14 13-16 7 16q25-1 37 16l-6 17-32 10H51z" fill="${paint('cloak')}" stroke="#9adfd3" stroke-width="1.8"/>
 <path d="M43 81q46 14 96-4l-9 12q-46 21-78 8z" fill="#a4d6c9"/>
 <path d="M64 78L46 64l3 22 22 11 10-6z" fill="${paint('steel')}" stroke="#77c2bd"/>
 <path d="M82 52l-3-9 11 12m10-4 1-9 9 13" fill="none" stroke="#d8eed4" stroke-width="2"/>
 <path d="M105 64q13-15 31 0l-7-13-20 2z" fill="#70c4c1"/><path d="M113 66l13-2-5 7-8-2z" fill="#ffecac"/><circle cx="120" cy="67" r="1.8" fill="#183849"/>
 <path d="M119 79q10 3 20-4m-36 8 3 7m6-7 3 6m7-8 2 5" fill="none" stroke="#275e71" stroke-width="1.5"/>
 <path d="M106 53q-4-33-20-31-8 0-8 11" fill="none" stroke="#82c9bf" stroke-width="2"/>
 <circle cx="78" cy="36" r="25" fill="${paint('glow')}"/>
 <path d="M71 31h14l-2-4h-10zm0 2h14l-2 15H73zm2 17h10" fill="#fff0ae" stroke="#c7aa66" stroke-width="1.5"/><path d="M78 34v13" stroke="#c9ba74"/>
 <path d="M43 74q3-8 9-4m3-7q4-5 9-1m3 8q4-6 9-1m5-10q4-5 9 0m0 13q5-6 9-1" fill="none" stroke="#8bd8cd" opacity=".65"/>`;
 return `<path d="M0 67q23-7 44-1m67-4 49 2" fill="none" stroke="#77c4c6" opacity=".6"/>
 ${tideSubjectReflection(subject,id)}
 <path d="M0 94q13-13 31-5t34 5q21-8 40 0t55-7v29H0z" fill="${paint('water')}" opacity=".83"/>
 <path d="M0 94q13-13 31-5t34 5q21-8 40 0t55-7M11 102h18m9-4h12m66 6h20m5-8h12" fill="none" stroke="#b8f6de" stroke-width="1.7"/>
 <path d="M72 92h13m-18 6h19m-13 6h18m-23 5h20" stroke="#e9e3a2" stroke-width="2" opacity=".7"/>`;
}

export function lanternSvg(color='#f4bf61',dark=false){return '<svg viewBox="0 0 90 150" aria-hidden="true"><defs><radialGradient id="lamp'+(dark?'off':'on')+'"><stop stop-color="'+(dark?'#5d626c':'#fff1af')+'"/><stop offset="1" stop-color="'+(dark?'#293242':color)+'"/></radialGradient></defs><path d="M45 0v25m0 90v20m-8-8 8 16 8-16" stroke="'+(dark?'#6c6756':'#d1a253')+'" stroke-width="2"/><path d="M28 27q17-7 34 0l3 4H25zM25 103h40l-4 6H29z" fill="#8c6338"/><ellipse cx="45" cy="67" rx="29" ry="37" fill="url(#lamp'+(dark?'off':'on')+')" stroke="#a5753d" stroke-width="2"/><path d="M45 31v73m-15-68q-12 31 0 64m30-64q12 31 0 64" fill="none" stroke="#ad7339" opacity=".6"/><path d="M31 47q14-8 28 0M26 69h38m-33 22q14 6 28 0" fill="none" stroke="#d39e53" opacity=".7"/></svg>';}
