import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w+)|([<>][=>]|[-+*/^&=<>%(),]))/y;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const D='#DIV/0!',V='#VALUE!',G='#REF!',N='#NAME?',A='#N/A',U='#NUM!',K='#CIRC!';
const E=c=>({e:c}),e=v=>v&&typeof v=='object';
function S(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]&&t[i][5]==v,z=v=>{if(!o(v))throw 0;i++};
const b=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=[6,t[i++][5],a,n()];return a};
const q=()=>{let x=t[i++];if(!x)throw 0;if(x[1])return[0,+x[1]];if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let y=x[3].replaceAll('$','').split(':'),p=z=>[z.charCodeAt(0)-64,+z.slice(1)],a=p(y[0]),c=y[1]?p(y[1]):a;return[1,Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1]),y[1]?0:1]}
if(x[4]){let w=x[4].toUpperCase();if(o('(')){i++;let a=[];if(!o(')')){a.push(k());while(o(',')){i++;a.push(k())}}z(')');return[5,w,a]}return w=='TRUE'?[0,!0]:w=='FALSE'?[0,!1]:[2,w]}
if(x[5]=='('){let a=k();z(')');return a}throw 0};
const u=()=>o('-')?[3,(i++,u())]:q();
const pc=()=>{let a=u();while(o('%')){i++;a=[4,a]}return a};
let k=pc;for(let p of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])k=b(k,p);
return k()}
function W(s){let M=new Map(),Q=[];
for(let l of s.split('\n')){if(!l)continue;let[a,b]=l.split('\t'),c=a.charCodeAt(0)-64,n=+a.slice(1),f=b[0]=='=',x={c,r:n,f,g:0};if(f){x.a=S(b.slice(1));Q.push([a,c,n])}else x.v=b[0]=="'"?b.slice(1):b=='TRUE'?!0:b=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(b)?+b:b;M.set(n*32+c,x)}
let Z=[...M.values()].filter(x=>x.f);
let Dp=Z.map(f=>{let s=new Set(),q=[];const w=n=>{if(!Array.isArray(n))return;if(n[0]==1)q.push(n);else n.forEach(w)};w(f.a);for(let y of q)Z.forEach((u,j)=>{if(u.c>=y[1]&&u.c<=y[3]&&u.r>=y[2]&&u.r<=y[4])s.add(j)});return[...s]});
for(let i=0;i<Z.length;i++){let se=new Set(),st=[...Dp[i]];while(st.length){let j=st.pop();if(j==i){Z[i].ci=1;break}se.has(j)||(se.add(j),st.push(...Dp[j]))}}
const g=(c,n)=>{let x=M.get(n*32+c);if(!x)return null;if(!x.f)return x.v;if(x.ci)return E(K);if(x.g)return x.v;x.v=ev(x.a)??0;x.g=1;return x.v};
const j=x=>isFinite(x)?x:E(U);
const n=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return+v;let m=R.exec(v);return m?+m[1]/(m[2]?100:1):E(V)};
const t=v=>{if(typeof v=='string')return v;if(v===null)return'';if(e(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(v?+v.toPrecision(15):0)};
const o=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v===null)return!1;if(typeof v=='number')return v!==0;let u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:E(V)};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const p=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':!1;b??=typeof a=='number'?0:typeof a=='string'?'':!1;let q=k(a),z=k(b);if(q!==z)return q<z?-1:1;if(q==1){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const c=q=>{let a=[];for(let nn=q[2];nn<=q[4];nn++)for(let i=q[1];i<=q[3];i++)a.push(g(i,nn));return a};
const h=a=>a&&a[0]==1?a:null;
const l=(v,a,t2)=>{let f=-1;for(let i=0;i<a.length;i++){let x=a[i];if(x===null||e(x)||k(x)!=k(v))continue;let q=p(x,v);if(t2){if(q<=0)f=i;else break}else if(!q)return i}return f};
const w=v=>e(v)?v:Math.trunc(v);
const A2=(a,f)=>{let s=[],t=0;for(let x of a){let q=h(x);if(q){for(let v of c(q)){if(e(v))return v;if(typeof v=='number'){s.push(v);t+=v}}}else{let v=n(ev(x));if(e(v))return v;s.push(v);t+=v}}return f(s,t)};
function s2(a,lf){let x=t(ev(a[0]));if(e(x))return x;let nn=a[1]?w(n(ev(a[1]))):1;if(e(nn))return nn;return lf?x.slice(0,nn):nn==0?'':x.slice(-nn)}
function y(a,kk){let nn=n(ev(a[0]));if(e(nn))return nn;let z=new Date((Math.floor(nn)-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][kk]}
const B={
SUM:a=>A2(a,(x,t)=>j(t)),
AVERAGE:a=>A2(a,(x,t)=>x.length?j(t/x.length):E(D)),
MIN:a=>A2(a,x=>x.length?Math.min(...x):0),
MAX:a=>A2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let s=0;for(let x of a){let q=h(x);if(q){for(let v of c(q))if(typeof v=='number')s++}else{let v=ev(x);if(typeof v=='number')s++;else if(v!==null&&!e(n(v)))s++}}return s},
IF:a=>{let x=o(ev(a[0]));if(e(x))return x;return x?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{let x=ev(a[0]);if(e(x))return x;if(x===null)return E(A);let q=h(a[1]);if(!q)return E(V);let z=w(n(ev(a[2])));if(e(z))return z;let b=a[3]?o(ev(a[3])):!0;if(e(b))return b;if(z>q[3]-q[1]+1)return E(G);let i=l(x,c([1,q[1],q[2],q[1],q[4]]),b?1:0);return i<0?E(A):g(q[1]+z-1,q[2]+i)},
INDEX:a=>{let q=h(a[0]);if(!q)return E(V);let nn=w(n(ev(a[1])));if(e(nn))return nn;let i2=a[2]?w(n(ev(a[2]))):1;if(e(i2))return i2;if(nn<1||i2<1)return E(V);if(nn>q[4]-q[2]+1||i2>q[3]-q[1]+1)return E(G);return g(q[1]+i2-1,q[2]+nn-1)},
MATCH:a=>{let x=ev(a[0]);if(e(x))return x;if(x===null)return E(A);let q=h(a[1]);if(!q)return E(V);let t2=a[2]?w(n(ev(a[2]))):1;if(e(t2))return t2;t2=t2?1:0;let i=l(x,c(q),t2);return i<0?E(A):i+1},
CONCAT:a=>{let s='';for(let x of a){let q=h(x);for(let v of q?c(q):[ev(x)]){let z=t(v);if(e(z))return z;s+=z}}return s},
LEFT:a=>s2(a,!0),RIGHT:a=>s2(a,!1),
LEN:a=>{let x=t(ev(a[0]));return e(x)?x:x.length},
DATE:a=>{let p=a.map(x=>w(n(ev(x))));for(let v of p)if(e(v))return v;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?E(U):s},
YEAR:a=>y(a,0),MONTH:a=>y(a,1),DAY:a=>y(a,2)};
function ev(n2){if(!n2)return E(V);switch(n2[0]){case 0:return n2[1];case 1:return n2[5]?g(n2[1],n2[2]):E(V);case 2:return E(N);case 3:case 4:{let x=n(ev(n2[1]));return e(x)?x:n2[0]==3?-x||0:x/100}case 5:{let f=B[n2[1]];return f?f(n2[2]):E(N)}case 6:return bi(n2[1],ev(n2[2]),ev(n2[3]))}}
function bi(op,a,b){if(op=='&'){let s=t(a),z=t(b);return e(s)?s:e(z)?z:s+z}
if(op=='='||op=='<>'||op=='<'||op=='>'||op=='<='||op=='>='){if(e(a))return a;if(e(b))return b;let o2=p(a,b);return op=='='?o2==0:op=='<>'?o2!=0:op=='<'?o2<0:op=='>'?o2>0:op=='<='?o2<=0:o2>=0}
let x=n(a),y=n(b);if(e(x))return x;if(e(y))return y;
if(op=='+')return j(x+y);if(op=='-')return j(x-y);if(op=='*')return j(x*y);if(op=='/')return y?j(x/y):E(D);
if(!x)return y<0?E(D):y?0:E(U);let z=x**y;return z!=z?E(U):j(z)}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return Q.map(q=>q[0]+'\t'+fm(g(q[1],q[2]))+'\n').join('')}
for(let id of fs.readdirSync(I).sort()){let d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
