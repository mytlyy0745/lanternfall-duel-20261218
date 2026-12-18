// A browser-API smoke harness, using only Node's standard library. This checks
// boot and input integration; it does not replace a real browser visual review.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const snapshots=[];
import {spawnSync} from 'node:child_process';
if(!process.argv.includes('--worker')){
 for(const mode of ['normal','title','table','victory','defeat']){
  const r=spawnSync(process.execPath,[import.meta.filename,'--worker',mode],{encoding:'utf8',timeout:10000});
  assert.equal(r.status,0,r.stderr||r.stdout);console.log(r.stdout.trim());
 }
}else{
 const mode=process.argv.at(-1),nodes=new Map(),listeners=new Map(),timers=new Map();let now=0,id=0,storageReads=0;
 class Element{
  constructor(name){this.name=name;this.dataset={};this.style={setProperty(){}};this.innerHTML='';this.textContent='';this.children=[];this.offsetWidth=1280;this.offsetHeight=720;this.events=new Map();this.classes=new Set();this.classList={add:(x)=>this.classes.add(x),remove:(x)=>this.classes.delete(x),contains:x=>this.classes.has(x)};}
  set innerHTML(v){this._html=v;if(v){const cls=nodes.get('stage')?.className||'';snapshots.push('<div id=stage class="'+cls+'"><div id="'+this.name+'" class="'+(this.className||'')+'">'+v+'</div></div>');}}get innerHTML(){return this._html;}
  addEventListener(t,f){this.events.set(t,f);}setAttribute(){}querySelector(){return null;}querySelectorAll(){return [];}append(n){this.children.push(n);}replaceChildren(){this.children=[];}remove(){}focus(){document.activeElement=this;}getBoundingClientRect(){return{left:0,top:0,width:1280,height:720};}
 }
 for(const id of ['stage','app','scenery','effects','toast','mute'])nodes.set(id,new Element(id));const body=new Element('body');
 globalThis.document={body,activeElement:body,getElementById:id=>nodes.get(id),createElement:t=>new Element(t),addEventListener:(t,f)=>listeners.set(t,f)};
 globalThis.window={addEventListener(){}};globalThis.innerWidth=1280;globalThis.innerHeight=720;globalThis.location={search:mode==='normal'?'':'?shot='+mode};
 globalThis.getComputedStyle=()=>({visibility:'visible',opacity:'1'});
 Object.defineProperty(globalThis,'localStorage',{get(){storageReads++;throw Error('Storage intentionally unavailable');}});
 globalThis.setTimeout=(fn,ms)=>{timers.set(++id,{fn,at:now+ms});return id;};globalThis.clearTimeout=id=>timers.delete(id);
 if(mode!=='normal'){Date.now=()=>{throw Error('Screenshot used wall time');};Math.random=()=>{throw Error('Screenshot used randomness');};}
 await import('../game/src/main.js');assert(!nodes.get('app').innerHTML.includes('NaN'));assert(window.lanternfall);
 function click(action,data={}){const b=new Element('button');b.dataset={action,...data};nodes.get('stage').events.get('click')({target:{closest:()=>b}});}
 async function tick(ms){now+=ms;for(let pass=0;pass<60;pass++){let ran=false;for(const [id,t]of [...timers])if(t.at<=now){timers.delete(id);t.fn();ran=true;}for(let i=0;i<20;i++)await Promise.resolve();if(!ran&&![...timers.values()].some(t=>t.at<=now))break;}}
 if(mode!=='normal'){assert.equal(storageReads,0,'Shot reads persistent storage');assert.equal(timers.size,0,'Shot starts timers');const before=nodes.get('app').innerHTML;click('begin');assert.equal(nodes.get('app').innerHTML,before);console.log('PASS '+mode+' boot · no time, random, storage, timers, NaN or interactive changes');}
 else{
  assert(nodes.get('app').innerHTML.includes('BEGIN DUEL'));click('gallery');click('cancel');click('difficulty',{value:'hard'});click('begin');assert.equal(window.lanternfall.state.phase,'mulligan');
  click('mulligan',{uid:window.lanternfall.state.players.player.hand[0].uid});click('confirm-mulligan');assert.equal(window.lanternfall.state.phase,'duel');assert.equal(window.lanternfall.state.players.player.hp,30);
  click('inspect',{uid:window.lanternfall.state.players.ai.hand[0].uid});click('cancel');click('card',{uid:window.lanternfall.state.players.player.hand[0].uid});click('cancel');click('chronicle-toggle');click('rules');const before=window.lanternfall.state.round;click('end-turn');assert.equal(window.lanternfall.state.round,before);click('close-rules');
  click('end-turn');assert.equal(window.lanternfall.state.active,'ai');const hand=window.lanternfall.state.players.ai.hand.length;click('end-turn');assert.equal(window.lanternfall.state.players.ai.hand.length,hand,'Double end turn draws twice');const aiHand=window.lanternfall.state.players.ai.hand.length;click('card',{uid:window.lanternfall.state.players.player.hand[0].uid});assert.equal(window.lanternfall.state.players.ai.hand.length,aiHand,'Input stays locked during opponent animation');window.dispatchEvent?.({type:'resize'});
  for(let i=0;i<60&&window.lanternfall.state.active!=='player';i++)await tick(420);assert.equal(window.lanternfall.state.active,'player','AI turn returns to player within 60 harness ticks');assert.equal(window.lanternfall.state.round,2);
  listeners.get('keydown')({key:'M',preventDefault(){}});listeners.get('keydown')({key:'Escape',preventDefault(){}});
  click('concede');assert.equal(window.lanternfall.state.phase,'result');assert(nodes.get('app').innerHTML.includes('DEFEAT'));click('restart');assert.equal(window.lanternfall.state.phase,'mulligan');assert.equal(window.lanternfall.state.players.player.hp,30);assert.equal(window.lanternfall.state.round,1);assert(!nodes.get('app').innerHTML.includes('NaN'));
  console.log('PASS normal boot · difficulty, mulligan, modal lock, AI turn, double-click lock, M/Esc, defeat, restart, unavailable storage');
 }
 writeFileSync(new URL('./capture-'+mode+'.json',import.meta.url),JSON.stringify(snapshots));
}
