// Original Ember miniatures: copper subjects against moonlit festival rooftops.
export function emberCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-ember',paint=name=>'url(#'+id+'-'+name+')';
 const scenes={imp:cinderImpScene,archer:sparkArcherScene,duelist:flameDuelistScene,meteor:meteorLanternScene,phoenix:phoenixHeraldScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  <linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="#080f2b"/><stop offset=".55" stop-color="#482c49"/><stop offset="1" stop-color="#b96953"/></linearGradient>
  <linearGradient id="${id}-copper" x2="1" y2=".8"><stop stop-color="#fff0b5"/><stop offset=".42" stop-color="#eaa15d"/><stop offset=".5" stop-color="#a64135"/><stop offset="1" stop-color="#542a3a"/></linearGradient>
  <linearGradient id="${id}-cloth" x2=".8" y2="1"><stop stop-color="#ffb373"/><stop offset=".3" stop-color="#e85e48"/><stop offset=".55" stop-color="#a32e46"/><stop offset="1" stop-color="#301b38"/></linearGradient>
  <linearGradient id="${id}-fire" x2=".2" y2="1"><stop stop-color="#fff7be"/><stop offset=".4" stop-color="#ffc96c"/><stop offset="1" stop-color="#e45135"/></linearGradient>
  <radialGradient id="${id}-glow"><stop stop-color="#ffe6a0" stop-opacity=".8"/><stop offset=".4" stop-color="#ff9a4c" stop-opacity=".3"/><stop offset="1" stop-color="#ef6842" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}-aura"><stop stop-color="#ffbc72" stop-opacity=".5"/><stop offset=".5" stop-color="#e75b53" stop-opacity=".22"/><stop offset="1" stop-color="#8b3755" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}-feather" x2=".2" y2="1"><stop stop-color="#fffbd2"/><stop offset=".35" stop-color="#ffe2a0"/><stop offset=".65" stop-color="#ee8b50"/><stop offset="1" stop-color="#952d48"/></linearGradient>
 </defs>
 <rect width="160" height="116" fill="${paint('sky')}"/>
 <circle cx="127" cy="24" r="28" fill="${paint('glow')}"/><circle cx="127" cy="24" r="13" fill="#fce3ae"/>
 <path d="M121 15l-3 5 2 6m12 2 4-2m-9 7h-4" fill="none" stroke="#d4aa94" stroke-width="2" opacity=".65"/>
 <path d="M0 27q23-9 47-1t42-2M94 45q31-8 66-2M5 54q21-6 42-2" fill="none" stroke="#e39a89" opacity=".23" stroke-width="3"/>
 <path d="M0 71l15-12 13 9 9-17 10 17 16-7 15 11 19-18 17 12 16-14 12 18 18-8v54H0z" fill="#493348"/>
 <path d="M0 91V80l23-15 21 16 15-8 24 15 21-12 22 9 19-16 15 9v38H0z" fill="#282c3e"/>
 <path d="M1 80l22-15 21 16m16-8 23 15m43-3 19-16 15 9" fill="none" stroke="#cd8064" stroke-width="1.5"/>
 <path d="M12 84v7m8-10v7m16-1v6m68-8v6m46-9v7" stroke="#ffc777" stroke-width="3" opacity=".7"/>
 <ellipse cx="80" cy="54" rx="69" ry="58" fill="${paint('aura')}"/>
 <path d="M5 65l9-31 5 30m121 0 7-38 8 37" fill="#171e36" opacity=".65"/>
 <path d="M7 97q72-24 147 0" fill="none" stroke="#ee956c" opacity=".25"/>
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint)}</g>
 <path d="M0 113l22-6 25 5 22-3 26 4 37-7 28 5v5H0z" fill="#182431"/>
 <path d="M16 47l2-4 1 4-2 3zm23 22 2-5 1 4-2 3zm99-10 2-4 1 4-2 3zM28 99l2-4 1 3-2 4zm95 3 2-5 1 4-2 3z" fill="#ffd187"/>
 <path d="M8 57l2-3m140 39 2-4m-43 14 2-3m-64-53 1-3" stroke="#ff8e53" stroke-width="1.5"/>
 </svg>`;
}

function cinderImpScene(paint){
 return `<path d="M9 103l29-13 48 11-18 15H9z" fill="#3d303a" stroke="#b96b54"/>
 <circle cx="109" cy="67" r="34" fill="${paint('glow')}"/>
 <path d="M56 80Q26 94 24 70q-3-14 10-17l-4 10 8-1q-14 14 20 8" fill="none" stroke="#d36c50" stroke-width="5"/>
 <path d="M58 75l-8 20-10 3 3 5 17-3 9-18m9-7 6 20 12 4-2 5-18-3-9-18" fill="#b84f42" stroke="#edac72"/>
 <path d="M55 54l19-6 15 26-19 14-19-11z" fill="${paint('cloth')}" stroke="#eea16c"/>
 <path d="M53 58L41 70l12 9m28-23 14 8 13-16" fill="none" stroke="#d97851" stroke-width="7"/>
 <path d="M51 36L44 17l17 12q10-5 18 0l16-14-4 25 9 7-17 9-20-2-16-12z" fill="${paint('copper')}" stroke="#f3b47a"/>
 <path d="M50 26l5 11m32-10-3 10" stroke="#643047" stroke-width="3"/>
 <path d="M56 40l10 2-7 4zm19 2 11-5-3 8z" fill="#fff3ac"/><path d="M63 49q10 7 17-2m-12 4 2 3 2-3" fill="none" stroke="#512b39" stroke-width="1.5"/>
 <path d="M54 70l29-4m-15 3 3 5 5-6" fill="none" stroke="#ffd58a" stroke-width="2"/>
 <path d="M108 48q-5-14 4-14t5 14m-13 1h18l-3 5h-12zm3 24h12l3 4h-18z" fill="#9d563c" stroke="#ffe0a0"/>
 <path d="M107 54h12l-1 18h-10z" fill="${paint('fire')}" stroke="#f8cd7d"/><path d="M113 54v18m-5-7h10" stroke="#b65e36"/>
 <path d="M37 100l19 1m-7-6 8 1m16 11 9-3" stroke="#edb17b" opacity=".6"/>`;
}

function sparkArcherScene(paint){
 return `<path d="M0 112l52-27 43 12 14 19H0z" fill="#49303b" stroke="#eea078"/>
 <path d="M10 109l42-19 38 11m-60 2 8 6m10-14 7 7m9-4 6 9m-17-4 16 2" fill="none" stroke="#98604f"/>
 <path d="M61 39Q37 47 29 76l24-5-5 12 34-17z" fill="${paint('cloth')}" stroke="#ed9b72"/>
 <path d="M74 67l-21 8-9 15 9 3 10-12 16-3 12 14 12 1-2 5-18-1-15-16" fill="#28303e" stroke="#e3a36d" stroke-width="2"/>
 <path d="M62 44l15-4 12 22-12 14-18-10z" fill="${paint('copper')}" stroke="#f8ca88"/>
 <path d="M56 46l-9 20m5-22-10 20m17-17-11 20" stroke="#322d3e" stroke-width="3"/>
 <path d="M45 35l10 8m-15-4 10 7m-7-13 2 7" stroke="#f7c17d" stroke-width="1.5"/>
 <path d="M72 50L89 52l22-7m-46 7 12 9 18-17" fill="none" stroke="#e3a474" stroke-width="6"/>
 <path d="M72 42q-17-5-12-21 13-12 26 3l-3 17-8 4" fill="${paint('cloth')}" stroke="#ffbc7e"/>
 <path d="M70 26l13 3-2 11-7 2-5-6z" fill="#efba8b"/><path d="M75 31h7m-4 1 2 4" stroke="#583344"/>
 <path d="M111 21q28 23 0 55" fill="none" stroke="${paint('copper')}" stroke-width="3"/><path d="M111 21l7 24-7 31M94 45h47m-7-3 7 3-7 3" fill="none" stroke="#ffe9b0"/>
 <circle cx="139" cy="45" r="15" fill="${paint('glow')}"/><path d="M137 45l-6-5 11 2 5 3-10 4 3-3z" fill="${paint('fire')}"/>
 <path d="M59 32q-14-10-23-6l12 3-4 4 15 3" fill="#ef7655"/>`;
}

function flameDuelistScene(paint){
 return `<path d="M24 104l49-11 60 13-12 10H24z" fill="#49333e" stroke="#c58063"/>
 <path d="M76 43Q46 40 33 81l20-6-5 16q25-3 38-22z" fill="${paint('cloth')}" stroke="#f19b6e"/>
 <path d="M70 71L55 95l-12 5 2 5 19-3 16-23m7-7 10 25 14 4-1 5-20-3-13-23" fill="#252d3c" stroke="#e9af77" stroke-width="2"/>
 <path d="M67 44l13-7 17 12-8 26-18 5-11-17z" fill="${paint('copper')}" stroke="#ffd995"/>
 <path d="M73 47l7 10 10-10m-23 21 25 3m-13-14 1 9" fill="none" stroke="#ffe8a9" stroke-width="1.5"/>
 <path d="M69 23q9-11 20-1l1 12-9 9-11-9z" fill="#edb187"/><path d="M67 28q-5-16 10-16 17-2 17 16l-9-8-7 9z" fill="#332a3c" stroke="#eea16a"/>
 <path d="M77 31l9-1m-4 2-1 5" fill="none" stroke="#653744"/><path d="M68 21q-13-12-25-5l16 3-9 4 18 2" fill="#df674e"/>
 <path d="M92 47l10 9 12-21M65 49L53 65l-12 9" fill="none" stroke="${paint('copper')}" stroke-width="7"/>
 <path d="M108 42l21-32-8 36z" fill="#fff1bd" stroke="#e5a264"/><path d="M105 35l14 9m-8-7-5 10" stroke="#f6c879" stroke-width="2.5"/>
 <path d="M43 71L24 94l23-17z" fill="#ffd28d"/><path d="M37 69l10 10" stroke="#f4c082" stroke-width="2"/>
 <path d="M114 33q-5-14 9-26-3 12 6 16m-99 67q-8-9 2-18" fill="none" stroke="#ff975a" stroke-width="2"/>
 <path d="M35 105l19 2m25-8 7 4m22 5 13 1" stroke="#d5966c"/>
 <!-- Lit metal planes, cool cloak folds and one white-hot blade. -->
 <path d="M71 45l8 14-9 5-7-4zm12 13 9-10-7 20z" fill="#ffedb1" opacity=".65"/>
 <path d="M64 49Q44 60 38 76l17-9-5 17 18-15" fill="#4e2440"/>
 <path d="M72 43Q50 48 39 71m28-24-6 15M68 21q4-9 12-8m-7 11 4-3" fill="none" stroke="#ffe0a0" stroke-width="2"/>
 <path d="M91 49l10 7 11-18M87 79l10 20 11 3" fill="none" stroke="#a7c7e4" stroke-width="1.5"/>
 <path d="M72 71l15 2-7 5z" fill="#ffe7a3"/><path d="M76 30l4 1m3 0 3-1" stroke="#fff1c9"/>
 <circle cx="120" cy="24" r="25" fill="${paint('glow')}"/>
 <path d="M111 34l17-23-8 28z" fill="#fffce0"/><path d="M112 27q-1-12 10-20m9 12-3 15" fill="none" stroke="#ffcd80" stroke-width="2"/>
 <path d="M29 88l8-10m81-30 3 4m16-36 2-5" stroke="#fff0b8" stroke-width="1.5"/>`;
}

function meteorLanternScene(paint){
 return `<path d="M153 0L76 90 41 74 109 0z" fill="#ed6948" opacity=".4"/>
 <path d="M143 0L79 78l-28-9L119 0z" fill="${paint('fire')}"/>
 <path d="M132 0L71 66 91 30 69 43 109 0z" fill="#fff1b3" opacity=".8"/>
 <path d="M98 10l-27 33m72-16-35 36M81 7L45 47" stroke="#ffc180" stroke-width="2"/>
 <circle cx="68" cy="72" r="40" fill="${paint('glow')}"/>
 <path d="M48 88Q21 65 51 40l-3 20Q74 36 89 32q-12 19 1 29 18 20-6 34" fill="${paint('cloth')}" stroke="#ffac61"/>
 <g transform="rotate(34 68 71)">
 <path d="M60 48v-7q8-10 16 0v7" fill="none" stroke="#ffe8a5" stroke-width="2"/>
 <path d="M51 48h34l-5 7H56zm4 40h26l5 5H50z" fill="${paint('copper')}" stroke="#ffe1a0" stroke-width="1.5"/>
 <path d="M55 55h26l-2 32H57z" fill="${paint('fire')}" stroke="#ffdf92" stroke-width="2"/>
 <path d="M68 55v32m-10-25h21m-21 17h21" stroke="#a34d36" stroke-width="1.5"/>
 <path d="M65 76q-5-6 3-15-1 6 5 8 5 7-4 11z" fill="#fff9d0"/>
 <path d="M63 94l-2 10 7-5 4 8 3-13" fill="#e7a05b" stroke="#ffdc92"/>
 </g>
 <path d="M20 100l18-7m-1 15 13-6m44-9 17 10m-13-23 14 4" stroke="#ffd186" stroke-width="2"/>
 <path d="M18 116V99l18 7 19-4 16 9 21-8 22 6 24-12 22 8v11" fill="#242b3b" stroke="#d77c55"/>
 <path d="M28 109h8m70 5h10m25-9h8" stroke="#f8b56b"/>
 <!-- Glass has a luminous core; the cage keeps its dark, readable edges. -->
 <g transform="rotate(34 68 71)">
 <path d="M56 56h24l-2 30H58z" fill="#fff1b0"/><path d="M57 57h8v28h-6z" fill="#fffde5"/>
 <path d="M74 56h6l-2 30h-5z" fill="#e9803f"/>
 <path d="M56 55h24m-12 0v32m-10-24h20m-20 16h20" fill="none" stroke="#773d39" stroke-width="1.8"/>
 <path d="M53 49h29M52 91h32M61 44q7-8 13 0" fill="none" stroke="#fff6cb" stroke-width="2"/>
 <circle cx="65" cy="69" r="19" fill="${paint('glow')}"/><path d="M63 73q-3-4 3-12-1 7 4 9l-3 7z" fill="#fffef0"/>
 </g>
 <path d="M93 36L127 0h8L100 38 87 48z" fill="#fff7ca" opacity=".85"/>
 <path d="M41 79q-13-17 8-35l-3 15m40 32q18-17 5-30" fill="none" stroke="#ffe5a2" stroke-width="2.5"/>
 <ellipse cx="69" cy="103" rx="37" ry="6" fill="${paint('glow')}"/>
 <path d="M24 89l5-5m71-12 9 1M41 31l3-5m77 38 4-5" stroke="#fff1b3" stroke-width="2"/>`;
}

function phoenixHeraldScene(paint){
 return `<circle cx="80" cy="59" r="49" fill="${paint('glow')}"/>
 <path d="M77 73Q52 33 12 19q-1 36 48 58L26 65q12 29 48 23m11-15q24-40 63-54 1 36-47 58l33-12q-12 29-48 23" fill="${paint('cloth')}" stroke="#ffa86a" stroke-width="1.5"/>
 <path d="M74 69Q50 41 20 29l12 20-5-3 15 17-6-2 27 17m23-9q24-28 54-40l-12 20 5-3-15 17 6-2-27 17" fill="${paint('fire')}"/>
 <path d="M26 36l37 30M39 53l24 17m71-34-37 30m24-13-24 17" fill="none" stroke="#b84a3c" stroke-width="1.5"/>
 <path d="M71 78q-19 14-21 32l18-12-3 18 15-15 15 15-3-18 18 12q-3-19-22-32" fill="${paint('cloth')}" stroke="#f9a465"/>
 <path d="M76 86l-8 23 12-13 12 13-8-23" fill="${paint('fire')}"/>
 <path d="M71 70q-3-18 8-29l-3-13 13 8 13 11-13 1q-4 9 2 23l-10 20z" fill="${paint('fire')}" stroke="#ffe4a0" stroke-width="1.2"/>
 <path d="M80 39l-8-20 12 11 8-13-2 19m-13 38 4 7 5-10" fill="#fff1b3"/>
 <path d="M90 42l14 5-15 3z" fill="#e99751"/><path d="M84 40l5 1" stroke="#542b3d" stroke-width="2"/>
 <path d="M71 83l-6 7m25-7 6 7m-33 0h6m24 0h6" fill="none" stroke="#ffe0a0" stroke-width="2"/>
 <path d="M15 11l4 8M7 38l8 5m130-32-4 8m12 19-8 5M42 19l3 8m71-8-3 8" stroke="#ffbf75" stroke-width="1.5"/>
 <path d="M9 105q17-7 30-3m82 0q17-7 30 2" fill="none" stroke="#f7b46f" opacity=".65"/>
 <!-- Overlapping flight feathers give the wings thickness at small sizes. -->
 <path d="M15 23Q47 34 70 68L55 57 25 32l14 22-10-8 17 22-9-7 26 21Q26 66 15 23zM145 23q-32 11-55 45l15-11 30-25-14 22 10-8-17 22 9-7-26 21q37-16 48-59z" fill="${paint('feather')}"/>
 <path d="M25 33l34 28M33 49l27 18m-17-6 20 13m72-41-34 28m26-12-27 18m17-6-20 13" fill="none" stroke="#a74542" stroke-width="1.6"/>
 <path d="M13 21Q45 32 66 58m81-37q-32 11-53 37" fill="none" stroke="#fff7ce" stroke-width="2.5"/>
 <path d="M54 91l17-7-15 19 15-10-4 15m39-17-17-7 15 19-15-10 4 15" fill="none" stroke="#ffb76b" stroke-width="2"/>
 <path d="M80 43q-8 17-4 27l6 10 4-11-4-11 4-12" fill="#fffbd2"/>
 <path d="M87 50q-4 10 4 21l-10 20 2-12 3-9-4-13z" fill="#c75540"/>
 <circle cx="80" cy="61" r="20" fill="${paint('glow')}"/><path d="M80 53l3 9-3 10-3-10z" fill="#ffffe3"/>
 <path d="M84 40l4 1" stroke="#fffde2" stroke-width="1.8"/>`;
}
