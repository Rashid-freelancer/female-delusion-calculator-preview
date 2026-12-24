const $=id=>document.getElementById(id),P=[5,10,15,25,50,75,85,90,95];
const H={a:[60.3,61.1,61.4,62.4,64.3,66.2,67.2,67.7,68.7],b:[59.1,60.2,60.9,62.3,64.1,65.9,66.7,67.2,68.1],c:[59.0,60.0,60.5,61.9,63.8,65.5,66.5,67.1,67.7],d:[59.2,60.1,60.8,61.6,63.3,65.4,66.3,67.1,67.9]};
const mix=(x,y)=>x.map((v,i)=>(v+y[i])/2);
const B=[{lo:25,hi:29,n:11430000,nm:.647,h:H.a,ob:.368},{lo:30,hi:34,n:11572000,nm:.424,h:H.b,ob:.368},{lo:35,hi:44,n:23018000,nm:.255,h:mix(H.b,H.c),ob:.421},{lo:45,hi:54,n:20514000,nm:.153,h:mix(H.c,H.d),ob:.474}];
function phi(z){const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p}
function above(x,h){if(x<h[0])return 1-phi((x-h[4])/((h[4]-h[0])/1.645));if(x>h[8])return 1-phi((x-h[4])/((h[8]-h[4])/1.645));for(let k=1;k<9;k++)if(x<=h[k])return 1-(P[k-1]+(P[k]-P[k-1])*(x-h[k-1])/(h[k]-h[k-1]))/100}
const ft=n=>Math.floor(n/12)+"'"+(n%12)+'"';
B.forEach((b,k)=>{$('mlo').add(new Option(b.lo,k));$('mhi').add(new Option(b.hi,k))});
for(let i=58;i<=72;i++){$('hmin').add(new Option(ft(i),i));$('hmax').add(new Option(ft(i),i))}
const fmt=p=>p>=.1?(p*100).toFixed(0)+'%':p>=.01?(p*100).toFixed(1)+'%':p>0?(p*100).toFixed(2)+'%':'0%';
const NS='http://www.w3.org/2000/svg',men=[];
for(let k=0;k<100;k++){const g=document.createElementNS(NS,'path'),x=(k%20)*20+10,y=Math.floor(k/20)*30+4;g.setAttribute('d',`M${x} ${y}a4 4 0 1 1-.01 0zM${x-3} ${y+10}h6l4 11h-4v7h-6v-7h-4z`);$('room').append(g);men.push(g)}
function run(e){let a=+$('mlo').value,z=+$('mhi').value;if(a>z){if(e&&e.target.id=='mhi')$('mlo').value=a=z;else $('mhi').value=z=a}
 const mn=+$('hmin').value,mx=+$('hmax').value,inc=+$('minc').value,nm=$('mnm').checked,ob=$('mob').checked;let pool=0,m=0;
 for(let k=a;k<=z;k++){const b=B[k];pool+=b.n;let s=1;if(nm)s*=b.nm;const lo=mn?above(mn,b.h):1,hi=mx?above(mx,b.h):0;s*=Math.max(0,lo-hi);s*=inc||1;if(ob)s*=1-b.ob;m+=b.n*s}
 const p=m/pool,bad=mn&&mx&&mx<=mn;$('mpct').textContent=bad?'—':fmt(p);
 $('mband').textContent=bad?'':p>=.2?'Common':p>=.05?'Selective':p>=.01?'Rare':'Very rare';
 $('mtxt').textContent=bad?'Set the maximum height above the minimum.':(p>0&&p<.995?'About 1 in '+Math.round(1/p).toLocaleString('en-US')+'. ':'')+'Roughly '+(m/1e6).toFixed(1)+' million of '+(pool/1e6).toFixed(1)+' million women aged '+B[a].lo+' to '+B[z].hi+'.';
 const n=bad||p<=0?0:Math.max(1,Math.round(p*100));men.forEach((g,k)=>g.setAttribute('class',k<n?'in':''));$('room').setAttribute('aria-label',n+' of 100 figures highlighted')}
function reset(){$('mlo').value=0;$('mhi').value=1;$('hmin').value=0;$('hmax').value=0;$('minc').value=0;$('mnm').checked=$('mob').checked=false;run()}
$('mf').addEventListener('input',run);$('mf').addEventListener('change',run);$('mreset').onclick=reset;reset();
$('mf').addEventListener('submit',e=>e.preventDefault());
