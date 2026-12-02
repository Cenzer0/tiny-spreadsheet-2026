import fs from'node:fs';
process.umask(0o22);
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const[_V,_N,_A,_D,_R,_C,_M]='#VALUE! #NUM! #N/A #DIV/0! #REF! #CIRC! #NAME?'.split(' ').map(e=>({e}));
const e=v=>v&&v.e;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:_V)(R.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const U=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(s=>s=='TRUE'||s=='FALSE'?s=='TRUE':_V)(v.toUpperCase());
const D2=(a,b)=>a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const Z2=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0];
const o=(a,b)=>{const x=Z2(D2(a,b)),y=Z2(D2(b,a));return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0)};
const f=x=>isFinite(x)?x:_N,L=Math.floor,P=Date.UTC(1899,11,30);
const G=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function p(s,r){const t=[];let a=0;while(/\S/.test(s.slice(a))){G.lastIndex=a;const m=G.exec(s);if(!m)throw 0;a=G.lastIndex;if(m[1])t.push(+m[1]);else if(m[2])t.push(['s',m[2].slice(1,-1)]);else if(m[3]){const z=m[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),x=z[0],y=z[1]||x,d=['g',Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1]),z[1]?0:1];t.push(d);r.push(d)}else t.push(m[4]?m[4].toUpperCase():m[5])}let i=0;const q=v=>t[i]===v,x=v=>{if(!q(v))throw 0;i++},K=(n,h)=>()=>{let a=n();while(h.includes(t[i]))a=['b',t[i++],a,n()];return a},w=()=>{const z=t[i++];if(z==null)throw 0;if(typeof z=='object')return z;if(z=='('){const h=j();x(')');return h}if(typeof z=='number')return z;if(q('(')){i++;const a=[];while(!q(')')){a.push(j());if(q(','))i++;else break}x(')');return['f',z,a]}return z=='TRUE'||z=='FALSE'?z=='TRUE':z},u=()=>q('-')?['u',t[i++],u()]:w(),y=()=>{let a=u();while(q('%')){i++;a=['p',a]}return a};let j=y;for(const h of['^','*/','+-','&','=<> < > <= >='])j=K(j,h);const g=j();if(t[i]!==undefined)throw 0;return g}
function W(s){const M=[];for(const l of s.split('\n')){if(!l)continue;const t=l.indexOf('\t'),r=l.slice(0,t),v=l.slice(t+1),c=r.charCodeAt(0)-64,n=+r.slice(1),x={c,r:n,ref:r,n:[]};if(v[0]=='='){x.f=1;try{x.a=p(v.slice(1),x.n)}catch{x.a=null;x.v=_V}}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:v&&v==+v?+v:v;M[n*32+c]=x}
const Y=M.filter(x=>x&&x.f),Z=new Map();
for(const q of Y){const o=new Set();for(const n of q.n)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const g=M[r*32+c];if(g&&g.f)o.add(g)}Z.set(q,[...o])}
const J=new Set();
for(const q of Y){const s=new Set(),t=[q];while(t.length){const g=t.pop();if(g===q&&s.has(q)){J.add(q);break}if(s.has(g))continue;s.add(g);for(const n of Z.get(g))t.push(n)}}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(x.v!==undefined)return x.v;if(J.has(x))return _C;const w=v(x.a);return x.v=w===null?0:w};
const A=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(g(c,r));return o};
const X=a=>{const o=[];for(const m of a){if(m[0]=='g'){for(const v of A(m)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const w=N(v(m));if(e(w))return w;o.push(w)}}return o};
const h=v=>e(v)?v:Math.trunc(v);
const K=(v,l,t)=>{let m=-1;const r=Z2(v)[0];for(let q=0;q<l.length;q++){const x=l[q];if(x==null||e(x)||Z2(x)[0]!==r)continue;const y=o(x,v);if(t===0?y===0:t>0?y<=0:y>=0){if(t===0)return q;m=q}else if(t)break}return m};
const H={};
const R2=(a,d)=>{const x=X(a);if(e(x))return x;const s=x.reduce((t,y)=>t+y,0);return d?f(s):x.length?f(s/x.length):_D};
H.SUM=a=>R2(a,1);H.AVERAGE=a=>R2(a,0);
const R3=(a,k)=>{const x=X(a);return e(x)?x:x.length?k(...x):0};
H.MIN=a=>R3(a,Math.min);H.MAX=a=>R3(a,Math.max);
H.COUNT=a=>{let n=0;for(const x of a){if(x[0]=='g'){for(const v of A(x))if(typeof v=='number')n++}else{const s=v(x);if(typeof s=='number')n++;else if(!e(N(s)))n++}}return n};
H.IF=a=>{const c=U(v(a[0]));if(e(c))return c;return c?v(a[1]):v(a[2])};
const G2=a=>{const s=v(a[0]);if(e(s))return s;if(s===null)return _A;const q=a[1];return q[0]=='g'?[s,q]:_V};
H.VLOOKUP=a=>{const z=G2(a);if(e(z))return z;const[s,q]=z;const c=h(N(v(a[2])));if(e(c))return c;const y=a.length==4?U(v(a[3])):true;if(e(y))return y;if(c<1)return _V;if(c>q[3]-q[1]+1)return _R;const m=K(s,A([0,q[1],q[2],q[1],q[4]]),y?1:0);return m<0?_A:g(q[1]+c-1,q[2]+m)};
H.INDEX=a=>{const q=a[0];if(q[0]!='g')return _V;let r=h(N(v(a[1])));if(e(r))return r;let c=1;if(a.length==3){c=h(N(v(a[2])));if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return _V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return _R;return g(q[1]+c-1,q[2]+r-1)};
H.MATCH=a=>{const z=G2(a);if(e(z))return z;const[s,q]=z;let t=1;if(a.length==3){t=h(N(v(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return _A;const m=K(s,A(q),t);return m<0?_A:m+1};
H.CONCAT=a=>{let s='';for(const x of a){const y=x[0]=='g'?A(x):[v(x)];for(const z of y){const t=T(z);if(e(t))return t;s+=t}}return s};
const S=(a,l)=>{const t=T(v(a[0]));if(e(t))return t;const n=a.length==2?h(N(v(a[1]))):1;if(e(n))return n;if(n<0)return _V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
H.LEFT=a=>S(a,1);H.RIGHT=a=>S(a,0);
H.LEN=a=>{const t=T(v(a[0]));return e(t)?t:t.length};
H.DATE=a=>{const y=a.map(x=>h(N(v(x))));for(const n of y)if(e(n))return n;const[y0,m0,d0]=y;if(y0<1900||y0>9999)return _N;const m=y0*12+m0-1,w=L(m/12),s=Math.round((Date.UTC(w,m%12,1)-P)/864e5)+d0-1;return s<61||s>2958465?_N:s};
const Y2=(a,i)=>{let n=N(v(a[0]));if(e(n))return n;n=L(n);if(n<61||n>2958465)return _N;const t=new Date(P+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][i]};
H.YEAR=a=>Y2(a,0);H.MONTH=a=>Y2(a,1);H.DAY=a=>Y2(a,2);
function v(n){if(typeof n!='object')return n==+n?n:_M;if(n[0]=='g')return n[5]?g(n[1],n[2]):_V;if(n[0]=='s')return n[1];if(n[0]=='u'){const x=N(v(n[2]));return e(x)?x:-x||0}if(n[0]=='p'){const x=N(v(n[1]));return e(x)?x:x/100}if(n[0]=='f'){const y=H[n[1]];return y===undefined?_M:y(n[2])}const op=n[1],a=v(n[2]),c=v(n[3]);if(op=='&'){const s=T(a);if(e(s))return s;const t=T(c);return e(t)?t:s+t}if('=<>'.includes(op[0])){if(e(a))return a;if(e(c))return c;const y=o(a,c);return y==0?op[0]=='='||op[1]=='=':y<0?op[0]=='<':op[0]=='>'||op=='<>'}const x=N(a);if(e(x))return x;const y=N(c);if(e(y))return y;if(op=='/')return y==0?_D:f(x/y);if(op!='^')return f({'+':x+y,'-':x-y,'*':x*y}[op]);if(x==0)return y==0?_N:y<0?_D:0;const w=Math.pow(x,y);return w!==w?_N:f(w)}
const F2=s=>e(s)?s.e:typeof s=='boolean'?s?'TRUE':'FALSE':typeof s=='string'?JSON.stringify(s):''+s;
return Y.map(x=>x.ref+'\t'+F2(g(x.c,x.r))+'\n').join('');
}
fs.mkdirSync(O,{recursive:!0});
for(const id of fs.readdirSync(I)){try{const s=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id);fs.writeFileSync(O+'/'+id+'/values.txt',W(s))}catch{}}
