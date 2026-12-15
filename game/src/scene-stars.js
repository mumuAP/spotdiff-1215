// A rooftop observatory, astronomical instruments and a sleepy owl.
export function paintStars(b,p,d){
 const {path,line,box,oval,dot,at,text,grad,glow,star,ring,ink,ivory,gold,teal,coral,random}=b
 const {shelf,brass,jar,books}=p
 box(0,0,600,556,grad(0,408,'#120f43','#24347e','#5a4ba1','#f28388'),null)
 for(let i=0;i<9;i++)glow(30+i*49,286-i*32,104,'#6dceff30')
 for(let i=0;i<420;i++){
  const x=random()*463,y=random()*352
  if(i%6)dot(x,y,random()*1.3,'#fff5d6ce')
  else star(x,y,random()*6,ivory)
 }
 for(const [x,y] of [[154,86],[276,144],[73,200],[377,191]]){
  glow(x,y,28,'#9eeaffaa');star(x,y,12);star(x,y,7,'white')
 }
 line('M56 129 L81 101 L136 140 L154 86 L196 70 L220 91','#fcf1b489',1.5)
 for(const [x,y] of [[56,129],[136,140],[196,70],[220,91]])star(x,y,6)
 d(0,f=>{star(0,0,9);if(f){star(-10,-6,7);star(10,7,8)}})
 d(1,f=>{if(f){path('M-11 7 L15 -10 L-6 10Z',ivory,null);star(-10,7,8)}})
 glow(340,85,98,'#ffdb8a65')
 ring(340,85,42,'#ffdb8a88',1)
 for(let i=0;i<24;i++)at(340,85,()=>star(0,-42,i%3?3:7,gold),1,i*Math.PI/12)
 d(2,f=>at(0,0,()=>path('M6 -15 A16 16 0 1 0 6 15 Q-10 0 6 -15',ivory,null),f?-1:1,0,1))
 for(let i=0;i<21;i++){
  const x=i*23,y=312+random()*54
  box(x,y,33,126,'#2c2457')
  path('M'+(x-5)+' '+y+' l20 -34 23 34Z','#24204d')
  for(let k=0;k<5;k++)box(x+5+k%2*12,y+6+15*Math.floor(k/2),5,8,k%3?gold:'#59477d',null)
 }
 for(const r of [299,321])ring(220,282,r,'#452743',16)
 ring(220,282,307,'#f5a647',4)
 line('M14 40 L14 390 M409 40 V390 M23 229 H400','#442943',11)
 line('M23 226 H400',gold,2)
 for(const x of [50,101,152]){
  at(x,235,()=>{
   path('M-22 0 V88 L0 71 L22 88 V0Z','#8c324c',gold,2)
   star(0,24,13)
  })
 }
 d(4,f=>{if(f)ring(0,0,11,gold,3);else star(0,0,14,gold)})
 box(442,0,162,464,'#39213a')
 for(let i=0;i<4;i++){
  books(452,67+i*97,9,.91)
  shelf(439,69+i*97,170)
 }
 box(495,90,36,71,'#ac3944',ink,3);box(498,96,30,57,null,gold,0,1)
 d(3,f=>text(f?'IV':'VI',0,0,19,ivory))
 // Brass refractor and tripod.
 for(let i=-1;i<=1;i++)at(277,309,()=>{
  box(-8,0,16,176,'#aa623c');box(-6,26,5,99,gold,null)
  brass(0,132,9)
 },1,i*.45)
 at(277,254,()=>{
  box(-124,-11,250,22,ink,gold)
  box(-146,-16,41,32,grad(-16,32,ivory,gold,'#93412f'),ink,5)
  box(-82,-23,200,46,grad(-23,46,'#fff1b6','#f9b64f','#cb632e','#753439'),ink,8,3)
  for(const x of [-73,-32,77,110])box(x,-25,12,50,'#743440',ink,4)
  box(114,-35,37,70,grad(-35,70,ivory,gold,'#ae4832'),ink,5)
  oval(150,0,10,33,'#2981a8',ink,3);oval(150,-10,4,14,ivory,null)
  for(let i=0;i<9;i++)star(-10+i*10,0,i%2?4:8,ink)
 },1,-.48)
 brass(277,290,32);dot(277,290,23,ink);star(277,290,18,gold)
 d(5,f=>brass(f?-6:6,0,11))
 // An owl on the west sill.
 oval(84,398,50,56,'#9b5143')
 oval(84,408,34,40,ivory)
 for(let i=0;i<8;i++)line('M'+(64+i%3*14)+' '+(404+Math.floor(i/3)*11)+'l5 4 5 -4','#a3573b')
 path('M34 370 L29 326 L66 344 H99 L137 326 L133 370Z','#b3673e')
 for(const x of [60,108]){
  dot(x,367,25,ivory,ink);dot(x,367,15,gold,ink);dot(x,367,10,ink);dot(x+4,363,3,'white')
 }
 path('M74 380 h20 l-10 15Z',gold)
 shelf(0,447,608)
 box(0,465,600,94,'#653049',null)
 for(let i=0;i<3;i++)jar(47+i*44,494,1.02,i?teal:coral)
 box(154,424,34,24,'#522e5a',ink,4);box(159,417,24,9,gold)
 d(7,f=>box(-13,-12,26,17,f?'#44aaba':'#9b4068',null,4))
 for(const x of [485,527,563]){
  brass(x,429,18);box(x-10,346,20,81,ivory,ink,6)
  glow(x,327,64,'#ffa02380')
  line('M'+x+' 336v13')
  if(x!==485)oval(x,327,7,15,gold,ivory)
 }
 d(6,f=>{if(!f)oval(0,0,7,14,gold,ivory)})
 at(314,504,()=>{
  box(-121,-45,242,90,'#efd398',ink,7)
  box(-115,-39,230,78,null,'#9b4f32',4,1)
  for(let j=0;j<3;j++)ring(-55,0,11+j*10,'#a46946',1)
  star(-55,0,18,ink)
  for(let i=0;i<6;i++)box(-6,-26+i*10,53+i%2*15,2,'#9b4f32',null)
 },1,-.06)
 d(8,f=>{if(!f){dot(0,0,13,coral,ink);star(0,0,9)}})
 books(464,549,8,.76)
}
