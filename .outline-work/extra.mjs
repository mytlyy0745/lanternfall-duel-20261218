import {writeFileSync} from 'node:fs';
import {renderGame} from '../game/src/render.js';
import {renderScenery} from '../game/src/scenery.js';
import {createScreenshotScene} from '../game/src/shots.js';
const snapshots=[],scenery={innerHTML:''};
globalThis.document={getElementById:()=>scenery};
for(const mode of ['title','table','victory','defeat'])for(const shot of [false,true]){
 const state=createScreenshotScene(mode),app={innerHTML:''},stage={className:''};
 renderScenery(stage,mode==='table'?'duel':mode,shot);
 const ui={screen:mode==='title'?'title':'duel',difficulty:'normal',shot:shot?mode:null,targets:[],selected:null,mulligan:[],gallery:true,gallerySuit:'All'};
 renderGame(app,state,ui);
 snapshots.push('<main id=stage class="'+stage.className+'"><div id=scenery>'+scenery.innerHTML+'</div><section id=app>'+app.innerHTML+'</section><div id=effects></div><div id=toast></div><button id=mute>Sound</button></main>');
}
writeFileSync(new URL('./capture-extra.json',import.meta.url),JSON.stringify(snapshots));
