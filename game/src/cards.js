// cards.js — Game module.
export const SUITS = {
  Ember: {color:'#d83d28', icon:'▲', effect:'Deal 2 to the enemy hero', pattern:'sparks'},
  Tide: {color:'#2879c7', icon:'◆', effect:'Gain 1 energy this turn', pattern:'waves'},
  Thorn: {color:'#007c72', icon:'❧', effect:'Gain 3 shield', pattern:'vines'},
  Star: {color:'#a66a00', icon:'✦', effect:'Give your weakest ally +1/+1', pattern:'stars'}
};
const rows = [
 ['Cinder Imp','Ember',1,2,1,'Rush','',2,'imp'],
 ['Spark Archer','Ember',2,2,2,'','Spark 1',1,'archer'],
 ['Flame Duelist','Ember',3,3,3,'Rush','',1,'duelist'],
 ['Meteor Lantern','Ember',4,0,0,'','Deal 5 to a creature or 3 to a hero.',1,'meteor'],
 ['Phoenix Herald','Ember',5,4,5,'','Spark 2',1,'phoenix'],
 ['Tide Squire','Tide',1,1,3,'Guard','',2,'squire'],
 ['Mist Oracle','Tide',2,1,3,'','Draw 1 card.',1,'oracle'],
 ['Deep Current','Tide',3,0,0,'','Restore 4 health. Draw 1.',1,'current'],
 ['Wave Knight','Tide',4,3,5,'Guard','',1,'knight'],
 ['Leviathan Lantern','Tide',7,6,8,'Guard','',1,'leviathan'],
 ['Bramble Cub','Thorn',2,2,3,'','',2,'cub'],
 ['Thorn Dryad','Thorn',3,2,4,'Drain','',1,'dryad'],
 ['Wild Growth','Thorn',2,0,0,'','Give an ally +2/+2.',1,'growth'],
 ['Vine Warden','Thorn',4,2,6,'Guard · Drain','',1,'warden'],
 ['Elder Treant','Thorn',6,5,7,'Guard','',1,'treant'],
 ['Star Pupil','Star',1,1,2,'Ward','',2,'pupil'],
 ['Comet Sprite','Star',2,3,1,'Rush · Ward','',1,'sprite'],
 ['Astral Aegis','Star',2,0,0,'','Gain 6 shield.',1,'aegis'],
 ['Moonlight Seer','Star',3,2,3,'Ward','Gain 2 shield.',1,'seer'],
 ['Nova Dragon','Star',7,7,6,'Ward','',1,'dragon']
];
export const POOL = rows.map(([name,suit,cost,atk,hp,keywords,text,copies,art],id)=>({id,name,suit,cost,atk,hp,keywords,text,flavour:`${name} carries a secret the lanterns remember.`,copies,art,type:hp?'creature':'spell',rarity:cost>=6?'legendary':cost>=4?'epic':cost>=3?'rare':'common'}));
export const cardByName = name => POOL.find(c=>c.name===name);
export const has = (card, keyword) => card.keywords.includes(keyword);
export function createDeck(side){return POOL.flatMap(c=>Array.from({length:c.copies},(_,i)=>({...c,uid:side+'-'+c.id+'-'+i})));}
export const KEYWORDS={Guard:'Enemy attacks must target a Guard first.',Rush:'Can attack on the turn it is summoned.',Drain:'Attacking restores health equal to damage dealt, including shield.',Ward:'Blocks the first enemy spell or Spark aimed here.'};
