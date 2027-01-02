{
const $=i=>document.getElementById(i);
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,B='var(--blue)',V='var(--red)';
$('t-rand').innerHTML=`<rect x="20" y="38" width="64" height="64" rx="12" fill="${B}"/>`+[[36,54],[68,54],[52,70],[36,86],[68,86]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${i===2?V:'var(--bg)'}"/>`).join('')+`<path d="M96 70H122M115 63l8 7-8 7" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`+[0,1,2,3,4].map(i=>R(136+i*13.5,44,9,58,i===2?V:B)).join('');
const N=[0,1,2,3].flatMap(c=>[0,1,2].map(q=>[40+c*47,116-q*46]));
$('t-nnt').innerHTML=N.flatMap(([x,y])=>N.filter(([u,v])=>v===y-46&&Math.abs(u-x)<50).map(([u,v])=>`<path d="M${x} ${y}L${u} ${v}" stroke="var(--ink)" stroke-width="1.5" opacity=".55"/>`)).join('')+N.map(([x,y],i)=>`<rect x="${x-12}" y="${y-12}" width="24" height="24" rx="5" fill="${i===7?V:B}"/>`).join('');
$('t-rag').innerHTML=[70,54,64,40,66,58,46].map((w,i)=>R(18,20+i*15,w,7,[0,3,4].includes(i)?V:B)).join('')+`<path d="M100 70H124M117 63l8 7-8 7" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`+[70,40,66].map((w,i)=>R(136,24+i*13,w,7,V)).join('')+[54,64,58,46].map((w,i)=>R(136,74+i*13,w,7,B)).join('');
const K=['M9 9C14 7 20 8 20 11C20 16 8 19 9 24C10 29 19 27 21 24','M15 6C14 13 12 20 10 26M8 14C16 12 23 13 22 19C21 25 14 27 12 23','M8 11C13 10 18 9 21 8M15 6C15 14 11 20 10 24C10 28 18 28 21 25','M9 8C12 12 10 20 11 24C12 27 15 24 16 21M20 10C23 13 23 18 22 21','M8 12C13 8 21 9 20 14C19 19 9 20 9 25C12 29 18 22 22 27'];
$('t-miwo').innerHTML=Array.from({length:15},(_,i)=>{const r=i===7,c=i/3|0;return `<g transform="translate(${19+c*38} ${11+i%3*41})"><rect width="30" height="35" rx="3" fill="${r?V:'none'}" stroke="${r?V:B}" stroke-width="2"/><path d="${K[(i*2+c)%5]}" fill="none" stroke="${r?'var(--bg)':'var(--ink)'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`}).join('');
$('t-nsa').innerHTML=Array.from({length:7},(_,y)=>Array.from({length:11},(_,x)=>{const w=x<=y+4&&x>=y+2,g=x%5===0&&x<=y+4,k=x===3&&y>1;return R(22+x*16.3,14+y*16.3,13,13,w?B:k?V:B,w||k?'':`opacity="${g?.45:.1}"`)}).join('')).join('');
$('t-days').innerHTML=Array.from({length:100},(_,i)=>R(14+(i%20)*9.7,45+Math.floor(i/20)*10.5,7.5,7.5,i===99?V:B,`opacity="${(.3+i*.007).toFixed(2)}"`)).join('');
}
// The email is sampled the way a diffusion model samples: every particle starts as random noise around a point
// of the lettering, and the noise shrinks to zero as t goes from 1000 to 0.
{
const $=i=>document.getElementById(i),el=$('mail'),box=el.parentNode,cv=$('noise'),btn=$('email'),copy=$('copy'),row=$('mailrow'),MS=2700,PX=64,PY=30,calm=matchMedia('(prefers-reduced-motion:reduce)');
const rgb=c=>{const s=document.createElement('i');s.style.color=c;box.append(s);const v=getComputedStyle(s).color.match(/[\d.]+/g).map(Number);s.remove();return v};
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>v*v*(3-2*v);
const done=()=>{box.classList.remove('run');el.style.opacity='';cv.width=1;btn.disabled=copy.disabled=false;copy.textContent='Copy'};
const sample=()=>{
 if(calm.matches||!box.clientWidth)return done();
 const d=Math.min(devicePixelRatio||1,2),tw=box.clientWidth,th=box.clientHeight,w=Math.round((tw+PX*2)*d),h=Math.round((th+PY*2)*d),x=cv.getContext('2d',{willReadFrequently:true}),cs=getComputedStyle(el);
 cv.width=w;cv.height=h;box.classList.add('run');btn.disabled=copy.disabled=true;
 // draw the address once, and collect the pixels its letters cover
 x.font=`${cs.fontWeight} ${parseFloat(cs.fontSize)*d}px ${cs.fontFamily}`;
 const mark=document.createElement('i');mark.style.cssText='display:inline-block;width:0;height:0';el.append(mark);
 const base=mark.getBoundingClientRect().bottom-box.getBoundingClientRect().top;mark.remove();
 x.fillText(el.textContent,PX*d,(base+PY)*d);
 const px=x.getImageData(0,0,w,h).data,ink=[];
 for(let i=3,k=0;i<px.length;i+=4,k++)if(px[i]>110)ink.push(k);
 const n=Math.min(ink.length,5200),X=new Float32Array(n),Y=new Float32Array(n),U=new Float32Array(n),V=new Float32Array(n);
 for(let i=0;i<n;i++){const j=i+Math.random()*(ink.length-i)|0,k=ink[j];ink[j]=ink[i];X[i]=k%w;Y[i]=k/w|0;U[i]=gauss()*62*d;V[i]=gauss()*13*d}
 const P=rgb('var(--blue)'),N=rgb('var(--red)'),warm=n*.34|0;
 let start;
 const frame=now=>{
  start??=now;
  const p=clamp((now-start)/MS),dot=d*(1.2-.25*p),o=.5-dot/2,mix=ease(clamp(p*1.35-.25)),show=ease(clamp((p-.86)/.14));
  x.clearRect(0,0,w,h);
  x.globalAlpha=(.3+.7*ease(clamp(p*1.15)))*ease(clamp(p/.09))*(1-show);
  x.fillStyle=`rgb(${N.slice(0,3).map((c,i)=>c+(P[i]-c)*mix)})`;
  for(let i=0;i<n;i++){
   if(i===warm)x.fillStyle=`rgb(${P.slice(0,3)})`;
   // letters on the left settle a little before those on the right
   const q=clamp((p-.2*X[i]/w)/.68),s=(1-ease(q))**1.9,a=s*1.5,c=Math.cos(a),z=Math.sin(a);
   x.fillRect(X[i]+o+s*(U[i]*c-V[i]*z*2.2),Y[i]+o+s*(V[i]*c+U[i]*z*.24),dot,dot);
  }
  el.style.opacity=show;copy.textContent=`Sampling, t = ${Math.round(1000*(1-p))}`;
  p<1?requestAnimationFrame(frame):done();
 };
 requestAnimationFrame(frame);
};
const address=el.textContent.replace('[at]','@');
btn.addEventListener('click',()=>{el.href='mailto:'+address;if(row.hidden){row.hidden=false;if(!calm.matches)row.animate([{height:0},{height:row.offsetHeight+'px'}],{duration:280,easing:'ease-out'})}btn.setAttribute('aria-expanded','true');try{sample()}catch{done()}});
let back;
copy.addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(address);copy.textContent='Copied'}
 catch{const s=getSelection(),g=document.createRange();g.selectNodeContents(el);s.removeAllRanges();s.addRange(g);copy.textContent='Selected'}
 clearTimeout(back);back=setTimeout(()=>{if(!copy.disabled)copy.textContent='Copy'},1800);
});
}
