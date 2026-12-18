// main.js — Game module.
import {createGame,mulligan,playCard,attack,endTurn,concede,targetNeed,legalAttackTargets,getEntity} from './state.js';
import {SUITS} from './cards.js';
import {chooseAction,performAction} from './ai.js';
import {renderGame,selectedTooltip} from './render.js';
import {keywordHelp} from './cards-view.js';
import {renderScenery} from './scenery.js';
import {createAudio} from './audio.js';
import {createEffects} from './fx.js';
import {bindInput} from './input.js';
import {createScreenshotScene,SHOT_MODES} from './shots.js';
const stage=document.getElementById('stage'),app=document.getElementById('app');
const query=new URLSearchParams(location.search).get('shot'),shot=SHOT_MODES.includes(query)?query:null;
let state=shot?createScreenshotScene(shot):createGame(),generation=0,aborter=new AbortController(),scene=null;
let seenTutorial=false,difficulty='normal'; const session={wins:0,losses:0};try{if(!shot){seenTutorial=localStorage.getItem('lanternfall-tutorial')==='done';const saved=localStorage.getItem('lanternfall-difficulty');difficulty=['easy','normal','hard'].includes(saved)?saved:'normal';}}catch{}
const ui={session,screen:!shot||shot==='title'?'title':'duel',difficulty,mulligan:[],selected:shot==='table'?{type:'card',uid:state.players.player.hand[2].uid}:null,targets:[],locked:false,rules:false,gallery:false,gallerySuit:'All',tutorial:!seenTutorial&&!shot,tutorialStep:0,inspect:null,shot};
const audio=createAudio(Boolean(shot)),fx=createEffects(stage,audio,Boolean(shot));
function fitStage(){stage.style.transform='translate(-50%,-50%) scale('+Math.min(innerWidth/1280,innerHeight/720)+')';}
window.addEventListener('resize',fitStage);fitStage();
function updateTargets(){ui.targets=[];if(!ui.selected)return;const p=state.players.player;if(ui.selected.type==='attacker')ui.targets=legalAttackTargets(state,'player');else{const c=p.hand.find(c=>c.uid===ui.selected.uid);if(!c)return;const need=targetNeed(c);if(need==='ally')ui.targets=p.board.map(c=>({side:'player',uid:c.uid}));if(need==='enemy')ui.targets=[...state.players.ai.board.map(c=>({side:'ai',uid:c.uid})),{side:'ai',hero:true}];}}
function paint(){ const p=state.players.player; ui.noPlays=state.active!=='player'||state.phase!=='duel'||(!p.hand.some(c=>c.cost<=p.energy)||!p.board.some(c=>c.ready&&!c.attacked));
 ui.newCards=new Set(state.events.filter(e=>e.type==='draw'||e.type==='play').map(e=>e.uid));
 updateTargets();const mode=ui.screen==='title'?'title':state.phase==='result'?(state.winner==='player'?'victory':'defeat'):'duel';if(scene!==mode){scene=mode;if(mode==='victory')session.wins++;if(mode==='defeat')session.losses++;renderScenery(stage,mode,Boolean(shot));audio.setScene(mode);}
 const focused=document.activeElement,focusData=focused?.dataset?.action?{...focused.dataset}:null;
 renderGame(app,state,ui);document.getElementById('mute').textContent=audio.muted?'♫ SOUND OFF':'♫ SOUND ON';document.getElementById('mute').setAttribute('aria-label',audio.muted?'Unmute sound (M)':'Mute sound (M)');
 if(focusData){const node=[...app.querySelectorAll('[data-action]')].find(n=>n.dataset.action===focusData.action&&n.dataset.uid===focusData.uid&&n.dataset.value===focusData.value&&n.dataset.side===focusData.side);node?.focus({preventScroll:true});}
 if(!shot){const events=state.events.splice(0);events.filter(e=>e.type==='resonance'&&e.side==='ai').forEach(()=>fx.notify('Keeper: resonance answers me.'));events.filter(e=>e.type==='finish').forEach(e=>fx.notify(e.winner==='ai'?'Keeper: your flame gutters.':'Keeper: the dawn chose you.'));for(const e of events){if(e.type==='draw'&&e.side==='player')audio.play('slide');if(e.type==='play'&&state.players[e.side]?.board.some(c=>c.uid===e.uid))audio.play('land');if(e.type==='turn')audio.play('turn');}fx.consume(events);}else state.events=[];
}
function wait(ms,signal=aborter.signal){return new Promise(resolve=>{if(signal.aborted){resolve(false);return;}const timer=setTimeout(()=>{signal.removeEventListener('abort',cancel);resolve(true);},ms);function cancel(){clearTimeout(timer);resolve(false);}signal.addEventListener('abort',cancel,{once:true});});}
function resetGame(toTitle=false){aborter.abort();aborter=new AbortController();generation++;ui.locked=false;ui.selected=null;ui.targets=[];ui.mulligan=[];ui.inspect=null;ui.rules=false;fx.clear();state=createGame(ui.difficulty,shot?9137:(Date.now()>>>0));try{localStorage.setItem('lanternfall-difficulty',ui.difficulty);}catch{}ui.screen=toTitle?'title':'duel';paint();}
async function runOpponent(){const current=generation,delay={easy:900,normal:680,hard:420}[state.difficulty]||680;for(let step=0;step<7;step++){if(!await wait(delay)||current!==generation||state.winner)return;const a=chooseAction(state,'ai');if(!a)break;fx.remember();performAction(state,'ai',a);paint();if(state.winner){ui.locked=false;paint();return;}}if(current!==generation||state.winner)return;endTurn(state);ui.locked=false;paint();}
async function resolvePlayer(result,anchor=null,duration=410){if(!result.ok){fx.notify(result.error,true,anchor);return;}ui.selected=null;ui.inspect=null;ui.locked=true;paint();const current=generation,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(await wait(reduced?55:duration)&&current===generation){ui.locked=false;paint();}}
function targetSelection(ref,anchor=null){if(!ui.selected)return;const selected=ui.selected;fx.remember();const result=selected.type==='card'?playCard(state,'player',selected.uid,ref):attack(state,'player',selected.uid,ref);resolvePlayer(result,anchor,selected.type==='attacker'?510:410);}
function playSelected(anchor=null){if(ui.selected?.type!=='card')return;fx.remember();resolvePlayer(playCard(state,'player',ui.selected.uid),anchor,410);}
async function dispatch(action,data={},element=null){
 if(shot)return;
 if(action==='mute'){audio.toggle();paint();return;}audio.unlock();
 if(action==='tooltip'){const c=selectedTooltip(state,data.uid);if(!c||ui.inspect)return;stage.querySelector('.card-tooltip')?.remove();const r=element.getBoundingClientRect(),b=stage.getBoundingClientRect(),scale=b.width/1280,t=document.createElement('div');t.className='card-tooltip';t.innerHTML='<b>'+c.name+'</b>'+c.cost+' energy · '+c.suit+'<p><em>“'+c.flavour+'”</em></p><p>'+c.text+'</p>'+keywordHelp(c);t.style.left=Math.min(1020,Math.max(20,(r.left-b.left)/scale))+'px';t.style.top=Math.max(150,(r.top-b.top)/scale-130)+'px';stage.append(t);return;}
 if(action==='cancel'){ui.selected=null;ui.inspect=null;ui.rules=false;ui.gallery=false;paint();return;} if(action==='gallery'){ui.gallery=true;paint();return;} if(action==='gallery-suit'){ui.gallerySuit=data.value;paint();return;}
 if(action==='rules'){ui.rules=true;paint();return;}if(action==='chronicle-toggle'){ui.chronicleExpanded=!ui.chronicleExpanded;paint();return;}if(action==='close-rules'){ui.rules=false;paint();return;}
 if(action==='tutorial-next'||action==='tutorial-skip'){if(action==='tutorial-skip'||ui.tutorialStep>=2){ui.tutorial=false;try{localStorage.setItem('lanternfall-tutorial','done');}catch{}}else ui.tutorialStep++;paint();return;}
 if(action==='resonance-help'){fx.notify(data.value+': '+SUITS[data.value].effect+'. Trigger with your second matching suit this turn.');return;}
 if(action==='difficulty'){ui.difficulty=data.value;try{localStorage.setItem('lanternfall-difficulty',ui.difficulty);}catch{}audio.play('button');paint();return;}
 if(action==='begin'||action==='restart'){audio.play('button');resetGame(false);return;}
 if(action==='title'){resetGame(true);return;}
 if(ui.rules&&action!=='close-rules')return;
 if(action==='mulligan'){if(state.phase!=='mulligan')return;const i=ui.mulligan.indexOf(data.uid);if(i>=0)ui.mulligan.splice(i,1);else if(ui.mulligan.length<2)ui.mulligan.push(data.uid);else fx.notify('Choose at most two cards to exchange.',true);audio.play('button');paint();return;}
 if(action==='confirm-mulligan'){mulligan(state,ui.mulligan);ui.mulligan=[];paint();return;}
 if(ui.locked||state.active!=='player'){fx.notify('The Keeper is taking a turn. Wait for your lantern.',true);return;}
 if(state.phase!=='duel')return;
 if(action==='end-turn'){ui.locked=true;ui.selected=null;ui.inspect=null;endTurn(state);paint();runOpponent();return;}
 if(['card','play-selected','creature','hero','inspect'].includes(action)&&ui.locked)return;
 fx.remember();
 if(action==='concede'){concede(state);ui.selected=null;paint();return;}
 if(action==='card'){const c=state.players.player.hand.find(c=>c.uid===data.uid);if(!c)return;if(ui.selected?.uid===data.uid&&!targetNeed(c)){playSelected(element);return;}ui.inspect=null;ui.selected={type:'card',uid:data.uid};audio.play('button');paint();if(c.cost>state.players.player.energy)fx.notify('Not enough energy. You need '+c.cost+' energy.',true,element);return;}
 if(action==='play-selected'){playSelected(element);return;}
 if(action==='creature'){if(ui.selected?.type==='card'||(ui.selected?.type==='attacker'&&data.side==='ai')){targetSelection({side:data.side,uid:data.uid},element);return;}if(data.side==='player'){const c=state.players.player.board.find(c=>c.uid===data.uid);if(!c?.ready||c.attacked){fx.notify(c?.attacked?'This creature already attacked.':'Summoning: this creature can attack next turn.',true,element);return;}ui.selected={type:'attacker',uid:data.uid};paint();}else{ui.inspect=data.uid;paint();}return;}
 if(action==='hero'){if(ui.selected)targetSelection({side:data.side,hero:true},element);return;}
 if(action==='inspect'){ui.inspect=data.uid;ui.selected=null;paint();}
}
bindInput(stage,dispatch,()=>({screen:ui.screen,phase:state.phase,shot,modal:ui.rules}));paint();
// A small, read-only bridge makes the live state inspectable without altering the rules.
Object.defineProperty(window,'lanternfall',{value:{get state(){return structuredClone(state);},get screenshot(){return shot;}}});
