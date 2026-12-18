import {mkdirSync,copyFileSync,writeFileSync} from 'node:fs';
import {POOL} from '../game/src/cards.js';
mkdirSync(new URL('./baseline/',import.meta.url),{recursive:true});
for(const name of ['art','ember-art','grove-astral-art','hero-portraits'])copyFileSync(new URL('./'+name+'.before.js',import.meta.url),new URL('./baseline/'+name+'.js',import.meta.url));
const original=await import('./baseline/art.js'),current=await import('../game/src/art.js');
const beforeHero=await import('./baseline/hero-portraits.js'),afterHero=await import('../game/src/hero-portraits.js');
const pairs=POOL.map(c=>[original.cardIllustration(c,'verify'),current.cardIllustration(c,'verify')]);
for(const side of ['ai','player'])for(const difficulty of ['easy','normal','hard'])pairs.push([beforeHero.heroPortrait(side,difficulty),afterHero.heroPortrait(side,difficulty)]);
writeFileSync(new URL('./art-pairs.json',import.meta.url),JSON.stringify(pairs));
