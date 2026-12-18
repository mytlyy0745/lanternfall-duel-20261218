from pathlib import Path
s=Path('game/tests/boot.test.mjs').read_text()
s=s.replace("import assert from 'node:assert/strict';","import assert from 'node:assert/strict';\nimport {writeFileSync} from 'node:fs';\nconst snapshots=[];")
s=s.replace("await import('../src/main.js')","await import('../game/src/main.js')")
s=s.replace('  addEventListener(t,f)',"  set innerHTML(v){this._html=v;if(v){const cls=nodes.get('stage')?.className||'';snapshots.push('<div id=stage class=\"'+cls+'\"><div id=\"'+this.name+'\" class=\"'+(this.className||'')+'\">'+v+'</div></div>');}}get innerHTML(){return this._html;}\n  addEventListener(t,f)")
s=s.replace("click('difficulty',{value:'hard'});","click('gallery');click('cancel');click('difficulty',{value:'hard'});")
s=s.replace("click('rules');const before","click('inspect',{uid:window.lanternfall.state.players.ai.hand[0].uid});click('cancel');click('card',{uid:window.lanternfall.state.players.player.hand[0].uid});click('cancel');click('chronicle-toggle');click('rules');const before")
s=s.replace("  console.log('PASS normal boot","  console.log('PASS normal boot")
s=s[:-2]+" writeFileSync(new URL('./capture-'+mode+'.json',import.meta.url),JSON.stringify(snapshots));\n}\n"
Path('.outline-work/capture.mjs').write_text(s)
