// One block from home | 1280 × 720, analytic SVG timeline
const {sin:S,cos:C,PI,abs:A,floor:F,min,max,sqrt,pow}=Math,T=2*PI,D=69
const sat=x=>min(1,max(x,0)),mix=(a,b,t)=>a+(b-a)*t,e=(a,b,t)=>{let u=sat((t-a)/(b-a));return u*u*(3-2*u)},cut=(t,a,b,d=.24)=>e(a,a+d,t)*e(b,b-d,t)
const rnd=i=>{let n=S(i*235.13+5)*6417;return n-F(n)},mod=(x,m)=>((x%m)+m)%m,n=x=>Math.round(x*100)/100
const rep=(N,f)=>Array.from({length:N},(_,i)=>f(i)).join('')
const g=(x,y,b,r=0,s=1,v=s,op=1)=>op<=0?'':`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s)} ${n(v)})" opacity="${n(op)}">${b}</g>`
const paint=c=>c[0]=='@'?'url(#'+c.slice(1)+')':c
const R=(x,y,w,h,c,a=1,r=0)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${paint(c)}" opacity="${n(a)}" rx="${r}"/>`
const O=(x,y,w,h,c,a=1)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w)}" ry="${n(h)}" fill="${paint(c)}" opacity="${n(a)}"/>`
const P=(d,c,l='none',w=0,a=1)=>`<path d="${d}" fill="${paint(c)}" stroke="${paint(l)}" stroke-width="${w}" opacity="${n(a)}"/>`,L=(d,c,w,a=1)=>P(d,'none',c,w,a)
function txt(x,y,s,z,c,anc='start'){
 let chars=[...s].map(v=>glyphs[v]||glyphs['?']),w=chars.reduce((b,a)=>b+a[0],0)
 let start=anc==='start'?0:anc==='end'?-w:-w/2
 return '<g fill="'+c+'" transform="translate('+x+' '+y+') scale('+z/1200+' '+(-z/1200)+')">'+chars.map(([a,b])=>{let k=b?'<path d="'+b+'" transform="translate('+start+' 0)"/>':'';start+=a;return k}).join('')+'</g>'
}
const grad=(id,cs,rad=false,horiz=false)=>{let type=rad?'radialGradient':'linearGradient';return '<'+type+' id="'+id+'" '+(rad?'cx="66%" cy="26%" r="79%"':horiz?'':'x2="0" y2="1"')+'>'+cs.map((v,i)=>'<stop offset="'+i/(cs.length-1)+'" stop-color="'+v.split('/')[0]+'" stop-opacity="'+(v.split('/')[1]||1)+'"/>').join('')+'</'+type+'>'}
const dk='#39223e',pink='#ffbcd9',white='#fff9eb',mint='#53ffdc'
const defs=grad('skin',['#fff2fc','#ffc8e2','#ffa9cd','#d56399'],true)+grad('sock',['#fff3fc','#ffbfdd','#e67ba8'])+grad('limb',['#ffc6de','#ef90b7','#af487e'],true)+grad('eye',['#e9ffac','#b5d577','#769645'],true)+grad('milk',['#fffef9','#fff5f1','#efcfdb'],true)+grad('flare',['#fff0ad/.65','#ffe399/0'],true)+grad('halo',['#80fffc/.56','#80fffc/0'],true)
function pixel(x,y,rows,cs,s=4){return g(x,y,rows.map((r,j)=>r.split('').map((v,i)=>v=='.'?'':R(i,j,1.02,1.02,cs[v])).join('')).join(''),0,s)}
const plus=(x,y,s,c)=>P(`M${x} ${y-s}l${s*.23} ${s*.77}l${s*.77} ${s*.23}l-${s*.77} ${s*.23}l-${s*.23} ${s*.77}l-${s*.23} -${s*.77}l-${s*.77} -${s*.23}l${s*.77} -${s*.23}Z`,c)
function gills(t,far,k){
 const side=far?1:-1
 return rep(3,i=>{
 let q=i-1,h=6*S(t*6+i*.72)+k*3*S(25*t),s=far?.89:1
 return g(far?68:-54,q*34-3,
 g(0,0,pixel(0,-12,['...233.','0112333','0112233','....12.'],far?['#9c3464','#bd396a','#df5487','#fa86ae']:['#922459','#b93970','#eb568b','#ff8bb3'],7.8),q*29-3+h),0,side*s,s)
 })
}
function head(t,b,l,k,look,ev){
 let eye=(x,y,s)=>g(x,y,l>.25?pixel(-16,-7,['..111..','.11.11.','11...11'],[white,dk],5):R(-17,-18,35,35,'#70934a')+R(-14,-16,32,30,'#bbd976')+R(-6+4*look,-11,20,24,'#24162d')+R(5+4*look,-9,6,6,white),0,s,l>.25?s:s*(1-.96*b))
 let h=9+31*k
 return gills(t,true,l)+cube(-66,-51,136,109,'#ffc4df',13)+R(-66,-51,39,109,'#d6558f',.32)+R(-26,46,97,12,'#ed88b5')+R(-60,-41,17,17,'#ffe5ec',.56)+R(-44,-24,14,14,'#d95b93',.39)+R(28,-50,29,9,'#fff4fa',.65)+gills(t,false,l)+
 g(0,0,eye(61-25*l,-8-10*l,.74+.22*l)+eye(1-33*l,-8-8*l,1)+R(-14-22*l,11,22,6,'#fa7999',.68)+
 (l>.08?g(28-25*l,13-6*l,R(-33,-8,66,h,'#601138')+R(-27,0,54,h,'#33132a')+R(-28,-6,56,7,white)+R(-14,h-12,28,9,'#f97090')+R(-18,h-4,36,4,white),0,l,l):R(20,18,43,4,dk)),0,1,1,ev)+g(0,0,R(-5,-9,12,16,dk)+R(57,-9,10,16,dk)+R(19,13,21,6,'#c46289'),0,1,1,1-ev)
}
function tail(t,s=1){
 return g(-57,-26,pixel(-144,-16,['...........00122','.......001122323','...0011223333211','001123332211100.','012221100.......','01100...........','00..............'],['#963262','#c84a82','#ef77a2','#ffb8d1'],9),-7+S(7*t)*11,s,1)
}
function limb(d,w,back){
 let v=d.match(/-?[.\d]+(?:e-?\d+)?/ig).map(Number)
 function bone(a,b,x,y,W){
 let len=Math.hypot(x-a,y-b),c=back?'#d46a98':'#ffb6d6'
 return g(a,b,R(-W*.31,-W*.5,len+W*.62,W,back?'#913461':'#b94d80')+R(-W*.31,-W*.5,len+W*.62,W*.81,c)+R(-W*.31,-W*.5,len+W*.62,W*.17,white,.34)+R(len*.55,-W*.1,W*.21,W*.22,'#e6508a',.34),Math.atan2(y-b,x-a)*180/PI)}
 return bone(...v.slice(0,4),w)+(v.length>4?bone(...v.slice(2,6),w):'')
}
const foot=(x,y,r,back)=>g(x,y,cube(-17,-23,53,22,back?'#c75f90':'#f793bc',5)+rep(3,i=>R(16+i*8,-12,7,12,back?'#843056':'#aa386f')),r)
function hand(x,y,r,back){return g(x,y,R(-15,-15,30,30,back?'#d36492':'#ffb4ce')+rep(3,i=>R(5,-13+i*9,19,8,back?'#89285a':'#b13d78')),r)}
function torso(t,ev,l,k,bend,walk,look,coreOnly=false){
 let hx=13+35*bend-35*l+42*(1-ev),hy=-131-13*l+24*bend+5*k+69*(1-ev),b=pow(max(0,C(2.47*t)),130)
 let body=cube(-71,-66,142,113,'#f396ba',15)+P(`M-61 -43 L${hx-56} ${hy+24}h105L71 -46Z`,'#ffb1d3')+R(-42,-72,116,101,'#ffbad8')+R(-71,1,34,46,'#df6798')+R(-48,47,106,11,'#d26599')
 let skin=body+cube(-9,-53,88+6*k,93+3*k,'#ffede8',8)+R(-9,27,89,13,'#edced6')+R(-63,-30,15,16,'#db639f',.34)+R(-48,-45,13,15,'#db639f',.26)+R(-66,-3,10,11,'#ffdceb',.5)
 return coreOnly?skin:tail(t,1.1-.18*ev)+skin+g(hx,hy,head(t,b,l,k,look,ev),-6*walk+21*bend-l*(23+10*k)+1.6*S(t*6),1.04)
}
function cycle(t,a,back){
 let i=chapter(t),c=finishes[i],bar=(d,w=12)=>L(d,'#1c2336',w+5)+L(d,c,w)+L(d,i<11?'#ffc876':'#aafffa',w*.25)
 return back?machineWheel(t,-119)+machineWheel(t,141)+L('M-119 -87L-8 -118M-119 -65L-8 -70','#4d4150',5):
 bar('M-119 -76L-8 -94L-56 -215L-119 -76M-44 -179L99 -185L-8 -94M141 -76L93 -207',10)+L('M-46 -184L-63 -224M98 -195L87 -239L137 -254','#3f4559',11)+L('M-86 -224L-37 -224',dk,17)+L('M116 -250L142 -256',dk,14)+O(99,-251,11,10,'#ffb02a')+O(102,-255,6,4,white)+
 equipment(t,i)+g(-8,-94,O(0,0,26,26,dk)+O(0,0,20,20,'#ffb029')+rep(6,i=>g(0,0,O(0,14,4,4,dk),60*i)),a*180/PI)
}
function rider(t,l,k,bend,look,mount=1){
 let a=t*T*.625,hipx=-48,hipy=-260-3*C(2*a)+k*5
 let leg=back=>{
 let an=a+(back?PI:0),x=-8+41*C(an),y=-94+41*S(an),u=hipx+(back?26:-18),v=hipy+30,dx=x-7-u,dy=y-14-v,d=Math.hypot(dx,dy),j=sqrt(max(0,86**2-d*d/4)),kx=u+dx/2+j*dy/d,ky=v+dy/2-j*dx/d
 return L('M-8 -94L'+x+' '+y,'#35314b',9)+R(x-24,y-3,49,10,dk,1,3)+R(x-16,y,29,4,'#ffb331')+limb(`M${u} ${v}L${kx} ${ky}L${x-7} ${y-14}`,42,back)+limb('M'+u+' '+v+'L'+kx+' '+ky,54,back)+foot(x-7,y,6*C(an),back)}
 function arm(back){let s=back?1:-1,x=mix(132+9*s,hipx+24+s*26,l),y=mix(-252-7*s,hipy+4+5*k,l),u=hipx+12+s*39,v=hipy-64+l*23
 return limb(`M${u} ${v} Q${mix(48,hipx+s*89,l)} ${mix(-229,hipy+11,l)} ${x} ${y}`,36,back)+hand(x,y,mix(47,back?160:13,l),back)}
 return cycle(t,a,true)+leg(true)+g(0,0,arm(true),0,1,1,1-l)+cycle(t,a,false)+g(hipx,hipy,torso(t,1,l,k,bend,0,look),3* S(a)-2*l,1+.035*k,1-.04*k)+leg(false)+g(0,0,limb('M28 -294 Q65 -266 12 -253',30,false)+hand(10,-253+5*k,163,false),0,1,1,l)+arm(false)+O(-8,-94,7,7,white)
}


// World construction
const worlds=['农耕聚落','古埃及','罗马水道','唐宋灯市','大航海','工业革命','信息时代','太空时代','重返河岸']
const palettes=[
'39b5de a2eeff fff1c8 89d3c1 49b59a 238567 bde94d 76ba32 995734',
'cc5c62 ffaa55 ffe6a2 e99a5a c66943 97403a fff0a0 e9a754 ad503d',
'2268c6 63d6f1 e5fff8 7ccddb 428eb4 244379 9effc7 33c4ac 286689',
'31245e 9d5186 ffad68 ac668b 634478 353760 fcbd76 ba4339 6b2e41',
'6282c0 b2dff6 fff8ed 9cadcf 6a7fb1 375186 efffff b1def7 5370a3',
'633850 e16a42 ffd37e d87244 9a4649 532e44 ffd489 a4583b 562b3e',
'100e37 483394 a052a4 543d8d 2d2366 181738 85ffff 4752a4 191537',
'070724 252169 b04895 6c49a1 37276a 15164b 88fafa 4abaa9 252457',
'513685 e77a91 ffd58a a1729d 715186 3f4167 ffee83 a4af55 613d56'].map(s=>s.split(' ').map(c=>'#'+c))
function cube(x,y,w,h,c,d=8,shade=.22){
 return R(x,y,w+.25,h+.3,c)+P(`M${x} ${y}l${d} -${d}h${w}l-${d} ${d}Z`,c)+P(`M${x} ${y}l${d} -${d}h${w}l-${d} ${d}Z`,'#fff9db','none',0,shade)+P(`M${x+w} ${y}l${d} -${d}v${h}l-${d} ${d}Z`,c)+P(`M${x+w} ${y}l${d} -${d}v${h}l-${d} ${d}Z`,'#180f3c','none',0,shade)
}
function dots(x,y,w,h,N,c,size,seed=0){return rep(N,i=>R(x+F(rnd(i+seed)*w),y+F(rnd(13*i+seed)*h),size*(1+F(2*rnd(i-3))),size,c,.13+.28*rnd(i-6)))}
function repeat(dist,offset,fn,margin=480){let a=F((offset-margin)/dist);return rep(Math.ceil((1280+margin*2)/dist)+1,i=>{let x=(i+a)*dist-offset;return x>1280+margin?'':fn(x,i+a)})}
function sky(t,id,u,p){
 let night=[3,6,7,8].includes(id),y=id===7?200:165+55*S(u*.52),x=1010-u*15
 let s=R(-50,-50,1390,810,'@sky')
 if(night)s+=rep(88,i=>g(mod(rnd(i)*1500-t*5,1500)-60,rnd(i+4)*380,i%9?R(0,0,3,3,white):plus(0,0,8,white),0,1,1,.59+.38*C(t*4+i)))
 if(id!==6&&id!==7)s+=g(x,y,O(-82,89,310,310,'@flare')+R(-53,-53,106,106,night?'#ffebba':'#fff9cf')+R(-70,-70,140,140,white,.16)+R(-92,-92,184,184,white,.07)+(id==3?R(-57,-55,80,83,'#764480'):''))
 if(id!==7)s+=repeat(246,18*t,(x,i)=>g(x,60+F(rnd(i)*190),P('M0 0h36v-15h48v-19h78v23h42v13h36v12H0Z',white)+R(51,21,83,5,white)+R(253,5,35,7,white),0,.5+rnd(i-12),.7,id===6?.07:.28))
 return s
}
function hill(t,id,p,j){
 let z=32+j*11,off=t*(j?54:21),s='',a=F(off/z)-2
 for(let i=a;i<a+48;i++){
 let h=F((2.3+S(i*.44+4*j)+.64*S(i*.94)+rnd(i)*.83)*(j?1.48:2.42)),x=i*z-off,y=500-h*z*.72+37*j
 s+=R(x,y,z+.6,560-y,p[3+j])+R(x,y,z+.6,12,'#fff7da',.16)+R(x,y+12,z*.45,510-y,'#372663',.065)
 if(id==4&&h>=6)s+=R(x,y,z+1,(h-5)*15,'#e1fcff',.84)
 }
 return s
}
function oak(x,y,s,i,id,t){
 let c=id===8?['#a43d63','#ef677c','#ff9781']:['#27894d','#64be3d','#97d943']
 return g(x,y,cube(-21,-138,42,140,'#824034',12)+R(-16,-128,7,122,'#e99a50',.5)+g(0,-120,rep(3,j=>{let w=[174,202,116][j];return cube(-w/2,-j*44,w,48,c[j],14)+dots(-w/2+2,-j*44+2,w-22,33,14,'#dbff8d',10,i+j)}),1.4*S(t*2+i)),0,s)
}
function flower(x,y,i,t){return g(x,y,R(-3,-22,6,22,'#208054')+R(1,-14,10,5,'#398334')+pixel(-11,-36,['.111.','11011','.111.'],['#ffc526',[white,'#ff587f','#ffe784'][mod(i,3)]],5),6*S(t*4+i))}
function meadow(t,id,u,p,off){
 let s=hill(t,id,p,0)+hill(t,id,p,1)+R(0,406,1280,154,id==8?'#845c9e':'#31b6bc')
 s+=rep(63,i=>R(mod(1600*rnd(i)-67*t,1600)-100,410+110*rnd(i+45),20+100*rnd(i+3),4,white,.34+.22*S(i+t*4)))
 s+=repeat(445,off*.53,(x,i)=>g(x,456,cube(-90,-25,225,32,p[5])+cube(-90,-42,225,19,p[7])+oak(24,-42,.64+.36*rnd(i),i,id,t)+flower(-70,-43,i,t)))
 return s
}
function monument(t,u,p){
 let s=hill(t,1,p,0)
 s+=repeat(570,t*49,(x,i)=>g(x,490,rep(16,j=>cube(-218+j*13,-j*18,444-26*j,19,j==15?'#ffe59c':'#efa34c',8)+R(15+4*j,-18*j,211-j*17>0?211-j*17:3,18,'#b65333',.54)),0,.7+.5*rnd(i)))
 let x=1250-u*83
 s+=R(0,450,1280,120,p[4])+g(x,485,cube(-196,-91,389,95,'#d67737',19)+cube(-154,-136,308,46,'#f5a645',15)+rep(4,j=>cube(-133+j*73,-87,38,88,'#ffb951',8))+
 rep(2,i=>g(i?112:-112,-232,rep(3,j=>g(0,0,pixel(0,-22,['..111','01122','022..'],['#85353c','#ffb340','#bf532c'],22),j*45-52)),0,i?1:-1,1))+
 cube(-119,-332,238,211,'#ffbb52',24)+R(-119,-317,238,19,'#963b32')+R(-119,-302,238,8,'#24adab')+R(-18,-339,36,55,'#984333')+R(-9,-330,18,36,mint)+
 rep(2,i=>g(i?65:-65,-237,R(-27,-25,54,50,'#823538')+R(-20,-22,40,36,'#ffe897')+R(-11-10*e(1,2,u),-17,21,28,'#402539'),0,1,1-.95*pow(max(0,C((u-2.5)*3)),90)))+R(-48,-168,96,7,'#813034')+dots(-114,-210,190,65,12,'#a34424',12))
 return s+repeat(570,t*217,(x,i)=>g(x,530,cube(-23,-52,46,55,'#237c60')+cube(-53,-87,26,59,'#1e976a')+cube(-25,-122,49,113,'#32a66e')+cube(22,-68,20,33,'#18795f')+R(-14,-137,16,14,'#ff4d64'),0,.67+.4*rnd(i)))
}
function pagoda(x,y,sc){
 let s=cube(-52,-60,104,65,'#682c4e')
 for(let i=0;i<5;i++){let w=83-i*10;s+=g(0,-51-i*49,cube(-w*.6,-38,w*1.2,38,'#b43646')+rep(4,j=>R(-w*.51+j*w*.27,-31,w*.16,21,'#ffd882'))+P('M-'+w+' -54v14h'+2*w+'v-14h-15v-9h-'+(w-30)+'v-10h-30v10h-'+(w-30)+'v9Z','#243154')+R(-w,-41,w*2,4,'#ff9662'))}
 return g(x,y,s+R(-4,-356,8,55,'#ffb950')+R(-10,-340,20,10,'#ffb950'),0,sc)
}
function lanterns(t,u,p){
 let s=hill(t,3,p,0)+hill(t,3,p,1)+repeat(436,t*81,(x,i)=>pagoda(x,488,.46+.5*rnd(i)))+R(0,460,1280,93,'#483560')
 // A segmented festival dragon flies in a sine wave
 for(let j=25;j>=0;j--){
 let x=1530-u*237+j*34,y=165+51*S(.009*x+t*3)
 s+=g(x,y,j?cube(-17,-15,38,29,'#dc3c43',5)+R(-15,8,36,8,'#ffd974')+R(-12,-31,10,14,'#ff9831'):pixel(-58,-64,['......1..1..','.....11.11..','....11111...','...222222212','..2200022221','222203022221','122222222222','11112221111.','0...000.....','222222......'],[white,'#ffb92c','#ef4449',dk],10)+L('M-50 6q-40 63 43 60t40 28','#ffd452',4),14*C(.009*x+t*3),min(1,(27-j)/6))
 }
 return s+rep(24,i=>g(mod(rnd(i)*1570-116*t,1570)-80,610-mod(i*168+t*51,690),O(-12,10,78,78,'@flare')+R(-11,-24,22,62,'#ffa92e')+R(-19,-18,38,44,'#ff5638')+R(-10,-18,20,44,'#ffaf35')+R(-8,4,16,12,'#ffea7e'),4*S(i+t*3),.24+.55*rnd(i-5)))
}
function train(t,u,p){
 let s=hill(t,5,p,0)+repeat(355,64*t,(x,i)=>g(x,456,cube(-100,-142,235,153,p[4])+cube(-90,-225,35,142,p[4])+cube(-46,-201,29,142,p[4])+rep(6,j=>R(-79+j*33,-113,20,38,'#ffbe4c'))+R(-54,-60,102,60,p[5]),0,.75+.33*rnd(i)))
 s+=repeat(270,139*t,(x,i)=>g(x,461,R(0,-16,271,26,dk)+R(0,0,38,124,dk)+L('M0 100L142 4L270 100',dk,14)+R(0,-26,271,9,'#ae5642')))
 let x=1180-u*305
 const wheels=rep(3,j=>g(52+j*94,-38,O(0,0,39,39,dk)+O(0,0,32,32,'#ba5637')+rep(4,k=>g(0,0,R(-3,-32,6,64,'#55283c'),45*k))+O(0,0,10,10,'#ffcf63'),-t*244))+R(50+22*C(-t*4.26),-44+22*S(-t*4.26),191,11,'#ffc57f')
 return s+g(x,435,rep(5,i=>x+306+i*314>1400||x+306+i*314< -450?"":g(306+i*314,0,wheels+cube(0,-183,298,126,'#287076')+R(-5,-203,310,22,dk)+R(0,-92,298,9,'#ffa94d')+rep(5,k=>R(15+k*56,-159,43,47,'#ffd690')+R(19+k*56,-155,32,8,'#ffa156'))))+
 wheels+cube(5,-158,276,94,'#4a3640')+cube(29,-243,36,87,dk)+cube(21,-245,52,20,'#c34b3e')+cube(166,-222,125,152,'#ba4334')+R(183,-207,88,62,dk)+R(190,-199,74,51,'#ffd171')+cube(150,-245,153,26,dk)+R(9,-86,288,12,'#ffa63e')+O(0,-114,21,21,'#ffef92')+O(-32,-85,116,116,'@flare')+
 rep(14,j=>{let k=mod(j+t*6,14);return R(30+k*28,-267-k*14+9*S(k),35+k*6,32+k*4,'#ffebc8',1-k/14)}))
}
function city(t,u,p){
 let s=''
 for(let j=0;j<2;j++)s+=repeat(j?227:148,t*(j?99:32),(x,i)=>{
 let h=F(rnd(i+22*j)*240+140)+140*(1-j),w=j?184:140,c=mod(i,2)?'#ff59ac':mint
 return g(x,520-h,cube(0,0,w,h,p[4+j],12)+R(15,-36,18,40,p[4+j])+R(18,-63,5,29,c)+rep(6,k=>R(14+k*21,20,9,h-50,c,.2*rnd(k+i)))+rep(6,k=>R(9,22+k*22,w-16,8,c,rnd(i*8+k)*.55))+(j?R(w-45,8,48,180,c)+R(w-41,12,40,172,dk)+rep(3,k=>txt(w-22,60+k*51,['云吞面','不打烊','修单车','一条街'][mod(i,4)][k],32,c,'middle')):''))})
 s+=tower(t,u)+repeat(434,t*240,(x,i)=>g(x,458,R(-153,0,153,6,'#ff469e',.4)+R(0,-22,109,36,'#121434')+R(22,-38,64,22,'#43326c')+R(68,-35,16,16,mint)+R(0,6,109,5,'#ff7587')+R(98,-15,16,8,white)+R(11,12,19,11,dk)+R(81,12,19,11,dk)))+R(0,481,1280,16,'#281944')
 return s+repeat(380,t*241,(x,i)=>g(x,525,R(0,-175,8,190,dk)+R(-40,-182,88,9,mint)+O(-46,-148,179,175,'@halo')+R(0,-50,381,12,dk)+R(0,-44,381,4,'#f44591')))
}
function space(t,u,p){
 let x=991-55*u,y=264
 let s=g(x,y,O(-75,50,441,405,'@halo')+O(0,0,191,191,'@planet')+P('M-183 52Q-80 139 72 91T177 -71Q200 10 154 111Q22 217 -144 125Z','#fff','none',0,.13)+g(0,0,L('M-348 0A348 63 0 1 0 348 0','#ffb09e',29)+L('M-381 0A381 75 0 1 0 381 0',white,5),-23))
 s+=rep(15,i=>g(mod(rnd(i)*1721-t*55,1721)-200,rnd(i-5)*520,cube(0,0,22,22,'#71509f'),t*15+i*41,.4+1.3*rnd(i-8)))
 // migratory space whale, luminous segmented tail
 let v=t*3
 s+=g(2040-u*236,173+53*S(u*1.4),rep(9,j=>g(215+22*j,27*S(v-j*.4),R(0,-42+4*j,32,85-8*j,'#459cdb')+R(0,24-4*j,34,19,'#94fffb')))+g(410,25*S(v-3.2),pixel(-21,-52,['.....11','..1111','11111','1111','11111','...1111','.....111'],[white,'#56e6ed'],16),24*C(v-3.2))+pixel(-56,-96,['..........222222......','......2222111111222...','...22211111111111112..','.22111111111111111112.','2111111111111111111111','2111134111111111111111','2111144111122221111122','3222222222211122222233','.3333333333211123333..','....3333333321112.....','.............22222....'],[white,'#357bcd','#54dcf5','#b1fffe','#17204e'],14)+rep(12,i=>plus(204+i*28,64*S(t*2+i)+21,4+3*C(t*6+i),mint)),6*C(u*1.4))
 s+=rep(21,j=>g(1323-mod(546*t+j*146,1620),rnd(j+185)*439,R(0,0,34+92*rnd(j),3,j%2?mint:white,.48),-8))
 return s+repeat(215,t*151,(x,i)=>g(x,495+25*S(i+t),cube(-60,0,120,40,p[4],16)+R(-46,16,88,4,mint)+R(0,40,11,72,mint,.24)))
}
function road(t,id,p,off){
 let start=id===0?492-off:-100,last=id===8?max(928,1820-off):1400
 let s=R(start,509,last-start,79,p[6])+R(start,553,last-start,20,p[7])
 s+=repeat(80,off,(x,i)=>{
 if(x<start-79||x>=last)return ''
 let a=max(x,start),w=min(81,last-a)
 return g(a,0,R(0,515,w,35,p[7],.26)+R(0,525,28,6,white,.46)+R(0,573,w,149,p[8])+R(0,570,w,16,p[7])+R(0,580,20,13,p[7])+R(28,580,29,19,p[7])+R(0,597,79,4,dk,.08)+dots(1,605,55,102,10,i%2?dk:p[7],11,i*8)+R(0,575,3,147,dk,.16)+R(0,656,80,4,dk,.19)+
 (id>=6&&id<8?R(0,562,w,6,white)+R(9,606,58,6,id===7?mint:'#fd57c6')+R(0,649,w,6,mint,.43):''))
 },120)
 if(id===0||id===8)s+=R(id?last:0,553,id?1420-last:max(0,start),195,'@water')+rep(20,i=>{
 let x=mod(938*rnd(i)+t*42,600)
 return (id?last+x<1360:x<start-50)?R(id?last+x:x,566+130*rnd(i+4),14+36*rnd(i),6,white,.56):''})
 return s
}
function world(t,id,u,p,off){
 let s=sky(t,id,u,p)+[meadow,monument,aqueduct,lanterns,sails,train,city,space,meadow][id](t,...(id===0||id===8?[id,u,p,off]:[u,p]))
 if([0,1,3,4,5,8].includes(id))s+=repeat(130,off*.86,(x,i)=>x<(id===0?512-off:0)||x>=(id===8?max(928,1820-off):1350)?'':g(x,510,R(-8,-23,42,24,p[5])+R(5,-40,18,23,p[5])+(id===0||id===8?flower(32,-13,i,t):'')),140)
 return s+(id===0?g(0,0,fields(t,off),0,1,1,e(4.45,5,t)):id===3?shops(t):'')+road(t,id,p,off)
}


function splash(t,x,y){
 if(t<=0||t>1.1)return ''
 return rep(34,i=>{let v=t*(.82+.43*rnd(i+5)),w=8+14*rnd(i+11);return g(x+(rnd(i)-.5)*v*586,y+v*(745*v-422-334*rnd(i)),R(0,0,w,w,i%2?white:'#5affff'),i+56*t,1,1,1-e(.68,1.07,t))})+g(x,y,O(0,0,179*t,35*t,white,.42)+O(0,0,141*t,24*t,'#46d9ff'),0,1,1,1-e(.32,.78,t))
}
function evolve(t,off){
 // Keep a diagonal swim stroke until the forefeet catch the bank.
 const landing=e(1.12,1.46,t),up=e(2.02,3.74,t),grow=e(1.71,3.96,t),reach=e(4.1,4.95,t),ride=e(4.17,4.96,t)
 let stroke=S(t*9),a=sat((t-.53)/.91),leap=4*a*(1-a),pitch=-23*S(T*a),dt=t-1.45
 let x=mix(251+79*t,590+dt*24,e(.45,1.45,t))-105*e(2,4.07,t)+5*e(4,4.25,t)
 // Hip, chest and head follow different curves. The rear foot stays on a fixed block through stance.
 x=mix(x,552,reach)
 let hipH=42+128*up+10*grow+6*S(18*t)*landing-30*cut(t,4.05,4.51,.23)
 let y=mix(601+8*stroke,560-hipH,e(.47,1.35,t))-199*leap+14*cut(t,1.36,1.68,.14)
 y=mix(y,300-3*C(t*T*1.25),reach)-76*S(PI*reach)
 let perspective=(1-e(.51,1.31,t)),wriggle=stroke*(1-up)
 let Lx=mix(101+6*wriggle,12,up),Ly=mix(2+9*wriggle,-76,up)
 let headX=mix(Lx+59,13,up),headY=mix(Ly-13,-131,up)
 let size=.70+.34*grow
 let bits='',tailSwing=S(8*t-.53),mid=1-up
 for(let i=10;i>=0;i--){
 let v=i/10,z=1.5+8*grow
 let tx=-21-12*i-14*i*grow*.37,ty=-5-24*up-57*perspective*v+(10+16*v)*S(8*t-2*v)-19*grow*v
 bits+=R(tx,ty-20,16+z,40-11*v,'#873458')+R(tx,ty-17,16+z,29-11*v,i%3?'#ce5589':'#ee80af')+R(tx,ty-11,16+z,10,i%3?'#ffb3d5':'#ffe1ef')
 }
 let trunk=''
 // A soft hinge between pelvis and rib cage. Width grows independently of height.
 let width=57+76*grow,angle=Math.atan2(Ly,Lx)*180/PI,len=Math.hypot(Lx,Ly)
 trunk+=g(0,0,R(-22-22*up,-width*.52,len+50+24*grow,width,'#ed86af')+R(-21-21*up,-width*.52,len+47+24*grow,width*.77,'#ffbfd9')+R(-21-21*up,-width*.52,len+47+24*grow,14,'#ffdae8')+R(-17,-width*.49,18,12,'#ffebf5')+R(31,width*.18,14,14,'#ec80ac')+R(60,width*.19,10,10,'#ec80ac')+R(-18,-width*.5-11*mid,len+21,12*mid,'#a8396f'),angle)
 trunk+=g(0,-19,cube(-13,-52,87,102,'#ffece9',7),0,1,1,grow)
 let hd=g(headX,headY,head(t,0,0,0,1,e(2.67,3.06,t)),3*S(12*t)*grow,size)
 // The first view is an oblique projection of the reference animal's cuboids.
 let aqu=swimmer(t,perspective,headX,headY,Lx,wriggle)
 let ready=e(3.08,3.91,t)
 let stem=ready===0?bits:g(0,0,bits,0,1-.98*ready,1-.3*ready,1-e(.72,.93,ready))+g(-35*(1-ready),-21*(1-ready),tail(t,.92),19*(1-ready),.68+.32*ready,.38+.62*ready,e(0,.23,ready))
 let core=ready===0?trunk:g(0,0,trunk,0,1-.46*ready,1-.28*ready,1-e(.68,.93,ready))+g(0,0,torso(t,1,0,0,0,0,1,true),0,.5+.5*ready,.68+.32*ready,min(1,ready*4))
 let stand=g(0,0,stem+core+hd,3*S(t*T*.625)*reach)
 function leg(front,far){
 let side=far?1:-1
 let phase=mod((t-1.34)/.72+(far?.5:0)+(front?.74:0),1)
 let contact=.58,frac=phase/contact
 let stride=phase<contact?.5-frac:e(contact,1,phase)-.5
 let swing=phase<contact?0:S(PI*(phase-contact)/(1-contact))
 let ax=front?Lx+side*30*up:side*(10+13*up),ay=front?Ly:19*up
 let m=front?e(2.04,2.94,t):0
 let bx=ax+stride*(83+12*up)+(front?14:0),by=560-y-(front?10:0)-swing*(18+21*grow)-6*(far?1:0)
 by=mix(ay+36+7*S(t*12+side),by,e(front?1.28:1.32,front?1.44:1.51,t))
 bx=mix(bx,21+side*21+31*S(T*dt/.72+(far?PI:0)),m)
 by=mix(by,25+12*C(T*dt/.72),m)
 let an=5*T*.625+(far?PI:0)
 let mount=front?e(4.02,4.68,t):e(4.19,4.99,t)
 bx=mix(bx,front?180+9*side:33+41*C(an),mount)
 by=mix(by,front?8-7*side:166+41*S(an),mount)
 if(front)by-=min(72,560-y-186)*4*mount*(1-mount)*.65
 let tx=front?bx:bx-4,ty=front?by:by-12
 let kx=(ax+tx)*.5+(front?-1:1)*(19+18*up+14*swing),ky=(ay+ty)*.5-10-13*swing
 if(front){kx=mix(kx,96,mount);ky=mix(ky,31,mount)}
 else {let dx=tx-ax,dy=ty-ay,d=max(1,Math.hypot(dx,dy)),j=sqrt(max(0,86**2-d*d/4));kx=mix(kx,ax+dx/2+dy*j/d,mount);ky=mix(ky,ay+dy/2-dx*j/d,mount)}
 let w=16+grow*(front?20:26)
 return limb('M'+ax+' '+ay+'L'+kx+' '+ky+'L'+tx+' '+ty,w,far)+g(bx,by,front?hand(0,-8*(1-m),mix(6,47,mount),far):foot(-5,0,-10*swing,far),0,.48+.52*grow)
 }
 let walker=leg(false,true)+leg(true,true)+stand+leg(false,false)+leg(true,false)
 let body=t<1.29?aqu:walker
 return O(x+20,561,132+25*grow,10,'#221b37',.26*landing)+g(x,y,body,pitch)
}
function swimmer(t,r,hx,hy,span,wave){
 // Project the front plane toward camera, letting the body swing into side view.
 const pp=(a,b)=>mix(a,b,r),poly=(v,w,c)=>P('M'+v.map((u,i)=>n(pp(u,w[i]))).join(' ')+'Z',c)
 let s=''
 for(let i=11;i>=0;i--){
 let v=i/11,y=pp(-5+(10+16*v)*S(t*8-2*v),-22-4.3*i+9*S(t*8-i*.25)),x=-16-12*i
 s+=R(x,y-20,17,40-9*v,'#79345a')+R(x,y-16,17,29-8*v,i%3?'#b84375':'#e96e9f')+R(x,y-10,17,11,i%4?'#fa99c1':'#ffd9f1')}
 const paddles=(f)=>rep(2,j=>g(9+(span-3)*j,f?-29*r:15,R(-10,-3,21,54,'#a44471')+R(-8,4,15,43,'#f5709c')+R(-6,32,14,11,'#ffbcda')+R(-9,46,20,6,'#8b285c'),pp(24*S(t*12+j+2*f),f?143:34)+13*S(11*t+3*j)))
 s+=paddles(true)+poly([-21,-29,-21,-29,128,-29,128,-29],[-21,-37,30,-59,154,-12,97,21],'#ffd4e9')+poly([-21,-29,128,-29,128,28,-21,28],[-21,-37,97,9,97,51,-21,6],'#ce729d')+poly([-21,-29,128,-29,128,13,-21,13],[-21,-37,97,9,97,30,-21,-17],'#f599bb')+poly([-19,-28,109,-28,109,-39,-19,-39],[-28,-45,90,1,90,-13,-28,-59],'#a43b6c')+poly([-19,-39,109,-39,116,-43,-11,-43],[-30,-62,90,-16,98,-20,-22,-67],'#e85b92')+paddles(false)
 let cx=pp(hx,132),cy=pp(hy,17)
 let face=poly([-46,-36,-36,-45,58,-45,49,-36],[-82,-36,-6,-69,63,-42,-14,-7],'#ffcae8')+poly([-46,-36,-18,-36,-18,40,-46,40],[-82,-36,-14,-7,-14,55,-82,24],'#c9799e')+poly([-18,-36,49,-36,49,40,-18,40],[-14,-7,63,-42,63,21,-14,55],'#ffb8d6')+poly([-18,32,49,32,49,40,-18,40],[-14,38,63,4,63,21,-14,55],'#ce759e')+poly([-4,-6,5,-6,5,5,-4,5,-4,5,-4,-6],[-14,9,-3,4,-3,16,-14,21,-22,17,-22,5],'#291039')+poly([40,-6,47,-6,47,5,40,5],[53,-21,63,-26,63,-14,53,-9],'#291039')+poly([13,9,28,9,28,14,13,14],[14,5,34,-4,34,6,14,15],'#a74874')
 return s+g(cx,cy,g(0,0,gills(t,true,0),0,.7,.7,1-r)+face+g(-22*r,-14*r,gills(t,false,0),-12*r,.7,.7)+g(-2,-60,R(-4,-17,10,21,'#b84876'),7*wave,1,1,r))
}
function riverBits(t){
 return g(0,0,rep(14,j=>g(mod(73*j+14*S(j+3*t),470),712-mod(53*j+93*t,173),L('M0 0h11v11H0Z',white,2)+R(1,1,4,4,white),0,.45+rnd(j),.45+rnd(j),.68))+rep(6,j=>g(j*71,557+4*S(t*4+j),R(0,-5,43,7,'#effeff',.86)+R(22,4,21,3,white,.64)))+rep(3,j=>g(16+j*36,720,R(-4,-47,9,80,'#217790')+R(-14,-74,13,42,'#2daba2')+R(0,-59,13,34,'#52c5a2'),S(t*2+j)*9)),0,1,1,e(1.53,.69,t))
}
function particles(t,id){
 if(id==4)return rep(7,i=>g(mod(1500*rnd(i)-t*96,1500)-80,85+67*rnd(i-1)+16*S(t+i),P('M-21 -5L0 2L21 -5L0 8Z',white),0,1,.6+.39*C(t*6+i)))
 if(id==6)return rep(130,i=>g(mod(rnd(i)*1512-t*389,1490),mod(rnd(i-6)*822+t*916,860)-72,R(0,0,2,16+i%35,'#9af7ff',.4),24))
 return rep(35,i=>{let x=mod(1536*rnd(i)-t*(154+3*i),1536)-64,y=mod(800*rnd(i-16)-t*36+14*S(i+3*t),780)
 return id===7||id===2?plus(x,y,5+4*C(t*5+i),white):g(x,y,R(-4,-4,12,7,id===8?'#ffc5d6':id===0?'#e9ff93':'#ffda72',.78),t*117+i*4)})
}
const times=[0,10,17,24,31,38,45,52,59,69],years=[-3599,-2550,-290,620,1340,1760,1970,2026,2401,2401]
function stamp(t,id){
 let i=chapter(t),year=Math.round(mix(century[i],century[i+1],sat((t-cuts[i])/(cuts[i+1]-cuts[i])))),age=year+3599
 return [age,year<1?'公元前 '+(1-year):'公元 '+year]
}
function hud(t,id){
 let [age,date]=stamp(t,id),a=e(4.85,5.25,t)*e(60.45,60,t)
 let heart=pixel(0,0,['.11.11.','1221111','1211111','1111111','.11111.','..111..','...1...'],[dk,'#ff5170','#ffa894'],4)
 let s=g(38,36,R(5,5,279,83,'#152039',.55)+R(0,0,279,83,'#1c1933',.84)+R(0,0,6,83,mint)+txt(22,34,chapters[chapter(t)],24,white)+txt(22,65,date+' 年',20,'#bffbf7')+rep(3,i=>g(160+37*i,23,heart,0,.92+.08*S(6*t-i)))+R(158,61,102,5,'#505775')+R(158,61,102*age/6000,5,mint),0,1,1,a)
 s+=g(1239,73,txt(2,3,'已骑 '+age+' 年',28,dk,'end')+txt(0,0,'已骑 '+age+' 年',28,white,'end'),0,1,1,a)
 let b=cut(t,60.2,66.12,.22)
 if(b)s+=g(813,157-35*b,R(7,8,408,197,'#221a37',.52)+R(0,0,408,197,'#181932',.95)+R(0,0,408,6,'#ffd17c')+txt(26,51,'骑行结算',26,'#ffda91')+txt(379,51,'公元 2401 年',19,'#ffda91','end')+R(26,69,353,2,'#645574')+txt(26,110,'累计骑行',25,white)+txt(379,110,'6000 年',28,white,'end')+g(0,0,txt(26,165,'距出生点',29,mint)+txt(379,166,'1 格',43,mint,'end'),0,1,1,e(60.85,61.03,t)),0,1,1,b)
 return s
}
function original(t){
 let id=min(8,F(chapter(t)/2)),p=palettes[id],u=t-times[id],end=id===8
 let ride=t<59?t:59+min(u,2)-min(2,u)**2/4
 let off=end?455+471*(ride-59):t<=5?max(0,t-1.5)*208:728+(t-5)*T*75
 let bodyX=600+58*S((t-5)*1.46)*cut(t,5,58,2)-126*e(58,61,t)
 let fly=id===7?e(.4,1.8,u)*e(6.93,6.2,u):0
 let hop=[7,21.7,28.7,36,46.3,50.2].reduce((s,v)=>s+S(PI*sat((t-v)/1.03)),0)
 let dy=fly*(43+13*S(t*3))+hop*48,exit=e(66.05,67.23,t)
 let x=bodyX+610*exit,y=560-dy-185*S(PI*exit)+285*exit
 let laugh=cut(t,12.96,16.74,.16)+cut(t,61.95,65.98,.18),q=t<30?t-13:t-62
 let k=laugh*(.73+.22*S(31*q)+.05*C(44*q)),bend=laugh*(e(1.68,2.58,q)*1.96*e(3.73,3.23,q)+.17*S(21*q))
 let zoom=1+.15*cut(t,62.05,66.03,.43)+.31*cut(t,12.6,16.88,.51)+.24*cut(t,61.63,66.21,.43)+.19*cut(t,1.43,4.55,.55)+(id===7?.035:.115)*pow(C((u-3.5)*PI/7),2)*cut(t,17.2,58,2)
 zoom+=.52*e(1.49,.45,t)
 let focus= t<1.5?mix(237,580,e(.5,1.47,t)):end?740-69*e(61.6,62.2,t):580,cy=320+405*e(1.52,.46,t)-221*laugh-83*laugh*(end?1:0)
 let ci=chapter(t),alt=[3,4,6,8,11,12,14].includes(ci)
 let scene=alt?sky(t,id,u,p)+extra(t,ci,p,off)+road(t,id,p,off):world(t,id,u,p,off)
 scene+=littleWorld(t,ci,off)
 if(ci==1)scene+=rep(2,i=>R(0,642+35*i,1280,7,'#ffcb65',.6))+repeat(92,off,(fx,j)=>g(fx,650,P('M0 0H80L42 27Z','#ffc162',dk,2)),112)
  let bikeX=t<5?600+728-off:x
 if(t<5)scene+=g(bikeX,560,cycle(5,5*T*.625,true)+cycle(5,5*T*.625,false)+rep(2,j=>{let a=5*T*.625+j*PI,bx=-8+41*C(a),by=-94+41*S(a);return L('M-8 -94L'+bx+' '+by,dk,8)+R(bx-24,by-4,48,9,dk)}))
 if(t>=5)scene+=O(x,561,189-37*fly,13,'#251730',(.29-.18*fly-.14*hop)*(1-exit))
 if(t<5)scene+=g(0,0,evolve(t,off),0,1,1,1)
 if(t<1.7)scene+=R(0,547,max(0,492-off),200,'#38cfee',.21*e(.99,.65,t))+splash(t-.56,354,553)+riverBits(t)
 if(t>=5&&t<67.28)scene+='<!--hero-->'+g(x,y,rider(ride,laugh,k,bend,1-2*cut(t,12.1,13)-2*cut(t,61,62)),-hop*9+fly*6*S(t*2)+exit*50-24*S(PI*exit),1,1,e(4.87,5,t))
 scene+='<!--out-->'
 if(t>=66.8)scene+=R(928,553,421,168,'#2396b6',.85)+splash(t-66.84,1075,556)
 if(t>67.32)scene+=g(1084,655-82*e(67.32,67.8,t)+3*S(t*6),head(t,0,0,0,-1,1),0,-.83,.83)+R(947,590,287,79,'#2396b6')
 if(t>67.25)scene+=g(473,279,R(-19,-57,342,84,dk,.87)+txt(0,0,'距出生点 0 格',41,mint),0,1,1,e(67.32,67.66,t))
 if(ci!==12)scene+=particles(t,id)
 if(hop>.02)scene+=rep(7,j=>plus(x-179-154*rnd(j),y-40-103*rnd(j+7),hop*(9+7*S(t*17+j)),white))
 if(t>5&&t<59)scene+=strata(t,ci,off)
 let out
 if(ci===11)scene+=rep(2,j=>g(j*1239,0,R(0,0,41,720,dk)+rep(14,k=>R(9,k*56+mod(t*310,56),22,31,white))))+rep(19,j=>R(1280*rnd(F(t*15)+j),0,1,720,white,.28))
 if(ci===12)scene+=rep(120,j=>R(0,j*6,1280,2,'#110d26',.28))
 if([3,4,6].includes(ci)){
 let [a,b]=scene.split('<!--hero-->'),[c,d]=b.split('<!--out-->')
 scene=tone(a,ci)+c+tone(d,ci)
 }else scene=tone(scene,ci)
 out=g(focus,cy,g(-focus,-cy,scene),0,zoom,zoom)+(forceScene<0?hud(t,id)+loadout(t,ci):'')
 let z=null
  if(z)out+=rep(20,i=>{let w=sat(1.25-A(t-z)*6.1+(rnd(i)-.5)*.49),h=720*w;return R(i*64,t<z?720-h:0,64.35,h,['#ffedbe','#ffdfa6','#ffeaba'][i%3])+R(i*64,t<z?720-h:h-30,64,30,'#ffce87',w)})
 return `<svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round"><defs>${defs+grad('sky',ci===11?['#282130','#a18c79','#ffebcb']:p.slice(0,3))+grad('water',['#66e9ec','#218cbd','#2a568d'])+grad('planet',['#ffd5b2','#ff8ab0','#a953cc','#422488'],true)}</defs>${out}</svg>`
}


// History layer
function human(x,y,size,t,c,hair='#432038',job=0){return settler(x,y,size*.76,t,c,job?'field':'scribe',1)}
function fields(t,off){
 return repeat(602,off*.63,(x,i)=>g(x,478,cube(-118,-88,208,87,'#ac6236',15)+R(-68,-62,45,62,'#533035')+R(16,-58,41,38,'#47273a')+R(32,-58,6,38,'#d79d47')+rep(5,j=>cube(-141+22*j,-104-j*18,256-j*44,18,j%2?'#e4a547':'#efb952',8))+cube(92,-25,157,24,'#6a3c35')+rep(12,j=>g(94+13*j,-24,R(0,-36,4,36,'#ba8d24')+pixel(-5,-49,['.1.','212','.1.','212'],[white,'#ffd354','#e18b39'],5),7*S(j+t*4)))+human(128,-2,.99,t,'#aa5131',dk,1)+pixel(-41,-217,['...1','..11','1111','..11','...1'],[white,'#ffdd74'],7)))
}
function aqueduct(t,u,p){
 let s=hill(t,2,p,0)+repeat(452,t*41,(x,i)=>g(x,387,cube(-162,-23,319,39,'#bf755a')+rep(7,j=>cube(-151+j*45,-134,22,122,'#ffe4b2',7)+R(-157+j*45,-139,35,14,white))+cube(-173,-160,336,24,'#edb582')+rep(6,j=>R(-177+j*27,-171-j*11,343-54*j,12,'#e27749'))))
 s+=R(0,398,1280,152,'#34b3c1')+rep(48,i=>R(mod(1520*rnd(i)-t*83,1500)-110,407+rnd(i+4)*98,26+54*rnd(i+5),4,white,.41))
 let a=repeat(268,t*135,(x,i)=>g(x,486,P('M0 0V-252H269V0H241V-94H229V-131H207V-154H184V-171H157V-181H112V-171H84V-154H62V-131H40V-94H28V0Z','#dd9868')+R(0,-240,269,12,'#ffc782')+rep(7,j=>R(0,-26*j-26,28,5,'#b57358')+R(241,-26*j-26,27,5,'#b57358'))+rep(13,j=>g(134,-84,R(-15,-146,32,43,j%2?'#ffdd9e':'#faba83'),-76+12.7*j))+cube(-42,-249,352,26,'#f8cd96')+R(-42,-256,353,10,'#5bdaef')+R(mod(-t*88,163),-255,79,4,white)+cube(-34,-55,68,56,'#d18b62')+R(-29,-44,58,9,'#efbe8d')))
 return s+a+g(1460-u*240,505+3*S(t*3),P('M-190 -51H187L137 0H-131Z','#804137')+R(-153,-47,305,10,'#fabe4d')+rep(6,j=>g(-116+j*44,-24,R(-4,0,8,47,'#694736'),40+22*C(t*5)))+R(-6,-241,13,202,'#8d543b')+R(-102,-216,212,9,'#9e5848')+rep(9,j=>R(-94+21*j,-207,21,115,j%2?'#e84d31':'#fff6cf'))+R(6,-242,60,20,'#c84331')+human(118,-50,.74,t,'#faeed5'))
}
function shops(t){
 return repeat(357,t*171,(x,i)=>g(x,514,cube(-141,-111,282,110,'#932d3a')+R(-125,-94,245,90,'#ffaf49')+rep(13,j=>R(-121+j*19,-94,5,91,'#913237'))+R(-124,-60,243,6,'#85253c')+R(-124,-41,243,6,'#85253c')+rep(4,j=>cube(-161+j*22,-125-14*j,324-44*j,18,'#242349',5))+R(-160,-120,329,5,'#ffb663')+R(-54,-129,108,47,'#702135')+txt(0,-94,['酒家','茶坊','绸庄'][mod(i,3)],29,'#ffdb74','middle')+rep(2,j=>g(j?129:-129,-111,R(-4,0,8,98,'#7d263b')+R(-20,16,40,47,'#ff4028')+R(-12,16,23,47,'#ff9c34')+R(-2,63,4,15,'#ffc657'),S(t*4+i)*6))+human(77+15*C(t),2,.92,t,'#386988')+human(-74,1,.84,t+1,'#cd4267',dk,1)))
}
function sails(t,u,p){
 let s=hill(t,4,p,0)+repeat(535,59*t,(x,i)=>g(x,418,cube(-60,-148,123,159,'#dd8160',13)+rep(5,j=>R(-82+j*13,-160-18*j,166-j*26,19,'#713956'))+rep(3,j=>R(-45+j*37,-74,18,38,'#ffcb55'))+g(0,-158,rep(4,j=>g(0,0,R(-6,-144,12,147,'#442c4c')+R(3,-144,35,108,'#fff9e8')+rep(4,k=>R(3,-143+k*26,35,5,'#ae746f')),90*j)),t*47),0,.73+.42*rnd(i)))
 s+=R(0,413,1280,128,'#3c7f9d')+rep(61,i=>R(mod(1496*rnd(i)-t*110,1496)-122,420+101*rnd(i+3),22+89*rnd(i+2),6,'#abecfa',.62))
 return s+repeat(847,t*144,(x,i)=>g(x,469+7*S(i+t*2),P('M-265 -106H-160V-81H117V-128H233V-54L163 15H-145Z','#653644')+R(-186,-72,397,9,'#f4b551')+R(-152,-21,336,8,'#c77d3c')+rep(10,j=>R(-141+j*34,-57,18,18,'#281f32'))+L('M-312 -148L-171 -69M-238 -104L-71 -343L160 -89L37 -331L-232 -97','#633953',4)+rep(3,j=>{let h=j===1?346:265;return g(-147+145*j,-80,R(-5,-h,10,h,'#633647')+R(4,-h,59,19,'#d64e35')+rep(2,k=>g(0,-h+43+k*114,R(-69,-9,138,9,'#8e4944')+P('M-58 0H56V20H67V81H55V101H-61V83H-51V21H-58Z','#fff8dc')+R(43,1,12,97,'#f4c7ad')+R(-8,16,16,67,'#d54737')+R(-32,39,62,15,'#d54737'))),0,j===1?1:.83,j===1?1:.79)})+human(182,-126,.73,t,'#39457e',dk,1),2*S(t*2+i)),580)
}
function tower(t,u){
 return g(1270-u*152,479,rep(3,j=>g((j-1)*85,0,R(-12,-198,25,202,'#8b7ad3'),(1-j)*21))+R(-18,-353,36,281,'#abbaed')+R(-6,-471,11,145,mint)+R(-10,-412,21,43,'#ee4b8d')+rep(2,j=>g(0,j?-315:-139,rep(7,k=>R(-72+12*A(k-3),-58+16*k,144-24*A(k-3),17,k===3?mint:'#ee4692'))+R(-37,-37,20,20,'#ff92b0'),0,j?.68:1)))
}


const cuts=[0,5,10,13,17,20.5,24,27.5,31,34.5,38,41.5,45,48.5,52,55.5,59,62,66,69]
const chapters=['跃出水面','农耕聚落','金字塔','神像之谜','希腊陶绘','罗马水道','唐风山水','宋夜灯市','城堡时代','远洋航行','蒸汽机车','飞行年代','像素电脑','霓虹都市','月面发射','星际航行','重返河岸','骑行结算','回到原点']
const century=[-3599,-3599,-2550,-1650,-490,-100,650,970,1250,1480,1804,1903,1976,1999,2027,2200,2401,2401,2401,2401]
let forceScene=-1
const chapter=t=>forceScene>=0?forceScene:min(18,cuts.filter(v=>t>=v).length-1)
const inks=[null,null,null,['#311c31','#814132','#c67c3c','#f9b750','#ffe59b'],['#261b25','#271d25','#b2492d','#d77841','#f09d5c'],null,['#233337','#3d5e5d','#8c9f8d','#d3ceb2','#fff1cd'],null,['#282542','#56355b','#ad6562','#e99d5a','#ffe3a0'],null,null,['#161525','#443c46','#9b8d89','#d9c1a0','#ffefcd'],['#0c1131','#26246c','#4e46dd','#36e1cc','#ffe779']]
const tones=new Map()
function tone(s,i){
 if(!inks[i])return s
 let palette=inks[i]
 return s.replace(/#[a-fA-F0-9]{6}\b/g,h=>{
 let key=i+h;if(tones.has(key))return tones.get(key)
 let rgb=parseInt(h.slice(1),16),v=((rgb>>16)*.27+(rgb>>8&255)*.56+(rgb&255)*.17)/64
 let a=F(v),b=min(4,a+1),color='#'
 for(let j=1;j<=5;j+=2)color+=F(mix(parseInt(palette[a].slice(j,j+2),16),parseInt(palette[b].slice(j,j+2),16),v-a)).toString(16).padStart(2,'0')
 tones.set(key,color);return color})
}
function extra(t,i,p,off){
 let a=t-cuts[i],s=''
 if(i===3){
 s=R(0,0,1280,720,'#eda85a')+repeat(396,t*126,(x,k)=>g(x,0,rep(6,j=>R(0,j*91,394,88,j%2?'#e09c5d':'#f6b860')+dots(0,j*91,344,62,9,'#9d493d',6,j+k))+R(11,0,9,548,'#b86641')+R(21,0,5,546,'#f9dc72')+rep(3,j=>g(75+j*110,215+23*S(j+t),pixel(-35,-53,['...1111..','..11222..','...12....','..111111.','.11111.12','11.11..12','2..22..12','..2222..2','..22222..','..1..1...','.1....1..','11....11.'],['#fff','#572837','#328b84'],9)))+rep(3,j=>g(62+j*113,386,L('M-40 45L0 -12L40 45Z','#813535',11)+R(-38,62,82,9,'#775348')))))
 s+=g(1003-42*a,380,cube(-123,-182,253,250,'#f8ae50',20)+R(-123,-163,253,18,'#ae4935')+R(-123,-144,253,8,mint)+rep(2,j=>g(j?122:-122,-49,rep(3,l=>g(0,0,pixel(0,-25,['..111','01122','022..'],['#88352f','#ffbd4c','#c24d2d'],19),l*44-47)),0,j?1:-1,1))+rep(2,j=>g(j?61:-61,-71,R(-30,-30,60,60,'#6b3034')+R(-24,-24,48,48,white)+R(-23,-17,28,32,dk),0,1,1-.95*pow(max(0,C(3*a)),80)))+R(-53,25,106,9,'#853138')+cube(-165,69,338,78,'#c26231',14))
 }
 if(i===4){
 s=R(0,0,1280,720,'#e78242')+O(920-a*28,220,151,151,'#ffc463')+repeat(105,74*t,(x,k)=>g(x,108,L('M0 0H94V-55H20V-16H72V-38H43','#201832',11)))+R(0,134,1280,7,dk)
 s+=repeat(465,148*t,(x,k)=>g(x,514,rep(6,j=>R(-139+j*49,-215,27,218,dk)+R(-144+j*49,-218,37,17,dk)+R(-134+j*49,-184,4,176,'#dc8246'))+P('M-180 -220L0 -305L165 -220Z',dk)+L('M-133 -230L-2 -293L121 -230Z','#d97244',6)+R(-178,-217,343,13,dk)+P('M-208 -136h67l-11 31q69 73 -7 99h-34q-72 -26 -6 -99Z',dk)+R(-207,-81,65,12,'#e26e36')))
 }
 if(i===6){
 s=R(0,0,1280,720,'#ffe5b2')+R(918-a*18,117,93,93,'#874035')
 for(let j=0;j<3;j++)s+=repeat(310+100*j,t*(41+34*j),(x,k)=>g(x,510,P('M-260 0L-117 -142L-91 -245L-43 -328L-14 -329L0 -386L46 -321L82 -145L202 0Z',['#bebda2','#89a29b','#3f5455'][j])+rep(17,h=>L('M'+(-43+h*5)+' '+(-284+113*rnd(h))+'l-25 89l-46 111',white,1+h%4,.18))+R(-3,-254,17,252,'#effff5',.63)+pagoda(42,-284,.23),0,.83,1.04-j*.17+.3*rnd(k)))
 s+=rep(12,j=>R(mod(j*371-191*t,1711)-281,120+29*j,320,12,white,.38))+repeat(336,t*216,(x,k)=>g(x,526,R(-32,-48,65,52,dk)+g(0,-57,pagoda(0,0,.48)),0,.91))
 }
 if(i===8){
 s=hill(t,4,p,0)+R(0,430,1280,108,p[4])+repeat(570,104*t,(x,k)=>g(x,523,cube(-222,-172,505,181,'#80697a')+rep(12,j=>R(-223+j*43,-205,30,43,'#80697a'))+rep(3,j=>g(-180+176*j,0,cube(-51,-283,103,298,'#c28a6e')+R(-54,-275,112,23,'#604159')+rep(3,l=>R(-11,-220+l*76,22,43,'#39243b'))+P('M-74 -282L0 -395L74 -282Z','#6d2947')+R(0,-458,7,74,dk)+g(7,-459,P('M0 0h79l-21 15l21 18H0Z','#e13839'),4*S(t*4+j))+dots(-48,-246,74,210,18,white,7,j),0,1,j==1?1:.76))+R(-95,-91,180,94,dk)))
 }
 if(i===11){
 s=hill(t,5,p,0)+hill(t,5,p,1)+repeat(130,t*93,(x,k)=>g(x,508,R(-49,-186,111,210,p[5])+rep(4,j=>R(-34+j*22,-155,12,117,p[3]))+R(-28,-219,63,37,p[5]),0,1,.56+.78*rnd(k)))
 s+=g(-360+a*514,223-23*a+21*S(t*5),P('M-231 -31L-115 0L144 -18V55L-192 19Z','#472334')+R(-222,-75,56,70,dk)+R(-103,-89,229,23,dk)+R(-103,57,229,23,dk)+L('M-88 -81L71 67M71 -81L-88 67M-88 -77V69M70 -77V69','#83434a',8)+R(131,-14,46,64,'#975453')+R(173,-92*C(37*t),13,20+184*A(C(37*t)),dk)+human(-35,4,.84,t,'#5d5259')+L('M-44 -34Q-115 -44 -182 -19','#ae4649',10),-8)
 }
 if(i===12){
 s=R(0,0,1280,720,'#100e37')+repeat(65,t*58,(x,k)=>R(x,0,3,530,'#332963')+R(0,mod(k,9)*60,1280,3,'#332963'))+repeat(502,t*162,(x,k)=>g(x,448,cube(-126,-276,286,206,'#d5cdba',16)+R(-109,-258,250,167,dk)+R(-100,-248,232,146,'#2a3152')+txt(-80,-193,'> '+['RUN','HELLO','PLAY'][mod(k,3)],37,mint)+R(-77,-160,68,9,mint)+R(5,-160,24,10,mint,.5+.5*S(t*10))+R(-43,-74,99,41,'#aca8ac')+cube(-127,-36,292,62,'#eddfbb')+R(-98,-22,28,21,mint)+R(27,-19,102,8,dk)+pixel(83,-155,['..1...1..','...111...','..11111..','.11.1.11.','111111111','1.11111.1','1.1...1.1'],[dk,'#ffdb46'],10)))
 }
 if(i===14){
 s=R(0,0,1280,720,'#201952')+rep(100,j=>R(rnd(j)*1280,rnd(j+13)*500,3,3,white,.75))+g(244,173,R(-107,-93,187,180,'#4ca6d5')+R(-98,-84,164,162,'#5ddaa5')+pixel(-100,-84,['111..1','1...11','11.111','....11','1..111','1.1111'],[white,'#237cc9'],27)+R(-113,-96,187,16,white,.62))+hill(t,7,p,1)
 s+=g(1066-58*a,468,R(-186,-300,57,331,'#eba24b')+rep(6,j=>L('M-178 '+(-289+j*48)+'l45 43h-45l45 -43','#523456',7))+R(-133,-209,160,24,'#ffad62')+g(0,-a*a*43,rep(3,j=>R(-64+j*42,-14,38,60+116*rnd(j+F(t*25)),j===1?white:'#ffb02e'))+cube(-44,-263,97,263,'#f8f5e3')+P('M-46 -262L5 -352L59 -262Z','#ff8054')+R(-45,-174,101,44,'#e94354')+R(-16,-228,36,37,dk)+R(-13,-225,24,23,'#72e9ff')+rep(2,j=>cube(j?52:-76,-164,31,176,'#b0aed1')))+rep(17,j=>R(-140+130*S(j*4),-20-117*rnd(j)*sat(a),70+70*rnd(j),85,'#ffd5d2',.6)))
 }
 return s
}


const finishes=['#905026','#905026','#039293','#099089','#b95428','#8f3336','#393b40','#b32c28','#635188','#9d5833','#383b46','#cf3e25','#27df9d','#ff4caf','#eaeaff','#70ffff','#19bea9','#19bea9','#19bea9']
function machineWheel(t,x){
 let i=chapter(t),a=t*360,col=finishes[i],gold='#ffbc50',ink='#292437'
 let ring=(r,c,w)=>L('M0 -'+r+'a1 1 0 0 0 0 '+2*r+'a1 1 0 0 0 0 -'+2*r,c,w)
 let open=e(52.4,53.82,t)*e(59,58.3,t),metal=i<2?'#bd733d':i<=5||i===9||i===10?gold:i===8?'#b5c3d5':col
 let spokes=rep(i<2?6:10,j=>g(0,0,R(-3,-66,6,67,i<2?'#975026':i<11?'#784942':'#84d5eb')+R(-2,-63,3,59,i<2?'#efb665':'#fff6cf'),j*(i<2?60:36)))
 if(i===2||i===3||i===5)spokes=rep(8,j=>g(0,0,P('M-6 -10L-10 -59L11 -59L6 -10Z',gold)+R(-6,-51,12,17,col),45*j))
 if(i===4)spokes=rep(5,j=>g(0,0,L('M0 0V-42H20V-20H9',ink,8),j*72))
 if(i===6||i===7)spokes=rep(18,j=>g(0,0,L('M0 0L7 -61',i===7?'#f9a23a':'#533948',2.6)+R(-5,-61,12,7,i===7?'#ffe991':'#e6f3ca'),20*j))
 if(i===10)spokes=rep(9,j=>g(0,0,R(-6,-60,12,60,'#c44a29')+R(-3,-60,5,58,'#ff9850')+R(-7,-73,14,9,ink),j*40))
 let outer=ring(68,ink,15)+ring(68,metal,8)+ring(60,ink,3)
 if(i===0||i===1)outer+=rep(16,j=>g(0,0,R(-2,-74,4,12,'#733f24')+R(0,-74,8,12,'#ed9946'),j*22.5))
 if(i===12)outer+=rep(12,j=>g(0,0,R(-8,-74,16,10,white),30*j))
 if(i===13)outer+=ring(60,mint,4)+ring(75,'#ffa1f4',2)
 let basic=g(0,0,spokes+outer+O(0,0,16,16,dk)+O(0,0,10,10,metal)+R(-4,-4,8,8,white),a,1,1,1-open)
 if(open){
 let spin=rep(3,j=>g(0,0,L('M0 -68A68 68 0 0 1 67 12','#15133b',18)+L('M0 -68A68 68 0 0 1 67 12',j===0?'#ff80db':mint,10)+R(-15,-77,22,18,white)+P('M2 -60L39 -32L30 -4L26 -24Z','#9af5ff'),120*j))
 basic+=g(0,0,O(-35,29,129,117,'@halo')+ring(76,'#9ffff5',2)+ring(46,mint,3)+g(0,0,spin,a*.72)+g(0,0,spin,-a*.52,.54)+O(0,0,13,13,white),0,1,1,open)
 }
 return g(x,-76,basic)
}
function equipment(t,i){
 let gold='#ffce60',s=''
 if(i<2)s=cube(130,-237,64,48,'#b86627')+rep(4,j=>R(130,-234+j*11,64,4,'#ffb856'))+rep(4,j=>g(144+11*j,-235,pixel(-4,-42,['.1.','212','.1.','212','.1.'],[white,gold,'#dd8918'],7),11*S(t*4+j)))
 if(i===2||i===3)s=g(103,-181,rep(2,j=>g(0,0,pixel(0,0,['11111111','0222200.','111111..','02220...','1111....'],['#0c7784',gold,'#24c8c1'],7),8*S(t*5),j?1:-1,1))+O(0,11,19,19,'#81394a')+O(0,11,13,13,gold))
 if(i===4||i===5||i===8)s=g(102,-204,P('M-30 2H31V47L0 76L-30 48Z',gold)+P('M-24 8H25V42L0 66L-24 42Z',i===8?'#384189':'#b94327')+R(-4,16,9,39,white)+R(-18,24,36,8,white))
 if(i===6||i===7)s=g(147,-248,R(-4,0,9,66,'#553143')+R(-15,16,31,32,'#f64421')+R(-8,16,14,32,gold)+R(-4,57,8,20,'#f3432c'),11+9*S(t*6))+L('M-170 -172L-122 -82L-74 -174','#663846',7)+cube(-188,-180,119,25,'#984132')+rep(3,j=>g(-164+j*33,-184,R(-13,-32,27,32,'#f5c48c')+R(-4,-32,9,32,'#942734'),4*S(t*7+j)))
 if(i===8)s+=g(-133,-175,R(-3,-164,7,184,'#4c2f44')+P('M0 -164L-119 -137L0 -110Z','#aa3447')+R(-58,-141,36,9,gold),-12+3*S(t*3))
 if(i===9)s=L('M-124 -83L-185 -348M-185 -348L-246 -148L-119 -82','#612c37',6)+P('M-186 -328L-256 -180L-152 -180Z','#fff4da')+R(-215,-239,40,9,'#bd3541')+R(-200,-254,9,43,'#bd3541')+g(-186,-345,P('M0 0L-76 9L0 25Z','#e8442f'),S(t*8)*7)
 if(i===10)s=L('M-120 -88L-120 -161','#51324a',13)+cube(-196,-208,113,45,'#443347')+R(-177,-208,13,45,gold)+R(-131,-208,13,45,gold)+cube(-199,-247,23,40,dk)+cube(-205,-258,34,13,'#bb513c')+rep(7,j=>{let z=mod(t*7+j,7);return R(-199-z*19,-279-z*13,18+z*5,17+z*4,white,.91-.13*z)})
 if(i===11)s=R(96,-214,97,14,'#954432')+R(173,-211-63*A(C(t*24)),9,13+126*A(C(t*24)),gold)+R(165,-218,25,24,dk)+P('M-117 -178L-221 -221L-204 -175L-121 -152Z','#c85c43')
 if(i===12)s=R(107,-220,62,43,dk)+txt(138,-191,'1P',24,mint,'middle')
 if(i===13)s=L('M-137 -171H-81L-33 -113','#ff8aa9',6)+P('M123 -225L295 -245L292 -191Z',mint,'none',0,.26)+R(106,-226,32,21,white)
 if(i===14||i===15){
 let k=e(52.35,53.87,t)*e(59,58.36,t)
 s=g(-129,-160,rep(8,j=>R(-98-(91+51*rnd(j+F(t*26)))*k,-19+j*5,126*k,5,j%2?mint:white,.79))+P('M41 0L-25 -39L-105 -24L-98 24L-48 28Z','#232252')+P('M20 0L-25 -32L-88 -21L-78 -8Z',white)+R(-102,-23,15,45,mint),-24*(1-k),k,k)+g(118,-194,P('M-62 43L3 -18L108 5L2 23Z','#2b2358')+P('M-32 24L3 -12L94 3L0 8Z',white)+R(16,9,37,6,mint),-8,k,k)
 }
 return s
}


// Residents of the riverside villages. Their occupations change with the road.
function settler(x,y,sc,t,c,job='scribe',face=1){
 let skin='#c77a53',dark='#4d2740',gold='#ffc350',w=S(t*7),blink=pow(max(0,C(t*3)),55)
 let hat={
 field: R(-36,-107,76,10,'#a9612c')+cube(-24,-120,53,14,gold,5)+R(-19,-120,8,14,white,.52),
 sage: R(-27,-109,56,9,'#1d4056')+R(-16,-124,32,15,dk)+R(-42,-113,85,6,'#34546a'),
 caravan:R(-26,-113,51,15,white)+R(-20,-121,38,10,'#fce0b6')+R(-26,-100,8,57,'#fff3d9'),
 knight:cube(-25,-112,50,24,'#7d8cae',7)+R(-26,-93,54,7,'#544475')+R(-11,-130,14,20,'#c5293b')+R(-25,-130,25,9,'#de334b'),
 sailor:R(-27,-107,57,8,white)+R(-18,-118,43,14,'#344570')+R(-5,-115,14,10,gold),
 rail:cube(-26,-114,54,14,'#1d364f',6)+R(-12,-100,49,6,dk)+R(2,-109,11,8,gold),
 astro:R(-33,-115,68,59,'#96c3fa')+R(-27,-110,58,49,'#16436d')+R(-22,-106,28,8,mint)+R(0,-98,19,6,white)+R(-35,-92,9,26,white)+R(22,-80,7,8,mint),
 scribe:R(-26,-104,52,7,dark)+R(-19,-112,21,10,dark)+R(4,-110,19,7,dark)
 }[job]
 return g(x,y,rep(2,j=>g(j?10:-10,-28,R(-8,0,16,28,'#4c3544')+R(-9,18,23,11,'#2c2330'),(j?-1:1)*w*24))+g(0,-3*A(w),
 cube(-21,-64,42,47,c,6)+R(-22,-34,44,8,dark)+R(1,-34,9,8,gold)+R(-14,-63,8,44,white,.23)+R(-15,-59,37,7,'#ffbf56')+
 g(0,0,cube(-24,-102,49,40,skin,6)+R(-24,-102,13,40,'#a35744')+R(-24,-96,6,19,dark)+R(-15,-91,36,6,'#683236')+
 g(5,-81,R(-17,0,10,6,white)+R(8,0,10,6,white)+R(-13,0,6,6,'#174343')+R(12,0,6,6,'#174343'),0,1,1-blink)+cube(0,-78,10,14,'#b46240',4)+R(-13,-69,10,5,'#ef9973')+hat,3*S(t*3))+
 g(-19,-52,R(0,0,34,14,c)+R(29,1,10,12,skin)+R(0,12,38,5,'#45263d',.38),9)+
 g(22,-51,R(-16,0,23,13,c)+R(-25,1,11,11,skin),-9+(job==='rail'||job==='sailor'?100*max(0,S(t*6)):0))),0,sc*face,sc)
}
function beast(x,y,sc,t,kind='sheep',flip=1){
 const camel=kind==='camel',bird=kind==='bird',cat=kind==='cat',pony=kind==='pony',pig=kind==='pig'
 let col=camel?'#d99244':pony?'#8e442f':cat?'#f5892d':pig?'#fa9aaa':'#fff7db',base=bird?19:camel?65:pony?47:28
 let body=cube(-45,-base-44,88,48,col,7)+R(-44,-base-9,82,11,'#512844',.19)+R(-38,-base-39,28,7,'#fff',.35)
 if(camel||pony)body+=cube(24,-base-80,21,58,col,7)+R(27,-base-78,7,40,'#9d532b')+cube(-27,-base-57,42,17,col)+R(-23,-base-60,41,42,'#962b3d')+R(-21,-base-32,37,9,'#fbc250')
 if(cat)body+=g(-45,-base-11,R(-7,-54,13,57,col)+R(-7,-54,13,16,white),-41+24*S(t*6))
 if(bird)body+=g(-23,-base-26,R(-32,-8,54,20,'#d8eaf6')+R(-42,-8,14,16,'#b8c7df'),42*S(t*12))
 let face=cube(0,-39,43,39,col,6)+R(31,-25,7,8,dk)+R(3,-23,8,7,dk)+R(15,-18,30,16,pig?'#ce5d81':bird?'#ffb02f':cat?'#fff4c9':'#e7b383')+R(21,-12,4,4,dk)+R(35,-12,4,4,dk)
 if(bird)face+=R(5,-51,27,12,'#f04136')+R(37,-20,22,9,'#ffa437')+R(21,-2,14,12,'#ed3935')
 else face+=R(-3,-50,11,16,col)+R(29,-50,12,16,col)
 let feet=rep(bird?2:4,j=>g(bird?-13+22*j:j<2?-35+j*18:10+(j-2)*18,-base,R(-5,0,11,base,col)+R(-6,base-9,17,9,bird?'#ee8d32':dk),28*S(t*9+j*PI+(j>1?PI:0))))
 return g(x,y,feet+g(0,-4*A(S(t*9)),body+g(23,-base-(camel||pony?65:19),face,7*S(t*7))),0,sc*flip,sc)
}
function flock(t,n,x,y,sc,kind=0){
 return rep(n,j=>g(x+j*72,y+37*S(j*4.65)+16*S(3*t+j),R(-14,-5,31,11,kind?'#fff6e5':'#28365b')+R(-23,-4,10,5,'#fcb43e')+g(0,0,P('M-6 0V-20H2V-31H27V-21H14V1Z',kind?'#f6f9ff':'#564366'),0,1,.93*C(t*9+j)),0,sc))
}
function fire(t,x,y,c,seed){
 let a=mod(t*.69+seed,1)
 return g(x,y,rep(16,j=>{let r=143*(1-(1-a)**3)*(.68+.32*(j%2))
 return R(C(j*T/16)*r,S(j*T/16)*r+80*a*a,9,9,c)+R(C(j*T/16)*r*.84,S(j*T/16)*r*.84+80*a*a,4,5,white)}),0,.85,.85,cut(a,0,.91,.14))
}
function riverBoat(t,a){
 return g(1290-a*304,485+4*S(t*3),P('M-189 -34H160L130 0H-135Z','#422d38')+R(-140,-17,278,4,'#db9153')+R(42,-88,7,58,dk)+R(-53,-88,7,58,dk)+P('M-95 -83L-54 -123H56L89 -83Z','#824444')+settler(-97,-36,.68,t,'#438587','field',-1)+g(-120,-67,R(0,-44,5,153,'#432c26'),28+16*S(t*4)))
}
function littleWorld(t,i,off){
 let u=t-cuts[i],s='',crew=(x,job,c,y=510,k=1.14,face=-1)=>settler(x,y,k,t+x*.001,c,job,face)
 let pack=(x,kind,size=.8,face=-1)=>beast(x,510,size,t+x*.004,kind,face)
 switch(i){
 case 0:
 s+=g(0,0,flock(t,5,1310-t*267,157,.74)+beast(955-89*t,499,.58,t,'bird',-1),0,1,1,cut(t,1.5,4.84,.5));break
 case 1:
 s+=pack(1320-u*283,'pig',.76)+pack(1457-u*284,'pig',.49)+crew(1620-u*279,'field','#588247')+pack(1840-u*261,'sheep')+flock(t,4,844-u*186,134,.79)
 s+=g(248+u*169,184+35*S(t*4),R(0,0,56,37,'#eca433')+R(17,0,12,37,dk)+R(40,0,8,37,dk)+R(3,11,10,11,dk)+g(22,0,R(0,-26,34,26,white,.75),-20*S(t*23)),0,-.88,.88)
 break
 case 2:s+=pack(820-322*u,'camel',.94)+pack(1037-322*u,'camel',.84)+crew(1190-316*u,'caravan','#b5433d')+flock(t,3,860-291*u,122,.82);break
 case 3:s+=crew(159-u*24,'caravan','#377779',528,1.23,1)+pack(1272-40*u,'cat',.59);break
 case 4:s+=crew(1276-392*u,'scribe','#ede9c6')+pack(1430-390*u,'pony',.86)+flock(t,4,535-u*277,156,.67);break
 case 5:s+=crew(1371-247*u,'knight','#b83e38')+crew(1500-247*u,'knight','#ac443c')+pack(600-u*233,'sheep',.72)+flock(t,6,1150-u*323,161,.68,1);break
 case 6:s+=riverBoat(t,u)+flock(t,6,960-u*204,153,.85)+repeat(532,t*182,(x,j)=>g(x,470,R(0,-164,10,177,'#254841')+rep(4,k=>g(0,-34-37*k,R(-3,0,17,7,'#b1b476')+P('M0 0L50 -31L25 -31Z M0 0L-41 -38L-32 -15Z','#2c6057'),5*S(t*3+k)))),179);break
 case 7:s+=fire(t,978,155,'#ffd459',1)+fire(t,268,189,'#ff6479',.53)+pack(1500-401*u,'cat',.58)+crew(1250-398*u,'sage','#4e987d');break
 case 8:s+=crew(1315-281*u,'knight','#3474ab')+pack(1512-280*u,'pony',1)+pack(1643-279*u,'pony',.78)+pack(550-277*u,'sheep',.87)+flock(t,4,1182-210*u,101,.75);break
 case 9:s+=flock(t,6,990-u*282,138,.92,1)+crew(1250-311*u,'sailor','#2c5682',508,1.14)+pack(1480-u*359,'bird',.6)
 s+=rep(3,j=>{let k=sat((u-.39*j)/2.9);return g(1372-k*1490,448-128*S(k*PI),pixel(-45,-12,['....3......','..333333..3','.331333333.','3322222..3.','..222......'],[dk,dk,white,'#1d647b'],10),36*C(k*PI),.91,.91,cut(k,0,1,.1))})
 break
 case 10:s+=crew(1471-u*318,'rail','#344373')+crew(1265-u*318,'rail','#803849')+pack(425-u*302,'cat',.57)+repeat(800,301*t,(x,j)=>g(x,508,R(-7,-162,14,168,'#372544')+cube(-24,-190,50,85,dk)+R(-13,-180,28,26,S(4*t+j)>.1?mint:'#548b88')+R(-13,-140,28,26,S(4*t+j)<=.1?'#ed5529':'#8b3239')),160);break
 case 11:s+=rep(3,j=>g(1252-304*u+j*144,509,R(-4,-191,9,195,dk)+g(0,-191,rep(6,k=>R(k*17,-27+k*3,18,54-6*k,k%2?white:'#af3334')),7*S(t*5+j))))+crew(733-302*u,'rail','#60314b'); break
 case 12:s+=rep(4,j=>g(1246-u*329+j*97,360+40*S(4*t+j),pixel(0,0,['..1..1..','.111111.','11211211','11111111','.11..11.','1..11..1'],[dk,j%2?'#feacd4':mint,dk],9)))+crew(1250-302*u,'scribe','#ff487a'); break
 case 13:s+=pack(1283-u*383,'cat',.75)+rep(3,j=>g(1480-u*349+j*135,508,settler(0,0,.91,t+j,['#ffad16','#6b63fc','#14d9b4'][j],'scribe',-1)+R(-3,-155,6,106,white)+P('M-66 -128L-41 -159H40L68 -128Z',['#fc529e',mint,'#ffd549'][j])));break
 case 14:s+=crew(1240-243*u,'astro','#f7ecdd',502-40*A(S(3*t)),1.21)+g(1446-u*242,473+10*S(t*4),cube(-36,-32,74,49,'#d5d5ff')+R(-22,-24,46,19,dk)+R(-20,-19,21,7,mint)+R(-17,-58,6,29,white)+R(-22,-66,15,10,'#ff4852')+R(-27,16,15,24,mint,.6)+R(19,16,15,24,mint,.6));break
 case 15:s+=rep(6,j=>g(1600-338*u+92*j,372+35*S(3*t-j),pixel(-20,-25,['.1....','211122','11111.','..22..'],[dk,mint,white],9),8*C(t*4+j)));break
 case 16:case 17:case 18:
 s+=beast(824-60*e(59,61.3,t),510,.7,t*.19,'bird',-1)+g(745,388,txt(0,0,'?',37,white),0,1,1,cut(t,60.7,62.24))
 }
 return s
}


function strata(t,i,off){
 let color=['#ffbe54','#57fff3','#90f06e','#f66b5d'][F(i/2)%4]
 return repeat(320,off,(x,k)=>g(x,645,cube(4,-25,68,67,'#51455f',6)+dots(6,-21,49,50,6,'#938fa3',9,k)+rep(6,j=>R(8+F(5*rnd(k+j))*10,-22+F(5*rnd(k+3*j))*10,10,10,j%2?color:white,j%2?.87:.72))+R(84,24,241,10,'#232436',.25)),144)
}
function loadout(t,i){
 if(i===0||i>15)return ''
 let items=[
 ['...3...','..323..','..323..','..222..','...2...','..21...','.31....'],
 ['..222..','.21112.','2111112','2121212','2111112','.21112.','..222..'],
 ['...2...','..223..','.22223.','2222233','1222231','.12231.','..131..'],
 ['....1..','...121.','..12211','.11331.','1.131..','..11...','.1.....'],
 ['...2...','.23232.','2322232','1322211','.13211.','..131..','...1...']]
 let which=[0,0,1,1,3,3,0,4,1,3,1,3,2,2,4,4][i]
 return g(497,638,R(-4,-4,294,64,'#0f1221',.83)+rep(5,j=>g(j*57,0,R(0,0,56,56,'#aaa4a9')+R(4,4,48,48,'#3c3847')+R(7,7,44,44,'#646373')+(j===which?L('M0 0h55v55H0Z',white,5):'')+g(27,27,pixel(-18,-18,items[j],[dk,'#351934',['#7ddd51','#ffc444','#25f7dd','#b3f2ff','#fc478b'][j],white],5),0,j===which?1.13+.12*S(t*7):.91)))+R(0,-18,284,8,dk)+R(0,-17,284*(stamp(t,i)[0]/6000),6,'#a4fc54'),0,1,1,cut(t,5,59,.31)*(1-cut(t,12.5,16.98,.24)))
}
// Both cameras run through each cut. Only the contour between them changes.
function frame(t){
 let i=cuts.findIndex((b,j)=>j>=2&&j<=16&&A(t-b)<.32)
 if(i<0)return original(t)
 let v=e(-.32,.32,t-cuts[i]),old='',fresh=''
 try{forceScene=i-1;old=original(t);forceScene=i;fresh=original(t)}finally{forceScene=-1}
 const start=old.indexOf('>')+1
 let sub=fresh.slice(start,-6).replaceAll('id="','id="next-').replaceAll('url(#','url(#next-')
 let mask='',edge='',color=['#ffcd60','#ffecba','#55ffd8','#df527c'][i%4]
 if([2,4,10].includes(i)){
 for(let j=0;j<18;j++){
 let x=1480-1710*v+120*S(j*.41)+32*rnd(j)
 mask+=R(x,j*40,1700,41,white)
 edge+=R(x-14,j*40,21,41,color)+R(x-26-rnd(j)*50,j*40+8,13,13,'#fff6db')
 }}
 if([3,8,14].includes(i)){
 let d=725*v
 mask=R(640-d,-20,2*d,765,white)
 edge=rep(2,j=>g(640+(d+32)*(j?1:-1),0,R(-34,0,67,720,dk)+R(-27,0,54,720,color)+rep(13,k=>R(-19,55*k+9,38,38,'#78445c')+R(-12,55*k+15,23,23,white,.65))))
 }
 if([5,12].includes(i)){
 for(let j=0;j<12;j++){
 let w=1282*e(j*.025,.73+j*.024,v),x=j%2?1280-w:0
 mask+=R(x,j*60,w,61,white)
 edge+=R(j%2?x:w-8,j*60,10,60,mint,.84)
 }}
 if([6,9,13].includes(i)){
 let h=860*v-66
 for(let j=0;j<32;j++){
 let r=h+31*C(t*13+j*.4)+23*rnd(j)
 mask+=R(j*40,720-r,41,max(0,r),white)
 edge+=R(j*40,720-r,41,13,i===6?'#293c4c':mint)+R(j*40,734-r,41,14,white,.55)
 }}
 if([7,11,15].includes(i)){
 let b=810*v
 mask=rep(32,j=>{let x=j*40,y=1.18*sqrt(max(0,b*b-(x-620)**2));return R(x,360-y,41,y*2,white)})
 edge=rep(22,j=>g(640,360,R(-7,-b-15,14,42,color),j*360/22+v*52,1,1,cut(v,.01,.99,.19)))
 }
 if(i===16){
 mask=rep(18,j=>R(0,j*40,1290*e(rnd(j)*.35,.64+.34*rnd(j),v),41,white))
 edge=R(0,0,1280,720,'#f8d7f7',S(PI*v)*.43)+rep(52,j=>plus(1280*rnd(j),720*rnd(j+8),20*S(PI*v),white))
 }
 return old.slice(0,-6)+'<defs><clipPath id="curtain">'+mask+'</clipPath></defs><g clip-path="url(#curtain)">'+sub+'</g>'+edge+hud(t,F(chapter(t)/2))+loadout(t,chapter(t))+'</svg>'
}
// FONTDATA
const glyphs={" ": [600, ""], "!": [400, "M100 900H200V200H100ZM100 100H200V0H100Z"], "+": [600, "M200 600H300V400H500V300H300V100H200V300H0V400H200Z"], "-": [600, "M0 400H500V300H0Z"], ".": [400, "M100 100H200V0H100Z"], "0": [600, "M100 900H400V800H100ZM0 800H100V400H200V300H100V100H0ZM400 800H500V100H400V500H300V600H400ZM200 500H300V400H200ZM100 100H400V0H100Z"], "1": [600, "M200 900H300V100H400V0H100V100H200V700H100V800H200Z"], "2": [600, "M100 900H400V800H100ZM0 800H100V700H0ZM400 800H500V500H400ZM300 500H400V400H300ZM200 400H300V300H200ZM100 300H200V200H100ZM0 200H100V100H500V0H0Z"], "3": [600, "M100 900H400V800H100ZM0 800H100V700H0ZM400 800H500V500H400ZM200 500H400V400H200ZM400 400H500V100H400ZM0 200H100V100H0ZM100 100H400V0H100Z"], "4": [600, "M300 900H400V300H500V200H400V0H300V200H0V400H100V300H300V600H200V800H300ZM100 600H200V400H100Z"], "5": [600, "M0 900H500V800H100V500H400V400H0ZM400 400H500V100H400ZM0 200H100V100H0ZM100 100H400V0H100Z"], "6": [600, "M100 900H400V800H100ZM0 800H100V500H400V400H100V100H0ZM400 800H500V700H400ZM400 400H500V100H400ZM100 100H400V0H100Z"], "7": [600, "M0 900H500V600H400V800H0ZM300 600H400V400H300ZM200 400H300V0H200Z"], "8": [600, "M100 900H400V800H100ZM0 800H100V500H0ZM400 800H500V500H400ZM100 500H400V400H100ZM0 400H100V100H0ZM400 400H500V100H400ZM100 100H400V0H100Z"], "9": [600, "M100 900H400V800H100ZM0 800H100V500H0ZM400 800H500V100H400V400H100V500H400ZM0 200H100V100H0ZM100 100H400V0H100Z"], ">": [500, "M0 700H100V600H0ZM100 600H200V500H100ZM200 500H300V400H200ZM300 400H400V300H300ZM200 300H300V200H200ZM100 200H200V100H100ZM0 100H100V0H0Z"], "?": [600, "M100 900H400V800H100ZM0 800H100V700H0ZM400 800H500V500H400ZM300 500H400V400H300ZM200 400H300V200H200ZM200 100H300V0H200Z"], "A": [800, "M300 900H400V700H300ZM200 700H300V500H200ZM400 700H500V500H400ZM100 500H200V400H500V500H600V200H500V300H200V200H100ZM0 200H100V0H0ZM600 200H700V0H600Z"], "B": [700, "M0 900H500V800H100V500H500V400H100V100H500V0H0ZM500 800H600V500H500ZM500 400H600V100H500Z"], "C": [700, "M200 900H500V800H200ZM100 800H200V700H100ZM500 800H600V700H500ZM0 700H100V200H0ZM100 200H200V100H100ZM500 200H600V100H500ZM200 100H500V0H200Z"], "D": [700, "M0 900H400V800H100V100H400V0H0ZM400 800H500V700H400ZM500 700H600V200H500ZM400 200H500V100H400Z"], "E": [700, "M0 900H600V800H100V500H500V400H100V100H600V0H0Z"], "F": [700, "M0 900H600V800H100V500H500V400H100V0H0Z"], "G": [700, "M200 900H500V800H200ZM100 800H200V700H100ZM500 800H600V700H500ZM0 700H100V200H0ZM400 400H600V0H200V100H500V300H400ZM100 200H200V100H100Z"], "H": [700, "M0 900H100V500H500V900H600V0H500V400H100V0H0Z"], "I": [400, "M0 900H300V800H200V100H300V0H0V100H100V800H0Z"], "J": [600, "M400 900H500V100H400ZM0 300H100V100H0ZM100 100H400V0H100Z"], "K": [700, "M0 900H100V500H200V400H100V0H0ZM500 900H600V800H500ZM400 800H500V700H400ZM300 700H400V600H300ZM200 600H300V500H200ZM200 400H300V300H200ZM300 300H400V200H300ZM400 200H500V100H400ZM500 100H600V0H500Z"], "L": [600, "M0 900H100V100H500V0H0Z"], "M": [800, "M0 900H100V700H200V500H100V0H0ZM600 900H700V0H600V500H500V700H600ZM200 500H300V300H200ZM400 500H500V300H400ZM300 300H400V0H300Z"], "N": [700, "M0 900H100V800H200V700H100V0H0ZM500 900H600V0H500V100H400V300H500ZM200 700H300V500H200ZM300 500H400V300H300Z"], "O": [800, "M200 900H500V800H200ZM100 800H200V700H100ZM500 800H600V700H500ZM0 700H100V200H0ZM600 700H700V200H600ZM100 200H200V100H100ZM500 200H600V100H500ZM200 100H500V0H200Z"], "P": [700, "M0 900H500V800H100V500H500V400H100V0H0ZM500 800H600V500H500Z"], "Q": [800, "M200 900H500V800H200ZM100 800H200V700H100ZM500 800H600V700H500ZM0 700H100V200H0ZM600 700H700V200H600ZM400 300H500V200H400ZM100 200H200V100H100ZM500 200H600V100H500ZM200 100H500V0H200ZM600 100H700V0H600Z"], "R": [700, "M0 900H500V800H100V500H500V400H400V300H300V400H100V0H0ZM500 800H600V500H500ZM400 300H500V100H400ZM500 100H600V0H500Z"], "S": [700, "M100 900H500V800H100ZM0 800H100V600H0ZM500 800H600V700H500ZM100 600H200V500H100ZM200 500H400V400H200ZM400 400H500V300H400ZM500 300H600V100H500ZM0 200H100V100H0ZM100 100H500V0H100Z"], "T": [800, "M0 900H700V800H400V0H300V800H0Z"], "U": [700, "M0 900H100V100H0ZM500 900H600V100H500ZM100 100H500V0H100Z"], "V": [800, "M0 900H100V700H0ZM600 900H700V700H600ZM100 700H200V400H100ZM500 700H600V400H500ZM200 400H300V200H200ZM400 400H500V200H400ZM300 200H400V0H300Z"], "W": [1000, "M0 900H100V600H0ZM400 900H500V600H400ZM800 900H900V600H800ZM100 600H200V300H100ZM300 600H400V300H300ZM500 600H600V300H500ZM700 600H800V300H700ZM200 300H300V0H200ZM600 300H700V0H600Z"], "X": [800, "M0 900H100V800H0ZM600 900H700V800H600ZM100 800H200V600H100ZM500 800H600V600H500ZM200 600H300V500H200ZM400 600H500V500H400ZM300 500H400V400H300ZM200 400H300V300H200ZM400 400H500V300H400ZM100 300H200V100H100ZM500 300H600V100H500ZM0 100H100V0H0ZM600 100H700V0H600Z"], "Y": [800, "M0 900H100V800H0ZM600 900H700V800H600ZM100 800H200V600H100ZM500 800H600V600H500ZM200 600H300V400H200ZM400 600H500V400H400ZM300 400H400V0H300Z"], "Z": [700, "M0 900H600V700H500V800H0ZM400 700H500V600H400ZM300 600H400V500H300ZM200 500H300V300H200ZM100 300H200V200H100ZM0 200H100V100H600V0H0Z"], "一": [1200, "M0 500H1100V400H0Z"], "不": [1200, "M0 1000H1100V900H700V800H600V900H0ZM500 800H600V-100H500V600H400V700H500ZM300 600H400V500H300ZM700 600H800V500H700ZM200 500H300V400H200ZM800 500H900V400H800ZM0 400H200V300H0ZM900 400H1000V300H900ZM1000 300H1100V200H1000Z"], "业": [1200, "M300 1000H400V0H700V1000H800V0H1100V-100H0V0H300ZM0 700H100V500H0ZM1000 700H1100V500H1000ZM100 500H200V300H100ZM900 500H1000V300H900Z"], "之": [1200, "M400 1000H500V900H400ZM500 900H600V800H1000V700H900V600H800V700H0V800H500ZM700 600H800V500H700ZM600 500H700V400H600ZM500 400H600V300H500ZM400 300H500V200H400ZM200 200H400V100H200ZM100 100H200V0H100ZM400 100H600V0H400ZM0 0H100V-100H0ZM600 0H1100V-100H600Z"], "云": [1200, "M100 1000H1000V900H100ZM0 600H1100V500H500V300H400V500H0ZM300 300H400V100H300ZM800 300H900V100H800ZM200 100H300V0H600V-100H100V0H200ZM600 100H800V0H600ZM900 100H1000V-100H900Z"], "代": [1200, "M200 1000H300V800H200ZM600 1000H700V700H1100V600H700V300H600V500H300V600H600ZM800 1000H900V900H800ZM900 900H1000V800H900ZM100 800H200V-100H100V500H0V600H100ZM700 300H800V100H700ZM1000 200H1100V-100H900V0H1000ZM800 100H900V0H800Z"], "信": [1200, "M200 1000H300V800H200ZM600 1000H700V900H600ZM700 900H800V800H1100V700H300V800H700ZM100 800H200V-100H100V500H0V600H100ZM400 600H1000V500H400ZM400 400H1000V300H400ZM400 200H1000V-100H400ZM500 100V0H900V100Z"], "修": [1200, "M200 1000H300V800H200ZM500 1000H600V900H1000V800H900V700H800V800H600V700H400V800H500ZM100 800H200V-100H100V500H0V600H100ZM300 700H400V600H600V500H400V100H300ZM600 700H800V600H600ZM800 600H1100V500H800ZM700 500H800V400H700ZM500 400H700V300H500ZM900 400H1000V300H900ZM700 300H900V200H700ZM500 200H700V100H500ZM900 200H1000V100H900ZM700 100H900V0H700ZM400 0H700V-100H400Z"], "像": [1200, "M200 1000H300V800H200ZM500 1000H900V800H1100V500H800V400H900V300H1000V200H900V-100H700V0H800V100H700V200H800V300H700V400H500V500H400V700H300V800H400V900H500V800H800V900H500ZM100 800H200V-100H100V500H0V600H100ZM500 700V600H700V700ZM800 700V600H1000V700ZM300 400H500V300H300ZM1000 400H1100V300H1000ZM500 300H700V200H500ZM300 200H500V100H300ZM1000 200H1100V0H1000ZM500 100H700V0H500ZM300 0H500V-100H300Z"], "元": [1200, "M100 1000H1000V900H100ZM0 600H1100V500H800V0H1000V200H1100V-100H700V500H400V100H300V500H0ZM200 100H300V0H200ZM0 0H200V-100H0Z"], "公": [1200, "M300 1000H400V800H300ZM700 1000H800V800H700ZM200 800H300V600H200ZM800 800H900V600H800ZM100 600H200V500H100ZM900 600H1000V500H900ZM0 500H100V400H0ZM400 500H500V300H400ZM1000 500H1100V400H1000ZM300 300H400V100H300ZM800 300H900V100H800ZM200 100H300V0H600V-100H100V0H200ZM600 100H800V0H600ZM900 100H1000V-100H900Z"], "农": [1200, "M500 1000H600V900H1100V600H1000V800H600V700H500V800H100V600H0V900H500ZM400 700H500V600H400ZM300 600H400V500H300ZM500 600H600V400H500ZM200 500H300V0H400V-100H200V300H100V400H200ZM900 500H1000V400H900ZM600 400H700V300H600ZM800 400H900V300H800ZM0 300H100V200H0ZM700 300H800V200H700ZM500 200H600V100H500ZM800 200H900V100H800ZM400 100H500V0H400ZM900 100H1000V0H900ZM1000 0H1100V-100H1000Z"], "出": [1200, "M500 1000H600V600H900V900H1000V500H600V0H1000V300H1100V-100H0V300H100V0H500V500H100V900H200V600H500Z"], "到": [1200, "M0 1000H700V900H400V800H300V900H0ZM1000 1000H1100V-100H800V0H1000ZM800 900H900V200H800ZM200 800H300V700H200ZM100 700H200V600H500V500H400V300H700V200H400V100H700V0H300V200H0V300H300V500H0V600H100ZM500 700H600V600H500ZM600 600H700V500H600ZM0 0H300V-100H0Z"], "前": [1200, "M200 1000H300V900H200ZM800 1000H900V900H800ZM300 900H400V800H700V900H800V800H1100V700H0V800H300ZM100 600H600V-100H400V0H500V100H200V-100H100ZM200 500V400H500V500ZM700 600H800V100H700ZM900 600H1000V-100H800V0H900ZM200 300V200H500V300Z"], "单": [1200, "M200 1000H300V900H200ZM800 1000H900V900H800ZM300 900H400V800H700V900H800V800H1000V300H600V200H1100V100H600V-100H500V100H0V200H500V300H100V800H300ZM200 700V600H500V700ZM600 700V600H900V700ZM200 500V400H500V500ZM600 500V400H900V500Z"], "原": [1200, "M100 1000H1100V900H700V800H1000V300H700V-100H500V0H600V300H300V800H600V900H200V0H100ZM400 700V600H900V700ZM400 500V400H900V500ZM300 200H400V0H300ZM900 200H1000V100H900ZM1000 100H1100V-100H1000ZM0 0H100V-100H0ZM200 0H300V-100H200Z"], "及": [1200, "M0 1000H900V800H800V900H300V500H400V400H300V200H200V900H0ZM700 800H800V700H700ZM600 700H700V600H1000V400H900V500H600ZM400 400H500V300H400ZM800 400H900V300H800ZM500 300H600V200H500ZM700 300H800V200H700ZM100 200H200V0H100ZM600 200H700V100H600ZM400 100H600V0H400ZM700 100H900V0H700ZM0 0H100V-100H0ZM200 0H400V-100H200ZM900 0H1100V-100H900Z"], "发": [1200, "M100 1000H200V800H100ZM400 1000H500V700H1100V600H400V500H900V300H800V400H500V300H400V400H300V600H0V800H100V700H400ZM700 1000H800V900H700ZM800 900H900V800H800ZM200 400H300V200H200ZM500 300H600V200H500ZM700 300H800V200H700ZM100 200H200V0H100ZM600 200H700V100H600ZM400 100H600V0H400ZM700 100H900V0H700ZM0 0H100V-100H0ZM200 0H400V-100H200ZM900 0H1100V-100H900Z"], "古": [1200, "M500 1000H600V800H1100V700H600V400H1000V-100H100V400H500V700H0V800H500ZM200 300V0H900V300Z"], "吞": [1200, "M100 1000H1000V900H600V700H1100V600H800V500H700V600H400V500H300V600H0V700H500V900H100ZM200 500H300V400H800V500H900V400H1000V300H900V-100H200V300H100V400H200ZM300 300V0H800V300ZM0 300H100V200H0ZM1000 300H1100V200H1000Z"], "命": [1200, "M500 1000H600V900H500ZM400 900H500V800H400ZM600 900H700V800H600ZM200 800H400V700H700V800H900V700H800V600H300V700H200ZM0 700H200V600H0ZM900 700H1100V600H900ZM100 500H500V0H100ZM200 400V100H400V400ZM600 500H1000V0H800V100H900V400H700V-100H600Z"], "唐": [1200, "M600 1000H700V900H1100V800H700V700H1000V500H1100V400H1000V-100H300V300H600V400H200V0H100V900H600ZM200 800V500H600V600H300V700H600V800ZM700 600V500H900V600ZM700 400V300H900V400ZM400 200V0H900V200ZM0 0H100V-100H0Z"], "回": [1200, "M0 1000H1100V-100H0ZM100 900V0H1000V900ZM300 700H800V200H300ZM400 600V300H700V600Z"], "坊": [1200, "M100 1000H200V700H300V600H200V300H300V200H200V100H0V200H100V600H0V700H100ZM600 1000H700V900H600ZM700 900H800V800H1100V700H600V500H1000V0H900V400H600V200H500V700H300V800H700ZM400 200H500V0H400ZM300 0H400V-100H300ZM700 0H900V-100H700Z"], "埃": [1200, "M100 1000H200V700H300V600H200V300H300V200H200V100H0V200H100V600H0V700H100ZM600 1000H700V900H600ZM500 900H600V800H900V700H600V600H1000V500H800V300H1100V200H900V100H800V200H700V100H600V200H400V300H700V500H500V700H400V800H500ZM900 900H1000V800H900ZM1000 800H1100V700H1000ZM400 500H500V400H400ZM500 100H600V0H500ZM900 100H1000V0H900ZM400 0H500V-100H400ZM1000 0H1100V-100H1000Z"], "城": [1200, "M100 1000H200V700H300V600H200V300H300V200H200V100H0V200H100V600H0V700H100ZM800 1000H900V800H1000V1000H1100V700H900V300H800V700H500V600H700V100H500V0H400V800H800ZM600 500H500V200H600ZM1000 600H1100V300H1000ZM900 300H1000V100H900ZM800 100H900V0H800ZM1000 100H1100V-100H1000ZM300 0H400V-100H300ZM600 0H800V-100H600Z"], "堡": [1200, "M200 1000H300V800H200ZM400 1000H1000V700H800V600H1100V500H1000V400H900V500H800V300H700V500H600V400H500V500H300V600H700V700H400ZM500 900V800H900V900ZM100 800H200V300H100V600H0V700H100ZM300 400H500V300H300ZM1000 400H1100V300H1000ZM500 300H600V200H1000V100H600V0H1100V-100H0V0H500V100H100V200H500Z"], "塔": [1200, "M100 1000H200V700H300V600H200V300H300V200H200V100H0V200H100V600H0V700H100ZM500 1000H600V900H900V1000H1000V900H1100V800H1000V700H900V800H600V700H500V800H300V900H500ZM600 700H900V600H600ZM500 600H600V500H500ZM900 600H1000V500H900ZM300 500H500V400H300ZM600 500H900V400H600ZM1000 500H1100V400H1000ZM400 300H1100V-100H400ZM500 200V0H1000V200Z"], "夜": [1200, "M500 1000H600V900H1100V800H700V700H1000V400H900V600H600V800H300V600H200V800H0V900H500ZM100 600H200V-100H100V300H0V400H100ZM500 600H600V500H500ZM400 500H500V400H400ZM700 500H800V400H700ZM300 400H400V300H300ZM500 400H600V300H500ZM800 400H900V200H800ZM600 300H700V200H600ZM700 200H800V100H700ZM500 100H700V0H500ZM800 100H900V0H800ZM300 0H500V-100H300ZM900 0H1100V-100H900Z"], "大": [1200, "M500 1000H600V700H1100V600H600V500H500V600H0V700H500ZM400 500H500V300H400ZM600 500H700V300H600ZM300 300H400V100H300ZM700 300H800V100H700ZM200 100H300V0H200ZM800 100H900V0H800ZM0 0H200V-100H0ZM900 0H1100V-100H900Z"], "太": [1200, "M500 1000H600V700H1100V600H600V500H500V600H0V700H500ZM400 500H500V300H400ZM600 500H700V300H600ZM300 300H400V100H300ZM700 300H800V100H700ZM200 100H300V0H200ZM400 100H500V0H400ZM800 100H900V0H800ZM0 0H200V-100H0ZM500 0H600V-100H500ZM900 0H1100V-100H900Z"], "字": [1200, "M500 1000H600V900H1100V600H1000V800H100V600H0V900H500ZM200 700H900V600H800V500H700V600H200ZM600 500H700V400H600ZM500 400H600V300H1100V200H600V-100H300V0H500V200H0V300H500Z"], "宋": [1200, "M500 1000H600V900H1100V600H1000V800H100V600H0V900H500ZM500 700H600V500H1100V400H700V300H600V-100H500V300H400V400H0V500H500ZM300 300H400V200H300ZM700 300H800V200H700ZM200 200H300V100H200ZM800 200H900V100H800ZM0 100H200V0H0ZM900 100H1100V0H900Z"], "家": [1200, "M500 1000H600V900H1100V600H1000V800H100V600H0V900H500ZM200 700H900V600H600V500H400V600H200ZM200 500H400V400H200ZM600 500H700V300H800V200H700V0H600V100H400V200H600V300H400V400H600ZM900 500H1000V400H900ZM0 400H200V300H0ZM800 400H900V300H800ZM200 300H400V200H200ZM0 200H200V100H0ZM800 200H900V100H800ZM200 100H400V0H200ZM900 100H1100V0H900ZM0 0H200V-100H0ZM400 0H600V-100H400Z"], "射": [1200, "M200 1000H300V900H500V-100H300V0H400V200H300V100H200V200H0V300H100V900H200ZM900 1000H1000V800H1100V700H1000V-100H700V0H900V700H600V800H900ZM200 800V700H400V800ZM200 600V500H400V600ZM200 400V300H400V400ZM600 500H700V400H600ZM700 400H800V200H700ZM100 100H200V0H100ZM0 0H100V-100H0Z"], "山": [1200, "M500 1000H600V0H1000V700H1100V-100H0V700H100V0H500Z"], "岸": [1200, "M100 1000H200V900H500V1000H600V900H900V1000H1000V800H100ZM100 700H1100V600H200V200H600V400H300V500H1000V400H700V200H1100V100H700V-100H600V100H200V0H100ZM0 0H100V-100H0Z"], "工": [1200, "M100 1000H1000V900H600V0H1100V-100H0V0H500V900H100Z"], "已": [1200, "M100 1000H1000V400H200V0H100V700H200V500H900V900H100ZM1000 200H1100V-100H200V0H1000Z"], "市": [1200, "M400 1000H500V900H400ZM500 900H600V800H1100V700H600V600H1000V100H800V200H900V500H600V-100H500V500H200V100H100V600H500V700H0V800H500Z"], "希": [1200, "M200 1000H400V900H200ZM700 1000H1000V900H700ZM400 900H700V800H400ZM100 800H400V600H900V700H1000V600H1100V500H700V400H1000V0H800V100H900V300H700V-100H600V300H300V0H200V300H100V400H200V500H0V600H300V700H100ZM700 800H900V700H700ZM300 500V400H600V500ZM0 300H100V200H0Z"], "年": [1200, "M200 1000H300V900H1100V800H700V600H1000V500H700V300H1100V200H700V-100H600V200H0V300H200V600H600V800H200ZM100 800H200V700H100ZM0 700H100V600H0ZM300 500V300H600V500Z"], "庄": [1200, "M600 1000H700V900H1100V800H200V0H100V900H600ZM600 700H700V500H1000V400H700V0H1100V-100H200V0H600V400H300V500H600ZM0 0H100V-100H0Z"], "息": [1200, "M400 1000H500V900H900V200H600V100H500V200H400V0H300V200H200V900H400ZM300 800V700H800V800ZM300 600V500H800V600ZM300 400V300H800V400ZM100 200H200V0H100ZM900 200H1000V100H900ZM600 100H700V0H800V100H900V-100H400V0H600ZM1000 100H1100V-100H1000ZM0 0H100V-100H0Z"], "打": [1200, "M200 1000H300V800H400V700H300V500H400V400H300V-100H0V0H200V300H0V400H200V700H0V800H200ZM500 1000H1100V900H900V-100H600V0H800V900H500Z"], "时": [1200, "M900 1000H1000V800H1100V700H1000V-100H700V0H900V700H500V800H900ZM0 900H400V0H0ZM100 800V500H300V800ZM100 400V100H300V400ZM500 500H600V400H500ZM600 400H700V200H600Z"], "星": [1200, "M100 1000H1000V500H600V400H1000V300H600V200H1000V100H600V0H1100V-100H0V0H500V100H100V200H500V300H100ZM200 900V800H900V900ZM200 700V600H900V700ZM200 500V400H500V500ZM0 300H100V200H0Z"], "月": [1200, "M200 1000H1000V-100H700V0H900V300H300V200H200ZM300 900V700H900V900ZM300 600V400H900V600ZM100 200H200V0H100ZM0 0H100V-100H0Z"], "机": [1200, "M200 1000H300V800H400V700H300V400H400V300H300V-100H200V300H100V500H200V700H0V800H200ZM500 1000H900V0H1000V200H1100V-100H800V900H600V0H500ZM0 300H100V200H0ZM400 0H500V-100H400Z"], "条": [1200, "M300 1000H400V900H900V700H800V800H300ZM200 800H300V700H200ZM0 700H200V600H0ZM300 700H400V600H300ZM700 700H800V600H700ZM400 600H700V500H400ZM0 500H400V400H0ZM700 500H1100V400H700ZM500 400H600V300H1000V200H600V-100H400V0H500V200H100V300H500ZM200 100H300V0H200ZM800 100H900V0H800ZM0 0H200V-100H0ZM900 0H1100V-100H900Z"], "格": [1200, "M200 1000H300V800H400V700H300V300H400V200H300V-100H200V300H100V500H200V700H0V800H200ZM600 1000H700V900H1000V700H900V800H600ZM500 800H600V700H500ZM400 700H500V600H400ZM600 700H700V600H600ZM800 700H900V600H800ZM700 600H800V500H700ZM600 500H700V400H600ZM800 500H900V400H800ZM400 400H600V300H900V400H1100V300H1000V-100H500V300H400ZM0 300H100V200H0ZM600 200V0H900V200Z"], "水": [1200, "M500 1000H600V700H700V500H600V-100H300V0H500ZM1000 800H1100V700H1000ZM0 700H400V400H300V600H0ZM900 700H1000V600H900ZM800 600H900V500H800ZM700 500H800V300H700ZM200 400H300V200H200ZM800 300H900V200H800ZM100 200H200V100H100ZM900 200H1000V100H900ZM0 100H100V0H0ZM1000 100H1100V0H1000Z"], "汽": [1200, "M0 1000H100V900H0ZM400 1000H500V900H1000V800H400ZM100 900H200V800H100ZM300 800H400V700H300ZM0 700H100V600H0ZM400 700H900V600H400ZM100 600H200V500H100ZM300 500H900V0H800V400H300ZM100 300H200V100H100ZM1000 200H1100V0H1000ZM0 100H100V-100H0ZM900 0H1000V-100H900Z"], "河": [1200, "M0 1000H100V900H0ZM300 1000H1100V900H1000V-100H700V0H900V900H300ZM100 900H200V800H100ZM0 700H100V600H0ZM400 700H800V200H400ZM500 600V300H700V600ZM100 600H200V500H100ZM100 300H200V100H100ZM0 100H100V-100H0Z"], "洋": [1200, "M0 1000H100V900H0ZM400 1000H500V900H400ZM900 1000H1000V900H900ZM100 900H200V800H100ZM500 900H600V800H800V900H900V800H1100V700H800V500H1000V400H800V200H1100V100H800V-100H700V100H300V200H700V400H400V500H700V700H300V800H500ZM0 700H100V600H0ZM100 600H200V500H100ZM100 300H200V100H100ZM0 100H100V-100H0Z"], "海": [1200, "M0 1000H100V900H0ZM400 1000H500V900H1100V800H400ZM100 900H200V800H100ZM300 800H400V700H300ZM0 700H100V600H0ZM400 700H1000V400H1100V300H1000V100H1100V0H1000V-100H900V0H400V300H300V400H400ZM600 600H500V400H700V500H800V400H900V600H700V500H600ZM100 600H200V500H100ZM600 300H500V100H700V200H800V100H900V300H700V200H600ZM100 300H200V100H100ZM0 100H100V-100H0Z"], "灯": [1200, "M200 1000H300V700H400V600H300V200H200ZM500 1000H1100V900H900V-100H600V0H800V900H500ZM0 800H100V500H0ZM100 200H200V0H100ZM300 200H400V0H300ZM0 0H100V-100H0Z"], "点": [1200, "M500 1000H600V900H1100V800H600V600H1000V200H100V600H500ZM200 500V300H900V500ZM100 100H200V0H100ZM300 100H400V0H300ZM600 100H700V0H600ZM900 100H1000V0H900ZM0 0H100V-100H0ZM400 0H500V-100H400ZM700 0H800V-100H700ZM1000 0H1100V-100H1000Z"], "烊": [1200, "M200 1000H300V700H400V600H300V200H200ZM500 1000H600V900H500ZM900 1000H1000V900H900ZM600 900H700V800H800V900H900V800H1100V700H800V500H1000V400H800V200H1100V100H800V-100H700V100H400V0H300V200H700V400H500V500H700V700H400V800H600ZM0 800H100V500H0ZM100 200H200V0H100ZM0 0H100V-100H0Z"], "生": [1200, "M100 1000H200V800H500V1000H600V800H1000V700H600V400H1000V300H600V0H1100V-100H0V0H500V300H100V400H500V700H200V600H100ZM0 600H100V500H0Z"], "电": [1200, "M400 1000H500V900H900V200H500V0H400V200H0V900H400ZM100 800V600H400V800ZM500 800V600H800V800ZM100 500V300H400V500ZM500 500V300H800V500ZM1000 200H1100V-100H500V0H1000Z"], "神": [1200, "M0 1000H100V900H0ZM700 1000H800V800H1100V100H800V-100H700V100H400V300H300V400H400V800H700ZM100 900H200V800H300V600H200V700H0V800H100ZM500 700V500H700V700ZM800 700V500H1000V700ZM100 600H200V500H300V400H200V-100H100V300H0V400H100ZM500 400V200H700V400ZM800 400V200H1000V400Z"], "空": [1200, "M500 1000H600V900H1100V700H1000V800H100V700H0V900H500ZM300 700H400V600H300ZM700 700H800V600H700ZM200 600H300V500H200ZM800 600H900V500H800ZM0 500H200V400H900V500H1100V400H1000V300H600V0H1100V-100H0V0H500V300H100V400H0Z"], "算": [1200, "M100 1000H200V900H500V800H400V700H500V800H600V700H800V800H600V1000H700V900H1100V800H900V700H1000V200H800V100H1100V0H800V-100H700V0H300V-100H200V0H0V100H300V200H100V700H300V800H100ZM0 800H100V700H0ZM200 600V500H900V600ZM200 400V300H900V400ZM400 200V100H700V200Z"], "素": [1200, "M500 1000H600V900H1000V800H600V700H900V600H600V500H1100V400H700V300H600V400H400V300H300V400H0V500H500V600H200V700H500V800H100V900H500ZM200 300H300V200H500V300H600V200H900V0H800V100H600V-100H400V0H500V100H300V0H200V100H0V200H200ZM900 300H1000V200H900ZM1000 200H1100V100H1000ZM0 0H200V-100H0ZM900 0H1100V-100H900Z"], "累": [1200, "M100 1000H1000V500H800V400H700V500H400V400H300V500H100ZM200 900V800H500V900ZM600 900V800H900V900ZM200 700V600H500V700ZM600 700V600H900V700ZM100 400H300V300H100ZM500 400H700V300H500ZM300 300H500V200H900V0H800V100H600V-100H400V0H500V100H300V0H200V100H0V200H300ZM900 300H1000V200H900ZM1000 200H1100V100H1000ZM0 0H200V-100H0ZM900 0H1100V-100H900Z"], "结": [1200, "M200 1000H300V800H200ZM700 1000H800V800H1100V700H800V500H1000V400H500V500H700V700H400V800H700ZM100 800H200V700H100ZM0 700H100V600H300V400H200V500H0ZM300 700H400V600H300ZM100 400H200V300H400V200H0V300H100ZM500 300H1000V-100H500ZM600 200V0H900V200ZM200 100H400V0H200ZM0 0H200V-100H0Z"], "绘": [1200, "M100 1000H200V800H100ZM700 1000H800V900H700ZM600 900H700V800H600ZM800 900H900V800H800ZM0 800H100V600H200V400H100V500H0ZM500 800H600V700H500ZM900 800H1000V700H900ZM200 700H300V600H200ZM400 700H500V600H400ZM1000 700H1100V600H1000ZM500 600H1000V500H500ZM0 400H100V300H300V200H0ZM400 300H1100V200H700V100H600V200H400ZM200 100H300V0H200ZM500 100H600V0H900V-100H400V0H500ZM900 100H1000V0H900ZM0 0H200V-100H0ZM1000 0H1100V-100H1000Z"], "绸": [1200, "M100 1000H200V800H100ZM400 1000H1100V-100H900V0H1000V900H800V800H900V700H800V600H900V500H600V600H700V700H600V800H700V900H500V0H400ZM0 800H100V600H200V400H100V500H0ZM200 700H300V600H200ZM0 400H100V300H300V200H0ZM600 400H900V100H600ZM800 300H700V200H800ZM200 100H300V0H200ZM0 0H200V-100H0ZM300 0H400V-100H300Z"], "罗": [1200, "M0 1000H1100V600H500V500H1000V300H900V400H400V600H0ZM100 900V700H300V900ZM400 900V700H700V900ZM800 900V700H1000V900ZM200 400H400V300H200ZM0 300H200V200H0ZM400 300H500V200H400ZM800 300H900V200H800ZM500 200H600V100H700V0H500ZM700 200H800V100H700ZM100 0H500V-100H100Z"], "耕": [1200, "M200 1000H300V800H400V700H300V600H400V500H300V400H400V300H300V200H400V100H300V-100H200V100H100V200H200V300H0V400H200V500H0V600H200V700H0V800H200ZM600 1000H700V800H900V1000H1000V800H1100V700H1000V400H1100V300H1000V-100H900V300H700V100H600V300H500V400H600V700H500V800H600ZM700 700V400H900V700ZM0 100H100V0H0ZM500 100H600V0H500ZM400 0H500V-100H400Z"], "聚": [1200, "M0 1000H1100V800H1000V900H700V800H600V900H500V700H600V600H500V400H800V300H600V200H700V100H600V-100H500V300H400V200H300V300H100V400H400V500H0V600H100V900H0ZM200 900V800H400V900ZM200 700V600H400V700ZM700 800H800V700H700ZM900 800H1000V700H900ZM800 700H900V600H800ZM600 600H800V500H600ZM900 600H1100V500H1000V400H800V500H900ZM1000 300H1100V200H1000ZM0 200H300V100H0ZM900 200H1000V100H900ZM300 100H400V0H300ZM700 100H900V0H700ZM0 0H300V-100H0ZM900 0H1100V-100H900Z"], "脑": [1200, "M0 1000H300V-100H200V300H100V-100H0ZM200 900H100V700H200ZM700 1000H800V900H1100V800H400V900H700ZM200 600H100V400H200ZM400 700H500V600H600V500H500V200H600V100H500V0H1000V100H900V200H1000V500H900V600H1000V700H1100V-100H400ZM600 500H700V400H600ZM800 500H900V400H800ZM700 400H800V300H700ZM600 300H700V200H600ZM800 300H900V200H800Z"], "腊": [1200, "M100 1000H400V600H600V800H500V900H600V1000H700V900H800V1000H900V900H1000V800H900V600H1100V500H400V-100H200V0H300V300H200V0H100ZM300 900H200V700H300ZM800 800H700V600H800ZM300 600H200V400H300ZM500 400H1000V-100H500ZM600 300V200H900V300ZM600 100V0H900V100ZM0 0H100V-100H0Z"], "航": [1200, "M200 1000H300V900H400V800H700V900H800V800H1100V700H400V0H500V-100H200V0H300V200H200V0H100V400H0V500H100V900H200ZM600 1000H700V900H600ZM300 800H200V700H300ZM300 600H200V500H300ZM500 600H900V0H1000V200H1100V-100H800V500H600V0H500ZM300 400H200V300H300ZM0 0H100V-100H0Z"], "茶": [1200, "M300 1000H400V900H700V1000H800V900H1100V800H800V700H700V800H400V700H300V800H0V900H300ZM500 700H600V600H500ZM300 600H500V500H300ZM600 600H800V500H600ZM0 500H300V400H0ZM800 500H1100V400H800ZM500 400H600V300H1000V200H600V-100H400V0H500V200H100V300H500ZM200 100H300V0H200ZM800 100H900V0H800ZM0 0H200V-100H0ZM900 0H1100V-100H900Z"], "落": [1200, "M300 1000H400V900H700V1000H800V900H1100V800H800V700H700V800H400V700H300V800H0V900H300ZM100 700H200V600H100ZM600 700H700V600H1000V400H900V500H600V400H400V500H500V600H600ZM200 600H300V500H200ZM0 500H100V400H0ZM100 400H200V300H100ZM600 400H900V300H600ZM400 300H600V200H900V300H1100V200H1000V-100H500V200H400ZM200 200H300V100H200ZM600 100V0H900V100ZM100 100H200V0H100ZM0 0H100V-100H0Z"], "蒸": [1200, "M300 1000H400V900H700V1000H800V900H1100V800H800V700H900V600H700V500H600V600H100V700H300V800H0V900H300ZM400 800V700H700V800ZM1000 600H1100V500H1000ZM0 500H400V400H300V300H200V400H0ZM500 500H600V200H900V100H700V0H600V100H400V0H300V100H200V200H400V300H500ZM700 500H800V400H700ZM900 500H1000V400H900ZM800 400H900V300H800ZM0 300H200V200H0ZM900 300H1100V200H900ZM100 100H200V0H100ZM900 100H1000V0H900ZM0 0H100V-100H0ZM400 0H500V-100H400ZM700 0H800V-100H700ZM1000 0H1100V-100H1000Z"], "虹": [1200, "M200 1000H300V800H500V300H300V100H400V200H500V-100H400V0H200V300H0V800H200ZM600 1000H1100V900H900V0H1100V-100H600V0H800V900H600ZM200 700H100V400H200ZM400 700H300V400H400ZM0 0H200V-100H0Z"], "行": [1200, "M200 1000H300V900H200ZM500 1000H1000V900H500ZM100 900H200V800H100ZM0 800H100V700H0ZM200 700H300V600H200ZM400 700H1100V600H900V-100H600V0H800V600H400ZM100 600H200V-100H100V400H0V500H100Z"], "街": [1200, "M200 1000H300V900H200ZM500 1000H600V900H800V800H600V600H800V500H300V600H500V800H300V900H500ZM800 1000H1100V900H800ZM100 900H200V800H100ZM0 800H100V700H0ZM200 700H300V600H200ZM800 700H1100V600H1000V-100H800V0H900V600H800ZM100 600H200V-100H100V400H0V500H100ZM500 400H600V300H800V200H600V100H800V0H500V200H300V300H500ZM300 0H500V-100H300Z"], "计": [1200, "M100 1000H200V900H100ZM700 1000H800V600H1100V500H800V-100H700V500H400V600H700ZM200 900H300V800H200ZM0 600H200V100H300V0H200V-100H100V500H0ZM300 200H400V100H300Z"], "谜": [1200, "M0 1000H100V900H0ZM300 1000H400V900H300ZM800 1000H900V800H1000V700H900V600H1100V500H900V400H1000V300H900V100H800V300H700V400H800V500H600V600H800V700H700V800H800ZM100 900H200V800H100ZM400 900H500V800H400ZM600 900H700V800H600ZM1000 900H1100V800H1000ZM0 600H200V200H300V100H200V-100H100V500H0ZM300 600H500V100H400V500H300ZM600 300H700V200H600ZM1000 300H1100V200H1000ZM300 100H400V-100H300ZM500 100H600V0H500ZM600 0H1100V-100H600Z"], "跃": [1200, "M0 1000H400V600H300V400H400V300H300V100H400V0H200V600H0ZM100 900V700H300V900ZM800 1000H1000V900H800ZM500 900H800V500H1100V400H800V300H700V400H400V500H700V800H500ZM0 400H100V0H200V-100H0ZM600 300H700V100H600ZM800 300H900V100H800ZM500 100H600V0H500ZM900 100H1000V0H900ZM400 0H500V-100H400ZM1000 0H1100V-100H1000Z"], "距": [1200, "M0 1000H400V600H300V400H400V300H300V100H400V0H200V600H0ZM100 900V700H300V900ZM500 1000H1100V900H600V700H1100V200H600V0H1100V-100H500ZM600 600V300H1000V600ZM0 400H100V0H200V-100H0Z"], "车": [1200, "M400 1000H500V900H1100V800H400V700H300V800H0V900H400ZM200 700H300V600H200ZM500 700H600V500H1000V400H600V200H1100V100H600V-100H500V100H0V200H500V400H100V600H200V500H500Z"], "返": [1200, "M0 1000H100V900H0ZM800 1000H1100V900H800ZM100 900H200V800H100ZM400 900H800V800H500V600H1100V400H1000V500H600V400H500V200H400ZM0 600H200V100H100V500H0ZM600 400H700V300H600ZM900 400H1000V300H900ZM700 300H900V200H700ZM300 200H400V100H300ZM500 200H700V100H500ZM900 200H1100V100H900ZM0 100H100V-100H0ZM200 100H300V0H200ZM300 0H1100V-100H300Z"], "远": [1200, "M0 1000H100V900H0ZM400 1000H1000V900H400ZM100 900H200V800H100ZM300 700H1100V600H900V200H1000V300H1100V100H800V600H600V400H500V600H300ZM0 600H200V100H100V500H0ZM400 400H500V200H400ZM300 200H400V100H300ZM0 100H100V-100H0ZM200 100H300V0H200ZM300 0H1100V-100H300Z"], "道": [1200, "M0 1000H100V900H0ZM500 1000H600V900H800V1000H900V900H1100V800H700V700H1000V100H400V700H600V800H300V900H500ZM100 900H200V800H100ZM500 600V500H900V600ZM0 600H200V100H100V500H0ZM500 400V200H900V400ZM0 100H100V-100H0ZM200 100H300V0H200ZM300 0H1100V-100H300Z"], "都": [1200, "M200 1000H300V900H400V800H300V700H400V600H600V500H300V400H600V-100H100V200H0V300H100V400H200V500H0V600H200V800H0V900H200ZM700 1000H1100V700H1000V900H800V200H1000V100H800V-100H700ZM500 900H600V800H500ZM400 800H500V700H400ZM900 700H1000V500H900ZM1000 500H1100V200H1000ZM200 300V200H500V300ZM200 100V0H500V100Z"], "酒": [1200, "M0 1000H100V900H0ZM300 1000H1100V900H900V700H1100V-100H300V700H500V900H300ZM600 900V700H800V900ZM100 900H200V800H100ZM0 700H100V600H0ZM500 600H400V400H500V300H400V200H1000V300H800V600H600V400H500ZM1000 600H900V400H1000ZM100 600H200V500H100ZM100 300H200V100H100ZM400 100V0H1000V100ZM0 100H100V-100H0Z"], "重": [1200, "M100 1000H1000V900H600V800H1100V700H1000V300H600V200H1000V100H600V0H1100V-100H0V0H500V100H100V200H500V300H100V700H0V800H500V900H100ZM200 700V600H500V700ZM600 700V600H900V700ZM200 500V400H500V500ZM600 500V400H900V500Z"], "金": [1200, "M500 1000H600V900H500ZM400 900H500V800H400ZM600 900H700V800H600ZM200 800H400V700H200ZM700 800H900V700H700ZM0 700H200V600H0ZM900 700H1100V600H900ZM200 600H900V500H600V300H1000V200H900V100H800V200H600V0H700V100H800V0H1100V-100H0V0H300V100H400V0H500V200H300V100H200V200H100V300H500V500H200Z"], "际": [1200, "M0 1000H300V600H200V900H100V600H200V500H100V200H200V500H300V100H100V-100H0ZM500 1000H1000V900H500ZM400 700H1100V600H800V-100H600V0H700V600H400ZM400 400H500V100H400ZM900 400H1000V300H900ZM1000 300H1100V0H1000ZM300 100H400V0H300Z"], "陶": [1200, "M0 1000H300V800H400V1000H500V900H1100V0H1000V800H500V700H900V600H700V500H900V400H700V200H800V300H900V100H400V300H500V200H600V400H400V500H600V600H400V700H300V600H200V900H100V600H200V500H100V200H200V500H300V100H100V-100H0ZM300 600H400V500H300ZM800 0H1000V-100H800Z"], "霓": [1200, "M100 1000H1000V900H600V800H1100V600H1000V700H900V600H1000V100H800V0H1000V100H1100V-100H700V100H400V0H300V100H100V600H200V700H100V600H0V800H500V900H100ZM300 700V600H500V500H200V400H500V300H200V200H900V300H600V400H900V500H600V600H800V700H600V600H500V700ZM0 0H300V-100H0Z"], "面": [1200, "M0 1000H1100V900H600V800H500V900H0ZM400 800H500V700H1100V-100H0V700H400ZM100 600V0H300V600ZM400 600V500H700V600ZM800 600V0H1000V600ZM400 400V200H700V400ZM400 100V0H700V100Z"], "革": [1200, "M300 1000H400V900H700V1000H800V900H1100V800H800V600H600V500H1000V200H600V100H1100V0H600V-100H500V0H0V100H500V200H100V500H500V600H300V800H0V900H300ZM400 800V700H700V800ZM200 400V300H500V400ZM600 400V300H900V400Z"], "风": [1200, "M100 1000H1000V100H1100V-100H1000V0H900V900H200V0H100ZM700 800H800V600H700ZM300 700H400V600H300ZM400 600H500V500H400ZM600 600H700V500H600ZM500 500H600V300H500ZM400 300H500V200H400ZM600 300H700V200H600ZM300 200H400V100H300ZM700 200H800V100H700ZM0 0H100V-100H0Z"], "飞": [1200, "M0 1000H800V700H900V600H800V200H700V900H0ZM1000 900H1100V800H1000ZM900 800H1000V700H900ZM900 600H1000V500H900ZM1000 500H1100V400H1000ZM800 200H900V0H800ZM1000 200H1100V0H1000ZM900 0H1000V-100H900Z"], "马": [1200, "M100 1000H900V500H1100V0H1000V400H200V800H300V500H800V900H100ZM0 200H800V100H0ZM700 0H1000V-100H700Z"], "骑": [1200, "M0 1000H300V500H500V600H600V500H900V600H1000V500H1100V400H1000V-100H800V0H900V400H400V0H300V200H200V300H300V400H0V800H100V500H200V900H0ZM700 1000H800V900H1100V800H800V700H700V800H400V900H700ZM600 700H700V600H600ZM800 700H900V600H800ZM500 300H800V0H500ZM700 200H600V100H700ZM0 200H200V100H0ZM100 0H300V-100H100Z"]}
