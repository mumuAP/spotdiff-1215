// Saltwater Bakery, a cliffside pastry shop overlooking the ferry.
export function paintBakery(b,p,d){
 const {path,line,box,oval,dot,at,text,grad,star,ink,ivory,gold,teal,coral,random}=b
 const {shelf,spray,flower,pot,jar,brass}=p
 box(0,0,600,556,grad(0,310,'#2998c6','#86dfed','#ffe29e'),null)
 for(const [x,y,s] of [[85,183,1],[220,141,.65],[-12,145,.6]]){
  at(x,y,()=>{
   path('M-122 0 Q-94 -24 -73 -19 Q-73 -44 -38 -39 C-43 -76 15 -82 21 -45 Q52 -53 54 -24 Q79 -32 85 -10 L121 0Z','#fff8d4',null)
   path('M-109 0 Q-72 -13 -50 -12 Q-21 -49 14 -24 Q39 -34 43 -12 L88 0','#ffddb5',null)
  },s)
 }
 path('M0 219 Q60 177 107 205 Q156 148 222 194 L292 236 H0','#539fa1',null)
 box(0,213,312,150,grad(213,133,'#2196b4','#51dfcd','#11668a'),null)
 for(let i=0;i<95;i++)box(random()*282,216+random()*118,4+random()*28,1+random()*2,i%3?'#fffcc688':'#156f9399',null,1)
 path('M0 224 L63 220 L91 242 L116 248 L129 261 H0','#386769')
 for(let i=0;i<10;i++){
  const x=i*9,y=224+random()*13
  box(x,y,16,14,ivory,ink,1,1);path('M'+(x-2)+' '+y+'l10 -8 10 8Z',coral,ink,1)
  box(x+5,y+5,4,6,teal,null)
 }
 path('M25 217 L34 155 H53 L61 217Z',ivory)
 path('M31 178 H56 L58 195 H28Z',coral,null)
 box(31,138,25,18,gold);box(28,154,31,6,coral)
 path('M25 139 L43 124 L61 139Z',coral);line('M43 125 v-9 M39 141 v11 M48 141 v11')
 box(40,201,7,14,teal,ink,3)
 function gull(){line('M-21 -5 Q-5 -5 0 7 Q7 -6 20 -6',ink,3)}
 d(0,f=>{if(f)gull()})
 at(151,142,gull,.52);at(129,132,gull,.38)
 d(1,f=>at(0,0,()=>{
  path('M-19 13 L5 -21 V13Z','#fffbce');path('M9 -9 L19 12 H9Z',coral)
 },f?-1:1,0,1))
 path('M151 251 H198 L187 260 H162Z','#a14633');line('M157 263 h37',ivory)
 for(let i=0;i<5;i++)star(120+random()*98,267+random()*49,5)
 box(0,300,264,12,'#de7b46')
 for(let i=0;i<6;i++)box(i*40,312,8,95,'#a45234')
 box(252,0,355,416,'#623342')
 for(let i=0;i<12;i++)box(268+i*31,0,31,409,i%2?'#13716c':'#135861',ink,0,1)
 box(249,0,21,416,'#843b31');box(253,0,7,402,gold,null)
 box(401,195,202,180,'#432538',ink,14)
 for(let i=0;i<6;i++)box(412+i*34,205,29,166,'#693640',null)
 for(let i=0;i<5;i++)jar(426+i*37,228,.82,[coral,teal,gold][i%3])
 shelf(400,247,206)
 jar(441,302,1.1,teal);jar(492,302,1.1,coral);jar(590,302,1.1,teal)
 d(6,f=>{if(!f)jar(0,0,1.08,'#c9494a')})
 shelf(405,325,198)
 line('M441 125 V63 M548 125 V63',ink,5)
 box(396,112,193,83,'#bc7436',ink,19,4)
 box(401,117,183,73,'#174746',gold,16,3)
 box(406,122,173,63,null,'#ffcd74',13,1)
 text('S A L T W A T E R',493,134,11,gold)
 d(5,f=>text(f?'BAY':'BUN',0,6,24,ivory))
 star(429,159,9,gold);star(557,159,9,gold)
 // Scalloped canvas awning.
 box(0,0,600,98,'#51213138',null)
 for(let i=-1;i<14;i++){
  const x=i*48-24,shift=(300-x)*.12
  at(x,0,()=>{
   path('M'+shift+' -4 L'+(shift+43)+' -4 L48 62 H0Z',grad(0,62,...(i%2?['#ffd799','#fff3ca']:['#cc3440','#ff7951'])),ink,1.6)
   path('M0 61 H48 V73 C43 98 5 98 0 73Z',i%2?'#ffe9ac':'#d83637')
   line('M4 70 Q24 102 44 70',i%2?'#e7a357':gold,2)
  })
 }
 d(3,f=>{if(f)flower(0,0,1,coral)})
 for(let i=0;i<7;i++)spray(i*18-10,371,.95)
 for(let i=0;i<14;i++)flower(random()*150,365+random()*35,.54,i%3?coral:ivory)
 flower(22,334,.85);flower(110,345,.9,gold)
 d(2,f=>flower(0,0,1.14,f?'#7a62c8':coral))
 pot(77,392,1.85,'#358888')
 for(let i=0;i<4;i++)at(587+i*7,83+i*29,()=>spray(0,0,.79,7),1,-1)
 flower(571,101,.65);flower(583,72,.7,gold)
 function loaf(x,y,scale,angle){
  at(x,y,()=>{
   box(-17,-72,34,144,grad(-72,137,'#ffdc78','#e78428','#923923'),ink,17,3)
   for(let j=-52;j<60;j+=25){
    oval(0,j,12,4,'#ad4324',null,1,-.55);oval(-1,j-3,12,3,'#ffe497',null,1,-.55)
   }
   line('M-12 -54 V44','#ffdf85',1.6)
  },scale,angle)
 }
 loaf(138,361,.97,-.49);loaf(170,347,1.09,-.22);loaf(196,366,1.12,.24)
 box(107,377,117,65,'#b95c30',ink,14)
 for(let i=0;i<5;i++)for(let j=0;j<6;j++)box(109+j*18+i%2*7,380+i*11,17,10,'#e8923e',ink,4,1)
 // Miso, the calico chef.
 oval(320,386,93,96,'#fff0c3',ink,3)
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)brass(298+46*i,373+j*26,5)
 path('M244 304 Q316 350 397 302 L384 339 L325 364 L263 339Z',coral,ink,3)
 path('M323 350 Q375 328 389 354 Q353 375 322 350 Q358 370 344 395 Q316 380 323 350',coral)
 dot(323,351,12,'#fc7542',ink)
 path('M232 230 Q217 128 246 145 L293 178 Q318 171 353 179 L406 142 Q426 146 412 227 C463 358 181 368 232 230Z',grad(167,164,'#ffdf92','#fff5cd','#fff6da','#eeb577'),ink,4)
 path('M234 224 Q224 138 246 148 L292 181 Q294 216 251 233Z','#ed8534',null)
 path('M355 180 L405 146 Q424 148 411 226 Q375 227 355 180','#3c3440',null)
 path('M243 202 L240 160 L273 190Z M382 186 L405 158 L403 202Z','#f99078')
 for(const x of [279,365]){
  oval(x,249,11,15,'#302032',ink);dot(x-3,244,4,'#fff')
  oval(x===279?258:388,273,15,7,'#ff9a70',null)
  line('M'+(x-7)+' 226 q7 -6 14 0',ink,3)
 }
 d(4,f=>{if(f)for(let i=0;i<3;i++)line('M'+(-18+i*17)+' -15 l2 16','#a35b36',5)})
 for(const x of [0,1])at(322,278,()=>{
  line('M65 -4 l34 -8 M66 4 l37 3 M65 12 l30 12',ink,2.5)
 },x?1:-1,0,1)
 path('M315 266 Q322 262 329 266 L322 272Z','#e47962')
 line('M322 272 Q317 286 307 277 M322 272 Q327 286 337 277',ink,3)
 path('M266 175 Q230 163 249 132 Q253 122 272 122 C285 77 340 89 351 112 C390 99 408 156 368 170 L364 195 Q318 185 275 201Z','#fff7d6',ink,3)
 path('M268 175 Q317 161 370 169 L364 194 Q317 187 275 201Z','#ffcf87')
 line('M284 171 l-7 -23 M350 165 l6 -24 M316 166 l-1 -18','#bc7447',2.3)
 star(321,180,9,coral)
 // Toasted freckles sit just outside the whisker pads.
 for(const x of [261,382]){
  dot(x,269,1.6,'#a04932');dot(x+6,274,1.3,'#a04932');dot(x-5,275,1.2,'#a04932')
 }
 for(const x of [279,365])dot(x+4,255,1.7,ivory)
 shelf(-5,411,610)
 box(0,431,600,130,grad(431,125,'#c76838','#733035'),null)
 for(let i=0;i<10;i++)line('M0 '+(432+i*14)+'h600','#5c293555')
 for(const x of [257,390]){
  oval(x,406,31,23,ivory,ink,3)
  for(let i=0;i<2;i++)line('M'+(x-10+i*15)+' 426 q-4 -7 0 -12')
 }
 oval(235,506,103,28,teal);oval(231,498,107,27,ivory)
 function bun(x,y,f){
  oval(x,y+6,26,18,'#c2612b');oval(x,y,26,16,f);oval(x,y-1,8,5,'#833e29')
  for(let i=0;i<10;i++)oval(x+17*Math.cos(i*.63),y+10*Math.sin(i*.63),3,1.4,i%2?ivory:gold,null,1,i)
 }
 bun(178,478,'#74343a');bun(275,472,'#ed8081')
 d(7,f=>bun(0,0,f?'#6a3335':'#fc99a0'))
 bun(203,499,'#ef7c79');bun(257,499,'#633438')
 for(let i=0;i<4;i++)loaf(524+i*24,418,.76,i*.14-.21)
 pot(551,429,1.52,'#2f8582')
 line('M455 441 V489',ink,5)
 d(8,f=>at(f?6:-6,0,()=>{
  box(-15,-12,30,24,ivory,ink,4);text('3¢',0,1,17)
 }))
 oval(403,520,80,22,'#833935');oval(401,514,84,22,ivory)
 for(let i=0;i<3;i++)at(367+i*37,495-i%2*13,()=>{
  path('M-27 14 Q-30 -29 0 -26 Q33 -26 28 15 Q0 29 -27 14',gold)
  for(let j=-1;j<2;j++)oval(j*12,-10,4,13,'#b0532a',null,1,.39)
  line('M-23 8 Q0 19 24 7',ivory,3)
 })
 spray(560,564,1.3);flower(555,527,1.03);flower(520,545,.88,ivory)
 at(76,471,()=>{
  box(-64,-46,128,107,'#c87937',ink,8,3);box(-56,-38,112,90,'#173d40',ink,4)
  text('Fresh',0,-12,28,ivory);text('D A I L Y',0,16,15,gold)
  line('M-34 31 Q0 36 34 31',ivory)
 },1,-.09)
}
