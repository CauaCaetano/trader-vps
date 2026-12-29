(()=>{const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
if(document.body.classList.contains('elementor-editor-active'))document.documentElement.classList.add('mv-edit');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,num=n=>Math.round(n).toLocaleString('en-US');
$$('.mv-menu').forEach(m=>m.onclick=()=>{const a=$('#mv-nav').classList.toggle('ab');m.setAttribute('aria-expanded',a);m.textContent=a?'Close':'Menu'});
$$('#mv-nav a').forEach(a=>a.addEventListener('click',()=>{const n=$('#mv-nav');if(n.classList.contains('ab'))$('.mv-menu').click()}));
// distância real entre as duas cidades e o tempo mínimo da luz na fibra
let km=5570;const D=$('#mv-de'),P=$('#mv-para'),ponto=s=>s.selectedOptions[0].dataset.p.split(',').map(x=>x*Math.PI/180);
const dist=()=>{const[a,b]=ponto(D),[c,d]=ponto(P),h=Math.sin((c-a)/2)**2+Math.cos(a)*Math.cos(c)*Math.sin((d-b)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const conta=()=>{km=Math.max(dist(),1);const ms=2*km/204;$('[data-desk]').textContent=`${num(km)} km, at least ${ms<10?ms.toFixed(1):Math.round(ms)} ms`;$('.mv-b1').style.width=Math.min(Math.max(km/12000*100,.5),100)+'%';legendas()};
// fio de fibra: contorna cada bloco
const raiz=$('.elementor')||$('.mv-pagina'),NS='http://www.w3.org/2000/svg';let T=[],L=0,svg,K=[];
const S=$$('.mv-no'),fim=$('.mv-fim');
function legendas(){K.forEach(k=>k.e.textContent=num(km*k.f)+' km')}
function fio(){if(!raiz||!fim||!S.length||document.documentElement.classList.contains('mv-edit'))return;svg&&svg.remove();K.forEach(k=>k.e.remove());K=[];T=[];
 const R=raiz.getBoundingClientRect(),W=R.width,H=R.height,m=parseFloat(getComputedStyle(S[0]).paddingLeft),x0=Math.max(m*.42,9),x1=W-x0,r=Math.min(m*.5,44);
 const hero=$('.mv-hero'),y=e=>e.getBoundingClientRect().top-R.top,alvo=calmo?0:1;let lado=0,X=[x0,x1],yy=hero?y(hero)+hero.offsetHeight-Math.min(hero.offsetHeight*.2,110):y(S[0])+10;
 let d=`M${x0} ${yy}`,N=[];const runs=S.map(s=>y(s)+(s==S[0]&&!hero?46:26));
 runs.forEach((b,i)=>{if(b<yy+2*r)b=yy+2*r;const a=X[lado],c=X[1-lado],s=c>a?1:-1;d+=` V${b-r} Q${a} ${b} ${a+s*r} ${b} H${c-s*r} Q${c} ${b} ${c} ${b+r}`;N.push([b,a,c]);lado=1-lado;yy=b});
 const f=fim.getBoundingClientRect(),fy=f.top-R.top,a=X[lado],s=a>W/2?-1:1,fx=W<820?(s<0?x0+m:x1-m):W/2;d+=` V${fy-r} Q${a} ${fy} ${a+s*r} ${fy} H${fx}`;
 svg=document.createElementNS(NS,'svg');svg.setAttribute('class','mv-fio');svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('aria-hidden','true');
 ['v1','v2','v4','v3','v5'].forEach(c=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class',c);svg.append(p)});raiz.append(svg);
 const p=$('.v1',svg);L=p.getTotalLength();
 // tabela rolagem -> comprimento: os trechos deitados gastam 300px de rolagem
 let l=0,py=p.getPointAtLength(0).y;T=[[py,0]];const passo=Math.max(L/900,8);let ant=p.getPointAtLength(0),v=py;for(l=passo;l<L;l+=passo){const q=p.getPointAtLength(l);const dy=q.y-ant.y,dx=Math.abs(q.x-ant.x);v+=dy+dx*(260/(W-2*x0));T.push([v,l]);ant=q}T.push([v+passo,L]);
 // encaixa de volta na altura da página
 const vm=T[T.length-1][0],k=(fy-py)/(vm-py);T=T.map(([a,b])=>[py+(a-py)*k,b]);
 N.forEach(([b,a,c],i)=>{const e=document.createElement('span');e.className='mv-km'+(S[i].matches('.mv-rack,.mv-form')?' esc':'');e.style.top=b+16+'px';const e1=c>a?1:0;e.style[e1?'right':'left']=m+(e1?0:0)+'px';if(!e1)e.style.left=m+'px';raiz.append(e);const fr=1-(i+.6)/(N.length+.0);K.push({e,f:Math.max(i==N.length-1?0:fr,0)})});legendas();luz()}
function luz(){if(!svg||!T.length)return;const y=scrollY+innerHeight*.6-(raiz.getBoundingClientRect().top+scrollY);let i=T.findIndex(t=>t[0]>=y);if(i<0)i=T.length-1;const fundo=scrollY+innerHeight>=document.documentElement.scrollHeight-6;const l=calmo||fundo?L:T[i][1],c=Math.min(l,420),h=Math.min(l,90),q=Math.min(l,16);
 $('.v3',svg).style.strokeDasharray=`${calmo?L:c} ${L*2}`;$('.v3',svg).style.strokeDashoffset=calmo?0:-(l-c);$('.v4',svg).style.strokeDasharray=`${h} ${L*2}`;$('.v4',svg).style.strokeDashoffset=-(l-h);$('.v5',svg).style.strokeDasharray=`${q} ${L*2}`;$('.v5',svg).style.strokeDashoffset=-(l-q)}
let t;addEventListener('scroll',()=>{t||(t=requestAnimationFrame(()=>{t=0;luz()}))},{passive:true});if(raiz&&window.ResizeObserver)new ResizeObserver(()=>{clearTimeout(fio.t);fio.t=setTimeout(fio,60)}).observe(raiz);
document.fonts?.ready.then(fio);fio();if(D&&P){D.onchange=P.onchange=conta;const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();conta()}},{threshold:.4});o.observe($('.mv-barras'));km=dist();$('[data-desk]').textContent=`${num(km)} km, at least ${Math.round(2*km/204)} ms`;legendas()}
const Z={'New York':'America/New_York',London:'Europe/London',Tokyo:'Asia/Tokyo',Chicago:'America/Chicago',Frankfurt:'Europe/Berlin',Singapore:'Asia/Singapore'},hora=()=>$$('[data-cidade]').forEach(e=>{const z=Z[e.dataset.cidade];if(z)e.textContent=new Date().toLocaleTimeString('en-US',{timeZone:z,hour:'numeric',minute:'2-digit'})+' there now'});hora();setInterval(hora,20000);
$$('[data-plano]').forEach(b=>b.addEventListener('click',()=>{const s=$('#mv-p');if(s&&b.getAttribute('href').startsWith('#'))s.value=[...s.options].find(o=>o.text==b.dataset.plano)?.value||s.value}));
$$('.mv-foto').forEach(a=>a.onclick=e=>{e.preventDefault();const d=document.createElement('dialog'),i=new Image,f=document.createElement('button');d.className='mv-luz';i.src=a.href;i.alt=$('img',a).alt;f.textContent='Close';f.onclick=()=>d.close();d.onclick=x=>x.target==d&&d.close();d.onclose=()=>d.remove();d.append(i,f);document.body.append(d);d.showModal()});
const F=$('.mv-form form');if(F)F.onsubmit=async e=>{e.preventDefault();const g=$('.mv-msg',F),fala=x=>{g.textContent=x;g.hidden=false};$$('[aria-invalid]',F).forEach(x=>x.removeAttribute('aria-invalid'));const n=F.elements.name,m=F.elements.email;const r=!n.value.trim()?[n,'Please write your name.']:!/^\S+@\S+\.\S+$/.test(m.value)?[m,'Please write a valid email.']:0;if(r){r[0].setAttribute('aria-invalid','true');r[0].focus();return fala(r[1])}
 if(!window.MV)return fala('This is a design draft, so nothing was sent. On the WordPress site this form emails you.');const b=new FormData(F);b.append('action','mv_form');b.append('nonce',MV.nonce);try{const j=await(await fetch(MV.ajax,{method:'POST',body:b})).json();fala(j.success?F.dataset.ok:j.data);if(j.success)F.reset()}catch{fala('The message could not be sent. Please email us.')}}
})();
