import*as f from'node:fs'
const TU='TRUE',FA='FALSE'
const[A,B,C,D,G,H,J]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(x=>({e:x}))
const CR='\\$?[A-Z]\\$?[1-9]\\d?\\d?',e=v=>v?.e,F=x=>x*0==0?x:H,M=Math,TR=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)|("(?:[^"]|"")*")|(${CR}(?::${CR})?)(?![\\w.(])|([A-Za-z_][\\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))`,'y')
const S=s=>{let t=[],n=[],m,g;TR.lastIndex=0;const c=x=>[x.charCodeAt(0)&31,+x.slice(1)];while(TR.lastIndex<s.length){m=TR.exec(s);if(!m)throw 0;if(m[1])g=['l',+m[1]];else if(m[2])g=['l',m[2].slice(1,-1).replace(/""/g,'"')];else if(m[3]){let q=m[3].replace(/\$/g,'').split(':'),a=c(q[0]),z=q[1]?c(q[1]):0;g=z?['g',M.min(a[0],z[0]),M.min(a[1],z[1]),M.max(a[0],z[0]),M.max(a[1],z[1])]:['g',a[0],a[1],a[0],a[1]];n.push(g)}else if(m[4])g=['w',m[4].toUpperCase()];else g=m[5];t.push(g)}return[t,n]}
const P=s=>{let[T,U]=S(s),p=0;const O=v=>T[p]==v,bp=o=>{let i='^*/+-&'.indexOf(o);return i<0?+(o[0]>='<'):5-(i+1>>1)};const R=()=>{let t=T[p++];if(!t)throw 0;if('lg'.includes(t[0]))return t;if(t[0]=='w'){if(O('(')){p++;let a=[];if(!O(')'))for(;;){a.push(Q());if(!O(','))break;p++}if(!O(')'))throw 0;p++;return['f',t[1],a]}return t[1]==TU|t[1]==FA?['l',t[1]==TU]:['a',t[1]]}if(t=='('){let a=Q();if(!O(')'))throw 0;p++;return a}throw 0};const N=()=>{let a=(O('-')|O('+'))?['u',T[p++],N()]:R();while(O('%')){p++;a=['p',a]}return a};const Q=(m=0)=>{let a=N(),o,b;while(T[p]&&!T[p].pop&&(b=bp(o=T[p]))&&b>=m){p++;a=['b',o,a,Q(b+1)]}return a};let a=Q();if(T[p])throw 0;return[a,U]}
const EP=-22091616e5,Y='0x0x0x0x0x233423230x1212113311111111'
const W=t=>{let at=[],fs=[];for(let l of t.split('\n')){let b=l.indexOf('\t'),m=l[b+1]=='=',q=m?P(l.slice(b+2)):0,g={c:l.charCodeAt(0)&31,r:+l.slice(1,b),k:l.slice(0,b),m,q};m?fs.push(g):g.v=KC(l.slice(b+1));at[g.r<<5|g.c]=g}
let ci=new Set()
for(let l of fs){l.dp=[];for(let n of l.q[1])for(let g of fs)if(g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4])l.dp.push(g)}
for(let v of fs){let q=[...v.dp],s=new Set(q);while(q.length){let w=q.pop();if(w==v){ci.add(v);break}for(let u of w.dp)s.has(u)||(s.add(u),q.push(u))}}
const vl=(c,r)=>{let x=at[r<<5|c];return x?x.m?(ci.has(x)?J:x.v??=ev(x.q[0])??0):x.v:null},
NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):B)(NR.exec(v)),
tt=v=>typeof v=='string'?v:v===null?'':e(v)?v:v===true?TU:v===false?FA:+v.toPrecision(15)+'',
tb=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?!!v:(u=>u==TU|u==FA?u==TU:B)(v.toUpperCase()),
rk=v=>'nsb'.indexOf((typeof v)[0]),
z=(a,b)=>a??[0,'',false][rk(b)]??false,
cm=(a,b)=>{a=z(a,b);b=z(b,a);let x=rk(a),y=rk(b);if(x-y)return M.sign(x-y);if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)},
rc=n=>n[0]=='g'?n:null,
co=(q,f)=>{let o=[],r=q[2];for(;r<=q[4];r++)for(let c=q[1],e=f?q[1]:q[3];c<=e;c++)o.push(vl(c,r));return o},
nm=a=>{let o=[];for(let x of a){let q=rc(x);if(q)for(let v of co(q)){if(e(v))return v;typeof v=='number'&&o.push(v)}else{let v=tn(ev(x));if(e(v))return v;o.push(v)}}return o},
lk=(v,s,t)=>{let f=-1;for(let k in s){let x=s[k];if(x==null|e(x)|rk(x)!=rk(v))continue;let o=cm(x,v);if(!t){if(!o)return+k;continue}if(o*t>0)break;f=+k}return f},
wn=x=>(v=>e(v)?v:M.trunc(v))(tn(ev(x))),
sd=(a,l)=>{let t=tt(ev(a[0]));if(e(t))return t;let n=a[1]?wn(a[1]):1;if(e(n))return n;if(n<0)return B;return l?t.slice(0,n):t.slice(-n||1/0)},
pt=(a,k)=>{let n=tn(ev(a[0]));if(e(n))return n;n=~~n;if(n<61|n>2958465)return H;let t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]},
ag=(a,f)=>{let x=nm(a);return e(x)?x:f(x)},
sm=x=>x.reduce((s,v)=>s+v,0),
FN={
SUM:a=>ag(a,x=>F(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?F(sm(x)/x.length):A),
MIN:a=>ag(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>ag(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q)for(let v of co(q))n+=typeof v=='number';else{let v=ev(x);n+=typeof v=='string'?!e(tn(v)):e(v)||v==null?0:1}}return n},
IF:a=>{let c=tb(ev(a[0]));return e(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{let v=ev(a[0]);if(e(v))return v;if(v===null)return G;let q=rc(a[1]);if(!q)return B;let c=wn(a[2]);if(e(c))return c;let p=a[3]?tb(ev(a[3])):true;if(e(p))return p;if(c<1)return B;if(c>q[3]-q[1]+1)return C;let k=lk(v,co(q,1),+p);if(k<0)return G;return vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{let q=rc(a[0]);if(!q)return B;let r=wn(a[1]);if(e(r))return r;let c=a[2]?wn(a[2]):1;if(e(c))return c;if(!a[2]&q[2]==q[4]&q[3]>q[1])c=r,r=1;if(r<1|c<1)return B;if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)return C;return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{let v=ev(a[0]);if(e(v))return v;if(v===null)return G;let q=rc(a[1]);if(!q)return B;let t=a[2]?wn(a[2]):1;if(e(t))return t;if(q[2]-q[4]&q[1]-q[3])return G;let k=lk(v,co(q),t);return k<0?G:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?co(q):[ev(x)]){let t=tt(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{let t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{let p=a.map(wn),w=p.find(e);if(w)return w;if(p[0]<1900|p[0]>9999)return H;let s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;if(!(s>=61)|s>2958465)return H;return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)}
const ev=n=>{switch(n[0]){
case'l':return n[1]
case'g':return n[1]-n[3]|n[2]-n[4]?B:vl(n[1],n[2])
case'a':return D
case'u':return n[1]=='+'?ev(n[2]):(x=>e(x)?x:-x||0)(tn(ev(n[2])))
case'p':return(x=>e(x)?x:x/100)(tn(ev(n[1])))
case'f':{let i=Object.keys(FN).indexOf(n[1]);return i<0?D:n[2].length<+Y[2*i]|n[2].length>+Y[2*i+1]?B:FN[n[1]](n[2])}
case'b':return bo(n[1],ev(n[2]),ev(n[3]))}}
const bo=(o,a,b)=>{if(o=='&')return(s=>e(s)?s:(t=>e(t)?t:s+t)(tt(b)))(tt(a))
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;let c=cm(a,b);return c?o=='<>'||o[0]==(c<0?'<':'>'):o.includes('=')}
let x=tn(a);if(e(x))return x;let y=tn(b);if(e(y))return y
if(o=='/')return y==0?A:F(x/y);if(x==0&o=='^')return y==0?H:y<0?A:0;return F({'+':x+y,'-':x-y,'*':x*y,'^':x**y}[o])}
return fs.map(x=>[x.k,fmt(vl(x.c,x.r))])}
const KC=c=>c[0]=="'"?c.slice(1):c==TU?true:c==FA?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c,
fmt=v=>e(v)?v.e:v===true?TU:v===false?FA:typeof v=='string'?JSON.stringify(v):''+v
let E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output'
for(let id of f.readdirSync(I).sort()){let t=f.readFileSync(I+'/'+id+'/workbook.txt','utf8');f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',W(t).map(x=>x.join('\t')+'\n').join(''))}
