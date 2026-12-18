import assert from 'node:assert/strict';
import {POOL,createDeck,cardByName} from '../src/cards.js';
import {createGame,mulligan,startTurn,endTurn,playCard,attack,drawCard,damageHero,checkWinner,legalAttackTargets,validatePlay} from '../src/state.js';
import {chooseAction,performAction,enumerateActions} from '../src/ai.js';
import {createScreenshotScene,SHOT_MODES} from '../src/shots.js';
import {renderGame} from '../src/render.js';
let checks=0;const test=(name,fn)=>{fn();checks++;console.log('PASS '+name);};
function duel(){let s=createGame('normal',19);mulligan(s);s.events=[];return s;}
let counter=0;function card(name){return {...cardByName(name),uid:'test-'+(++counter)};}
function unit(name,extra={}){const c=card(name);return {...c,health:c.hp,ready:true,attacked:false,ward:c.keywords.includes('Ward'),...extra};}
function empty(s){for(const p of Object.values(s.players)){p.board=[];p.hand=[];p.shield=0;p.energy=30;}return s;}
test('exact 24-card deck, six one-cost and 30 starting life',()=>{assert.equal(createDeck('p').length,24);assert.equal(createDeck('p').filter(c=>c.cost===1).length,6);const s=createGame();assert.equal(s.players.player.hp,30);assert.equal(s.players.ai.hp,30);assert.equal(s.players.ai.shield,3);assert.equal(s.players.player.hand.length,5);assert.equal(s.players.player.deck.length,19);assert.equal(createGame('easy').players.ai.shield,0);});
test('mulligan exchanges at most 2 without redrawing the replacements',()=>{const s=createGame(),ids=s.players.player.hand.slice(0,3).map(c=>c.uid);mulligan(s,ids);assert.equal(s.players.player.hand.length,5);assert(!s.players.player.hand.some(c=>ids.slice(0,2).includes(c.uid)));assert(s.players.player.hand.some(c=>c.uid===ids[2]));assert.equal(s.players.player.energy,3);assert.equal(s.players.player.deck.length,19);assert.equal(mulligan(s,ids),false);});
test('energy 3 to 8, first player draw skipped, next turn draws',()=>{const s=duel();assert.equal(s.players.player.hand.length,5);endTurn(s);assert.equal(s.players.ai.energy,3);assert.equal(s.players.ai.hand.length,6);endTurn(s);assert.equal(s.players.player.energy,4);assert.equal(s.players.player.hand.length,6);for(let i=0;i<14&&!s.winner;i++)endTurn(s);assert.equal(s.players.player.maxEnergy,8);});
test('costs, full board, missing target and illegal side are atomic',()=>{const s=empty(duel()),p=s.players.player;let c=card('Nova Dragon');p.hand=[c];p.energy=1;assert(!playCard(s,'player',c.uid).ok);assert.equal(p.energy,1);p.energy=30;p.board=Array.from({length:4},()=>unit('Cinder Imp'));assert(!playCard(s,'player',c.uid).ok);p.hand=[card('Meteor Lantern')];c=p.hand[0];assert(!playCard(s,'player',c.uid).ok);assert(!playCard(s,'player',c.uid,{side:'player',hero:true}).ok);assert.equal(p.energy,30);});
test('Rush is ready, ordinary creatures wait, attacks only once',()=>{const s=empty(duel()),p=s.players.player;const a=card('Cinder Imp'),b=card('Bramble Cub');p.hand=[a,b];playCard(s,'player',a.uid);playCard(s,'player',b.uid);assert(p.board[0].ready);assert(!p.board[1].ready);assert(attack(s,'player',a.uid,{side:'ai',hero:true}).ok);assert(!attack(s,'player',a.uid,{side:'ai',hero:true}).ok);assert(!attack(s,'player',b.uid,{side:'ai',hero:true}).ok);});
test('Guard blocks face and other creatures; combat simultaneous; Ward never blocks combat',()=>{const s=empty(duel()),p=s.players.player,e=s.players.ai,a=unit('Flame Duelist'),g=unit('Tide Squire',{health:3,ward:true}),b=unit('Cinder Imp');p.board=[a];e.board=[g,b];assert.equal(legalAttackTargets(s,'player').length,1);assert(!attack(s,'player',a.uid,{side:'ai',uid:b.uid}).ok);assert(!attack(s,'player',a.uid,{side:'ai',hero:true}).ok);assert(attack(s,'player',a.uid,{side:'ai',uid:g.uid}).ok);assert.equal(p.board[0].health,2);assert.equal(e.board.length,1);});
test('shield absorbs damage, overflow and Drain include shield with cap 30',()=>{const s=empty(duel());s.players.ai.shield=2;assert.equal(damageHero(s,'ai',5),5);assert.equal(s.players.ai.hp,27);assert.equal(s.players.ai.shield,0);s.players.player.hp=29;s.players.ai.shield=10;let c=unit('Thorn Dryad');s.players.player.board=[c];attack(s,'player',c.uid,{side:'ai',hero:true});assert.equal(s.players.player.hp,30);assert.equal(s.players.ai.shield,8);});
test('Ward eats targeted spell and Spark; creature still enters and suit counts',()=>{const s=empty(duel()),p=s.players.player,t=unit('Star Pupil');s.players.ai.board=[t];let a=card('Spark Archer'),m=card('Meteor Lantern');p.hand=[a,m];playCard(s,'player',a.uid,{side:'ai',uid:t.uid});assert(!t.ward);assert.equal(t.health,2);assert.equal(p.board.length,1);assert.equal(p.suits.Ember,1);playCard(s,'player',m.uid,{side:'ai',uid:t.uid});assert.equal(s.players.ai.board.length,0);assert.equal(s.players.ai.hp,28);assert(p.resonated);});
test('resonance once each turn, resets next turn; Tide temporary energy',()=>{const s=empty(duel()),p=s.players.player;p.hand=[card('Tide Squire'),card('Mist Oracle'),card('Astral Aegis'),card('Star Pupil')];const [a,b,c,d]=p.hand;p.energy=8;playCard(s,'player',a.uid);playCard(s,'player',b.uid);assert.equal(p.energy,6);assert(p.resonated);playCard(s,'player',c.uid);playCard(s,'player',d.uid);assert.equal(s.stats.resonances,1);endTurn(s);endTurn(s);assert(!p.resonated);assert.equal(p.suits.Tide,0);assert.equal(p.energy,4);});
test('Star buffs weakest ally, Thorn shield caps, shield spell caps',()=>{let s=empty(duel()),p=s.players.player;p.board=[unit('Tide Squire'),unit('Bramble Cub',{health:1})];p.hand=[card('Star Pupil'),card('Astral Aegis')];p.shield=8;for(const c of [...p.hand])playCard(s,'player',c.uid);assert.equal(p.shield,10);assert.equal(p.board[1].atk,3);assert.equal(p.board[1].health,2);s=empty(duel());p=s.players.player;p.shield=9;p.hand=[card('Bramble Cub'),card('Bramble Cub')];for(const c of [...p.hand])playCard(s,'player',c.uid);assert.equal(p.shield,10);});
test('draw overflow burns; fatigue increases, pierces shield and ends duel',()=>{const s=duel(),p=s.players.player;while(p.hand.length<7)drawCard(s,'player');const before=p.deck.length;drawCard(s,'player');assert.equal(p.hand.length,7);assert.equal(p.deck.length,before-1);p.deck=[];p.hp=4;p.shield=10;drawCard(s,'player');assert.equal(p.hp,3);drawCard(s,'player');assert.equal(p.hp,1);drawCard(s,'player');assert.equal(s.winner,'ai');assert.equal(p.shield,10);});
test('simultaneous lethal is draw and result actions lock',()=>{const s=duel();s.players.ai.hp=0;s.players.player.hp=0;checkWinner(s);assert.equal(s.winner,'draw');assert.equal(s.phase,'result');assert(!playCard(s,'player',s.players.player.hand[0].uid).ok);assert(!endTurn(s));});
test('Wild Growth, healing draw and Moonlight armor',()=>{const s=empty(duel()),p=s.players.player,t=unit('Cinder Imp');p.board=[t];p.hp=28;p.hand=[card('Wild Growth'),card('Deep Current'),card('Moonlight Seer')];playCard(s,'player',p.hand[0].uid,{side:'player',uid:t.uid});assert.equal(t.atk,4);assert.equal(t.health,3);playCard(s,'player',p.hand[0].uid);assert.equal(p.hp,30);playCard(s,'player',p.hand[0].uid);assert.equal(p.shield,2);});
test('four scenes render deterministic complete markup with no NaN',()=>{for(const mode of SHOT_MODES){function markup(){const s=createScreenshotScene(mode),app={innerHTML:''},ui={screen:mode==='title'?'title':'duel',difficulty:'normal',shot:mode,targets:[],selected:mode==='table'?{type:'card',uid:s.players.player.hand[2].uid}:null,mulligan:[]};renderGame(app,s,ui);return app.innerHTML;}const html=markup();assert.equal(html,markup());assert(!html.includes('NaN'));assert(html.length>1000);if(mode==='table'){assert(html.includes('THE MOONWARDEN'));assert(html.includes('THE ASHEN KEEPER'));assert(html.includes('targeting-arc'));assert.equal((html.match(/class="hand-card /g)||[]).length,6);assert.equal((html.match(/class="board-card /g)||[]).length,6);}}});
for(const difficulty of ['easy','normal','hard']){test(difficulty+' AI completes 3 full seeded duels with legal bounded steps',()=>{for(let seed=1;seed<=3;seed++){const s=createGame(difficulty,seed*317);mulligan(s);let total=0,maxStep=0;while(!s.winner&&s.round<=40){const side=s.active;for(let i=0;i<7&&!s.winner;i++){const before=performance.now(),a=chooseAction(s,side);maxStep=Math.max(maxStep,performance.now()-before);if(!a)break;const r=performAction(s,side,a);assert(r.ok,JSON.stringify(a));total++;for(const p of Object.values(s.players)){assert(Number.isFinite(p.hp));assert(Number.isFinite(p.energy));assert(p.hand.length<=7);assert(p.board.length<=4);assert(p.shield>=0&&p.shield<=10);for(const c of p.board)assert(Number.isFinite(c.health));}s.events=[];}if(!s.winner)endTurn(s);}assert(s.winner,'Duel never finishes');assert(maxStep<1000,'AI computation step exceeds 1s');console.log('  seed '+seed+' · '+s.round+' rounds · '+s.winner+' wins · '+total+' actions · max '+maxStep.toFixed(0)+'ms');}});}
console.log(checks+' checks passed.');
test('seeded pool usage stays broad after balance pass',()=>{
 const counts=Object.fromEntries(POOL.map(c=>[c.name,0]));
 for(let seed=1;seed<=6;seed++){const s=createGame('normal',seed*991);mulligan(s);while(!s.winner&&s.round<35){const side=s.active;for(let i=0;i<8&&!s.winner;i++){const a=chooseAction(s,side);if(!a)break;const c=a.type==='play'?s.players[side].hand.find(x=>x.uid===a.uid):null;if(c)counts[c.name]++;assert(performAction(s,side,a).ok);}if(!s.winner)endTurn(s);}}
 const played=Object.values(counts).filter(n=>n>0).length;const low=Object.entries(counts).filter(([,n])=>n<3).map(([name])=>name);
 assert(played>=18,`only ${played}/20 cards played`);assert(low.length<=4,`underplayed cards: ${low.join(', ')}`);
 console.log('  usage '+played+'/20 cards; underplayed '+(low.join(', ')||'none'));
});
test('200 seeded Keeper mirror duels favor hard and never emit illegal actions',()=>{
 let hardWins=0,normalWins=0,draws=0,actions=0;
 for(let seed=1;seed<=200;seed++){
  const hardSide=seed%2?'ai':'player',normalSide=hardSide==='ai'?'player':'ai';
  const s=createGame('normal',seed*7919);s.players[hardSide].shield=Math.min(10,s.players[hardSide].shield+3);mulligan(s);
  while(!s.winner&&s.round<=40){
   const side=s.active,policy=side===hardSide?'hard':'normal',oldDifficulty=s.difficulty;s.difficulty=policy;
   for(let step=0;step<10&&!s.winner;step++){
    const available=enumerateActions(s,side);if(!available.length)break;
    const a=chooseAction(s,side);if(!a)break;
    assert(available.some(x=>x.type===a.type&&x.uid===a.uid&&JSON.stringify(x.target)===JSON.stringify(a.target)),`enumerated action missing at seed ${seed}: ${JSON.stringify(a)}`);
    const result=performAction(s,side,a);assert(result.ok,`illegal ${policy} action at seed ${seed}: ${result.error}`);actions++;
    for(const p of Object.values(s.players)){assert(Number.isFinite(p.hp));assert(Number.isFinite(p.energy));assert(p.hand.length<=7);assert(p.board.length<=4);}
    s.events=[];
   }
   s.difficulty=oldDifficulty;if(!s.winner)endTurn(s);
  }
  assert(s.winner,`seed ${seed} did not finish`);
  if(s.winner==='draw')draws++;else if(s.winner===hardSide)hardWins++;else if(s.winner===normalSide)normalWins++;
 }
 assert(hardWins>normalWins,`hard won ${hardWins}, normal won ${normalWins}, draws ${draws}`);
 console.log(`  200 mirror duels · hard ${hardWins} · normal ${normalWins} · draws ${draws} · ${actions} legal actions`);
});
