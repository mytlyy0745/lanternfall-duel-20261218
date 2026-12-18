// ai.js — Game module.
import {playCard,attack,legalAttackTargets,targetNeed,other,randomStep} from './state.js';
import {has} from './cards.js';
export {opponentIntent} from './ai-intent.js';

// Action generation for the Keeper.
export function enumerateActions(s,side=s.active){
 if(s.phase!=='duel')return[];
 const p=s.players[side],enemy=other(side),out=[];
 for(const c of p.hand){
  if(c.cost>p.energy||(c.type==='creature'&&p.board.length>=4))continue;
  const need=targetNeed(c);
  const targets=need==='ally'
   ?p.board.map(t=>({side,uid:t.uid}))
   :need==='enemy'
    ?[...s.players[enemy].board.map(t=>({side:enemy,uid:t.uid})),{side:enemy,hero:true}]
    :[null];
  for(const target of targets)out.push({type:'play',uid:c.uid,target,suit:c.suit,cost:c.cost});
 }
 for(const c of p.board)if(c.ready&&!c.attacked)
  for(const target of legalAttackTargets(s,side))out.push({type:'attack',uid:c.uid,target});
 return out;
}

export function performAction(s,side,a){return a.type==='play'?playCard(s,side,a.uid,a.target):attack(s,side,a.uid,a.target);}

function boardValue(c){return c.atk*1.45+Math.min(c.health,8)*.8+(has(c,'Guard')?1.2:0)+(has(c,'Drain')?1.7:0)+(c.ward?1.2:0)+(c.ready&&!c.attacked?c.atk*.3:0);}
function threatValue(c){return c.atk*1.5+Math.min(c.health,8)*.7+c.cost*.35+(has(c,'Guard')?2.2:0)+(has(c,'Drain')?1.8:0)+(has(c,'Ward')?1:0);}
function resonanceValue(suit){return suit==='Ember'?2.4:suit==='Tide'?1.3:suit==='Thorn'?2.1:1.8;}
function faceThreat(s,defender){
 const attackers=s.players[other(defender)].board.filter(c=>c.ready&&!c.attacked).slice().sort((a,b)=>a.atk-b.atk);
 let guards=s.players[defender].board.filter(c=>has(c,'Guard')).reduce((sum,c)=>sum+c.health,0),damage=0;
 for(const c of attackers){if(guards>0)guards=Math.max(0,guards-c.atk);else damage+=c.atk;}
 return damage;
}
function actionCard(s,side,a){return a.type==='play'?s.players[side].hand.find(c=>c.uid===a.uid):s.players[side].board.find(c=>c.uid===a.uid);}

// Board evaluation and tactical scoring.
export function evaluatePosition(s,side){
 if(s.winner)return s.winner===side?100000:s.winner==='draw'?0:-100000;
 const p=s.players[side],e=s.players[other(side)],pressure=Math.min(2.1,1.3+s.round*.04);
 const incoming=e.board.reduce((v,c)=>v+c.atk,0),guards=p.board.filter(c=>has(c,'Guard')).reduce((v,c)=>v+c.health,0),danger=Math.max(0,incoming-guards-(p.hp+p.shield))*3;
 return p.hp*1.15-e.hp*pressure-danger+(p.shield-e.shield)*.55+p.board.reduce((v,c)=>v+boardValue(c),0)-e.board.reduce((v,c)=>v+boardValue(c),0)+p.hand.length*.65+p.energy*.12;
}

function tradeScore(s,side,a,next){
 const attacker=s.players[side].board.find(c=>c.uid===a.uid),targetRef=a.target;
 if(!attacker)return 0;
 if(targetRef?.hero){
  if(next.winner===side)return 100000;
  const enemy=s.players[other(side)];
  const boardThreat=enemy.board.reduce((sum,c)=>sum+threatValue(c),0);
  return attacker.atk*.28-Math.min(2.8,boardThreat*.08);
 }
 const enemy=other(side),before=s.players[enemy].board.find(c=>c.uid===targetRef?.uid),after=next.players[enemy].board.find(c=>c.uid===targetRef?.uid),survivor=next.players[side].board.find(c=>c.uid===attacker.uid);
 if(!before)return 0;
 let score=0;
 if(!after){score+=threatValue(before)*1.18;if(survivor)score+=1.8;}
 else if(!survivor)score-=3.5+threatValue(before)*.38;
 else score-=Math.max(0,before.atk-attacker.health)*.55;
 return score;
}

function removalScore(s,side,a){
 const c=actionCard(s,side,a);if(!c||c.name!=='Meteor Lantern')return 0;
 const enemy=other(side),target=a.target;
 if(target?.hero){
  const e=s.players[enemy],effective=e.hp+e.shield;
  return effective<=3?80:-4.5;
 }
 const t=s.players[enemy].board.find(x=>x.uid===target?.uid);if(!t)return-4;
 if(t.ward)return-5.5;
 const threat=threatValue(t),big=t.cost>=4||t.atk>=4||t.health>=5||has(t,'Guard')||has(t,'Drain');
 return (big?4.5: -4.8)+threat*.32;
}

function resonancePlanScore(s,side,a,next){
 const c=actionCard(s,side,a),p=s.players[side];
 if(!c||a.type!=='play'||p.resonated)return 0;
 if(p.suits[c.suit]===1&&next.players[side].resonated)return 4.5+resonanceValue(c.suit);
 if(p.suits[c.suit]!==0)return 0;
 const partners=enumerateActions(next,side).filter(x=>x.type==='play'&&x.suit===c.suit&&x.uid!==c.uid);
 if(!partners.length)return 0;
 let best=-Infinity;
 for(const partner of partners.slice(0,8)){
  const after=structuredClone(next);performAction(after,side,partner);
  const value=evaluatePosition(after,side)-evaluatePosition(s,side);
  best=Math.max(best,value);
 }
 return 4+resonanceValue(c.suit)+Math.max(-1,Math.min(2.5,best*.22));
}

function scoreAction(s,side,a,base){
 const next=structuredClone(s);performAction(next,side,a);
 let score=evaluatePosition(next,side)-base;
 if(a.type==='attack')score+=tradeScore(s,side,a,next);
 else{
  score+=removalScore(s,side,a);
  score+=resonancePlanScore(s,side,a,next);
  const threatened=faceThreat(s,side),afterThreat=faceThreat(next,side),vitals=s.players[side].hp+s.players[side].shield;
  if(threatened>=vitals){
   if(afterThreat<threatened)score+=Math.min(22,(threatened-afterThreat)*2.4)+(afterThreat<vitals?14:0);
   else if(c.name==='Astral Aegis'&&next.players[side].hp+next.players[side].shield>vitals)score+=12;
  }
  // Clear a Guard before spending ready attacks when removal opens meaningful face damage.
  if(a.target&&!a.target.hero&&s.players[side].board.some(x=>x.ready&&!x.attacked)){
   const target=s.players[other(side)].board.find(x=>x.uid===a.target.uid);
   if(target&&has(target,'Guard')&&!next.players[other(side)].board.some(x=>has(x,'Guard')))
    score+=Math.min(5,s.players[side].board.filter(x=>x.ready&&!x.attacked).reduce((sum,x)=>sum+x.atk,0)*.65);
  }
  const c=actionCard(s,side,a);
  if(c?.type==='creature'&&has(c,'Rush'))score+=.7;
  // Balance pass: give situational utility cards enough weight to compete.
  if(c?.name==='Deep Current'&&s.players[side].hp<29)score+=1.35;
  if(c?.name==='Astral Aegis'&&s.players[side].shield<4)score+=.9;
  if(c?.name==='Elder Treant'&&s.players[side].energy>=6)score+=.65;
 }
 return {a,next,score};
}

function lethalActionPriority(s,side,a){
 const c=actionCard(s,side,a),enemy=s.players[other(side)];
 if(a.type==='attack')return a.target?.hero?900+(c?.atk||0):120+(c?.atk||0);
 if(!c)return 0;
 let score=100;
 if(a.target?.hero)score+=c.name==='Meteor Lantern'?800:c.text.startsWith('Spark')?700:0;
 if(has(c,'Rush'))score+=500;
 if(c.text.startsWith('Spark'))score+=650;
 if(c.name==='Meteor Lantern'&&a.target&&!a.target.hero){const t=enemy.board.find(x=>x.uid===a.target.uid);score+=t?threatValue(t)*8:0;}
 if(c.suit==='Ember'&&s.players[side].suits.Ember===1)score+=300;
 return score;
}

function lethalActions(s,side){
 return enumerateActions(s,side)
  .filter(a=>{
   if(a.type==='attack')return true;
   const c=actionCard(s,side,a);return Boolean(c&&(has(c,'Rush')||c.text.startsWith('Spark')||c.name==='Meteor Lantern'||(c.suit==='Ember'&&s.players[side].suits.Ember===1)));
  })
  .sort((a,b)=>lethalActionPriority(s,side,b)-lethalActionPriority(s,side,a));
}

// Bounded lethal search.
export function findLethalLine(s,side,depth=3){
 if(s.phase!=='duel'||s.winner)return null;
 let budget=420;
 function search(position,left){
  if(position.winner===side)return[];
  if(!left||budget<=0)return null;
  const actions=lethalActions(position,side).slice(0,34);
  for(const action of actions){
   if(--budget<0)break;
   const next=structuredClone(position),result=performAction(next,side,action);
   if(!result?.ok)continue;
   const rest=search(next,left-1);
   if(rest)return[action,...rest];
  }
  return null;
 }
 return search(s,depth);
}

// Difficulty aware action selection.
export function chooseAction(s,side=s.active){
 if(s.difficulty!=='easy'){
  const lethal=findLethalLine(s,side,s.difficulty==='hard'?4:3);
  if(lethal?.length)return lethal[0];
 }
 const actions=enumerateActions(s,side);if(!actions.length)return null;
 const base=evaluatePosition(s,side),difficulty=s.difficulty;
 let ranked=actions.map(a=>scoreAction(s,side,a,base)).sort((a,b)=>b.score-a.score);
 if(difficulty==='hard'){
  for(const entry of ranked.slice(0,9)){
   let future=-Infinity;
   for(const second of enumerateActions(entry.next,side).slice(0,32)){
    const next=structuredClone(entry.next);performAction(next,side,second);
    future=Math.max(future,evaluatePosition(next,side)-evaluatePosition(entry.next,side));
   }
   if(future>-Infinity)entry.score+=future*.72;
  }
  ranked.sort((a,b)=>b.score-a.score);
 }
 if(difficulty==='easy'&&randomStep(s)<.25)return ranked[Math.floor(randomStep(s)*Math.min(3,ranked.length))].a;
 if(difficulty!=='easy'&&ranked[0].score>-.5){
  const margin=difficulty==='hard'?.4:.9,near=ranked.filter(entry=>ranked[0].score-entry.score<=margin);
  return near[Math.floor(randomStep(s)*near.length)].a;
 }
 return ranked[0].score>-.5?ranked[0].a:(ranked.find(entry=>entry.a.type==='attack')?.a??null);
}

