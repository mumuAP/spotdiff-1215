// HTML5 Canvas fallback for the Windows document engine. Translate the game's vector paths.
if(!String.prototype.repeat)String.prototype.repeat=function(n){return Array(n+1).join(String(this))}
if(!Math.imul)Math.imul=function(a,b){return (a*(b&65535)+((a*(b>>>16))<<16))|0}
if(!String.prototype.padStart)String.prototype.padStart=function(n,c){return (new Array(n+1).join(c)+this).slice(-n)}
function Path2D(path){this.d=path}
Path2D.prototype.ellipse=function(x,y,a,b,angle){this.el=[x,y,a,b,angle]}
Path2D.prototype.roundRect=function(x,y,w,h,r){this.rect=[x,y,w,h,Math.min(r,w/2,h/2)]}
Path2D.prototype.trace=function(c){
 c.beginPath()
 if(this.el){
  var e=this.el
  c.save();c.translate(e[0],e[1]);c.rotate(e[4]);c.scale(e[2],e[3]);c.arc(0,0,1,0,Math.PI*2);c.restore();return
 }
 if(this.rect){
  var a=this.rect,x=a[0],y=a[1],w=a[2],h=a[3],r=a[4]
  if(!r){c.rect(x,y,w,h);return}
  c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();return
 }
 var t=this.d.match(/[a-zA-Z]|-?\d*\.?\d+/g),i=0,k,op,X=0,Y=0,lx=0,ly=0,sx,sy,u,v,dx,dy
 function num(){return +t[i++]}
 while(i<t.length){
  if(/[a-zA-Z]/.test(t[i]))k=t[i++]
  op=k.toUpperCase();dx=op===k?0:X;dy=op===k?0:Y
  if(op==='Z'){c.closePath();X=sx;Y=sy;continue}
  if(op==='H'){X=num()+dx;c.lineTo(X,Y);continue}
  if(op==='V'){Y=num()+dy;c.lineTo(X,Y);continue}
  if(op==='A'){
   var radius=num();i+=4
   var px=num()+dx,py=num()+dy,cx=X-Math.sqrt(radius*radius-Math.pow((py-Y)/2,2)),cy=(Y+py)/2
   c.arc(cx,cy,radius,Math.atan2(Y-cy,X-cx),Math.atan2(py-cy,px-cx),true);X=px;Y=py;continue
  }
  if(op==='Q'||op==='T'){
   lx=op==='T'?2*X-lx:num()+dx;ly=op==='T'?2*Y-ly:num()+dy
   X=num()+dx;Y=num()+dy;c.quadraticCurveTo(lx,ly,X,Y);continue
  }
  if(op==='C'){u=num()+dx;v=num()+dy;lx=num()+dx;ly=num()+dy;X=num()+dx;Y=num()+dy;c.bezierCurveTo(u,v,lx,ly,X,Y);continue}
  if(op!=='M'&&op!=='L')throw Error('Unknown command '+op)
  X=num()+dx;Y=num()+dy
  if(op==='M'){c.moveTo(X,Y);sx=X;sy=Y;k=k==='m'?'l':'L'}else c.lineTo(X,Y)
 }
}
