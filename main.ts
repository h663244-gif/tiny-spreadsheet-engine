import{mkdirSync as mk,readdirSync as ls,readFileSync as rd,writeFileSync as wf}from'node:fs';
const[DV,VL,RF,NM,NA,NU,CC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const ie=v=>v!==null&&typeof v=='object'&&!Array.isArray(v);
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([_A-Za-z][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function T(s){s=s.trim();const o=[];let i=0,m;while(i<s.length){RE.lastIndex=i;m=RE.exec(s);if(!m)throw 0;i=RE.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(s){const t=T(s);let i=0;const O=v=>t[i]&&t[i][0]==4&&t[i][1]==v,X=()=>{if(!O(')'))throw 0;i++};
function e(p){let k=t[i++],a;if(!k)throw 0;
if(k[0]<2)a=['v',k[1]];
else if(k[0]==2){const q=k[1].split(':'),b=[q[0].charCodeAt(0)-64,+q[0].slice(1)],d=q[1]&&[q[1].charCodeAt(0)-64,+q[1].slice(1)];a=d?['g',Math.min(b[0],d[0]),Math.min(b[1],d[1]),Math.max(b[0],d[0]),Math.max(b[1],d[1])]:['r',b[0],b[1]]}
else if(k[0]==3){if(O('(')){i++;const g=[];if(!O(')')){g.push(e(1));while(O(',')){i++;g.push(e(1))}}X();a=['f',k[1],g]}else a=k[1]=='TRUE'?['v',!0]:k[1]=='FALSE'?['v',!1]:['n',k[1]]}
else if(k[1]=='('){a=e(1);X()}
else if(k[1]=='-'||k[1]=='+')a=['u',k[1],e(6)];
else throw 0;
while(O('%')){i++;a=['u','%',a]}
while(t[i]&&t[i][0]==4&&BP[t[i][1]]>=p){const o=t[i++][1];a=['b',o,a,e(BP[o]+1)]}
return a}
const r=e(1);if(i<t.length)throw 0;return r}
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function tn(v){if(typeof v=='number')return v;if(v==null)return 0;if(ie(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?m[3]?+m[1]/100:+m[1]:VL}
function tx(v){if(typeof v=='string')return v;if(v==null)return'';if(ie(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v==0?'0':String(+(v.toPrecision(15)))}
function tb(v){if(typeof v=='boolean')return v;if(ie(v))return v;if(v==null)return!1;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:VL}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function od(a,b){a=a??(typeof b=='number'?0:typeof b=='string'?'':!1);b=b??(typeof a=='number'?0:typeof a=='string'?'':!1);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0}
const fi=x=>Number.isFinite(x)?x:NU,wh=v=>ie(v)?v:Math.trunc(v);
const EP=Date.UTC(1899,11,30);
function S(text){const at={},Fs=[];for(const ln of text.split('\n')){if(!ln)continue;const tb=ln.indexOf('\t'),rf=ln.slice(0,tb),x=ln.slice(tb+1),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=x[0]=='=';let a=null;if(f){try{a=P(x.slice(1))}catch{a=['v',VL]}}const o={f,a,v:f?void 0:x[0]=="'"?x.slice(1):x=='TRUE'?!0:x=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(x)?+x:x,rf,c,r};at[r*32+c]=o;if(f)Fs.push(o)}
const wk=(n,ad)=>{if(n[0]=='r'){const g=at[n[2]*32+n[1]];if(g&&g.f)ad(g)}else if(n[0]=='g'){for(let r=n[2],c;r<=n[4];r++)for(c=n[1];c<=n[3];c++){const g=at[r*32+c];if(g&&g.f)ad(g)}}else if(n[0]=='b'){wk(n[2],ad);wk(n[3],ad)}else if(n[0]=='u')wk(n[2],ad);else if(n[0]=='f')for(const a of n[2])wk(a,ad)};
const ci=new Set();
for(const f of Fs){const sn=new Set(),st=[f];let bad=0;while(st.length&&!bad){const x=st.pop(),s=new Set();wk(x.a,g=>s.add(g));for(const g of s){if(g==f){bad=1;break}if(!sn.has(g)){sn.add(g);st.push(g)}}}if(bad)ci.add(f)}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return CC;if(x.v===void 0){const v=ev(x.a);x.v=v==null?0:v}return x.v};
const sq=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=n=>{const q=sq(n);if(!q)return null;const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const ns=a=>{const o=[];for(const g of a){const q=cs(g);if(q){for(const v of q){if(ie(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(g));if(ie(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||ie(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0&&o==0)return k;if(t!=0){if(t==1?o<=0:o>=0)f=k;else break}}return f};
const ct=(a,lo,hi)=>a.length>=lo&&a.length<=hi,wi=g=>wh(tn(ev(g)));
const sd=(a,lf)=>{if(!ct(a,1,2))return VL;const t=tx(ev(a[0]));if(ie(t))return t;const n=a.length==2?wi(a[1]):1;if(ie(n))return n;if(n<0)return VL;return lf?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(!ct(a,1,1))return VL;const n=tn(ev(a[0]));if(ie(n))return n;const m=Math.floor(n);if(m<61||m>2958465)return NU;const d=new Date(EP+m*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const vr=a=>{const v=ev(a[0]);if(ie(v))return v;if(v==null)return NA;const q=sq(a[1]);return q?[v,q]:VL};
const F={
SUM:a=>{const x=ns(a);return ie(x)?x:fi(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=ns(a);return ie(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):DV},
MIN:a=>{const x=ns(a);return ie(x)?x:x.reduce((m,v)=>v<m?v:m,x[0]??0)},
MAX:a=>{const x=ns(a);return ie(x)?x:x.reduce((m,v)=>v>m?v:m,x[0]??0)},
COUNT:a=>{let n=0;for(const g of a){const q=cs(g);if(q)for(const v of q)n+=typeof v=='number';else{const v=ev(g);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!ie(tn(v))}}return n},
IF:a=>{if(!ct(a,2,3))return VL;const c=tb(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{if(!ct(a,3,4))return VL;const w=vr(a);if(ie(w))return w;const q=w[1],c=wi(a[2]);if(ie(c))return c;const p=a.length==4?tb(ev(a[3])):!0;if(ie(p))return p;const k=lk(w[0],cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);return c<1?VL:c>q[3]-q[1]+1?RF:k<0?NA:cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!ct(a,2,3))return VL;const q=sq(a[0]);if(!q)return VL;let r=wi(a[1]);if(ie(r))return r;let c=1;if(a.length==3){c=wi(a[2]);if(ie(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}return r<1||c<1?VL:r>q[4]-q[2]+1||c>q[3]-q[1]+1?RF:cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!ct(a,2,3))return VL;const w=vr(a);if(ie(w))return w;const q=w[1];let t=1;if(a.length==3){t=wi(a[2]);if(ie(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(w[0],cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const g of a)for(const v of cs(g)||[ev(g)]){const t=tx(v);if(ie(t))return t;s+=t}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{const t=ct(a,1,1)&&tx(ev(a[0]));return t===!1?VL:ie(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return VL;const p=a.map(wi),x=p.find(ie);if(x)return x;if(p[0]<1900||p[0]>9999)return NU;const t=Date.UTC(p[0],p[1]-1,p[2]);if(!isFinite(t))return NU;const s=Math.round((t-EP)/864e5);return s<61||s>2958465?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bo(op,a,b){if(op=='&'){const s=tx(a);if(ie(s))return s;const t=tx(b);return ie(t)?t:s+t}if('=<>'.includes(op[0])){if(ie(a))return a;if(ie(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;if(op=='/')return y==0?DV:fi(x/y);if(op=='^'){if(x==0&&y==0)return NU;if(x==0&&y<0)return DV;const p=x**y;return Number.isNaN(p)?NU:fi(p)}return fi(op=='+'?x+y:op=='-'?x-y:x*y)}
function ev(n){if(n[0]=='v')return n[1];if(n[0]=='r')return cv(n[1],n[2]);if(n[0]=='g')return VL;if(n[0]=='n')return NM;if(n[0]=='u'){if(n[1]=='+')return ev(n[2]);const x=tn(ev(n[2]));if(ie(x))return x;return n[1]=='%'?x/100:x==0?0:-x}if(n[0]=='f'){const f=F[n[1]];return typeof f=='function'?f(n[2]):NM}return bo(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
return Fs.map(x=>x.rf+'\t'+fm(cv(x.c,x.r))).join('\n')+'\n'}
const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of ls(I)){const o=O+'/'+id;mk(o,{recursive:!0});wf(o+'/values.txt',S(rd(I+'/'+id+'/workbook.txt','utf8')))}
