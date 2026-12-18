// Original Thorn and Star tableaux, composed for the 160 × 116 card window.
// Large silhouettes carry the story; smaller marks supply bark, cloth and starlight.
export function thornCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-thorn',paint=name=>`url(#${id}-${name})`;
 const scenes={cub:brambleCubScene,dryad:thornDryadScene,growth:wildGrowthScene,warden:vineWardenScene,treant:elderTreantScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  <linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="#041a25"/><stop offset=".55" stop-color="#214c4e"/><stop offset="1" stop-color="#7b9e76"/></linearGradient>
  <linearGradient id="${id}-leaf" x2=".8" y2="1"><stop stop-color="#d6ed99"/><stop offset=".4" stop-color="#6cb771"/><stop offset="1" stop-color="#205648"/></linearGradient>
  <linearGradient id="${id}-bark" x2="1" y2=".4"><stop stop-color="#e6cd92"/><stop offset=".3" stop-color="#a58b5b"/><stop offset=".5" stop-color="#655c3c"/><stop offset="1" stop-color="#183b34"/></linearGradient>
  <linearGradient id="${id}-moss" x2=".5" y2="1"><stop stop-color="#d9ec99"/><stop offset=".35" stop-color="#8dbc69"/><stop offset=".65" stop-color="#43815a"/><stop offset="1" stop-color="#153c38"/></linearGradient>
  <radialGradient id="${id}-glow"><stop stop-color="#fff6bc" stop-opacity=".9"/><stop offset=".35" stop-color="#dcf9a1" stop-opacity=".4"/><stop offset="1" stop-color="#a9ed9b" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="160" height="116" fill="${paint('sky')}"/>
 <path d="M5 0h9l6 81H9zm32 0h5l-1 76h-7zm75 0h5l9 82h-9zm31 0h8l-5 82h-7z" fill="#112f35" opacity=".5"/>
 <path d="M38 0h22L32 99H7zm59 0h14L84 99H67z" fill="#dcf4b0" opacity=".06"/>
 <path d="M0 89q40-21 80-7t80-5v39H0z" fill="#1d4e41" opacity=".55"/>
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint)}</g>
 <path d="M0 116v-12l6 6 4-16 5 17 8-7-3 12m140 0v-15l-6 8-3-18-5 20-9-7 4 12" fill="#092d2c"/>
 </svg>`;
}

function brambleCubScene(paint){
 return `<path d="M0 0h21l-4 43 10 34H13L9 42zm123 0h17l-5 28 25 13v10l-29-13-4 41h-12zM39 0h6l-3 64h-7z" fill="#153e3d"/>
 <path d="M0 88Q32 65 67 84t93-9v41H0z" fill="#366850"/><ellipse cx="86" cy="95" rx="54" ry="12" fill="#173f36"/>
 <circle cx="84" cy="57" r="51" fill="${paint('glow')}"/>
 <path d="M46 68Q39 43 64 41q27-5 48 18l10 28-10 15H98l-2-18-25 1-5 18H49l3-26z" fill="${paint('moss')}" stroke="#c6dd95" stroke-width="1.7"/>
 <circle cx="42" cy="44" r="11" fill="#85a46e" stroke="#c4d999"/><circle cx="75" cy="39" r="11" fill="#85a46e" stroke="#c4d999"/>
 <circle cx="42" cy="44" r="5" fill="#405d48"/><circle cx="75" cy="39" r="5" fill="#405d48"/>
 <path d="M33 61q-2-24 24-24 26-1 29 23l-8 20-25 4-20-11z" fill="${paint('moss')}" stroke="#c6dd95" stroke-width="1.5"/>
 <path d="M41 61q4-5 8 0m19-3q4-5 8 0" fill="none" stroke="#102f2e" stroke-width="3"/>
 <ellipse cx="59" cy="71" rx="14" ry="10" fill="#d6d3a0"/><path d="M53 66h11l-5 6zm6 6v5m-5-1q5 4 10-1" fill="#254437" stroke="#254437"/>
 <path d="M78 43q4-15 15-10l-4 7 13-2-4 11 12 3-9 8" fill="${paint('leaf')}" stroke="#d0e7a1"/>
 <path d="M86 42l9 6m-9 1 17 6m-23-4 8 9M55 90l5 1m42 1 6 1" fill="none" stroke="#d4de9e"/>
 <path d="M23 99q-15-20-1-27t14-5m-16 13-9-2m12 9 8-3M112 102q27-6 20-25l-6-6m8 17 10-4" fill="none" stroke="#709b6d" stroke-width="2"/>
 <path d="M16 99v-9m-6 1q6-12 13 0zM128 107v-8m-6 0q6-10 13 0z" fill="#e1b274" stroke="#f4dba0"/>
 <g fill="#f3e7a0"><circle cx="28" cy="52" r="1.5"/><circle cx="105" cy="26" r="1.2"/><circle cx="139" cy="64" r="1.6"/></g>`;
}

function thornDryadScene(paint){
 return `<path d="M0 0h26l-5 26 16 23-5 8-18-21-4 63H0zm132 0h28v88l-12-8-3-45-24 19-4-7 27-27z" fill="#143a38"/>
 <path d="M28 112q49-51 106 0M29 77q49-34 102 0" fill="none" stroke="#7bb28a" opacity=".3"/><circle cx="81" cy="43" r="37" fill="${paint('glow')}"/>
 <path d="M67 58Q52 74 44 104l24-8 13 14 14-15 23 7-24-46z" fill="${paint('leaf')}" stroke="#c8e6a2" stroke-width="1.5"/>
 <path d="M77 64l-14 31 18-11 12 10-8-30m-4 20v21" fill="#316c51" stroke="#95c780"/>
 <path d="M72 43l-9 19 16 16 16-17-7-20z" fill="${paint('bark')}" stroke="#dbd2a1"/>
 <path d="M71 29l9-8 12 9-3 17-9 8-9-9z" fill="#d1dba8"/><path d="M73 36l5 1m6 0 5-2m-8 4-1 5 4 1" fill="none" stroke="#3c6450"/>
 <path d="M72 28L61 18l-3-13m9 17-16-2-7-7m40 13 14-12 2-12m-5 17 16-3 7-9m-39 16 1-13" fill="none" stroke="#9fbc84" stroke-width="3"/>
 <path d="M60 14q-15 2-13-8 12-1 13 8m39-2q0-12 12-10 0 10-12 10M72 26l8-9 9 9-9 6z" fill="${paint('leaf')}"/>
 <path d="M66 51L48 63 34 45m58 6 17 9 16-20" fill="none" stroke="#b3c493" stroke-width="5"/>
 <path d="M34 47l-6-7 1-7m5 12 5-8m86 5 7-10m-7 7-3-9" fill="none" stroke="#d9dfa6" stroke-width="2"/>
 <path d="M24 87q-15-33 8-57m95 61q24-23 10-52" fill="none" stroke="#76ad78" stroke-width="2"/><path d="M25 64q-14-10-14 1 7 7 14-1m109 4q13-17 17-5-3 10-17 5" fill="${paint('leaf')}"/>
 <g fill="#f7e9a1"><path d="M34 22l2 5-2 5-2-5zm88 1 2 4-2 5-2-5zM109 78l2 4-2 4-2-4z"/><circle cx="50" cy="84" r="1.5"/></g>
 <path d="M0 110q32-15 56-7m48 4q28-14 56-3" fill="none" stroke="#1a4939" stroke-width="9"/>`;
}

function wildGrowthScene(paint){
 return `<path d="M9 0h9v77H9zm23 0h5v62h-5zm104 0h10v78h-10zm-20 0h5v63h-5z" fill="#244b44"/>
 <path d="M30 0h80L75 96H46z" fill="#d5f2a2" opacity=".1"/><circle cx="81" cy="54" r="55" fill="${paint('glow')}"/>
 <path d="M0 96q38-18 78 0 38-13 82-2v22H0z" fill="#24513d"/>
 <path d="M35 107l10-18 26-4 13 10-13 16zm47 4 8-24 26 6 17 18z" fill="${paint('bark')}" stroke="#9ca97b"/><path d="M72 90l7 7-7 6m21-11-5 13M47 96l14-3" fill="none" stroke="#d8d6a3"/>
 <path d="M79 106Q65 80 81 59t-1-31" fill="none" stroke="#284b32" stroke-width="9"/><path d="M79 106Q65 80 81 59t-1-31" fill="none" stroke="#c9e793" stroke-width="4"/>
 <path d="M75 83Q35 84 30 51q37-5 45 32zM82 65q3-37 44-35-4 35-44 35z" fill="${paint('leaf')}" stroke="#dcf1ab" stroke-width="1.5"/>
 <path d="M36 55l39 28m-25-5 4-11m-13-4 12 1m34-2 31-28m-9 19-1-9" fill="none" stroke="#447b4d" stroke-width="1.5"/>
 <path d="M80 42Q49 31 62 10l17 12 9-18 8 22 20-9q1 26-36 25z" fill="${paint('leaf')}" stroke="#e7e8a5" stroke-width="1.5"/>
 <path d="M73 24h17l4 6-4 19H75l-5-19z" fill="#e9cc75" stroke="#fff3b1"/><path d="M76 29h13l-2 15h-9z" fill="#fff6bd"/><path d="M80 24q-4-10 4-10t4 10m-7 5v15m-7-9h16" fill="none" stroke="#9ca968"/>
 <path d="M39 104q-25-11-17-27 5-9 12-4m94 31q19-12 11-25-5-8-11-3" fill="none" stroke="#9dcc83" stroke-width="2"/>
 <path d="M20 89q-12-13-16-3 3 10 16 3m115-3q4-17 15-12 1 12-15 12" fill="${paint('leaf')}"/>
 <g fill="#fff2b0"><path d="M46 33l2 5 5 2-5 2-2 5-2-5-5-2 5-2zm66 34 2 4 4 2-4 1-2 5-1-5-4-1 4-2z"/><circle cx="55" cy="15" r="1.5"/><circle cx="123" cy="17" r="1.5"/><circle cx="34" cy="38" r="1"/></g>`;
}

function vineWardenScene(paint){
 return `<path d="M17 104V38Q17 5 52 5h56q34 0 34 33v66h-12V39q0-22-22-22H52q-23 0-23 22v65z" fill="#24473e" stroke="#779074"/>
 <path d="M18 39h11m102 0h11M53 5v12m51-12v12" stroke="#b1bd8c"/><path d="M47 98V38m19 60V29m40 69V33m15 65V43M42 53h80" stroke="#173e35" stroke-width="3"/>
 <circle cx="78" cy="51" r="39" fill="${paint('glow')}"/>
 <path d="M67 71l-8 30-11 4h24l9-30 9 25 18 5-6-13-3-27z" fill="#304b3a" stroke="#b4bf84" stroke-width="1.5"/>
 <path d="M62 41l17-10 22 11 3 30-25 12-23-15z" fill="${paint('bark')}" stroke="#d0d89b" stroke-width="1.7"/>
 <path d="M65 43l14 9 17-9-5 24-11 7-11-8z" fill="${paint('moss')}"/><path d="M73 52l7 15 7-15" fill="none" stroke="#cddc98"/>
 <path d="M66 20l14-10 16 12-5 17-11 5-13-8z" fill="${paint('bark')}" stroke="#d8dda2"/><path d="M67 20l-5-12 13 9m15 3 9-10-3 17" fill="${paint('leaf')}"/><path d="M70 27h20l-3 5H73z" fill="#183a32"/><path d="M74 29h4m6 0h3" stroke="#f5e7a0"/>
 <path d="M98 45l13 13 9-12" fill="none" stroke="#a1aa79" stroke-width="7"/>
 <path d="M119 94q-10-22 6-39 21-25 9-36-10-9-18-1" fill="none" stroke="#bddb8c" stroke-width="3"/>
 <path d="M133 47l9-4-3-4m-19 24-8-5 2-4m17-28 6-5m-19 61-9-1" fill="none" stroke="#d8e8a0" stroke-width="2"/>
 <path d="M34 50l27-9 13 17-6 31-16 15-20-21z" fill="#235443" stroke="#d4d99a" stroke-width="2.5"/><path d="M51 48l3 47m-15-36 15 9 11-12m-27 23 15-11 12 12" fill="none" stroke="#80bc78" stroke-width="2"/>
 <path d="M54 68q-16-21-17-8 0 12 17 8m0 0q5-21 12-10 2 9-12 10" fill="${paint('leaf')}"/>
 <path d="M0 113q27-15 54-6m42 2q35-16 64-5M8 89q15-8 12-31m120 35q-6-16 9-28" fill="none" stroke="#264e38" stroke-width="5"/>`;
}

function elderTreantScene(paint){
 return `<path d="M12 0h6v91h-6zm128 0h6v88h-6zM29 0h4v68h-4z" fill="#244b42"/><circle cx="81" cy="44" r="50" fill="${paint('glow')}"/>
 <path d="M0 111q38-20 75-6t85-6v17H0z" fill="#173e32"/>
 <path d="M54 46l-15 9-7 22-18 10 20-1 15-16 11-1m41-24 18 10 13 31 19 12-23-3-18-25-15-4" fill="${paint('bark')}" stroke="#bdc68b" stroke-width="2"/>
 <path d="M58 31l-4 34 9 19-13 19-17 10 30-3 16-17 7 17 17 4-7-23 19 16 25 2-28-17-12-26 4-38-24 11z" fill="${paint('bark')}" stroke="#c9d29a" stroke-width="1.7"/>
 <path d="M68 38l-3 29 11 9-6 18m20-58-4 29 9 20m-14-1 6 14m-29 5 13-13m35-37 11 9m-73 9-11 9" fill="none" stroke="#344d36" stroke-width="3"/>
 <path d="M25 39Q6 36 19 20q5-7 18-5Q38-3 60 7 77-8 94 7q26-11 33 8 26-1 22 19-4 14-27 10l-17 9-14-12-20 5-19-9z" fill="${paint('moss')}" stroke="#9dc77b" stroke-width="1.5"/>
 <path d="M35 21q8-9 18-2m9-6q12-7 22 0m20 6q12-8 20 2M24 33l19 1m70 4 21-5" fill="none" stroke="#c1d58e" opacity=".7" stroke-width="2"/>
 <path d="M62 51l15 4-7 6-8-4m34-8-15 6 8 5 7-6" fill="#f9e5a0" stroke="#314b36" stroke-width="2"/>
 <path d="M79 57l-6 13 11-1m-17 4 13 6 14-9" fill="none" stroke="#223e30" stroke-width="2.5"/>
 <path d="M43 37q-6 17 3 20m68-18q12 18 5 29m9-33q-3 16 5 22" fill="none" stroke="#83b67a" stroke-width="2"/>
 <circle cx="97" cy="22" r="17" fill="${paint('glow')}"/><path d="M92 15h10l2 4-2 12H92l-2-12z" fill="#f9e7a0" stroke="#b4aa68"/><path d="M97 15v-5m0 9v10" stroke="#99a56a"/>
 <path d="M17 102v-7m-5 0q5-9 11 0zm127 8v-8m-5 0q5-9 11 0z" fill="#deb77e" stroke="#e6d39b"/>
 <!-- Bark planes, clustered canopy shadows and a living amber heart. -->
 <path d="M60 46l5 2-5 17 9 16-7 19-12 7 9-14 2-11-7-18zM91 42l7 1-3 22 9 25 20 13-16-5-19-29z" fill="#e3c68a" opacity=".62"/>
 <path d="M70 83l8-4 6 6-7 13-5 5 3-13zM107 53l9 4 14 31-13-16-8-9z" fill="#132f2c"/>
 <path d="M25 34q9 11 24 0 10 12 23 4 12 12 24-2 13 15 28 2l17-6-7 10-15 1-14 8-14-10-20 5-19-9z" fill="#214e3e"/>
 <path d="M22 23q4-10 16-7 4-10 17-5m11 1q12-6 22 0m19 8q10-7 19 2" fill="none" stroke="#e0eda5" stroke-width="3"/>
 <path d="M24 28l12-5-7 8zm20-7 13-5-5 10zm18 7 13-7-3 10zm47-1 12-3-4 8z" fill="#b8d684"/>
 <path d="M52 49l-12 9-7 19-14 9M60 48l-4 16 8 18m-10 22-13 7m62-64 15 10" fill="none" stroke="#dcdfa5" stroke-width="2"/>
 <path d="M64 54l8 2m12-1 8-3" stroke="#fff6b8" stroke-width="2.5"/>
 <circle cx="80" cy="85" r="18" fill="${paint('glow')}"/>
 <path d="M80 77l5 7-5 9-5-9z" fill="#344c32" stroke="#b5b878"/><path d="M80 80l2 4-2 5-2-5z" fill="#fff2ab"/>
 <path d="M22 65l3-4m111-7 2-5M42 96l2-4" stroke="#ecf7b8" stroke-width="2"/>`;
}

export function starCardIllustration(art,uid){
 const id=uid.replaceAll(' ','')+'-star',paint=name=>`url(#${id}-${name})`;
 const scenes={pupil:starPupilScene,sprite:cometSpriteScene,aegis:astralAegisScene,seer:moonlightSeerScene,dragon:novaDragonScene};
 return `<svg class="illustration" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs>
  <linearGradient id="${id}-sky" x2=".25" y2="1"><stop stop-color="#080f29"/><stop offset=".6" stop-color="#34345d"/><stop offset="1" stop-color="#8e6b95"/></linearGradient>
  <linearGradient id="${id}-robe" x2="1" y2=".7"><stop stop-color="#e3dcff"/><stop offset=".3" stop-color="#a39bdc"/><stop offset=".5" stop-color="#6366a9"/><stop offset="1" stop-color="#18284f"/></linearGradient>
  <linearGradient id="${id}-gold" x2="1" y2="1"><stop stop-color="#fff4bc"/><stop offset=".45" stop-color="#e5be6b"/><stop offset="1" stop-color="#9c795c"/></linearGradient>
  <linearGradient id="${id}-comet" x2="1" y2="0"><stop stop-color="#8c9ee6" stop-opacity="0"/><stop offset=".6" stop-color="#c5a6e4"/><stop offset="1" stop-color="#fff3ba"/></linearGradient>
  <linearGradient id="${id}-wing" x2=".3" y2="1"><stop stop-color="#c5b8f2"/><stop offset=".45" stop-color="#7a79bd"/><stop offset="1" stop-color="#263359"/></linearGradient>
  <radialGradient id="${id}-nebula"><stop stop-color="#b6b0f6" stop-opacity=".32"/><stop offset=".55" stop-color="#797dd4" stop-opacity=".13"/><stop offset="1" stop-color="#797dd4" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}-glow"><stop stop-color="#fff8d2" stop-opacity=".95"/><stop offset=".3" stop-color="#f3d695" stop-opacity=".4"/><stop offset="1" stop-color="#c9a7ed" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="160" height="116" fill="${paint('sky')}"/>
 <ellipse cx="78" cy="45" rx="79" ry="55" fill="${paint('nebula')}"/>
 <path d="M0 78Q52-5 160 29M0 88Q63 4 160 38" fill="none" stroke="#b6a6dc" opacity=".14" stroke-width="2"/>
 <path d="M0 94l22-18 23 13 25-11 31 12 27-19 32 13v32H0z" fill="#172345" opacity=".6"/>
 <path d="M15 18l2-4 2 4-2 4zm121 31 2-4 2 4-2 4zM44 8l1-3 1 3-1 3z" fill="#f4e1ab"/><g fill="#d8d5f5"><circle cx="30" cy="39" r="1"/><circle cx="119" cy="12" r="1.2"/><circle cx="149" cy="78" r="1"/><circle cx="9" cy="65" r="1"/></g>
 <g stroke-linecap="round" stroke-linejoin="round">${scenes[art](paint)}</g>
 </svg>`;
}

function starPupilScene(paint){
 return `<path d="M0 110V26h13v73h14V44h9v60h88V38h10v59h13V22h13v94H0z" fill="#222d50"/><path d="M0 28h14m20 17h-9m99-5h11m12-16h13" stroke="#aba5ba"/>
 <circle cx="83" cy="43" r="37" fill="${paint('glow')}"/><ellipse cx="81" cy="104" rx="40" ry="5" fill="#c1acd7" opacity=".3"/>
 <path d="M31 81l38-2 13 7 13-7 35 1-4 16-32 1-13 6-13-6-34-1z" fill="#38365f" stroke="#e5cb8f" stroke-width="1.5"/>
 <path d="M32 77l33-5 17 9 15-9 33 4-5 13-28-1-15 7-16-7-30 1z" fill="#efe0ba" stroke="#fff2ce"/><path d="M82 81v14m-42-14 23-3 12 6m-31 1 18-2m31 1 8-5 20 1m-18 4 14 1" fill="none" stroke="#9d86a0"/>
 <path d="M66 53l-8 20 17 12 10-9 13 5 7-8-15-22z" fill="${paint('robe')}" stroke="#ddd0e9" stroke-width="1.5"/><path d="M65 73l13-5 8 8m3-19 4 12" fill="none" stroke="#e4c785"/>
 <path d="M65 39q-1-15 13-15 17 0 16 16l-8 16H73z" fill="#d5bcae"/><path d="M65 35l3-12 15-3 12 13-11-3-12 8z" fill="#323b63"/><path d="M67 30l12-23 9 13 18 4-4 9-22-6z" fill="${paint('robe')}" stroke="#cfb7d7"/><path d="M79 12l2 9 10 3-13 1" fill="none" stroke="#e9cd8b"/>
 <circle cx="74" cy="40" r="4" fill="none" stroke="#5a5277"/><circle cx="86" cy="40" r="4" fill="none" stroke="#5a5277"/><path d="M78 40h4m-5 9 6 1" stroke="#6c5779"/>
 <path d="M68 56L56 62l-3-12m38 8 14 2 7-13" fill="none" stroke="#b2a4d6" stroke-width="5"/>
 <path d="M43 47l8-19 16-7m37 14 16-10 9 17" fill="none" stroke="#f1dca0" opacity=".65"/><g fill="#fff1b2"><path d="M52 36l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM111 31l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><circle cx="120" cy="25" r="2"/><circle cx="67" cy="21" r="1.5"/></g>`;
}

function cometSpriteScene(paint){
 return `<path d="M0 91Q41 90 103 31L90 70Q43 103 0 110z" fill="${paint('comet')}"/><path d="M0 84q57 2 102-48M2 107q62-5 100-50" fill="none" stroke="#b2b7ee" stroke-width="2" opacity=".7"/>
 <path d="M18 89l32-9m-21 18 32-14m-5 11 23-12" stroke="#f1dda9" opacity=".7"/>
 <circle cx="105" cy="45" r="42" fill="${paint('glow')}"/>
 <path d="M92 49Q62 43 48 65l26-6-9 16 32-12z" fill="${paint('robe')}" stroke="#d9bbde"/><path d="M88 45Q70 17 59 27l18 13-13 2 20 11z" fill="#bfa7de" stroke="#edcfdf"/>
 <path d="M96 39l15 8-10 19-21 3 9-14z" fill="${paint('gold')}" stroke="#fff3c2"/><path d="M93 62L77 78l-17 1m39-12-2 14-13 10" fill="none" stroke="#ecdab9" stroke-width="4"/>
 <path d="M96 43L83 37l-7-14m31 24 14-9 9-17" fill="none" stroke="#f7e7bf" stroke-width="3.5"/>
 <path d="M99 24q14-6 17 7l-6 14-12-5-3-9z" fill="#f7debb"/><path d="M96 32q-5-14 7-17l-2-8 13 10 10 2-10 9-3-6-9 11z" fill="${paint('gold')}"/><path d="M108 31l4 1m-10 5 5 3" stroke="#75607c"/>
 <path d="M129 9l2 9 9 3-9 3-3 9-2-9-9-3 9-3z" fill="#fff6c7"/>
 <path d="M30 21l16 7 9-11 19 6m-28 5 2 13" fill="none" stroke="#a1a4da" opacity=".5"/><g fill="#ead9aa"><circle cx="30" cy="21" r="1.6"/><circle cx="46" cy="28" r="2"/><circle cx="55" cy="17" r="1.5"/><path d="M30 69l2 5 5 2-5 2-2 5-2-5-5-2 5-2zm91 13 1 4 5 1-5 2-1 4-2-4-4-2 4-1z"/></g>
 <path d="M0 116l14-9 15 3 10-6 24 12m41 0 16-9 16 5 24-11v15z" fill="#232d51"/>`;
}

function astralAegisScene(paint){
 return `<path d="M0 101l17-10V70h8v26l14 8 18-8 21 6 20-8 21 8 14-8V68h9v26l18 7v15H0z" fill="#202c4d"/>
 <path d="M14 96Q16 13 80 9q64 4 67 87" fill="#b3bae7" fill-opacity=".11" stroke="#c7c5f1" stroke-width="1.5"/><path d="M27 95q2-70 53-75 51 5 53 75" fill="none" stroke="#e5d8bc" opacity=".4"/>
 <circle cx="80" cy="58" r="48" fill="${paint('glow')}"/>
 <ellipse cx="80" cy="62" rx="65" ry="21" transform="rotate(-24 80 62)" fill="none" stroke="#ccb98e" stroke-width="1.5"/>
 <path d="M80 19l37 17-5 39-12 15-20 15-21-15-12-15-5-39z" fill="${paint('gold')}" stroke="#fff0c0" stroke-width="2"/>
 <path d="M80 28l28 13-4 31-10 13-14 11-15-11-10-13-4-31z" fill="${paint('robe')}" stroke="#544973" stroke-width="2"/>
 <path d="M80 32v58L59 71l-3-27z" fill="#b7b6e2" opacity=".45"/>
 <path d="M80 39l7 17 17 6-17 7-7 19-7-19-17-7 17-6z" fill="#ffecad" stroke="#fff6d3"/><path d="M80 49l5 13-5 14-5-14z" fill="#fffbe1"/>
 <path d="M17 81q13 13 40 11m46-53q26-5 41 5" fill="none" stroke="#f0d9a0" stroke-width="2"/>
 <path d="M25 33l3 7 7 3-7 2-3 8-2-8-8-2 8-3zm110 38 2 6 7 2-7 2-2 7-2-7-6-2 6-2z" fill="#fff0b5"/>
 <path d="M36 13l3 12m-9-5 10 6m88-14-7 13m7-2-9 5" fill="none" stroke="#d3c3df" stroke-width="2"/>
 <ellipse cx="80" cy="107" rx="48" ry="5" fill="none" stroke="#b3acd7"/><path d="M54 107h16m18 0h19" stroke="#eedda9"/>`;
}

function moonlightSeerScene(paint){
 return `<path d="M0 105q20-18 43-7t48-2 69 2v18H0z" fill="#2a3257"/><path d="M0 99q25-12 47-2m66 3q28-10 47-7" fill="none" stroke="#a49ac5" opacity=".5"/>
 <circle cx="80" cy="51" r="52" fill="${paint('glow')}"/>
 <path d="M92 7C47-1 20 40 37 77c12 29 52 35 77 13C73 105 46 74 51 48 55 27 70 13 92 7z" fill="${paint('gold')}" stroke="#fff0be" stroke-width="1.5"/>
 <path d="M45 40Q32 82 76 94" fill="none" stroke="#fff6cd" stroke-width="2"/>
 <path d="M73 48Q58 65 60 81l24 11 30-8-14-8-10-25z" fill="${paint('robe')}" stroke="#d8c6e1" stroke-width="1.5"/>
 <path d="M76 58l-5 22 15 4 16-3m-18-3 8 5" fill="none" stroke="#d7c599"/><path d="M84 85l21 4 13-3-6 7-23 1" fill="#b6a5cf" stroke="#e3cfa3"/>
 <path d="M66 42q1-21 20-25 18 7 17 26l-17-7z" fill="${paint('robe')}" stroke="#d5c6e6"/><path d="M76 35l10-11 10 14-5 13H80z" fill="#dfd0c2"/><path d="M79 39l5 2m5-1 4-2m-9 7 5 1" fill="none" stroke="#756a91"/><path d="M86 26l-3 5 3 3 3-3z" fill="#ffe9a5"/>
 <path d="M75 53l-6 10 12 5m12-14 10 9-9 6" fill="none" stroke="#b7a5d4" stroke-width="5"/>
 <circle cx="88" cy="63" r="18" fill="${paint('glow')}"/><circle cx="88" cy="63" r="9" fill="#e5e6ee" stroke="#fff2c8"/><path d="M84 57q11 0 8 11-9 4-8-11z" fill="#969dcc"/><path d="M78 69q9 5 19-1" fill="none" stroke="#e9d3a5" stroke-width="2"/>
 <path d="M118 16l-7 25 22 13-7 22" fill="none" stroke="#e4ce9e" opacity=".65"/><g fill="#fff2b8"><circle cx="118" cy="16" r="2"/><circle cx="111" cy="41" r="2"/><circle cx="133" cy="54" r="2"/><path d="M126 70l2 5 5 2-5 1-2 6-2-6-5-1 5-2z"/></g>
 <path d="M20 111h29m53-6h22m-60 4h18" stroke="#ccb7d2" opacity=".5"/>
 <!-- Moon-facing cloth folds frame a bright, dimensional scrying orb. -->
 <path d="M69 40q2-16 16-21l-8 13-6 11zM72 51l6 4-9 20 12 9-17-5q0-16 8-28z" fill="#e4dcfa" opacity=".75"/>
 <path d="M90 49l6 7 6 20 8 6-16 2-7-10z" fill="#25325c"/>
 <path d="M68 40q1-18 17-22M71 51l-8 20 1 7m9 2 10 5m13-2 13-1" fill="none" stroke="#fff0c7" stroke-width="1.8"/>
 <path d="M81 33l5-8 6 9-7-3z" fill="#f9e8ca"/>
 <circle cx="88" cy="63" r="22" fill="${paint('glow')}"/><circle cx="88" cy="63" r="8.5" fill="${paint('robe')}" stroke="#e8e4ff"/>
 <path d="M87 55a8 8 0 1 0 8 12q-12 1-8-12z" fill="#fff8da"/><circle cx="91" cy="60" r="1.8" fill="#fffdee"/>
 <path d="M41 40q-10 38 22 52M49 24l9-9m-5 74 5 3" fill="none" stroke="#fff9d8" stroke-width="2"/>
 <path d="M103 46l2 4 4 1-4 1-2 5-1-5-4-1 4-1z" fill="#f2e6ff"/>`;
}

function novaDragonScene(paint){
 return `<circle cx="91" cy="48" r="47" fill="${paint('glow')}"/><circle cx="91" cy="48" r="32" fill="none" stroke="#dfc597" opacity=".5"/><path d="M91 5v12m0 62v12M48 48h12m62 0h12M61 18l9 9m43 43 9 9m0-61-9 9M70 70l-9 9" stroke="#d7bad4" opacity=".6"/>
 <path d="M79 65Q54 29 18 15l11 29-13 14q29-9 49 21z" fill="${paint('robe')}" stroke="#d7c2e8" stroke-width="1.5"/>
 <path d="M22 20l24 20-14 4m15-3 18 29-36-14" fill="none" stroke="#e5d3a9" stroke-width="1.5"/>
 <path d="M88 60Q96 22 142 7l-9 25 14 20q-26-6-44 24z" fill="${paint('robe')}" stroke="#e6d1e9" stroke-width="1.5"/>
 <path d="M137 13l-29 34 25-15m-25 15-6 21 35-17" fill="none" stroke="#e9d4aa" stroke-width="1.5"/>
 <path d="M20 91q-15 23 13 20 23-2 26-20-12 16-24 14-11-2-2-8 16-10 36-4 36 12 47-12 11-23-12-35-16-8-8-20l-10-2q-18 22 4 35 16 9 7 21-8 9-30 3-29-8-47 8z" fill="${paint('robe')}" stroke="#e4c9e7" stroke-width="1.8"/>
 <path d="M32 103q24-20 46-12 31 7 33-15 2-12-12-21-16-11-6-26" fill="none" stroke="#e5c78a" stroke-width="4"/>
 <path d="M89 23l12-11 15 6 12 1-5 10-15 3-7 9-13-10z" fill="${paint('gold')}" stroke="#fff0b9" stroke-width="1.5"/>
 <path d="M93 20l-5-13 14 10m8-2 5-12 3 15" fill="#dddbef" stroke="#f3dba9"/><path d="M106 22l9 1-6 5z" fill="#303358"/><path d="M117 30l9-4m-33 11-8 5m6 4-8 4m7 5-6 6" fill="none" stroke="#fff1bb" stroke-width="2"/>
 <path d="M86 73l-11-9-9 4m36 12 19 2 5-6m-6 6 7 4M73 63l-2-4m-3 8-4-3" fill="none" stroke="#d9c3dd" stroke-width="3"/>
 <path d="M130 23l5 5 17-2-6 6 12 5-23-2-7-6z" fill="#fff0b8"/><path d="M142 30l4 1m-5-17 2 2M15 77l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffedb1"/>
 <path d="M0 116l18-8 20 6 15-5 14 7m38 0 18-9 18 5 19-12v16z" fill="#202b4c"/>
 <!-- Translucent wing panels, plated belly and a luminous throat. -->
 <path d="M24 22l22 20 17 29-30-16 7-9zM136 15l-27 33-6 20 31-17-8-16z" fill="${paint('wing')}"/>
 <path d="M28 25l18 17 13 23-17-16zM133 20l-23 29-5 14 18-18z" fill="#c8c6f2" opacity=".4"/>
 <path d="M20 17q33 15 54 45m68-53q-35 12-49 45M24 22l22 20 17 29m73-56-27 33-6 20" fill="none" stroke="#f0ddff" stroke-width="2"/>
 <path d="M23 89q26-13 46-4 24 8 31-5 8-14-10-24-17-12-7-29" fill="none" stroke="#b8c8f7" stroke-width="2.5"/>
 <path d="M91 32l6 3m-7 3 6 3m-5 4 7 2m-4 5 7 1m-2 5 7 1m-1 5 6-1m-3 7 5-1m-5 7 4 2m-9 4 4 3m-11 0 1 4m-10-3v4m-10-5-1 4m-9-6-1 4" fill="none" stroke="#6d5682" stroke-width="1.5"/>
 <path d="M92 23l10-9 11 4-13 2-6 8z" fill="#fff5ca"/><path d="M102 30l18-3-12 5-7 9-7-7z" fill="#bb926c"/>
 <path d="M98 17l-8-9 3 10m20-2 3-11M87 73l-11-8-8 3" fill="none" stroke="#f5e4ff" stroke-width="2"/>
 <circle cx="111" cy="24" r="11" fill="${paint('glow')}"/><path d="M106 22l9 1-6 4z" fill="#faffdc"/>
 <circle cx="138" cy="30" r="22" fill="${paint('glow')}"/><path d="M128 28l13 2 10-1-7 4 11 3-19-3z" fill="#fffde4"/>
 <path d="M47 90l7-1m5 1 5 1m6-1 5 2m20-31 3 3" stroke="#e1dcff" stroke-width="1.5"/>`;
}
