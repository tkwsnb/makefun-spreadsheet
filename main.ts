import*as f from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
[D,V,R,M,A,U,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(E=>({E})),
{floor:fl,min,max,trunc:tr,sign:sg}=Math,cd=s=>[s.charCodeAt(0)-64,+s.slice(1)],
LX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,
PR='= <> < > <= >=|&|+ -|* /|^'.split('|').map(s=>s.split(' ')),
[tn,ts,tb]=['number','string','boolean'].map(t=>v=>typeof v==t),
X=e=>{throw e},fi=x=>isFinite(x)?x:X(U),ch=s=>s>=61&&s<=2958465?s:X(U),
ck=(a,l,h=l)=>{if(a.length<l||a.length>h)throw V},
N=v=>tn(v)?v:v==null?0:tb(v)?+v:(v=NR.exec(v))?v[2]?+v[1]/100:+v[1]:X(V),
Z=v=>tr(N(v)),
T=v=>ts(v)?v:v==null?'':tb(v)?v?'TRUE':'FALSE':v?''+Number(v.toPrecision(15)):'0',
B=v=>tb(v)?v:v==null?!1:tn(v)?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:X(V),
rk=v=>tn(v)?0:ts(v)?1:2,
cp=(a,b)=>{
if(a==null&&b==null)return 0
a??=[0,'',!1][rk(b)];b??=[0,'',!1][rk(a)]
let x=rk(a),y=rk(b)
if(x!=y)return x-y
if(x==1)a=a.toLowerCase(),b=b.toLowerCase()
return a<b?-1:a>b?1:0
},
lk=(v,ls,t)=>{
let r=-1,k=0,x,o
for(;k<ls.length;k++){
if((x=ls[k])==null||x.E||typeof x!=typeof v)continue
o=cp(x,v)
if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)r=k;else break
}
return r
},
ps=src=>{
let s=[],m,i=0,op=v=>s[i]?.[5]==v,
at=()=>{
let t=s[i++]
if(t[1])return[2,+t[1]]
if(t[2])return[2,t[2].slice(1,-1).replaceAll('""','"')]
if(t[3]){let p=t[3].replaceAll('$','').split(':').map(cd),[a,b=a]=p;return[p.length-1,min(a[0],b[0]),min(a[1],b[1]),max(a[0],b[0]),max(a[1],b[1])]}
if(t[4]){
let w=t[4].toUpperCase()
if(op('(')){let a=[];for(i++;!op(')');op(',')&&i++)a.push(ex());return i++,[6,w,a]}
return[2,w=='TRUE'?!0:w=='FALSE'?!1:M]
}
let e=ex();return i++,e
},
un=()=>op('-')||op('+')?[3,s[i++][5],un()]:at(),
pc=()=>{let x=un();for(;op('%');i++)x=[4,0,x];return x},
ex=(l=0)=>{
if(l>4)return pc()
let a=ex(l+1)
for(;PR[l].includes(s[i]?.[5]);)a=[5,s[i++][5],a,ex(l+1)]
return a
}
for(LX.lastIndex=0;m=LX.exec(src);)s.push(m)
return ex()
}
for(let dir of f.readdirSync(I).sort()){
let G=new Map,Q=[],cc=new Set
for(let ln of f.readFileSync(I+'/'+dir+'/workbook.txt','utf8').split('\n')){
if(!ln)continue
let k=ln.indexOf('\t'),s=ln.slice(k+1),[c,r]=cd(ln.slice(0,k)),id=r*32+c
if(s[0]=='=')G.set(id,{a:ps(s.slice(1))}),Q.push(id)
else G.set(id,{v:s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s})
}
let wk=(n,o,k=n[0])=>{
if(k<2)for(let x of Q){let c=x&31,r=x>>5;if(c>=n[1]&&c<=n[3]&&r>=n[2]&&r<=n[4])o.add(x)}
else if(k==6)n[2].map(x=>wk(x,o))
else if(k>2){wk(n[2],o);if(k==5)wk(n[3],o)}
}
for(let id of Q)wk(G.get(id).a,G.get(id).d=new Set)
for(let s of Q){
let sn=new Set,q=[...G.get(s).d]
for(let u of q){
if(u==s){cc.add(s);break}
if(!sn.has(u))sn.add(u),q.push(...G.get(u).d)
}
}
let rw=(c,r,id=r*32+c,x=G.get(id))=>{
if(!x)return null
if(!x.a)return x.v
if(cc.has(id))return C
if(!('v'in x))try{x.v=ev(x.a)??0}catch(e){x.v=e}
return x.v
},
gt=(c,r,v=rw(c,r))=>v?.E?X(v):v,
rc=n=>n[0]<2?n:0,
cl=(q,fn,o=[])=>{for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(fn(c,r));return o},
gn=a=>a.flatMap(x=>rc(x)?cl(x,gt).filter(tn):[N(ev(x))]),
sm=x=>x.reduce((s,v)=>s+v,0),
mm=(a,h)=>{let x=gn(a);return x.reduce((m,v)=>(h?v>m:v<m)?v:m,x[0]??0)},
sd=(a,lf)=>{ck(a,1,2);let s=T(ev(a[0])),n=a[1]?Z(ev(a[1])):1;return n<0?X(V):lf?s.slice(0,n):n?s.slice(-n):''},
dt=(a,k)=>{
ck(a,1)
let z=ch(fl(N(ev(a[0]))))+693899,e=fl(z/146097),d=z-e*146097,
o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),
y=d-365*o-fl(o/4)+fl(o/100),p=fl((5*y+2)/153),m=(p+2)%12+1
return[o+e*400+(m<3),m,y-fl((153*p+2)/5)+1][k]
},
FN={
__proto__:null,
SUM:a=>fi(sm(gn(a))),
AVERAGE:a=>{let x=gn(a);return x.length?fi(sm(x)/x.length):X(D)},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>a.reduce((n,x)=>{
if(rc(x))return n+cl(x,rw).filter(tn).length
try{let v=ev(x);return n+ +(tn(v)||tb(v)||(ts(v)&&(N(v),1)))}catch{return n}
},0),
IF:a=>(ck(a,2,3),B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):!1),
VLOOKUP:a=>{
ck(a,3,4)
let v=ev(a[0])??X(A),[,c1,r1,c2,r2]=rc(a[1])||X(V),c=Z(ev(a[2])),p=a[3]?B(ev(a[3])):!0
if(c<1)throw V
if(c>c2-c1+1)throw R
let k=lk(v,cl([0,c1,r1,c1,r2],rw),p?1:0)
return k<0?X(A):gt(c1+c-1,r1+k)
},
INDEX:a=>{
ck(a,2,3)
let[,c1,r1,c2,r2]=rc(a[0])||X(V),r=Z(ev(a[1])),c=a[2]?Z(ev(a[2])):1
if(!a[2]&&r1==r2&&c2>c1)c=r,r=1
return r<1||c<1?X(V):r>r2-r1+1||c>c2-c1+1?X(R):gt(c1+c-1,r1+r-1)
},
MATCH:a=>{
ck(a,2,3)
let v=ev(a[0])??X(A),q=rc(a[1])||X(V),t=a[2]?sg(Z(ev(a[2]))):1
if(q[2]!=q[4]&&q[1]!=q[3])throw A
let k=lk(v,cl(q,rw),t)
return k<0?X(A):k+1
},
CONCAT:a=>a.flatMap(x=>rc(x)?cl(x,gt):[ev(x)]).map(T).join(''),
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>(ck(a,1),T(ev(a[0])).length),
DATE:a=>{
ck(a,3)
let[y,m,d]=a.map(x=>Z(ev(x)))
if(y<1900||y>9999)throw U
let t=y*12+m-1,yy=fl(t/12),mm=t-yy*12+1,e=fl((yy-=mm<3)/400),o=yy-e*400
return ch(e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*((mm+9)%12)+2)/5)+d-693900)
},
YEAR:a=>dt(a,0),MONTH:a=>dt(a,1),DAY:a=>dt(a,2)
},
ev=([k,p,a,b])=>{
if(!k)return gt(p,a)
if(k==1)throw V
if(k==2)return p?.E?X(p):p
if(k==3)return p=='+'?ev(a):-N(ev(a))||0
if(k==4)return N(ev(a))/100
if(k==6)return FN[p]?FN[p](a):X(M)
let u=ev(a)
if(p=='&')return T(u)+T(ev(b))
if(PR[0].includes(p)){let o=cp(u,ev(b));return p=='<>'?!!o:p=='='?!o:o?p[0]=='<'?o<0:o>0:p[1]=='='}
let x=N(u),y=N(ev(b))
return fi(p=='+'?x+y:p=='-'?x-y:p=='*'?x*y:p=='/'?y?x/y:X(D):!x&&!y?X(U):!x&&y<0?X(D):x**y)
},
fmt=v=>v?.E??(ts(v)?JSON.stringify(v):tb(v)?v?'TRUE':'FALSE':v==null?'0':''+(v||0))
f.mkdirSync(O+'/'+dir,{recursive:!0})
f.writeFileSync(O+'/'+dir+'/values.txt',Q.map(id=>String.fromCharCode(64+(id&31))+(id>>5)+'\t'+fmt(rw(id&31,id>>5))+'\n').join(''))
}
