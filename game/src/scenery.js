// scenery.js — Game module.
import {lanternSvg} from './art.js';

// Original festival architecture: repeated roof tiles, timber bays and shaded windows.
function festivalHouse(x,y,scale=1){
 const roof='<path d="M-14 45Q18 40 43 13L60 0 77 13Q102 40 134 45l-10 11H-4Z" fill="url(#festival-tiles)" stroke="#5d7f80" stroke-width="1.2"/><path d="M-14 45Q30 58 60 48q30 10 74-3M43 13l17 35 17-35" fill="none" stroke="#8c9b84" stroke-opacity=".42" stroke-width="2"/>';
 const windows=[16,51,86].map((wx,i)=>'<rect x="'+wx+'" y="65" width="19" height="26" rx="1" fill="url(#festival-window)" opacity="'+(i===1?'.86':'.6')+'"/><path d="M'+(wx+9.5)+' 65v26m-9.5-14h19" stroke="#493e31" stroke-width="2"/>').join('');
 return '<g transform="translate('+x+' '+y+') scale('+scale+')"><path d="M4 48h112v83H4Z" fill="#142e35" stroke="#496263"/><path d="M9 57h102M9 99h102M9 123h102M9 52v77m34-77v77m34-77v77m34-77v77" stroke="#725e46" stroke-opacity=".6" stroke-width="3"/>'+windows+roof+'<g transform="translate(22 -24) scale(.63)"><path d="M15 45h90v25H15Z" fill="#173740"/><path d="M37 48h12v15H37zm34 0h12v15H71Z" fill="#ce9d56" opacity=".55"/>'+roof+'</g></g>';
}

function festivalTown(){
 return '<svg class="festival-town" viewBox="0 0 1280 720" aria-hidden="true"><defs><pattern id="festival-tiles" width="14" height="9" patternUnits="userSpaceOnUse"><rect width="14" height="9" fill="#23434d"/><path d="M0 8h14M0 0q0 7 7 7t7-7M7 7v2" fill="none" stroke="#65838a" stroke-opacity=".48" stroke-width=".8"/></pattern><linearGradient id="festival-window" x2="0" y2="1"><stop stop-color="#e8b568"/><stop offset="1" stop-color="#9b602f"/></linearGradient></defs><g class="town-far">'+[[60,92,.8],[175,102,.66],[338,107,.56],[471,99,.6],[746,109,.58],[871,99,.68],[1004,92,.78],[1140,87,.86]].map(v=>festivalHouse(...v)).join('')+'</g><g class="town-near">'+[[-33,174,1.05],[-69,360,1.2],[1194,161,1.04],[1220,367,1.25]].map(v=>festivalHouse(...v)).join('')+'</g><path d="M0 614h79m1122 0h79M0 626h76m1127 0h77" stroke="#81908a" stroke-opacity=".32" stroke-width="3"/></svg>';
}

function festivalMoon(){
 const craters=[[35,40,11],[65,30,7],[72,68,15],[37,78,9],[103,50,8],[98,104,12],[58,111,5],[116,78,4]];
 return '<div class="moon"><svg class="festival-moon" viewBox="0 0 150 150" aria-hidden="true"><defs><clipPath id="festival-moon-disc"><circle cx="75" cy="75" r="73"/></clipPath><pattern id="festival-moon-grain" width="11" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".7" fill="#4c6568"/><path d="M6 6h2m1-5h1" stroke="#fff3ca" stroke-width=".7"/></pattern></defs><g clip-path="url(#festival-moon-disc)"><path d="M26 24q30-16 39 4T46 59q-23 13-27-2zm47 45q20-20 42-5t0 47q-26 20-44-3z" fill="#82958d" opacity=".24"/>'+craters.map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#778e8b" fill-opacity=".16" stroke="#f8e7bd" stroke-opacity=".3" stroke-width="1.5"/><path d="M'+(x-r*.7)+' '+(y+r*.4)+'q'+(r*.7)+' '+(r*.6)+' '+(r*1.4)+' 0" fill="none" stroke="#5a777d" stroke-opacity=".3"/>').join('')+'<circle cx="75" cy="75" r="73" fill="url(#festival-moon-grain)" opacity=".5"/></g></svg></div>';
}

function driftingLanterns(){
 // Fixed positions and phases keep all four capture modes deterministic.
 return '<svg class="sky-lanterns" viewBox="0 0 1280 720" aria-hidden="true">'+[[451,88,.48],[806,85,.5],[955,102,.65],[18,306,.6],[1250,177,.6],[14,501,.45],[1251,487,.5]].map(([x,y,scale],i)=>'<g transform="translate('+x+' '+y+') scale('+scale+')"><g class="sky-lantern-drift" style="--delay:'+(-i*1.7)+'s"><path d="M0 2Q10-3 20 2l-3 27H3Z" fill="#c68a48" stroke="#d9af70"/><path d="M4 4h12l-2 20H6Z" fill="#e9be78"/><path d="M10 3v24M3 29h14" stroke="#8e5936"/><ellipse cx="10" cy="26" rx="4" ry="2" fill="#f1d49a"/></g></g>').join('')+'</svg>';
}

function festivalRiver(){
 const lanterns=[42,158,291,462,790,982,1132,1234].map((x,i)=>{
  const y=10+(i%3)*5;
  const reflection=Array.from({length:7},(_,j)=>{const width=8+j*3,dx=((j+i)%3-1)*3;return '<path d="M'+(x+dx-width/2)+' '+(y+21+j*5)+'h'+width+'" opacity="'+(.5-j*.06)+'"/>';}).join('');
  return '<g class="river-lantern"><ellipse cx="'+x+'" cy="'+(y+15)+'" rx="24" ry="5" fill="#c78d4222"/><path d="M'+(x-12)+' '+(y+11)+'q12 6 24 0l-5 6h-14Z" fill="#976e48"/><path d="M'+(x-6)+' '+y+'h12l-1 12H'+(x-5)+'Z" fill="#ca9551" stroke="#ddae68"/><path d="M'+x+' '+(y+2)+'v8" stroke="#ead29b" stroke-width="2"/><g stroke="#d8a75f" stroke-width="2" stroke-linecap="round">'+reflection+'</g></g>';
 }).join('');
 return '<div class="water"><i></i><i></i><i></i><i></i><svg class="festival-river" viewBox="0 0 1280 84" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5q100 8 203 0t217 1 219-1 219 1 211-1 211 0" fill="none" stroke="#6da7ac" stroke-opacity=".3"/>'+lanterns+'</svg></div>';
}

function festivalStrings(duel){
 const paths=duel?'M-20 105Q120 178 300 104M980 104Q1155 177 1300 91M-8 245Q32 385 7 554M1288 245Q1248 385 1273 554':'M-30 20Q300 190 640 36Q960 160 1310 18M-20 3Q330 110 650 8Q960 110 1310 2';
 return '<svg class="lantern-strings '+(duel?'festival-strings':'')+'" viewBox="0 0 1280 '+(duel?'720':'180')+'" aria-hidden="true"><path d="'+paths+'"/></svg>';
}

function hangingLanterns(duel,defeat){
 const positions=duel?[[278,88,30],[1002,90,30],[2,145,38],[1239,281,38],[0,457,36],[1243,459,36]]:Array.from({length:9},(_,i)=>[i*147+15,i%2?27:2,70]);
 return positions.map(([x,y,w],i)=>'<div class="hanging-lantern lamp-'+i+'" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+(w*1.66)+'px;--delay:'+(-i*.43)+'s">'+lanternSvg('#d8a459',defeat&&i%3!==0)+'</div>').join('');
}

export function renderScenery(stage,mode='duel',shot=false){
 const defeat=mode==='defeat',duel=mode==='duel';stage.className=mode+(shot?' shot':'');
 document.getElementById('scenery').innerHTML='<div class="night-sky"></div>'+festivalMoon()+'<div class="mountains mountains-far"></div><div class="mountains"></div>'+festivalTown()+driftingLanterns()+festivalStrings(duel)+hangingLanterns(duel,defeat)+'<div class="table-rim"><div class="table-felt"></div><div class="table-inlay"></div><div class="table-corners"><i></i><i></i><i></i><i></i></div><div class="table-emblem"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="39"/><circle cx="60" cy="60" r="31"/><path d="M60 30 66 51 88 60 66 66 60 90 54 66 32 60 54 51Z"/><path d="M60 41v38M41 60h38"/></svg></div></div><div class="edge-lantern left">'+lanternSvg('#f0a64d',defeat)+'</div><div class="edge-lantern right">'+lanternSvg('#f0a64d',defeat)+'</div>'+festivalRiver()+'<div class="embers">'+Array.from({length:defeat?16:25},(_,i)=>'<i style="left:'+((i*137+83)%1280)+'px;top:'+((i*83+91)%650)+'px;--delay:'+(-i*.61)+'s;--duration:'+(7+i%5)+'s"></i>').join('')+'</div><div class="vignette"></div>';
}
