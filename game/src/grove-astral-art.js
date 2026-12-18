import {draw,gradients} from './svg-shapes.js';
// Original Thorn and Star tableaux, composed for the 160 × 116 card window.
// Large silhouettes carry the story; smaller marks supply bark, cloth and starlight.
export function thornCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-thorn',paint=name=>`url(#${id}-${name})`;
 const scenes={cub:brambleCubScene,dryad:thornDryadScene,growth:wildGrowthScene,warden:vineWardenScene,treant:elderTreantScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  ${gradients(id,`
 linear|sky|0|1|#041a25;#214c4e,.55;#7b9e76,1
 linear|leaf|.8|1|#d6ed99;#6cb771,.4;#205648,1
 linear|bark|1|.4|#e6cd92;#a58b5b,.3;#655c3c,.5;#183b34,1
 linear|moss|.5|1|#d9ec99;#8dbc69,.35;#43815a,.65;#153c38,1
 radial|glow|||#fff6bc,,.9;#dcf9a1,.35,.4;#a9ed9b,1,0
 `)}
 </defs>
 ${draw(paint,`
  rect|||160|116|@sky
 M5 0h9l6 81H9zm32 0h5l-1 76h-7zm75 0h5l9 82h-9zm31 0h8l-5 82h-7z|#112f35|||.5
 M38 0h22L32 99H7zm59 0h14L84 99H67z|#dcf4b0|||.06
 M0 89q40-21 80-7t80-5v39H0z|#1d4e41|||.55
 `)}
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint)}</g>
 <path d="M0 116v-12l6 6 4-16 5 17 8-7-3 12m140 0v-15l-6 8-3-18-5 20-9-7 4 12" fill="#092d2c"/>
 </svg>`;
}

function brambleCubScene(paint){
 return `${draw(paint,`
 M0 0h21l-4 43 10 34H13L9 42zm123 0h17l-5 28 25 13v10l-29-13-4 41h-12zM39 0h6l-3 64h-7z|#153e3d
 M0 88q32-23 67-4t93-9v41H0z|#366850
  ellipse|86|95|54|12|#173f36
  circle|84|57|51|@glow
 M46 68Q39 43 64 41q27-5 48 18l10 28-10 15H98l-2-18-25 1-5 18H49l3-26z|@moss|#c6dd95|1.7
  circle|42|44|11|#85a46e|#c4d999
  circle|75|39|11|#85a46e|#c4d999
  circle|42|44|5|#405d48
  circle|75|39|5|#405d48
 M33 61q-2-24 24-24 26-1 29 23l-8 20-25 4-20-11z|@moss|#c6dd95|1.5
 M41 61q4-5 8 0m19-3q4-5 8 0|none|#102f2e|3
  ellipse|59|71|14|10|#d6d3a0
 M53 66h11l-5 6zm6 6v5m-5-1q5 4 10-1|#254437|#254437
 M78 43q4-15 15-10l-4 7 13-2-4 11 12 3-9 8|@leaf|#d0e7a1
 M86 42l9 6m-9 1 17 6m-23-4 8 9M55 90l5 1m42 1 6 1|none|#d4de9e
 M23 99Q8 79 22 72t14-5M20 80l-9-2m12 9l8-3m81 18q27-6 20-25l-6-6m8 17l10-4|none|#709b6d|2
 M16 99V90m-6 1q6-12 13 0zm118 16V99m-6 0q6-10 13 0z|#e1b274|#f4dba0
 `)}
 <g fill="#f3e7a0">${draw(paint,`
  circle|28|52|1.5
  circle|105|26|1.2
  circle|139|64|1.6
 `)}</g>`;
}

function thornDryadScene(paint){
 return `${draw(paint,`
 M0 0h26l-5 26 16 23-5 8-18-21-4 63H0zm132 0h28v88l-12-8-3-45-24 19-4-7 27-27z|#143a38
 M28 112q49-51 106 0M29 77q49-34 102 0|none|#7bb28a||.3
  circle|81|43|37|@glow
 M67 58Q52 74 44 104l24-8 13 14 14-15 23 7-24-46z|@leaf|#c8e6a2|1.5
 M77 64l-14 31 18-11 12 10-8-30m-4 20v21|#316c51|#95c780
 M72 43l-9 19 16 16 16-17-7-20z|@bark|#dbd2a1
 M71 29l9-8 12 9-3 17-9 8-9-9z|#d1dba8
 M73 36l5 1m6 0 5-2m-8 4-1 5 4 1|none|#3c6450
 M72 28L61 18l-3-13m9 17-16-2-7-7m40 13 14-12 2-12m-5 17 16-3 7-9m-39 16 1-13|none|#9fbc84|3
 M60 14q-15 2-13-8 12-1 13 8m39-2q0-12 12-10 0 10-12 10M72 26l8-9 9 9-9 6z|@leaf
 M66 51L48 63 34 45m58 6 17 9 16-20|none|#b3c493|5
 M34 47l-6-7 1-7m5 12 5-8m86 5 7-10m-7 7-3-9|none|#d9dfa6|2
 M24 87Q9 54 32 30m95 61q24-23 10-52|none|#76ad78|2
 M25 64q-14-10-14 1 7 7 14-1m109 4q13-17 17-5-3 10-17 5|@leaf
 `)}
 <g fill="#f7e9a1"><path d="M34 22l2 5-2 5-2-5zm88 1 2 4-2 5-2-5zM109 78l2 4-2 4-2-4z"/><circle cx="50" cy="84" r="1.5"/></g>
 ${draw(paint,`
 M0 110q32-15 56-7m48 4q28-14 56-3|none|#1a4939|9
 `)}`;
}

function wildGrowthScene(paint){
 return `${draw(paint,`
 M9 0h9v77H9zm23 0h5v62h-5zm104 0h10v78h-10zm-20 0h5v63h-5z|#244b44
 M30 0h80L75 96H46z|#d5f2a2|||.1
  circle|81|54|55|@glow
 M0 96q38-18 78 0 38-13 82-2v22H0z|#24513d
 M35 107l10-18 26-4 13 10-13 16zm47 4 8-24 26 6 17 18z|@bark|#9ca97b
 M72 90l7 7-7 6m21-11-5 13M47 96l14-3|none|#d8d6a3
 M79 106Q65 80 81 59t-1-31|none|#284b32|9
 M79 106Q65 80 81 59t-1-31|none|#c9e793|4
 M75 83Q35 84 30 51q37-5 45 32zm7-18q3-37 44-35-4 35-44 35z|@leaf|#dcf1ab|1.5
 M36 55l39 28m-25-5 4-11m-13-4 12 1m34-2 31-28m-9 19-1-9|none|#447b4d|1.5
 M80 42Q49 31 62 10l17 12 9-18 8 22 20-9q1 26-36 25z|@leaf|#e7e8a5|1.5
 M73 24h17l4 6-4 19H75l-5-19z|#e9cc75|#fff3b1
 M76 29h13l-2 15h-9z|#fff6bd
 M80 24q-4-10 4-10t4 10m-7 5v15m-7-9h16|none|#9ca968
 M39 104Q14 93 22 77q5-9 12-4m94 31q19-12 11-25-5-8-11-3|none|#9dcc83|2
 M20 89Q8 76 4 86q3 10 16 3m115-3q4-17 15-12 1 12-15 12|@leaf
 `)}
 <g fill="#fff2b0">${draw(paint,`
 M46 33l2 5 5 2-5 2-2 5-2-5-5-2 5-2zm66 34 2 4 4 2-4 1-2 5-1-5-4-1 4-2z
  circle|55|15|1.5
  circle|123|17|1.5
  circle|34|38|1
 `)}</g>`;
}

function vineWardenScene(paint){
 return `${draw(paint,`
 M17 104V38Q17 5 52 5h56q34 0 34 33v66h-12V39q0-22-22-22H52q-23 0-23 22v65z|#24473e|#779074
 M18 39h11m102 0h11M53 5v12m51-12v12||#b1bd8c
 M47 98V38m19 60V29m40 69V33m15 65V43M42 53h80||#173e35|3
  circle|78|51|39|@glow
 M67 71l-8 30-11 4h24l9-30 9 25 18 5-6-13-3-27z|#304b3a|#b4bf84|1.5
 M62 41l17-10 22 11 3 30-25 12-23-15z|@bark|#d0d89b|1.7
 M65 43l14 9 17-9-5 24-11 7-11-8z|@moss
 M73 52l7 15 7-15|none|#cddc98
 M66 20l14-10 16 12-5 17-11 5-13-8z|@bark|#d8dda2
 M67 20L62 8l13 9m15 3l9-10-3 17|@leaf
 M70 27h20l-3 5H73z|#183a32
 M74 29h4m6 0h3||#f5e7a0
 M98 45l13 13 9-12|none|#a1aa79|7
 M119 94q-10-22 6-39 21-25 9-36-10-9-18-1|none|#bddb8c|3
 M133 47l9-4-3-4m-19 24-8-5 2-4m17-28 6-5m-19 61-9-1|none|#d8e8a0|2
 M34 50l27-9 13 17-6 31-16 15-20-21z|#235443|#d4d99a|2.5
 M51 48l3 47M39 59l15 9L65 56M38 79L53 68 65 80|none|#80bc78|2
 M54 68q-16-21-17-8 0 12 17 8m0 0q5-21 12-10 2 9-12 10|@leaf
 M0 113q27-15 54-6m42 2q35-16 64-5M8 89q15-8 12-31m120 35q-6-16 9-28|none|#264e38|5
 `)}`;
}

function elderTreantScene(paint){
 return `${draw(paint,`
 M12 0h6v91h-6zm128 0h6v88h-6zM29 0h4v68h-4z|#244b42
  circle|81|44|50|@glow
 M0 111q38-20 75-6t85-6v17H0z|#173e32
 M54 46l-15 9-7 22-18 10 20-1 15-16 11-1m41-24 18 10 13 31 19 12-23-3-18-25-15-4|@bark|#bdc68b|2
 M58 31l-4 34 9 19-13 19-17 10 30-3 16-17 7 17 17 4-7-23 19 16 25 2-28-17-12-26 4-38-24 11z|@bark|#c9d29a|1.7
 M68 38l-3 29 11 9-6 18m20-58-4 29 9 20m-14-1 6 14m-29 5 13-13m35-37 11 9m-73 9-11 9|none|#344d36|3
 M25 39Q6 36 19 20q5-7 18-5Q38-3 60 7 77-8 94 7q26-11 33 8 26-1 22 19-4 14-27 10l-17 9-14-12-20 5-19-9z|@moss|#9dc77b|1.5
 M35 21q8-9 18-2m9-6q12-7 22 0m20 6q12-8 20 2M24 33l19 1m70 4 21-5|none|#c1d58e|2|.7
 M62 51l15 4-7 6-8-4m34-8-15 6 8 5 7-6|#f9e5a0|#314b36|2
 M79 57l-6 13 11-1m-17 4 13 6 14-9|none|#223e30|2.5
 M43 37q-6 17 3 20m68-18q12 18 5 29m9-33q-3 16 5 22|none|#83b67a|2
  circle|97|22|17|@glow
 M92 15h10l2 4-2 12H92l-2-12z|#f9e7a0|#b4aa68
 M97 15v-5m0 9v10||#99a56a
 M17 102v-7m-5 0q5-9 11 0zm127 8v-8m-5 0q5-9 11 0z|#deb77e|#e6d39b
 `)}
 <!-- Bark planes, clustered canopy shadows and a living amber heart. -->
 ${draw(paint,`
 M60 46l5 2-5 17 9 16-7 19-12 7 9-14 2-11-7-18zm31-4l7 1-3 22 9 25 20 13-16-5L89 69z|#e3c68a|||.62
 M70 83l8-4 6 6-7 13-5 5 3-13zm37-30l9 4 14 31-13-16-8-9z|#132f2c
 M25 34q9 11 24 0 10 12 23 4 12 12 24-2 13 15 28 2l17-6-7 10-15 1-14 8-14-10-20 5-19-9z|#214e3e
 M22 23q4-10 16-7 4-10 17-5m11 1q12-6 22 0m19 8q10-7 19 2|none|#e0eda5|3
 M24 28l12-5-7 8zm20-7 13-5-5 10zm18 7 13-7-3 10zm47-1 12-3-4 8z|#b8d684
 M52 49l-12 9-7 19-14 9M60 48l-4 16 8 18m-10 22-13 7m62-64 15 10|none|#dcdfa5|2
 M64 54l8 2m12-1 8-3||#fff6b8|2.5
  circle|80|85|18|@glow
 M80 77l5 7-5 9-5-9z|#344c32|#b5b878
 M80 80l2 4-2 5-2-5z|#fff2ab
 M22 65l3-4m111-7 2-5M42 96l2-4||#ecf7b8|2
 `)}`;
}

export function starCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-star',paint=name=>`url(#${id}-${name})`;
 const scenes={pupil:starPupilScene,sprite:cometSpriteScene,aegis:astralAegisScene,seer:moonlightSeerScene,dragon:novaDragonScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  ${gradients(id,`
 linear|sky|.25|1|#080f29;#34345d,.6;#8e6b95,1
 linear|robe|1|.7|#e3dcff;#a39bdc,.3;#6366a9,.5;#18284f,1
 linear|gold|1|1|#fff4bc;#e5be6b,.45;#9c795c,1
 linear|comet|1|0|#8c9ee6,,0;#c5a6e4,.6;#fff3ba,1
 linear|wing|.3|1|#c5b8f2;#7a79bd,.45;#263359,1
 radial|nebula|||#b6b0f6,,.32;#797dd4,.55,.13;#797dd4,1,0
 radial|glow|||#fff8d2,,.95;#f3d695,.3,.4;#c9a7ed,1,0
 `)}
 </defs>
 ${draw(paint,`
  rect|||160|116|@sky
  ellipse|78|45|79|55|@nebula
 M0 78Q52-5 160 29M0 88Q63 4 160 38|none|#b6a6dc|2|.14
 M0 94l22-18 23 13 25-11 31 12 27-19 32 13v32H0z|#172345|||.6
 M15 18l2-4 2 4-2 4zm121 31 2-4 2 4-2 4zM44 8l1-3 1 3-1 3z|#f4e1ab
 `)}<g fill="#d8d5f5">${draw(paint,`
  circle|30|39|1
  circle|119|12|1.2
  circle|149|78|1
  circle|9|65|1
 `)}</g>
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint)}</g>
 </svg>`;
}

function starPupilScene(paint){
 return `${draw(paint,`
 M0 110V26h13v73h14V44h9v60h88V38h10v59h13V22h13v94H0z|#222d50
 M0 28h14m20 17h-9m99-5h11m12-16h13||#aba5ba
  circle|83|43|37|@glow
  ellipse|81|104|40|5|#c1acd7|||.3
 M31 81l38-2 13 7 13-7 35 1-4 16-32 1-13 6-13-6-34-1z|#38365f|#e5cb8f|1.5
 M32 77l33-5 17 9 15-9 33 4-5 13-28-1-15 7-16-7-30 1z|#efe0ba|#fff2ce
 M82 81V95M40 81l23-3 12 6M44 85l18-2m31 1l8-5 20 1m-18 4l14 1|none|#9d86a0
 M66 53l-8 20 17 12 10-9 13 5 7-8-15-22z|@robe|#ddd0e9|1.5
 M65 73l13-5 8 8m3-19 4 12|none|#e4c785
 M65 39q-1-15 13-15 17 0 16 16l-8 16H73z|#d5bcae
 M65 35l3-12 15-3 12 13-11-3-12 8z|#323b63
 M67 30L79 7l9 13 18 4-4 9-22-6z|@robe|#cfb7d7
 M79 12l2 9 10 3-13 1|none|#e9cd8b
  circle|74|40|4|none|#5a5277
  circle|86|40|4|none|#5a5277
 M78 40h4m-5 9 6 1||#6c5779
 M68 56L56 62l-3-12m38 8 14 2 7-13|none|#b2a4d6|5
 M43 47l8-19 16-7m37 14 16-10 9 17|none|#f1dca0||.65
 `)}<g fill="#fff1b2">${draw(paint,`
 M52 36l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM111 31l2 7 7 2-7 2-2 7-2-7-7-2 7-2z
  circle|120|25|2
  circle|67|21|1.5
 `)}</g>`;
}

function cometSpriteScene(paint){
 return `${draw(paint,`
 M0 91q41-1 103-60L90 70Q43 103 0 110z|@comet
 M0 84q57 2 102-48M2 107q62-5 100-50|none|#b2b7ee|2|.7
 M18 89l32-9M29 98L61 84M56 95L79 83||#f1dda9||.7
  circle|105|45|42|@glow
 M92 49Q62 43 48 65l26-6-9 16 32-12z|@robe|#d9bbde
 M88 45Q70 17 59 27l18 13-13 2 20 11z|#bfa7de|#edcfdf
 M96 39l15 8-10 19-21 3 9-14z|@gold|#fff3c2
 M93 62L77 78l-17 1m39-12-2 14-13 10|none|#ecdab9|4
 M96 43L83 37l-7-14m31 24 14-9 9-17|none|#f7e7bf|3.5
 M99 24q14-6 17 7l-6 14-12-5-3-9z|#f7debb
 M96 32q-5-14 7-17l-2-8 13 10 10 2-10 9-3-6-9 11z|@gold
 M108 31l4 1m-10 5 5 3||#75607c
 M129 9l2 9 9 3-9 3-3 9-2-9-9-3 9-3z|#fff6c7
 M30 21l16 7 9-11 19 6m-28 5 2 13|none|#a1a4da||.5
 `)}<g fill="#ead9aa">${draw(paint,`
  circle|30|21|1.6
  circle|46|28|2
  circle|55|17|1.5
 M30 69l2 5 5 2-5 2-2 5-2-5-5-2 5-2zm91 13 1 4 5 1-5 2-1 4-2-4-4-2 4-1z
 `)}</g>
 <path d="M0 116l14-9 15 3 10-6 24 12m41 0 16-9 16 5 24-11v15z" fill="#232d51"/>`;
}

function astralAegisScene(paint){
 return `${draw(paint,`
 M0 101l17-10V70h8v26l14 8 18-8 21 6 20-8 21 8 14-8V68h9v26l18 7v15H0z|#202c4d
 M14 96Q16 13 80 9q64 4 67 87|#b3bae7|#c7c5f1|1.5|||.11
 M27 95q2-70 53-75 51 5 53 75|none|#e5d8bc||.4
  circle|80|58|48|@glow
  ellipse|80|62|65|21|none|#ccb98e|1.5||rotate(-24 80 62)
 M80 19l37 17-5 39-12 15-20 15-21-15-12-15-5-39z|@gold|#fff0c0|2
 M80 28l28 13-4 31-10 13-14 11-15-11-10-13-4-31z|@robe|#544973|2
 M80 32v58L59 71l-3-27z|#b7b6e2|||.45
 M80 39l7 17 17 6-17 7-7 19-7-19-17-7 17-6z|#ffecad|#fff6d3
 M80 49l5 13-5 14-5-14z|#fffbe1
 M17 81q13 13 40 11m46-53q26-5 41 5|none|#f0d9a0|2
 M25 33l3 7 7 3-7 2-3 8-2-8-8-2 8-3zm110 38 2 6 7 2-7 2-2 7-2-7-6-2 6-2z|#fff0b5
 M36 13l3 12m-9-5 10 6m88-14-7 13m7-2-9 5|none|#d3c3df|2
  ellipse|80|107|48|5|none|#b3acd7
 M54 107h16m18 0h19||#eedda9
 `)}`;
}

function moonlightSeerScene(paint){
 return `${draw(paint,`
 M0 105q20-18 43-7t48-2 69 2v18H0z|#2a3257
 M0 99q25-12 47-2m66 3q28-10 47-7|none|#a49ac5||.5
  circle|80|51|52|@glow
 M92 7C47-1 20 40 37 77c12 29 52 35 77 13-41 15-68-16-63-42C55 27 70 13 92 7z|@gold|#fff0be|1.5
 M45 40Q32 82 76 94|none|#fff6cd|2
 M73 48Q58 65 60 81l24 11 30-8-14-8-10-25z|@robe|#d8c6e1|1.5
 M76 58l-5 22 15 4 16-3m-18-3 8 5|none|#d7c599
 M84 85l21 4 13-3-6 7-23 1|#b6a5cf|#e3cfa3
 M66 42q1-21 20-25 18 7 17 26l-17-7z|@robe|#d5c6e6
 M76 35l10-11 10 14-5 13H80z|#dfd0c2
 M79 39l5 2m5-1 4-2m-9 7 5 1|none|#756a91
 M86 26l-3 5 3 3 3-3z|#ffe9a5
 M75 53l-6 10 12 5m12-14 10 9-9 6|none|#b7a5d4|5
  circle|88|63|18|@glow
  circle|88|63|9|#e5e6ee|#fff2c8
 M84 57q11 0 8 11-9 4-8-11z|#969dcc
 M78 69q9 5 19-1|none|#e9d3a5|2
 M118 16l-7 25 22 13-7 22|none|#e4ce9e||.65
 `)}<g fill="#fff2b8">${draw(paint,`
  circle|118|16|2
  circle|111|41|2
  circle|133|54|2
 M126 70l2 5 5 2-5 1-2 6-2-6-5-1 5-2z
 `)}</g>
 ${draw(paint,`
 M20 111h29m53-6h22m-60 4h18||#ccb7d2||.5
 `)}
 <!-- Moon-facing cloth folds frame a bright, dimensional scrying orb. -->
 ${draw(paint,`
 M69 40q2-16 16-21l-8 13-6 11zM72 51l6 4-9 20 12 9-17-5q0-16 8-28z|#e4dcfa|||.75
 M90 49l6 7 6 20 8 6-16 2-7-10z|#25325c
 M68 40q1-18 17-22M71 51l-8 20 1 7m9 2 10 5m13-2 13-1|none|#fff0c7|1.8
 M81 33l5-8 6 9-7-3z|#f9e8ca
  circle|88|63|22|@glow
  circle|88|63|8.5|@robe|#e8e4ff
 M87 55a8 8 0 1 0 8 12q-12 1-8-12z|#fff8da
  circle|91|60|1.8|#fffdee
 M41 40Q31 78 63 92M49 24l9-9M53 89l5 3|none|#fff9d8|2
 M103 46l2 4 4 1-4 1-2 5-1-5-4-1 4-1z|#f2e6ff
 `)}`;
}

function novaDragonScene(paint){
 return `${draw(paint,`
  circle|91|48|47|@glow
  circle|91|48|32|none|#dfc597||.5
 M91 5v12m0 62v12M48 48h12m62 0h12M61 18l9 9m43 43 9 9m0-61-9 9M70 70l-9 9||#d7bad4||.6
 M79 65Q54 29 18 15l11 29-13 14q29-9 49 21z|@robe|#d7c2e8|1.5
 M22 20l24 20-14 4m15-3 18 29-36-14|none|#e5d3a9|1.5
 M88 60q8-38 54-53l-9 25 14 20q-26-6-44 24z|@robe|#e6d1e9|1.5
 M137 13l-29 34 25-15m-25 15-6 21 35-17|none|#e9d4aa|1.5
 M20 91q-15 23 13 20 23-2 26-20-12 16-24 14-11-2-2-8 16-10 36-4 36 12 47-12 11-23-12-35-16-8-8-20l-10-2q-18 22 4 35 16 9 7 21-8 9-30 3-29-8-47 8z|@robe|#e4c9e7|1.8
 M32 103q24-20 46-12 31 7 33-15 2-12-12-21-16-11-6-26|none|#e5c78a|4
 M89 23l12-11 15 6 12 1-5 10-15 3-7 9-13-10z|@gold|#fff0b9|1.5
 M93 20L88 7l14 10m8-2l5-12 3 15|#dddbef|#f3dba9
 M106 22l9 1-6 5z|#303358
 M117 30l9-4m-33 11-8 5m6 4-8 4m7 5-6 6|none|#fff1bb|2
 M86 73l-11-9-9 4m36 12 19 2 5-6m-6 6 7 4M73 63l-2-4m-3 8-4-3|none|#d9c3dd|3
 M130 23l5 5 17-2-6 6 12 5-23-2-7-6z|#fff0b8
 M142 30l4 1m-5-17 2 2M15 77l2 5 5 2-5 2-2 5-2-5-5-2 5-2z|#ffedb1
 M0 116l18-8 20 6 15-5 14 7m38 0 18-9 18 5 19-12v16z|#202b4c
 `)}
 <!-- Translucent wing panels, plated belly and a luminous throat. -->
 ${draw(paint,`
 M24 22l22 20 17 29-30-16 7-9zM136 15l-27 33-6 20 31-17-8-16z|@wing
 M28 25l18 17 13 23-17-16zM133 20l-23 29-5 14 18-18z|#c8c6f2|||.4
 M20 17q33 15 54 45m68-53q-35 12-49 45M24 22l22 20 17 29m73-56-27 33-6 20|none|#f0ddff|2
 M23 89q26-13 46-4 24 8 31-5 8-14-10-24-17-12-7-29|none|#b8c8f7|2.5
 M91 32l6 3m-7 3 6 3m-5 4 7 2m-4 5 7 1m-2 5 7 1m-1 5 6-1m-3 7 5-1m-5 7 4 2m-9 4 4 3m-11 0 1 4m-10-3v4m-10-5-1 4m-9-6-1 4|none|#6d5682|1.5
 M92 23l10-9 11 4-13 2-6 8z|#fff5ca
 M102 30l18-3-12 5-7 9-7-7z|#bb926c
 M98 17l-8-9 3 10m20-2 3-11M87 73l-11-8-8 3|none|#f5e4ff|2
  circle|111|24|11|@glow
 M106 22l9 1-6 4z|#faffdc
  circle|138|30|22|@glow
 M128 28l13 2 10-1-7 4 11 3-19-3z|#fffde4
 M47 90l7-1m5 1 5 1m6-1 5 2m20-31 3 3||#e1dcff|1.5
 `)}`;
}
