// ai.js — Game module.
import {playCard,attack,legalAttackTargets,targetNeed,other,randomStep} from './state.js';
import {has} from './cards.js';
export function enumerateActions(s,side=s.active){
 if(s.phase!=='duel')return[];const p=s.players[side],enemy=other(side),out=[];
 for(const c of p.hand){if(c.cost>p.energy||(c.type==='creature'&&p.board.length>=4))continue;const need=targetNeed(c),targets=need==='ally'?p.board.map(t=>({side,uid:t.uid})):need==='enemy'?[...s.players[enemy].board.map(t=>({side:enemy,uid:t.uid})),{side:enemy,hero:true}]:[null];for(const target of targets)out.push({type:'play',uid:c.uid,target,suit:c.suit,cost:c.cost});}
 for(const c of p.board)if(c.ready&&!c.attacked)for(const target of legalAttackTargets(s,side))out.push({type:'attack',uid:c.uid,target});return out;
}
export function performAction(s,side,a){return a.type==='play'?playCard(s,side,a.uid,a.target):attack(s,side,a.uid,a.target);}
function boardValue(c){return c.atk*1.45+Math.min(c.health,8)*.8+(has(c,'Guard')?1.2:0)+(has(c,'Drain')?1.7:0)+(c.ward?1.2:0)+(c.ready&&!c.attacked?c.atk*.3:0);}
export function evaluatePosition(s,side){if(s.winner)return s.winner===side?100000:s.winner==='draw'?0:-100000;const p=s.players[side],e=s.players[other(side)];const pressure=Math.min(2.1,1.3+s.round*.04);const incoming=e.board.reduce((v,c)=>v+c.atk,0),guards=p.board.filter(c=>has(c,'Guard')).reduce((v,c)=>v+c.health,0),danger=Math.max(0,incoming-guards-(p.hp+p.shield))*3;return p.hp*1.15-e.hp*pressure-danger+(p.shield-e.shield)*.55+p.board.reduce((v,c)=>v+boardValue(c),0)-e.board.reduce((v,c)=>v+boardValue(c),0)+p.hand.length*.65+p.energy*.12;}
export function findLethalLine(s,side,depth=2){
 const enemy=s.players[other(side)],p=s.players[side];
 if(enemy.hp+enemy.shield>10+p.board.filter(c=>c.ready&&!c.attacked).reduce((v,c)=>v+c.atk,0))return null;
 let budget=130;
 function search(position,left){if(position.winner===side)return [];if(!left||position.winner||budget<=0)return null;
  const actions=enumerateActions(position,side).filter(a=>a.type==='attack'||a.suit==='Ember'||position.players[side].hand.find(c=>c.uid===a.uid)?.keywords.includes('Rush')).sort((a,b)=>Number(Boolean(b.target?.hero))-Number(Boolean(a.target?.hero))).slice(0,20);
  for(const action of actions){if(--budget<0)break;const next=structuredClone(position);performAction(next,side,action);const rest=search(next,left-1);if(rest)return[action,...rest];}return null;
 }return search(s,depth);
}
export function chooseAction(s,side=s.active){
 if(s.difficulty!=='easy'){const lethal=findLethalLine(s,side,s.difficulty==='hard'?3:2);if(lethal?.length)return lethal[0];}
 const actions=enumerateActions(s,side);if(!actions.length)return null;const base=evaluatePosition(s,side),difficulty=s.difficulty;
 let ranked=actions.map(a=>{const next=structuredClone(s);performAction(next,side,a);let score=evaluatePosition(next,side)-base;const p=s.players[side],c=p.hand.find(c=>c.uid===a.uid);if(a.type==='play'&&difficulty!=='easy'&&c){if(!p.resonated&&p.suits[c.suit]===1)score+=2;if(c.name==='Meteor Lantern'&&!a.target.hero){const t=s.players[other(side)].board.find(t=>t.uid===a.target.uid);if(t?.cost<3&&!t.ward)score-=2;}if(!p.resonated&&p.hand.some(x=>x.uid!==c.uid&&x.suit===c.suit&&x.cost<=p.energy-c.cost))score+=1.8;}return{a,next,score};}).sort((a,b)=>b.score-a.score);
 if(difficulty==='hard'){for(const entry of ranked.slice(0,7)){let future=0;for(const second of enumerateActions(entry.next,side).slice(0,36)){const next=structuredClone(entry.next);performAction(next,side,second);future=Math.max(future,evaluatePosition(next,side)-evaluatePosition(entry.next,side));}entry.score+=future*.82;}ranked.sort((a,b)=>b.score-a.score);}
 if(difficulty==='easy'&&randomStep(s)<.25)return ranked[Math.floor(randomStep(s)*Math.min(3,ranked.length))].a;return ranked[0].score>-.5?ranked[0].a:(ranked.find(entry=>entry.a.type==='attack')?.a??null);
}
export function opponentIntent(s){const p=s.players.ai,budget=Math.min(8,s.round+3),cards=p.hand.filter(c=>c.cost<=budget),attacks=p.board.reduce((n,c)=>n+c.atk,0),guard=s.players.player.board.filter(c=>has(c,'Guard')).reduce((n,c)=>n+c.health,0),incoming=Math.max(0,attacks-guard),lethal=incoming>=s.players.player.hp+s.players.player.shield;const plays=cards.slice().sort((a,b)=>b.cost-a.cost).slice(0,2).map(c=>c.name);return {plays:plays.length?plays.join(' + '):'No affordable play',attacks,incoming,lethal};}
