import {draw,gradients} from './svg-shapes.js';
// Original Ember miniatures: copper subjects against moonlit festival rooftops.
export function emberCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-ember',paint=name=>'url(#'+id+'-'+name+')';
 const scenes={imp:cinderImpScene,archer:sparkArcherScene,duelist:flameDuelistScene,meteor:meteorLanternScene,phoenix:phoenixHeraldScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  ${gradients(id,`
 linear|sky|0|1|#080f2b;#482c49,.55;#b96953,1
 linear|copper|1|.8|#fff0b5;#eaa15d,.42;#a64135,.5;#542a3a,1
 linear|cloth|.8|1|#ffb373;#e85e48,.3;#a32e46,.55;#301b38,1
 linear|fire|.2|1|#fff7be;#ffc96c,.4;#e45135,1
 radial|glow|||#ffe6a0,,.8;#ff9a4c,.4,.3;#ef6842,1,0
 radial|aura|||#ffbc72,,.5;#e75b53,.5,.22;#8b3755,1,0
 linear|feather|.2|1|#fffbd2;#ffe2a0,.35;#ee8b50,.65;#952d48,1
 `)}
 </defs>
 ${draw(paint,`
  rect|||160|116|@sky
  circle|127|24|28|@glow
  circle|127|24|13|#fce3ae
 M121 15l-3 5 2 6m12 2 4-2m-9 7h-4|none|#d4aa94|2|.65
 M0 27q23-9 47-1t42-2m5 21q31-8 66-2M5 54q21-6 42-2|none|#e39a89|3|.23
 M0 71l15-12 13 9 9-17 10 17 16-7 15 11 19-18 17 12 16-14 12 18 18-8v54H0z|#493348
 M0 91V80l23-15 21 16 15-8 24 15 21-12 22 9 19-16 15 9v38H0z|#282c3e
 M1 80l22-15 21 16m16-8 23 15m43-3 19-16 15 9|none|#cd8064|1.5
 M12 84v7m8-10v7m16-1v6m68-8v6m46-9v7||#ffc777|3|.7
  ellipse|80|54|69|58|@aura
 M5 65l9-31 5 30m121 0 7-38 8 37|#171e36|||.65
 M7 97q72-24 147 0|none|#ee956c||.25
 `)}
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint)}</g>
 ${draw(paint,`
 M0 113l22-6 25 5 22-3 26 4 37-7 28 5v5H0z|#182431
 M16 47l2-4 1 4-2 3zm23 22 2-5 1 4-2 3zm99-10 2-4 1 4-2 3zM28 99l2-4 1 3-2 4zm95 3 2-5 1 4-2 3z|#ffd187
 M8 57l2-3M150 93l2-4m-43 14l2-3M47 47l1-3||#ff8e53|1.5
 `)}
 </svg>`;
}

function cinderImpScene(paint){
 return `${draw(paint,`
 M9 103l29-13 48 11-18 15H9z|#3d303a|#b96b54
  circle|109|67|34|@glow
 M56 80Q26 94 24 70q-3-14 10-17l-4 10 8-1q-14 14 20 8|none|#d36c50|5
 M58 75l-8 20-10 3 3 5 17-3 9-18m9-7 6 20 12 4-2 5-18-3-9-18|#b84f42|#edac72
 M55 54l19-6 15 26-19 14-19-11z|@cloth|#eea16c
 M53 58L41 70l12 9m28-23 14 8 13-16|none|#d97851|7
 M51 36L44 17l17 12q10-5 18 0l16-14-4 25 9 7-17 9-20-2-16-12z|@copper|#f3b47a
 M50 26l5 11m32-10-3 10||#643047|3
 M56 40l10 2-7 4zm19 2 11-5-3 8z|#fff3ac
 M63 49q10 7 17-2m-12 4 2 3 2-3|none|#512b39|1.5
 M54 70l29-4m-15 3 3 5 5-6|none|#ffd58a|2
 M108 48q-5-14 4-14t5 14m-13 1h18l-3 5h-12zm3 24h12l3 4h-18z|#9d563c|#ffe0a0
 M107 54h12l-1 18h-10z|@fire|#f8cd7d
 M113 54v18m-5-7h10||#b65e36
 M37 100l19 1m-7-6 8 1m16 11 9-3||#edb17b||.6
 `)}`;
}

function sparkArcherScene(paint){
 return `${draw(paint,`
 M0 112l52-27 43 12 14 19H0z|#49303b|#eea078
 M10 109l42-19 38 11m-60 2 8 6m10-14 7 7m9-4 6 9m-17-4 16 2|none|#98604f
 M61 39Q37 47 29 76l24-5-5 12 34-17z|@cloth|#ed9b72
 M74 67l-21 8-9 15 9 3 10-12 16-3 12 14 12 1-2 5-18-1-15-16|#28303e|#e3a36d|2
 M62 44l15-4 12 22-12 14-18-10z|@copper|#f8ca88
 M56 46l-9 20m5-22-10 20m17-17-11 20||#322d3e|3
 M45 35l10 8m-15-4 10 7m-7-13 2 7||#f7c17d|1.5
 M72 50l17 2 22-7M65 52l12 9L95 44|none|#e3a474|6
 M72 42q-17-5-12-21 13-12 26 3l-3 17-8 4|@cloth|#ffbc7e
 M70 26l13 3-2 11-7 2-5-6z|#efba8b
 M75 31h7m-4 1 2 4||#583344
 M111 21q28 23 0 55|none|@copper|3
 M111 21l7 24-7 31M94 45h47m-7-3 7 3-7 3|none|#ffe9b0
  circle|139|45|15|@glow
 M137 45l-6-5 11 2 5 3-10 4 3-3z|@fire
 M59 32q-14-10-23-6l12 3-4 4 15 3|#ef7655
 `)}`;
}

function flameDuelistScene(paint){
 return `${draw(paint,`
 M24 104l49-11 60 13-12 10H24z|#49333e|#c58063
 M76 43Q46 40 33 81l20-6-5 16q25-3 38-22z|@cloth|#f19b6e
 M70 71L55 95l-12 5 2 5 19-3 16-23m7-7 10 25 14 4-1 5-20-3-13-23|#252d3c|#e9af77|2
 M67 44l13-7 17 12-8 26-18 5-11-17z|@copper|#ffd995
 M73 47l7 10L90 47M67 68l25 3M79 57l1 9|none|#ffe8a9|1.5
 M69 23q9-11 20-1l1 12-9 9-11-9z|#edb187
 M67 28q-5-16 10-16 17-2 17 16l-9-8-7 9z|#332a3c|#eea16a
 M77 31l9-1m-4 2-1 5|none|#653744
 M68 21Q55 9 43 16l16 3-9 4 18 2|#df674e
 M92 47l10 9 12-21M65 49L53 65l-12 9|none|@copper|7
 M108 42l21-32-8 36z|#fff1bd|#e5a264
 M105 35l14 9m-8-7-5 10||#f6c879|2.5
 M43 71L24 94l23-17z|#ffd28d
 M37 69l10 10||#f4c082|2
 M114 33q-5-14 9-26-3 12 6 16M30 90q-8-9 2-18|none|#ff975a|2
 M35 105l19 2m25-8 7 4m22 5 13 1||#d5966c
 `)}
 <!-- Lit metal planes, cool cloak folds and one white-hot blade. -->
 ${draw(paint,`
 M71 45l8 14-9 5-7-4zm12 13 9-10-7 20z|#ffedb1|||.65
 M64 49Q44 60 38 76l17-9-5 17 18-15|#4e2440
 M72 43Q50 48 39 71m28-24-6 15M68 21q4-9 12-8m-7 11 4-3|none|#ffe0a0|2
 M91 49l10 7 11-18M87 79l10 20 11 3|none|#a7c7e4|1.5
 M72 71l15 2-7 5z|#ffe7a3
 M76 30l4 1m3 0 3-1||#fff1c9
  circle|120|24|25|@glow
 M111 34l17-23-8 28z|#fffce0
 M112 27q-1-12 10-20m9 12-3 15|none|#ffcd80|2
 M29 88l8-10m81-30 3 4m16-36 2-5||#fff0b8|1.5
 `)}`;
}

function meteorLanternScene(paint){
 return `${draw(paint,`
 M153 0L76 90 41 74 109 0z|#ed6948|||.4
 M143 0L79 78l-28-9L119 0z|@fire
 M132 0L71 66 91 30 69 43 109 0z|#fff1b3|||.8
 M98 10l-27 33m72-16-35 36M81 7L45 47||#ffc180|2
  circle|68|72|40|@glow
 M48 88Q21 65 51 40l-3 20Q74 36 89 32q-12 19 1 29 18 20-6 34|@cloth|#ffac61
 `)}
 <g transform="rotate(34 68 71)">
 ${draw(paint,`
 M60 48v-7q8-10 16 0v7|none|#ffe8a5|2
 M51 48h34l-5 7H56zm4 40h26l5 5H50z|@copper|#ffe1a0|1.5
 M55 55h26l-2 32H57z|@fire|#ffdf92|2
 M68 55V87M58 62H79M58 79H79||#a34d36|1.5
 M65 76q-5-6 3-15-1 6 5 8 5 7-4 11z|#fff9d0
 M63 94l-2 10 7-5 4 8 3-13|#e7a05b|#ffdc92
 `)}
 </g>
 ${draw(paint,`
 M20 100l18-7m-1 15l13-6m44-9l17 10M98 80l14 4||#ffd186|2
 M18 116V99l18 7 19-4 16 9 21-8 22 6 24-12 22 8v11|#242b3b|#d77c55
 M28 109h8m70 5h10m25-9h8||#f8b56b
 `)}
 <!-- Glass has a luminous core; the cage keeps its dark, readable edges. -->
 <g transform="rotate(34 68 71)">
 ${draw(paint,`
 M56 56h24l-2 30H58z|#fff1b0
 M57 57h8v28h-6z|#fffde5
 M74 56h6l-2 30h-5z|#e9803f
 M56 55H80M68 55V87M58 63H78M58 79H78|none|#773d39|1.8
 M53 49h29M52 91h32M61 44q7-8 13 0|none|#fff6cb|2
  circle|65|69|19|@glow
 M63 73q-3-4 3-12-1 7 4 9l-3 7z|#fffef0
 `)}
 </g>
 ${draw(paint,`
 M93 36L127 0h8L100 38 87 48z|#fff7ca|||.85
 M41 79q-13-17 8-35l-3 15m40 32q18-17 5-30|none|#ffe5a2|2.5
  ellipse|69|103|37|6|@glow
 M24 89l5-5m71-12 9 1M41 31l3-5m77 38 4-5||#fff1b3|2
 `)}`;
}

function phoenixHeraldScene(paint){
 return `${draw(paint,`
  circle|80|59|49|@glow
 M77 73Q52 33 12 19q-1 36 48 58L26 65q12 29 48 23m11-15q24-40 63-54 1 36-47 58l33-12q-12 29-48 23|@cloth|#ffa86a|1.5
 M74 69Q50 41 20 29l12 20-5-3 15 17-6-2 27 17m23-9q24-28 54-40l-12 20 5-3-15 17 6-2-27 17|@fire
 M26 36l37 30M39 53l24 17m71-34-37 30m24-13-24 17|none|#b84a3c|1.5
 M71 78q-19 14-21 32l18-12-3 18 15-15 15 15-3-18 18 12q-3-19-22-32|@cloth|#f9a465
 M76 86l-8 23 12-13 12 13-8-23|@fire
 M71 70q-3-18 8-29L76 28l13 8 13 11-13 1q-4 9 2 23L81 91z|@fire|#ffe4a0|1.2
 M80 39L72 19 84 30l8-13-2 19M77 74l4 7 5-10|#fff1b3
 M90 42l14 5-15 3z|#e99751
 M84 40l5 1||#542b3d|2
 M71 83l-6 7m25-7 6 7m-33 0h6m24 0h6|none|#ffe0a0|2
 M15 11l4 8M7 38l8 5m130-32-4 8m12 19-8 5M42 19l3 8m71-8-3 8||#ffbf75|1.5
 M9 105q17-7 30-3m82 0q17-7 30 2|none|#f7b46f||.65
 `)}
 <!-- Overlapping flight feathers give the wings thickness at small sizes. -->
 ${draw(paint,`
 M15 23Q47 34 70 68L55 57 25 32l14 22-10-8 17 22-9-7 26 21Q26 66 15 23zM145 23q-32 11-55 45l15-11 30-25-14 22 10-8-17 22 9-7-26 21q37-16 48-59z|@feather
 M25 33l34 28M33 49l27 18m-17-6 20 13m72-41-34 28m26-12-27 18m17-6-20 13|none|#a74542|1.6
 M13 21Q45 32 66 58m81-37q-32 11-53 37|none|#fff7ce|2.5
 M54 91l17-7-15 19 15-10-4 15m39-17-17-7 15 19-15-10 4 15|none|#ffb76b|2
 M80 43q-8 17-4 27l6 10 4-11-4-11 4-12|#fffbd2
 M87 50q-4 10 4 21L81 91l2-12 3-9-4-13z|#c75540
  circle|80|61|20|@glow
 M80 53l3 9-3 10-3-10z|#ffffe3
 M84 40l4 1||#fffde2|1.8
 `)}`;
}
