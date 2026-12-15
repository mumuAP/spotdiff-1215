// Recurring still-life subjects cut from the same palette across the collection.
export function stillLife(b) {
 const {ink,ivory,gold,teal,coral,at,path,line,dot,box,oval,star,grad,ring,text,random}=b
 function leaf(x,y,a,s=1,f=teal){
   at(x,y,()=>{
    path('M0 0 Q-20 -19 0 -46 Q18 -25 0 0',f,ink,1.4)
    line('M0 0 L0 -34 M0 -12 l6 -8 M0 -20 l-6 -7','#add06a',1.3)
   },s,a)
 }
 function spray(x,y,s=1,n=12){
   for(let i=0;i<n;i++)leaf(x,y,3*i/(n-1)-1.5,s*(.65+random()*.65),['#175b4c','#3b9570','#91b448'][i%3])
 }
 function flower(x,y,s=1,f=coral,n=6){
   at(x,y,()=>{
    for(let i=0;i<n;i++)at(0,0,()=>oval(0,-10,6,10,f,ink,1.3),1,i*6.283/n)
    dot(0,0,6,gold,ink,1.4);dot(-1,-2,2,ivory)
   },s)
 }
 function pot(x,y,s=1,f='#ca583a'){
   at(x,y,()=>{
    path('M-30 0 H30 L23 47 Q0 53 -23 47 Z',f)
    path('M-28 7 H27 L23 46 L12 49 L16 15 H-25Z','#5b20365c',null)
    box(-33,-2,66,12,f,ink,4);line('M-27 2 H15 M-18 37 H17',gold,2)
    for(let i=-1;i<=1;i++)star(i*13,24,6,ivory)
   },s)
 }
 function shelf(x,y,w){
   box(x,y,w,18,grad(y,18,'#a54832','#512736'))
   box(x-3,y-3,w+6,9,'#e29549',ink,2)
   line('M'+x+' '+y+'h'+w,ivory,1.4)
   box(x,y+18,w,9,'#301a3044',null)
 }
 function jar(x,y,s=1,f=coral){
   at(x,y,()=>{
    box(-16,-13,32,33,grad(-14,31,'#fed98c',f,f),ink,7)
    box(-17,-19,34,8,gold,ink,2)
    line('M-11 -6 V10 M-11 -16 H6','#fff4c8',2.5)
    oval(1,3,9,8,ivory,ink,1);star(1,3,6,f)
   },s)
 }
 function books(x,y,n,s=1){
   let l=x
   for(let i=0;i<n;i++){
     const h=(50+random()*45)*s,w=(13+random()*13)*s
     box(l,y-h,w,h,['#b04d43','#3b7582','#d59446','#633552','#326459'][i%5],ink,2)
     for(const j of [6,10,h/s-6])box(l+2,y-h+j*s,w-4,2,gold,null)
     star(l+w/2,y-h*.56,4*s)
     l+=w
   }
 }
 function brass(x,y,r){
   dot(x,y,r,grad(y-r,r*2,ivory,'#d98a34','#754128'),ink,2)
   ring(x,y,r*.77,'#73342c',1.5);dot(x-r*.3,y-r*.4,r*.16,ivory)
 }
 function moth(x,y,s=1,f=gold){
   at(x,y,()=>{
    for(const sign of [-1,1])at(0,0,()=>{
     path('M0 2 Q-29 -31 -21 -4 Q-20 3 -12 3 Q-22 18 -10 15 Q-3 14 0 2',f)
     dot(-14,-3,3,ink);dot(-10,9,2,ivory)
    },sign,0,1)
    line('M-4 -10 Q0 -8 0 7 M5 -10 Q0 -8 0 3')
   },s,-.25)
 }
 return {leaf,spray,flower,pot,shelf,jar,books,brass,moth}
}
