// Canvas shapes, pigments, gold glints and local coordinate systems.
export function makeBrush(c,random) {
 const ink='#392437', ivory='#fff1bc', gold='#ffbf54', coral='#e45140', teal='#126565'
 c.lineCap=c.lineJoin='round'
 function paint(path,fill,stroke,width){
   if(fill){c.fillStyle=fill;c.fill(path)}
   if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(path)}
 }
 function path(d,f,s=ink,w=2){paint(new Path2D(d),f,s,w)}
 function line(d,s=ink,w=2){path(d,null,s,w)}
 function box(x,y,w,h,f,s=ink,r=0,t=2){
   const p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,f,s,t)
 }
 function oval(x,y,a,b,f,s=ink,t=2,angle=0){
   const p=new Path2D();p.ellipse(x,y,a,b,angle,0,Math.PI*2);paint(p,f,s,t)
 }
 function dot(x,y,r,f,s=null,t=2){oval(x,y,r,r,f,s,t)}
 function at(x,y,draw,scale=1,angle=0,sy=scale){
   c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,sy);draw();c.restore()
 }
 function text(str,x,y,size,fill=ink,font='Georgia',weight='bold',align='center'){
   c.fillStyle=fill;c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y)
 }
 function grad(y,h,...colors){
   const g=c.createLinearGradient(0,y,0,y+h)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 function glow(x,y,r,color){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent')
   dot(x,y,r,g)
 }
 function star(x,y,r,f=ivory){
   at(x,y,()=>path('M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10',f,null),r/10)
 }
 function ring(x,y,r,s,w=2){dot(x,y,r,null,s,w)}
 return {c,ink,ivory,gold,coral,teal,random,path,line,box,oval,dot,at,text,grad,glow,star,ring}
}
