// art.js — Game module.
import {SUITS} from './cards.js';
const figures={
 imp:'<path d="M55 88l-13-9 9-24-5-20 18 10 17-2 18-13-2 27 17 22-17 10z"/><path d="M59 60l9 4-11 4m29-8-9 4 11 4" fill="none" stroke="#ffdb65" stroke-width="3"/><path d="M98 87q26-13 22-33q24 30-8 44" fill="none" stroke-width="7"/>',
 archer:'<path d="M70 43l-18 48h48L84 55l19 6 3-7-21-18z"/><circle cx="78" cy="29" r="12"/><path d="M114 23q28 31 0 62l9-31z" fill="none" stroke="#fcd579" stroke-width="3"/><path d="M87 51h52m-6-4 6 4-6 4" stroke="#ffd475" stroke-width="2"/>',
 duelist:'<path d="M69 44l-18 51h51L87 50l15-14-5-5-21 15z"/><circle cx="77" cy="30" r="12"/><path d="M99 33l24-25 4 5-24 25  m-37 23L32 81l-3-5 34-25" fill="#ffe6a3"/><path d="M56 83l-11 22m43-22 18 22" stroke-width="9" stroke="currentColor"/>',
 phoenix:'<path d="M80 85Q49 30 16 31q10 40 49 47Q37 64 16 72q17 30 54 20l10 17 10-17q38 10 54-20-24-8-49 6 40-8 49-47-33-1-64 54Z"/><path d="M77 70l3-25 11 15-3 19" fill="#ffe397"/><path d="M71 94l-8 20m17-20v23m9-23 9 20" stroke="#ffbe54" stroke-width="3"/>',
 cub:'<path d="M38 82q-10-28 10-39l-2-13 17 5q18-10 31 1l18-5-2 18q22 16 4 41l-3 14H94l-1-17H63l-5 17H40z"/><path d="M47 41l13-7-7 18m49-12-12-5 9 16" fill="#8fa75f"/><circle cx="62" cy="60" r="3" fill="#ffe2a0"/><circle cx="92" cy="60" r="3" fill="#ffe2a0"/><path d="M69 72h16l-8 7z" fill="#b8bb8c"/>',
 dryad:'<path d="M78 31q-25 10-20 38l-17 32h77L97 68q6-31-19-37z"/><path d="M70 37l9-13 10 12 6 21-16 12-13-12z" fill="#a4b892"/><path d="M69 32q-24-16-7-28 3 18 17 15Q92-2 104 9q-4 17-18 24M62 70Q30 49 29 25M99 67q25-20 33-43" fill="none" stroke="#719b63" stroke-width="6"/>',
 warden:'<path d="M53 100l9-60 18-17 23 20 9 57z"/><path d="M67 42l14-10 13 12-4 14H72z" fill="#afd188"/><path d="M44 60l27-7 7 34-25 18-17-25z" fill="#467852" stroke="#a1b56a" stroke-width="2"/><path d="M109 93q27-35 5-67m-3 29 18-10m-12-8-14-8" fill="none" stroke="#94a66a" stroke-width="5"/>',
 treant:'<path d="M42 110l21-42-9-36 14 15 6-25 11 24 22-21-4 30 24-13-15 27 13 40-27-15-15 18-18-15z"/><path d="M63 19q-25-3-30 17-23-1-20 21 12 18 34 6 29 13 41-8 30 20 51-4 14-22-17-27-11-28-36-8z" fill="#53895c"/><path d="M69 61l9 3-8 4m21-8-8 4 8 3" stroke="#f8d98a" stroke-width="3"/>',
 pupil:'<path d="M58 100l7-49h30l12 49z"/><path d="M54 40l26-30 25 30z" fill="#647099"/><circle cx="80" cy="48" r="13" fill="#ccbb9d"/><path d="M80 39l-2 9h6" stroke="#6b506e" fill="none"/><path d="M44 68q33 21 70-3l-3 25q-30 16-61 0z" fill="#ad9774" stroke="#f3d697" stroke-width="2"/><path d="M80 73v25" stroke="#5b5274"/>',
 sprite:'<path d="M78 49Q41 13 27 41q0 24 33 31-34 0-24 21 21 11 39-15 16 28 37 16 12-21-24-23 38-8 34-33-21-22-44 11z" fill="#b8a2d9"/><path d="M80 38l10 18-6 34-9 12-7-14 4-33z"/><circle cx="79" cy="34" r="10" fill="#fbe0ae"/><path d="M40 19l-24-9m18 34L5 39" stroke="#fae28c" stroke-width="3"/>',
 seer:'<path d="M42 106l24-70h27l29 70z"/><path d="M60 40q20-42 40 0l-20-9z" fill="#ad9cc9"/><circle cx="80" cy="45" r="12" fill="#d1c2b4"/><path d="M58 76h44l-3 21H61z" fill="#e1b75c"/><circle cx="80" cy="76" r="17" fill="#cfdbd6" opacity=".85"/><path d="M115 20v85m-8-78 8-8 8 8-8 8z" fill="#ffe9a2" stroke="#c9b87e" stroke-width="2"/>',
 dragon:'<path d="M44 94q17-20 17-39L28 68l10-38 36 25 20-23 23 10-3 15-19 3-5 19 25 20-44 6-15-11-20 15z"/><path d="M73 56l-2-39 25 15-6 20 21-9 25-29-2 44-37 26z" fill="#7779b6"/><path d="M94 33l4-16 8 17 12-7-4 17"/><circle cx="105" cy="44" r="3" fill="#ffe196"/><path d="M40 96q-29 12-22-20" fill="none" stroke="currentColor" stroke-width="9"/>'
};
function spellScene(art){if(art==='meteor')return '<path d="M130 5L64 79 48 65 101 1" fill="#ffb75b" opacity=".7"/><path d="M137 4L75 86 57 68 113 1" fill="#ffe3a3"/><circle cx="65" cy="76" r="19" fill="#eb6c38" stroke="#fff2b5" stroke-width="3"/><path d="M47 94l-22 13m65-18 27 13" stroke="#ffcb66" stroke-width="3"/>';if(art==='growth')return '<path d="M80 111V24M79 75q-40 3-39-28 32-2 39 28m2-16q40-1 40-31-34-1-40 31m-1 38q35 3 38-22-31-2-38 22" stroke="#a3ce85" stroke-width="4" fill="#53895b"/>';return '<path d="M80 15l34 20-5 41-29 28-30-28-4-41z" fill="#6474a8" stroke="#f1d785" stroke-width="3"/><path d="M80 29l6 23 23 7-23 8-6 23-7-23-22-8 22-7z" fill="#ffe7a6"/>';}
export function cardIllustration(c,uid='art'){
 if(c.suit==='Tide')return tideCardIllustration(c.art,uid);
 const color=SUITS[c.suit].color, id=uid.replaceAll(' ','');let subject=figures[c.art]||spellScene(c.art);
 return '<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="'+id+'" x2=".2" y2="1"><stop stop-color="#132842"/><stop offset=".66" stop-color="'+color+'"/><stop offset="1" stop-color="#192836"/></linearGradient></defs><rect width="160" height="116" fill="url(#'+id+')"/><circle cx="124" cy="25" r="19" fill="#fff0b8" opacity=".8"/><circle cx="119" cy="22" r="19" fill="#1e3448" opacity=".22"/><g fill="#ffe4a0"><circle cx="18" cy="17" r="1.2"/><circle cx="52" cy="13" r="1"/><circle cx="143" cy="51" r="1.1"/><circle cx="29" cy="38" r="1"/></g><path d="M0 82l25-23 23 17 32-27 29 28 26-16 25 22v33H0" fill="#102830" opacity=".55"/><path d="M0 103Q35 86 67 100T160 92V116H0" fill="#102329"/><g fill="#162a32" color="#162a32">'+subject+'</g><path d="M8 116V58m-5 5h11M148 116V70m-5 5h11" stroke="#14242c" stroke-width="2"/><path d="M2 65h17l-2 16H4zM139 77h17l-2 15h-13z" fill="#f4bc60" opacity=".9"/><path d="M7 82v9m141 2v8" stroke="#ebc57c" stroke-width="1"/><path d="M0 112q40-9 80 0t80-2" fill="none" stroke="#dbcb96" opacity=".4"/></svg>';
}
// Tide scenes use their own coastlines and subjects, with instance-scoped SVG paint.
function tideCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-tide',paint=name=>'url(#'+id+'-'+name+')';
 const scenes={squire:tideSquireScene,oracle:mistOracleScene,current:deepCurrentScene,knight:waveKnightScene,leviathan:leviathanLanternScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  <linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="#071a32"/><stop offset="1" stop-color="#487d91"/></linearGradient>
  <linearGradient id="${id}-water" x2=".25" y2="1"><stop stop-color="#3a9ca9"/><stop offset=".45" stop-color="#15546d"/><stop offset="1" stop-color="#061e36"/></linearGradient>
  <linearGradient id="${id}-steel" x2="1" y2=".7"><stop stop-color="#e0f9ea"/><stop offset=".4" stop-color="#8ccdd0"/><stop offset=".48" stop-color="#3b809c"/><stop offset="1" stop-color="#19485f"/></linearGradient>
  <linearGradient id="${id}-cloak" x2="1" y2="1"><stop stop-color="#2bbfbc"/><stop offset="1" stop-color="#103b64"/></linearGradient>
  <linearGradient id="${id}-wave" x2=".7" y2="1"><stop stop-color="#bcffe2"/><stop offset=".25" stop-color="#53c7c6"/><stop offset=".65" stop-color="#177a98"/><stop offset="1" stop-color="#123457"/></linearGradient>
  <radialGradient id="${id}-glow"><stop stop-color="#fff6c1" stop-opacity=".85"/><stop offset=".38" stop-color="#a7ffe3" stop-opacity=".32"/><stop offset="1" stop-color="#70ead9" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}-pearl" cx=".35" cy=".3"><stop stop-color="#ffffff"/><stop offset=".5" stop-color="#eaffc9"/><stop offset="1" stop-color="#4ccac7"/></radialGradient>
  <clipPath id="${id}-reflection"><path d="M0 92h160v24H0z"/></clipPath>
 </defs>
 <rect width="160" height="116" fill="${paint('sky')}"/>
 <circle cx="125" cy="22" r="24" fill="${paint('glow')}"/><circle cx="125" cy="22" r="10" fill="#e3f6d8"/>
 <path d="M2 52l17-8 13 4 12-12 14 14 20-9 17 10 17-5 19 7 29-11v27H0z" fill="#163c53"/>
 <path d="M0 59q37-7 79 0t81-2v59H0z" fill="${paint('water')}"/>
 <path d="M119 63h12m-17 6h21m-19 7h20m-23 8h27m-30 9h33m-39 12h42" stroke="#c5f4d8" stroke-width="1.6" opacity=".4"/>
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
 <path d="M48 48l25-5 3 29-17 15-17-19z" fill="#143c61" stroke="#c8e7cf" stroke-width="2"/>
 <path d="M47 62q8-11 18-3l-5 1q-8-1-8 7 9-7 18 1l-10 10-11-9" fill="#74d6d2"/><path d="M48 51l19-4" stroke="#ead197"/>`;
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
 <path d="M43 46l22-7 7 29-16 16-18-15z" fill="#145574" stroke="#d0ecd5" stroke-width="2"/>
 <path d="M43 61q10-10 20 0l-5-1q-9 1-10 9 6-4 13-1l-6 8-10-8" fill="#a4ede0"/><path d="M45 48l15-5" stroke="#e5ce8b"/>`;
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
