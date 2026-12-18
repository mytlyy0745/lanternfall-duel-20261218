import {draw,gradients} from './svg-shapes.js';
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
  ${gradients(id,`
 linear|sky|0|1|#040d23;#173c60,.55;#548d9a,1
 linear|water|.25|1|#3a9ca9;#15546d,.45;#061e36,1
 linear|steel|1|.7|#e0f9ea;#8ccdd0,.4;#3b809c,.48;#19485f,1
 linear|cloak|1|1|#84f3de;#248c9c,.3;#174969,.62;#081c3d,1
 linear|wave|.7|1|#bcffe2;#53c7c6,.25;#177a98,.65;#123457,1
 radial|glow|||#fff6c1,,.85;#a7ffe3,.38,.32;#70ead9,1,0
 `)}
  <radialGradient id="${id}-pearl" cx=".35" cy=".3"><stop stop-color="#ffffff"/><stop offset=".5" stop-color="#eaffc9"/><stop offset="1" stop-color="#4ccac7"/></radialGradient>
  ${gradients(id,`
 radial|aura|||#80ffed,,.5;#3aa9d0,.5,.22;#1761a3,1,0
 linear|shield|1|.7|#58bec8;#1d6a88,.48;#123959,.5;#071e3b,1
 `)}
  <clipPath id="${id}-reflection"><path d="M0 92h160v24H0z"/></clipPath>
 </defs>
 ${draw(paint,`
  rect|||160|116|@sky
  circle|125|22|24|@glow
  circle|125|22|10|#e3f6d8
 M2 52l17-8 13 4 12-12 14 14 20-9 17 10 17-5 19 7 29-11v27H0z|#163c53
 M0 59q37-7 79 0t81-2v59H0z|@water
 M119 63h12m-17 6h21m-19 7h20m-23 8h27m-30 9h33m-39 12h42||#c5f4d8|1.6|.4
 M0 15q34-12 64 3t96-5M0 35q24-8 46-2m60 10 54-9|none|#6caec3|2|.18
  ellipse|79|47|66|53|@aura
 M27 7l22 64L84 6z|#b3ffeb|||.045
 `)}
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint,id)}</g>
 ${draw(paint,`
 M3 106h20m8 4h18m61 1h17m10-10h18M6 70h13m124-5h12|none|#9cddd1||.5
 `)}
 </svg>`;
}

// Shallow, compressed reflections keep the subject readable in a 160 × 116 window.
function tideSubjectReflection(subject,id){
 return `<g clip-path="url(#${id}-reflection)" opacity=".3"><use href="#${id}-subject" transform="translate(0 136.16) scale(1 -.48)"/></g><g id="${id}-subject">${subject}</g>`;
}

function tideSquireScene(paint,id){
 const subject=`
 ${draw(paint,`
 M73 42Q46 48 39 85l28-8 18 13 12-47z|@cloak|#66ced0
 M78 70l-9 21h-9l10-28m16 4 9 22 12 3-3 4H89L77 76|#132c46|#85c6c8|2
 M69 43l12-5 15 8-6 25-21-2z|@steel|#b8ece0
 M77 44l4 12 9-12M72 62l17 2|none|#e4cc84|1.6
 M72 24q9-12 19-1l1 13-9 7-11-8z|@steel|#d4f3df
 M75 28h16l-2 8-8 3-6-5z|#d2b89a
 M74 28h18m-10 1v4||#23425a|2
 M78 20q-8-7-17-1l9 2-5 5 13-3|#71d5cb
 M91 47l12 13 8-5|none|#82bbbf|7
 M110 18v76||#d9bd7c|2.5
 M110 9l-5 12 5 6 5-6z|#e8f9d5
  circle|110|35|15|@glow
 M114 28h9l2 4-2 10h-8l-2-10z|#ffe8a0|#9c894c
 M119 28v-5h-9m9 8v8|none|#c3a866
 M48 48l25-5 3 29-17 15-17-19z|@shield|#c8e7cf|2
 M47 62q8-11 18-3l-5 1q-8-1-8 7 9-7 18 1l-10 10-11-9|#74d6d2
 M48 51l19-4||#ead197
 M72 46l8 13-8 7zm10 12 9-11-4 19-5 2z|#e0ffef|||.55
 M57 45Q43 59 43 75l10-10 6-17m29 24 6 16 8 3|none|#102d4b|3
 M73 24l7-5 9 4M70 45L68 63M49 49L44 67 57 82m48-62l5-11|none|#e2fff3|2
 M58 50l3 6m-4 17 3 4m17-47h4||#fff4ba|1.7
  circle|119|34|18|@glow
 M117 31h4v8h-4z|#fffde2
 `)}`;
 return `${draw(paint,`
 M0 44l17-5v-9h12v10l9 4v20H0z|#0b2b43
 M20 33v12||#a2d5ce||.5
 M0 87l30-6 14 9 17-2 8 9-37 7H0z|#0b2c41
 M6 88l22-4 13 8m-10 7 19-5|none|#54898e
 `)}
 ${tideSubjectReflection(subject,id)}
 ${draw(paint,`
 M49 98q31 7 64-1m-53 7h14m7 3h21|none|#b7e2c5||.65
 `)}`;
}

function mistOracleScene(paint,id){
 const subject=`
 ${draw(paint,`
 M67 46Q50 56 43 88l26-7 12 11 35-4-14-41z|@cloak|#8bdbd0
 M72 57L61 87l18-9 14 12-5-34|#102e50
 M61 82l-9 5m41-3 12 2||#c9d7a5
 M59 46q-3-24 21-35 25 13 23 35l-22-9z|@cloak|#a5e9d3|1.5
 M67 37l14-17 14 19-8 13H75z|#112b49
 M75 36h14l-3 12-5 4-6-5|#b1d6cd
 M77 40h8m-5 0 1 5|none|#305d73
 M80 25l3 5-3 4-3-4z|#fff0ae
 M68 48L53 64l16 8m24-23 15 15-15 8|none|#5cafa9|8
  circle|81|62|29|@glow
  circle|81|62|12|@pearl|#e6ffda
 M73 61q7-9 15 0-7 8-15 0z|none|#469f9e
  circle|81|61|2|#247a90
 M65 69l7 4 5-2m19-2-7 4-5-2|none|#d3e4bc|3
 M58 39q-16 0-15 14m61-15q16 0 15 14|none|#98e4d5||.8
 `)}`;
 return `${draw(paint,`
 M14 78V33q0-18 18-18h6v8h-6q-10 0-10 12v43m106-3V40q0-11 11-15l12-2v8l-10 2q-6 2-6 9v33|#1c485c|#568e9a
 M27 30h-7m123 10h-9M4 81q25-13 47-5m62 3q25-15 48-4|none|#9ed7d4||.45
  ellipse|81|94|46|10|none|#8ae1d5||.7
 `)}
 ${tideSubjectReflection(subject,id)}
 ${draw(paint,`
 M42 99q38 14 79 0m-61 9h42m-32-7h22|none|#ccf8d6||.65
 M26 59l2-3 2 3-2 3zm95-11 2-4 2 4-2 3zM48 23l1-3 2 3-2 2z|#e9f4c0
 `)}`;
}

function deepCurrentScene(paint){
 return `${draw(paint,`
 M0 60q19-4 38 5L23 98 0 92z|#092c47
 M0 106c25-3 22-38 43-69 22-34 79-32 96-1 15 28-9 49-34 44 22-4 25-22 15-34-15-18-46-7-48 15-3 28 43 35 88 23v32H0z|@wave|#81dfda|1.5
 M39 73c3-39 34-59 67-49 24 7 31 33 12 45 9-17-4-30-21-29-22 0-35 19-27 35 6 13 27 18 46 17-28 13-66 2-77-19z|#0b3c5b
 M30 86C44 53 43 35 67 25c20-10 47-8 59 11l-11-6 3 9-13-9-2 7-10-8-7 8-4-6-14 9-3-5-13 16|#d1ffe3
 M37 91Q48 63 56 52m-6 43q8-12 11-21m51 19q20 0 33-6M65 102q35 13 70 1|none|#80dfd2|2
  ellipse|87|69|27|31|@glow
 M81 51q0-9 7-9t7 9m-17 0h20l-3 5H81zm3 25h14l3 4H78z|#bcba80|#ffe9a9|1.3
 M81 56h14l-2 19H83z|@pearl
 M87 56V75M82 60H94M83 71H93||#b5bb83
 M84 84h9m-13 5h16m-12 5h13m-14 6h20||#e6f5b8|2|.7
 M15 28l-4 4m24-13-2-5m15 6 1-7m-9 24-6-1m27-22 3-5||#bcf7e1|2
 `)}
 <g fill="none" stroke="#a4ecdc">${draw(paint,`
  circle|69|72|2
  circle|106|51|2.5
  circle|101|43|1.2
  circle|118|98|2
 `)}</g>
 <path d="M0 116V97l7 10 2-19 6 24 10-14-4 18m139 0V94l-7 12-2-21-5 24-8-8 4 15" fill="#08283b"/>`;
}

function waveKnightScene(paint,id){
 const subject=`
 ${draw(paint,`
 M87 36q22 1 37 27l-16-3 9 15-31-13z|@cloak|#6ed3d0
 M69 65l-11 21-13 5 2 4 17-3 17-21m6-3 13 18 12 2-1 5-17-1-17-17|@steel|#b5e9db|1.5
 M65 40l16-7 17 10-6 24-14 9-17-11z|@steel|#c3f4e5|1.5
 M74 43l7 7 9-7-4 17-8 5z|#285b75
 M65 63l26 3m-18-7 13 2||#e9d79c|2
 M67 20l13-9 16 8-2 18-14 6-12-8z|@steel|#c5f5e5|1.5
 M69 26l24 1-3 5-18-1z|#0e3049
 M81 15v20m-8-10 15 1||#b8f5df|1.5
 M77 13q14-15 32-2L96 9l6 8-18-3|#70d6d0
 M95 44l12 10 9-9|none|#8fc9cc|8
 M110 82l15-63||#e2d699|3
 M125 7l-6 19 5 8 7-6 2-16-5 9-2-3z|#ddffed
 M118 35l11 3||#a6e1d4|2
 M43 46l22-7 7 29-16 16-18-15z|@shield|#d0ecd5|2
 M43 61q10-10 20 0l-5-1q-9 1-10 9 6-4 13-1l-6 8-10-8|#a4ede0
 M45 48l15-5||#e5ce8b
 M67 43l7 5-6 12zm15 9 8-8-5 16-7 8zM69 20l10-6-3 10z|#edfff2|||.7
 M86 39l10 6-7 17-4 2zM61 83l13-17 4 7-14 17z|#102e4e|||.7
 M93 42l14 11 8 13-15-9M47 51l7-3-7 14 5 11-9-6z|#83e6df|||.4
 M68 21L80 11l12 6M65 42L61 63M44 47L38 69 54 82m4 4L48 91|none|#dbfff2|2.4
 M74 28h6m5 0h4||#a8ffec|2
  circle|125|22|23|@glow
 M125 9l-5 17 4 5m-3 8-7 29|none|#f4ffe8|2
 M77 50l4 4 5-5-5 12z|#79e8dc
  circle|81|55|2|#f0ffe6
 `)}`;
 return `${draw(paint,`
 M0 55l17-10 8 13 17-7 9 10H0zm132-4 8-11 20 8v14h-28z|#10344d
 M0 98q19 4 33-14t32-8q-11 2-9 12 15 14 43 5t61-5v28H0z|@wave
 `)}
 ${tideSubjectReflection(subject,id)}
 ${draw(paint,`
 M0 100q22 4 35-13 14-14 23-8l-8 3q-2 13 19 17 30 8 60-6l31-1|none|#d3ffe8|3
 M28 107q15-12 24-9m25 8q24 1 42-6m-91-24-3-5m11 2 2-6m-18 17-5-2|none|#93e5d8|1.8
 `)}`;
}

function leviathanLanternScene(paint,id){
 const subject=`
 ${draw(paint,`
 M21 84Q-2 48 20 35q14-7 26 8-17-5-20 8-4 14 15 21z|@cloak|#87d7cf|1.5
 M19 38l-9-9 17 3 10-9 2 14-8 12z|@steel
 M27 79Q42 55 69 53l9-15 10 14 13-16 7 16q25-1 37 16l-6 17-32 10H51z|@cloak|#9adfd3|1.8
 M43 81q46 14 96-4l-9 12q-46 21-78 8z|#a4d6c9
 M64 78L46 64l3 22 22 11 10-6z|@steel|#77c2bd
 M82 52l-3-9 11 12m10-4 1-9 9 13|none|#d8eed4|2
 M105 64q13-15 31 0l-7-13-20 2z|#70c4c1
 M113 66l13-2-5 7-8-2z|#ffecac
  circle|120|67|1.8|#183849
 M119 79q10 3 20-4m-36 8 3 7m6-7 3 6m7-8 2 5|none|#275e71|1.5
 M106 53q-4-33-20-31-8 0-8 11|none|#82c9bf|2
  circle|78|36|25|@glow
 M71 31H85l-2-4H73zm0 2H85L83 48H73zm2 17H83|#fff0ae|#c7aa66|1.5
 M78 34v13||#c9ba74
 M43 74q3-8 9-4m3-7q4-5 9-1m3 8q4-6 9-1m5-10q4-5 9 0m0 13q5-6 9-1|none|#8bd8cd||.65
 `)}`;
 return `${draw(paint,`
 M0 67q23-7 44-1m67-4 49 2|none|#77c4c6||.6
 `)}
 ${tideSubjectReflection(subject,id)}
 ${draw(paint,`
 M0 94q13-13 31-5t34 5q21-8 40 0t55-7v29H0z|@water|||.83
 M0 94q13-13 31-5t34 5q21-8 40 0t55-7M11 102h18m9-4h12m66 6h20m5-8h12|none|#b8f6de|1.7
 M72 92h13m-18 6h19m-13 6h18m-23 5h20||#e9e3a2|2|.7
 `)}`;
}

export function lanternSvg(color='#f4bf61',dark=false){return '<svg viewBox="0 0 90 150" aria-hidden="true"><defs><radialGradient id="lamp'+(dark?'off':'on')+'"><stop stop-color="'+(dark?'#5d626c':'#fff1af')+'"/><stop offset="1" stop-color="'+(dark?'#293242':color)+'"/></radialGradient></defs><path d="M45 0v25m0 90v20m-8-8 8 16 8-16" stroke="'+(dark?'#6c6756':'#d1a253')+'" stroke-width="2"/><path d="M28 27q17-7 34 0l3 4H25zm-3 76H65l-4 6H29z" fill="#8c6338"/><ellipse cx="45" cy="67" rx="29" ry="37" fill="url(#lamp'+(dark?'off':'on')+')" stroke="#a5753d" stroke-width="2"/><path d="M45 31v73M30 36q-12 31 0 64M60 36q12 31 0 64" fill="none" stroke="#ad7339" opacity=".6"/><path d="M31 47q14-8 28 0M26 69H64M31 91q14 6 28 0" fill="none" stroke="#d39e53" opacity=".7"/></svg>';}
