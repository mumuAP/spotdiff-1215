// Browser entry and pixel audit, sharing the same seeded scene renderer.
import {runGame} from './game-loop.js'
import {differences} from './difference-spec.js'
import {drawScene} from './scene-renderer.js'
const query=new URLSearchParams(location.search)
const seed=Number(query.get('seed')||7)
function render(level,forged){return drawScene(level,forged,seed)}
if(query.has('diffcheck')){
 window.audit=differences.map((list,i)=>({list,pair:[render(i,false),render(i,true)]}))
}else runGame(query,render)
window.ready=true
