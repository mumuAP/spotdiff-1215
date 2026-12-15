// Paint each signed pair once at double resolution for the loupe.
import {makeBrush} from './brush.js'
import {randomStream} from './random.js'
import {applyDifferences} from './difference-applier.js'
import {differences} from './difference-spec.js'
import {stillLife} from './props.js'
import {paintBakery} from './scene-bakery.js'
import {paintOrchids} from './scene-orchid.js'
import {paintExpress} from './scene-express.js'
import {paintPearl} from './scene-pearl.js'
import {paintStars} from './scene-stars.js'
import {paintWorkshop} from './scene-workshop.js'

export function drawScene(level,forged,seed=7){
 const canvas=document.createElement('canvas')
 canvas.width=1200;canvas.height=1112
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 ctx.scale(2,2)
 const brush=makeBrush(ctx,randomStream(seed+level*123))
 const paint=[paintBakery,paintOrchids,paintExpress,paintPearl,paintStars,paintWorkshop][level]
 paint(brush,stillLife(brush),applyDifferences(brush,differences[level],forged))
 const shade=ctx.createRadialGradient(300,270,180,300,270,425)
 shade.addColorStop(0,'#ffdc7200');shade.addColorStop(1,'#38132960')
 brush.box(0,0,600,556,shade,null)
 return canvas
}
