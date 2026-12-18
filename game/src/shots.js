// shots.js — Game module.
import {createGame} from './state.js';
import {cardByName} from './cards.js';
function sceneCard(name,side,i){return {...cardByName(name),uid:side+'-scene-'+i};}
export function createScreenshotScene(mode){const s=createGame('normal',240122);s.phase=mode==='table'?'duel':mode==='title'?'title':'result';s.round=7;s.stats={damage:37,resonances:3,cards:14};
 if(mode==='title')return s;
 const p=s.players.player,e=s.players.ai;p.hp=18;p.shield=4;p.energy=4;p.maxEnergy=7;e.hp=12;e.shield=2;e.energy=0;e.maxEnergy=7;
 const board=(side,names)=>names.map((name,i)=>{let c=sceneCard(name,side,i);return {...c,health:c.hp,ready:true,attacked:false,ward:c.keywords.includes('Ward')};});
 p.board=board('player',['Thorn Dryad','Flame Duelist','Tide Squire']);e.board=board('ai',['Wave Knight','Cinder Imp','Moonlight Seer']);e.board[0].health=2;p.board[0].attacked=true;p.board[1].attacked=true;
 p.hand=['Cinder Imp','Spark Archer','Meteor Lantern','Wild Growth','Astral Aegis','Nova Dragon'].map((n,i)=>sceneCard(n,'player-hand',i));
 e.hand=['Cinder Imp','Flame Duelist','Deep Current','Bramble Cub','Star Pupil'].map((n,i)=>sceneCard(n,'ai-hand',i));
 p.suits={Ember:1,Tide:1,Thorn:0,Star:1};p.deck=p.deck.slice(0,11);e.deck=e.deck.slice(0,10);
 s.log=['Flame Duelist strikes Wave Knight for 3.','Thorn Dryad restores 2 health.','You play Cinder Imp · Rush.','Moonlight Seer gains 2 shield.','Ember is one card from resonance.','The Keeper gathers a second flame.'];
 if(mode==='victory'){s.winner='player';p.hp=18;e.hp=0;}if(mode==='defeat'){s.winner='ai';p.hp=0;e.hp=6;s.stats={damage:26,resonances:2,cards:12};}return s;}
export const SHOT_MODES=['table','title','victory','defeat'];
