import fs from'node:fs'
const Z='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),
CR='\\$?([A-Z])\\$?([1-9]\\d{0,2})',
TR=RegExp(`"(?:""|[^"])*"|\\d+(?:\\.\\d+)?|${CR}(?::${CR})?(?![\\w.(])|[\\w.]+|<>|<=|>=|[-+*/^&=<>%(),]`,'g'),
RR=RegExp(`^${CR}(?::${CR})?$`),
NR=/^\s*([+-]?(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
PR=o=>!o?0:o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:/[=<>]/.test(o)?1:0,
E=i=>{throw Z[i]},
cc=s=>s.charCodeAt()-64,
fin=v=>Number.isFinite(v)?v||0:E(5),
rk=v=>'nsb'.indexOf((typeof v)[0]),
ok=(a,l,h=l)=>{if(a.length<l||a.length>h)E(1)},
chk=s=>s>=61&&s<=2958465?s:E(5)

function parse(s,rf){
let ts=s.match(TR),p=0
const at=()=>{
let t=ts[p++],m
if(t=='(')return m=ex(1),p++,m
if(t[0]=='"')return[2,t.slice(1,-1).replaceAll('""','"')]
if(/^\d/.test(t))return[2,+t]
if(ts[p]=='('){let a=[];for(p++;ts[p]!=')';ts[p]==','&&p++)a.push(ex(1));return p++,[5,t.toUpperCase(),a]}
if(m=RR.exec(t)){
let x=cc(m[1]),y=+m[2],u=m[3]?cc(m[3]):x,v=m[4]?+m[4]:y,
q=[x<u?x:u,y<v?y:v,x>u?x:u,y>v?y:v]
return rf.push(q),[m[3]?1:0,...q]
}
return m=t.toUpperCase(),m=='TRUE'||m=='FALSE'?[2,m=='TRUE']:[7]
},
pr=()=>ts[p]=='+'||ts[p]=='-'?[3,ts[p++],pr()]:at(),
po=()=>{let a=pr();while(ts[p]=='%')p++,a=[4,a];return a},
ex=m=>{let a=po();while(PR(ts[p])>=m){let o=ts[p++];a=[6,o,a,ex(PR(o)+1)]}return a}
return ex(1)
}

function solve(raw){
let g=[],fl=[],r
for(let l of raw.split('\n'))if(l){
let[ref,b]=l.split('\t'),id=cc(ref)<<10|+ref.slice(1)
g[id]=b[0]=='='?(fl.push([ref,id]),{a:parse(b.slice(1),r=[]),r}):{v:b[0]=="'"?b.slice(1):b=='TRUE'?!0:b=='FALSE'?!1:/^-?\d+(?:\.\d+)?$/.test(b)?+b||0:b}
}
let fi=fl.map(x=>x[1])
for(let u of fi){let d=g[u].d=new Set;for(let[a,b,c,e]of g[u].r)for(let t of fi){let x=t>>10,y=t&1023;if(x>=a&&x<=c&&y>=b&&y<=e)d.add(t)}}
for(let u of fi){let q=[...g[u].d],s=new Set(q);for(let v of q){if(v==u){g[u].e=Z[6];break}for(let w of g[v].d)if(!s.has(w))s.add(w),q.push(w)}}

const G=(c,r)=>{
let x=g[c<<10|r]
if(!x)return null
if(!('v'in x)&&!x.e)try{x.v=ev(x.a)??0}catch(e){x.e=e}
if(x.e)throw x.e
return x.v
},
TG=(c,r)=>{try{return G(c,r)}catch{}},
N=v=>!rk(v??=0)?v:rk(v)==2?+v:(v=NR.exec(v))?v[2]?v[1]/100:+v[1]:E(1),
S=v=>rk(v??='')==1?v:rk(v)==2?v?'TRUE':'FALSE':v?''+ +v.toPrecision(15):'0',
B=v=>rk(v??=!1)==2?v:!rk(v)?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E(1),
I=a=>Math.trunc(N(ev(a))),
cmp=(a,b)=>{
if(a==null&&b==null)return 0
a??=[0,'',!1][rk(b)];b??=[0,'',!1][rk(a)]
let t=rk(a),d=t-rk(b)
return d||(t==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)
},
R=n=>n[0]<2&&n,
C=(q,f=G)=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(f(c,r));return o},
nums=a=>a.flatMap(x=>R(x)?C(x).filter(v=>!rk(v)):[N(ev(x))]),
sum=x=>x.reduce((s,v)=>s+v,0),
ext=(a,k)=>{let x=nums(a);return x.length?x.reduce((m,v)=>k^v<m?v:m)||0:0},
lq=a=>{let v=ev(a[0]);if(v==null)E(4);return[v,R(a[1])||E(1)]},
find=(v,q,m)=>{
let h=-1,k=0
for(let x of C(q,TG)){
if(rk(x)==rk(v)){let d=cmp(x,v);if(!m){if(!d)return k}else if(m*d<=0)h=k;else break}
k++
}
return h
},
lr=(a,l)=>{ok(a,1,2);let s=S(ev(a[0])),n=a[1]?I(a[1]):1;return n<0?E(1):l?s.slice(0,n):s.slice(Math.max(0,s.length-n))},
dp=(a,k)=>(ok(a,1),+new Date((chk(Math.floor(N(ev(a[0]))))-25569)*864e5).toISOString().split(/\D/)[k]),

FN={__proto__:null,
SUM:a=>fin(sum(nums(a))),
AVERAGE:a=>{let x=nums(a);return x.length?fin(sum(x)/x.length):E(0)},
MIN:a=>ext(a,0),
MAX:a=>ext(a,1),
COUNT:a=>a.reduce((n,x)=>{if(R(x))return n+C(x,TG).filter(v=>!rk(v)).length;try{let v=ev(x),t=rk(v);return n+(!t||t==2||t==1&&(N(v),1))}catch{return n}},0),
IF:a=>(ok(a,2,3),B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):!1),
VLOOKUP(a){ok(a,3,4);let[v,q]=lq(a),c=I(a[2]),p=a[3]?B(ev(a[3])):1,k;if(c<1)E(1);if(c>q[3]-q[1]+1)E(2);return(k=find(v,[0,q[1],q[2],q[1],q[4]],p?1:0))<0?E(4):G(q[1]+c-1,q[2]+k)},
INDEX(a){ok(a,2,3);let q=R(a[0])||E(1),r=I(a[1]),c=a[2]?I(a[2]):1;if(!a[2]&&q[2]==q[4]&&q[3]>q[1])c=r,r=1;return r<1||c<1?E(1):r>q[4]-q[2]+1||c>q[3]-q[1]+1?E(2):G(q[1]+c-1,q[2]+r-1)},
MATCH(a){ok(a,2,3);let[v,q]=lq(a),t=a[2]?Math.sign(I(a[2])):1,k;if(q[2]!=q[4]&&q[1]!=q[3])E(4);return(k=find(v,q,t))<0?E(4):k+1},
CONCAT:a=>a.flatMap(x=>R(x)?C(x):[ev(x)]).map(S).join(''),
LEFT:a=>lr(a,1),
RIGHT:a=>lr(a,0),
LEN:a=>(ok(a,1),S(ev(a[0])).length),
DATE(a){ok(a,3);let y=I(a[0]),m=I(a[1]),d=I(a[2]);return y<1900||y>9999?E(5):chk(Date.UTC(y,m-1,d)/864e5+25569)},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)
}

function ev(n){
let[k,o,a,b]=n
if(!k)return G(o,a)
if(k==1)E(1)
if(k==2)return o
if(k==3)return o=='+'?ev(a):-N(ev(a))||0
if(k==4)return N(ev(o))/100||0
if(k==5)return FN[o]?FN[o](a):E(3)
if(k==7)E(3)
if(o=='&')return S(ev(a))+S(ev(b))
if(PR(o)==1){let d=cmp(ev(a),ev(b));return o.includes(d<0?'<':d?'>':'=')}
let x=N(ev(a)),y=N(ev(b))
return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):o=='/'?y?fin(x/y):E(0):x?fin(x**y):y?y<0?E(0):0:E(5)
}

return fl.map(([ref,id])=>{
let s
try{let v=G(id>>10,id&1023);s=rk(v)==1?JSON.stringify(v):rk(v)==2?S(v):''+(v||0)}
catch(e){s=e}
return`${ref}\t${s}\n`
}).join('')
}

let{MAKEFUN_INPUT_DIR:inD='/input',MAKEFUN_OUTPUT_DIR:outD='/output'}=process.env
for(let id of fs.readdirSync(inD).sort())
fs.mkdirSync(`${outD}/${id}`,{recursive:!0}),
fs.writeFileSync(`${outD}/${id}/values.txt`,solve(fs.readFileSync(`${inD}/${id}/workbook.txt`,'utf8')))
