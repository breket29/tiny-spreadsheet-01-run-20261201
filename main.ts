import fs from'node:fs';
const I='/input',O='/output';
let G=v=>v&&v.e,K=(c,r)=>r*32+c;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y;
function T(s){s=s.trim();let o=[],a=0;while(a<s.length){TR.lastIndex=a;let m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;let j=1;while(!m[j])j++;o.push(j<5?['nsrw'[j-1],j<2?+m[1]:j<3?m[2].slice(1,-1):j<4?m[3].replaceAll('$',''):m[4].toUpperCase()]:m[5])}return o}
function P(s){let t=T(s),i=0;
let is=v=>t[i]==v;
let bp=o=>'544332111'['^*/+-&=<>'.indexOf(o[0])]||0;
let cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let pr=()=>{let x=t[i++];if(!x)throw 0;
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){let p=x[1].split(':'),A=cl(p[0]);if(p.length<2)return['f',A[0],A[1]];let B=cl(p[1]);return['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}
if(x[0]=='w'){if(is('(')){i++;let a=[];if(!is(')'))do{a.push(pa(0))}while(is(',')&&i++);if(!is(')'))throw 0;i++;return['F',x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['N',x[1]]}
if(x=='('){let q=pa(0);if(!is(')'))throw 0;i++;return q}throw 0};
let pa=p=>{let x,q;if(is('-')||is('+')){let o=t[i++];x=['u',o,pa(9)]}else x=pr();while(is('%')){i++;x=['p',0,x]}while(typeof t[i]=='string'&&(q=bp(t[i]))>p){let o=t[i++];x=['b',o,x,pa(q)]}return x};
let r=pa(0);if(i<t.length)throw 0;return r}
let EP=-2209161600000;
function V(text){let at=[],od2=[];
for(let l of text.split('\n')){if(!l)continue;let[f,t]=l.split('\t'),g=t[0]=='=',c=f.charCodeAt(0)-64,r=+f.slice(1),y=at[K(c,r)]={f,c,r,a:g?P(t.slice(1)):null,v:g?void 0:t[0]=="'"?t.slice(1):{TRUE:!0,FALSE:!1}[t]??(/^-?\d+(\.\d+)?$/.test(t)?+t:t)};if(g)od2.push(y)}
let wl=(n,o)=>{if(n[0]=='f'){let g=at[K(n[1],n[2])];if(g?.a)o.push(g)}else if(n[0]=='g'){for(let g of od2)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else if(n[0]=='F'){for(let a of n[2])wl(a,o)}else for(let k=2;k<4;k++)if(n[k])wl(n[k],o)};
let[X0,X1,X2,X3,X4,X5,X6]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
let ci=[];
for(let f of od2){let sn=[f],st=[];wl(f.a,st);let cy=0;while(st[0]){let w=st.pop();if(w==f){cy=1;break}if(sn.includes(w))continue;sn.push(w);wl(w.a,st)}if(cy)ci.push(f)}
let vl=(c,r)=>{let x=at[K(c,r)];return!x?null:!x.a?x.v:ci.includes(x)?X6:x.v??(x.v=ev(x.a)??0)};
let fn=x=>isFinite(x)?x:X5;
let m,N=v=>typeof v=='number'?v:v==null?0:G(v)?v:typeof v=='boolean'?+v:(m=NR.exec(v))?+m[1]/(m[2]?100:1):X1;
let TT=v=>typeof v=='string'?v:v===null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
let B=v=>typeof v=='boolean'?v:G(v)?v:v==null?!1:typeof v=='number'?v!==0:{TRUE:!0,FALSE:!1}[v.toUpperCase()]??X1;
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let z=(x,y)=>x??[0,'',!1][rk(y)];
let od=(a,b)=>{a=z(a,b);b=z(b,a);let q=rk(a),w=rk(b);if(q-w)return q<w?-1:1;if(q==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let rc=n=>n[0]=='g'?n:n[0]=='f'?['g',n[1],n[2],n[1],n[2]]:null;
let co=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
let ns=a=>{let o=[];for(let x of a){let q=rc(x);if(q){for(let v of co(q)){if(G(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(ev(x));if(G(v))return v;o.push(v)}}return o};
let lk=(v,g,t)=>{let l=co(g),f=-1,k=-1;for(let x of l){k++;if(x==null||G(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
let W=a=>{let v=N(ev(a));return G(v)?v:Math.trunc(v)};
let AC={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'};
function F2(nm,a){let z=AC[nm];if(z&&(a.length<+z[0]||a.length>+z[1]))return X1;switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{let x=ns(a);if(G(x))return x;let s=0;for(let q of x)s+=q;if(nm=='SUM')return fn(s);if(nm=='AVERAGE')return x.length?fn(s/x.length):X0;return x.length?(nm=='MIN'?Math.min(...x):Math.max(...x)):0}
case 'COUNT':{let k=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))if(typeof v=='number')k++;continue}let v=ev(x);k+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!G(N(v))?1:0}return k}
case 'IF':{let c=B(ev(a[0]));if(G(c))return c;if(c)return ev(a[1]);return a[2]?ev(a[2]):!1}
case 'VLOOKUP':{let v=ev(a[0]);if(G(v))return v;if(v==null)return X4;let q=rc(a[1]);if(!q)return X1;let c=W(a[2]);if(G(c))return c;let p=a[3]?B(ev(a[3])):!0;if(G(p))return p;if(c<1)return X1;if(c>q[3]-q[1]+1)return X2;let k=lk(v,['g',q[1],q[2],q[1],q[4]],p?1:0);if(k<0)return X4;return vl(q[1]+c-1,q[2]+k)}
case 'INDEX':{let q=rc(a[0]);if(!q)return X1;let r=W(a[1]);if(G(r))return r;let c=a[2]?W(a[2]):1;if(G(c))return c;if(!a[2]&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return X1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return X2;return vl(q[1]+c-1,q[2]+r-1)}
case 'MATCH':{let v=ev(a[0]);if(G(v))return v;if(v==null)return X4;let q=rc(a[1]);if(!q)return X1;let t=a[2]?W(a[2]):1;if(G(t))return t;t=Math.sign(t);if(q[2]-q[4]&&q[1]-q[3])return X4;let k=lk(v,q,t);return k<0?X4:k+1}
case 'CONCAT':{let s='';for(let x of a){let q=rc(x);for(let v of q?co(q):[ev(x)]){let t=TT(v);if(G(t))return t;s+=t}}return s}
case 'LEFT':case 'RIGHT':{let t=TT(ev(a[0]));if(G(t))return t;let n=a[1]?W(a[1]):1;if(G(n))return n;if(n<0)return X1;return nm=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n)}
case 'LEN':{let t=TT(ev(a[0]));return G(t)?t:t.length}
case 'DATE':{let p=a.map(W);let z=p.find(G);if(z)return z;let[y,m2,d]=p;if(y<1900||y>9999)return X5;let s=(Date.UTC(y,m2-1,d)-EP)/864e5;return s<61||s>2958465?X5:s}
case 'YEAR':case 'MONTH':case 'DAY':{let n=N(ev(a[0]));if(G(n))return n;if((n=Math.floor(n))<61||n>2958465)return X5;let k=nm[0],d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]['YMD'.indexOf(k)]}
default:return X3}}
function bi(op,a,b){if(op=='&'){let s=TT(a);if(G(s))return s;let t=TT(b);return G(t)?t:s+t}
if('=<>'.includes(op[0])){if(G(a))return a;if(G(b))return b;let o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
let x=N(a);if(G(x))return x;let y=N(b);if(G(y))return y;
if(op=='/')return y==0?X0:fn(x/y);if(op!='^')return fn(op=='+'?x+y:op=='-'?x-y:x*y);
if(!x)return!y?X5:y<0?X0:0;let p=x**y;return p!=p?X5:fn(p)}
function ev(n){if(n[0]=='l')return n[1];if(n[0]=='f')return vl(n[1],n[2]);if(n[0]=='g')return X1;if(n[0]=='N')return X3;
if(n[0]=='u'){let v=ev(n[2]);if(n[1]=='+')return v;let x=N(v);return G(x)?x:-x||0}
if(n[0]=='p'){let x=N(ev(n[2]));return G(x)?x:x/100}
if(n[0]=='F')return F2(n[1],n[2]);
return bi(n[1],ev(n[2]),ev(n[3]))}
let fm=v=>G(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':v;
return od2.map(x=>x.f+'\t'+fm(vl(x.c,x.r))+'\n').join('')}
for(let id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',V(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
