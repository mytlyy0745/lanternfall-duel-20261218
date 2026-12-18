// ai-intent.js — Summarize the Keeper's visible plan.
import {has} from './cards.js';

// Describe affordable plays, attack pressure, and immediate lethal risk.
export function opponentIntent(s){
 const p=s.players.ai,budget=Math.min(8,s.round+3),cards=p.hand.filter(c=>c.cost<=budget),attacks=p.board.reduce((n,c)=>n+c.atk,0),guard=s.players.player.board.filter(c=>has(c,'Guard')).reduce((n,c)=>n+c.health,0),incoming=Math.max(0,attacks-guard),lethal=incoming>=s.players.player.hp+s.players.player.shield,plays=cards.slice().sort((a,b)=>b.cost-a.cost).slice(0,2).map(c=>c.name);
 return {plays:plays.length?plays.join(' + '):'No affordable play',attacks,incoming,lethal};
}
