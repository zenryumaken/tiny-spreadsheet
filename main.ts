import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=v=>K(v)&&v[0]=='#',fin=x=>isFinite(x)?x:U,fl=Math.floor;
const V='#VALUE!',D='#DIV/0!',R='#REF!',A='#N/A',U='#NUM!',G='#NAME?',Y='#CIRC!';
const J=v=>typeof v=='number',K=v=>typeof v=='string',L=v=>typeof v=='boolean';
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const t=[];let m,i=0;
for(TK.lastIndex=0;TK.lastIndex<s.length&&(m=TK.exec(s));)t.push(m);
const op=v=>t[i]?.[5]==v,bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const v=x[3].replaceAll('$','').split(':'),a=at(v[0]),b=at(v[1]||v[0]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[4]){const w=x[4].toUpperCase();if(!op('('))return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['n',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};
const un=()=>(op('-')||op('+')?['u',t[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<><><=>=');
return cmp()}
function wb(text){const C=new Map();
for(const line of text.split('\n').filter(Boolean)){
const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,n:ref};
if(s[0]=='=')x.a=parse(s.slice(1));
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const M=[...C.values()].filter(x=>x.a);
for(const f of M){const t=[];let h=0;
const w=n=>{if(n[0]=='g'){for(const g of M)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]){if(g==f)h=1;else if(g.z!=f){g.z=f;t.push(g)}}}else for(let i=0;i<n.length;i++)if(Array.isArray(n[i]))w(n[i])};
w(f.a);while(t.length&&!h)w(t.pop().a);if(h)f.y=1}
const cv=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.y)return Y;return x.v===undefined?x.v=(ev(x.a)??0):x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const num=v=>{if(J(v))return v;if(v===null)return 0;if(E(v))return v;if(L(v))return v?1:0;const m=NR.exec(v);return m===null?V:m[2]=='%'?+m[1]/100:+m[1]};
const txt=v=>{if(K(v))return v;if(v===null)return'';if(E(v))return v;if(L(v))return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const bl=v=>{if(L(v))return v;if(E(v))return v;if(v===null)return false;if(J(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:V};
const rk=v=>J(v)?0:K(v)?1:2;
const ord2=(a,b)=>{if(a===null)a=J(b)?0:K(b)?'':false;if(b===null)b=J(a)?0:K(a)?'':false;
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
return a<b?-1:a>b?1:0};
const cells=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=R2(n);
if(!E(q)){for(const v of cells(q)){if(E(v))return v;J(v)&&o.push(v)}}
else{const v=num(ev(n));if(E(v))return v;o.push(v)}}return o};
const rd=(a,f)=>{const x=nums(a);return E(x)?x:f(x)};
const look=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||E(x)||rk(x)!==rv)continue;const o=ord2(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const H=a=>{const v=num(ev(a));return E(v)?v:Math.trunc(v)};
const R2=n=>n[0]=='g'?n:V;
const FN={
SUM:a=>rd(a,x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>rd(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:a=>rd(a,x=>x.length?Math.min(...x):0),
MAX:a=>rd(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=R2(x);
if(!E(q)){n+=cells(q).filter(J).length;continue}
const v=ev(x);n+=J(v)||L(v)||K(v)&&!E(num(v))?1:0}return n},
IF:a=>{const c=bl(ev(a[0]));if(E(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return A;const q=R2(a[1]);if(E(q))return q;
const c=H(a[2]);if(E(c))return c;const p=a.length==4?bl(ev(a[3])):!0;if(E(p))return p;
if(c<1)return V;if(c>q[3]-q[1]+1)return R;
const k=look(v,cells(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=R2(a[0]);if(E(q))return q;let r=H(a[1]);if(E(r))return r;let c=1;
if(a.length==3){c=H(a[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return A;const q=R2(a[1]);if(E(q))return q;
let t=1;if(a.length==3){t=H(a[2]);if(E(t))return t;t=Math.sign(t)}
if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=look(v,cells(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=R2(x);
for(const v of E(q)?[ev(x)]:cells(q)){const t=txt(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{const t=txt(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{const y=H(a[0]),m=H(a[1]),d=H(a[2]);if(E(y))return y;if(E(m))return m;if(E(d))return d;
if(y<1900||y>9999)return U;const mo=y*12+m-1,yy=fl(mo/12);
const s=Date.UTC(yy,mo-yy*12,1)/864e5+d+25568;return s<61||s>2958465?U:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){const t=txt(ev(a[0]));if(E(t))return t;
const n=a.length==2?H(a[1]):1;if(E(n))return n;if(n<0)return V;
return l?t.slice(0,n):n?t.slice(-n):''}
function part(a,k){let n=num(ev(a[0]));if(E(n))return n;n=fl(n);
if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function ev(n){if(!n)return V;switch(n[0]){
case'l':return n[1];
case'g':return n[1]==n[3]&&n[2]==n[4]?cv(n[1],n[2]):V;
case'n':return G;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=num(v);return E(x)?x:x===0?0:-x}
case'p':{const x=num(ev(n[1]));return E(x)?x:x/100}
case'f':{const f=FN[n[1]];return f?f(n[2]):G}
case'b':return bin(n[1],ev(n[2]),ev(n[3]))}}
function bin(o,a,b){if(o=='&'){const s=txt(a);if(E(s))return s;const t=txt(b);return E(t)?t:s+t}
if('=<>'.includes(o[0])){if(E(a))return a;if(E(b))return b;const d=ord2(a,b);
return o=='='?d===0:o=='<>'?d!==0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=num(a);if(E(x))return x;const y=num(b);if(E(y))return y;
if('+-*'.includes(o))return fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y===0?D:fin(x/y);
if(x===0&&y===0)return U;if(x===0&&y<0)return D;
const p=x**y;return isNaN(p)?U:fin(p)}
const fmt=v=>E(v)?v:L(v)?(v?'TRUE':'FALSE'):K(v)?JSON.stringify(v):''+v;
return M.map(x=>x.n+'\t'+fmt(cv(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){const d=O+'/'+id;mkdirSync(d,{recursive:true});
writeFileSync(d+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
