(()=>{
/* WhatsApp do estúdio, só números com 55. Vazio: os botões levam ao Instagram. */
const ZAP="5516997016150";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),f=n=>n.toFixed(1);
const zap=(el,msg)=>{if(!ZAP)return;el.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,"Olá! Vi o site do Arion Studio de Pilates e quero marcar uma aula."));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura: tocar na logo repete */
const topo=$(".topo__l"),logo=$(".logo");logo.classList.add("toca");
topo.addEventListener("click",()=>{logo.classList.remove("toca");logo.getBoundingClientRect();logo.classList.add("toca")});

/* Qual é a sua onda? pos vai de 0 (solo) a 5 (aéreo): anda para o lado e cresce */
const mar=$(".mar__s"),corpo=$("[data-corpo]"),v1=$("[data-v1]"),v2=$("[data-v2]"),linha=$("[data-linha]"),fig=$("[data-fig]"),dica=$("[data-dica]"),bot=$$("[data-ap]"),fichas=$$("[data-f]"),quero=$("[data-quero]");
let L=0,H=0,pos=PARADO?1:0,vel=0,alvo=1,sel=1,pega=null,vendo=false,vivo=false,ult=0;
const passoX=()=>{const m=L*(L>860?.04:0)+(L>860?0:6);return[m+(L-2*m)/12,(L-2*m)/6]};
const mede=()=>{const r=mar.getBoundingClientRect();L=r.width;H=r.height;mar.setAttribute("viewBox",`0 0 ${L} ${H}`);desenha(ult/1000)};
function desenha(t){if(!L)return;
  const[x0,dx]=passoX(),X=x0+pos*dx,q=lim(pos/5,-.03,1.03),A=H*(.02+.38*q),base=H*.74,s=Math.max(L*.15,120),mexe=PARADO?0:1;
  const y=(x,k,g)=>base-A*k*Math.exp(-(((x-X-g*vel*4)/(s*(1+.35*(1-k))))**2))+mexe*(4+5*(1-k))*Math.sin(x/(L*.11+40)+t*.9+k*5);
  const c=(k,o)=>{let d="";for(let x=-10;x<=L+16;x+=8)d+=(d?"L":"M")+x+" "+f(y(x,k,1-k)+o);return d},g=L>860?1:.62;
  linha.setAttribute("d",c(1,0));linha.setAttribute("stroke-width",6*g);corpo.setAttribute("d",c(1,19*g)+`L${L+16} ${H+5}L-10 ${H+5}Z`);
  v1.setAttribute("d",c(.62,H*.075));v1.setAttribute("stroke-width",11*g);v2.setAttribute("d",c(.26,H*.12));v2.setAttribute("stroke-width",11*g);
  const k=H*.27/343,Y=y(X,1,0)-9*g,gira=lim(vel*5,-24,24)+mexe*1.6*Math.sin(t*1.1);
  /* a figura é a mesma da logo: base em (850,501) */
  const meia=212*k,Xf=lim(X,meia+6,L-meia-6);fig.setAttribute("transform",`translate(${f(Xf)} ${f(Y)})rotate(${f(gira)})scale(${k.toFixed(4)})translate(-850 -501)`);
  dica.setAttribute("transform",`translate(${f(X)} ${f(Y+46*g+9)})scale(${g})`)}
function escolhe(i){if(i==sel&&escolhe.ok)return;escolhe.ok=1;sel=i;bot.forEach((b,k)=>b.setAttribute("aria-pressed",k==i));fichas.forEach((e,k)=>e.classList.toggle("on",k==i));
  const n=fichas[i].dataset.f;quero.textContent=`Minha onda é ${n}`;zap(quero,`Olá! Vi o site do Arion Studio de Pilates. Minha onda é ${n} e quero marcar uma aula.`)}
function vai(i){escolhe(i);alvo=i;if(PARADO){pos=i;desenha(0)}}
function passo(ms){if(!vendo){vivo=false;return}vivo=true;const dt=Math.min(.05,(ms-(ult||ms))/1000);ult=ms;const k=pega?130:16,am=pega?20:4.6;
  for(let n=0;n<4;n++){vel+=((alvo-pos)*k-vel*am)*dt/4;pos+=vel*dt/4}desenha(ms/1000);requestAnimationFrame(passo)}
const puxa=e=>{const r=mar.getBoundingClientRect(),dx=passoX()[1];alvo=lim(pega.p+(e.clientX-pega.x)/dx,0,5);escolhe(Math.round(alvo));if(PARADO){pos=alvo;desenha(0)}};
mar.addEventListener("pointerdown",e=>{if(e.button)return;pega={id:e.pointerId,x:e.clientX,p:alvo,m:0};mar.setPointerCapture(e.pointerId);mar.classList.add("pega")});
mar.addEventListener("pointermove",e=>{if(!pega||e.pointerId!=pega.id)return;if(Math.abs(e.clientX-pega.x)>5)pega.m=1;if(pega.m){dica.classList.add("off");puxa(e)}});
const solta=e=>{if(!pega||e.pointerId!=pega.id)return;const g=pega;pega=null;mar.classList.remove("pega");
  /* sem arrastar, o toque chama a onda até ali */
  if(!g.m&&e.type=="pointerup"){const[x0,dx]=passoX();vai(lim(Math.round((e.clientX-mar.getBoundingClientRect().left-x0)/dx),0,5));dica.classList.add("off")}else vai(sel)};
["pointerup","pointercancel","lostpointercapture"].forEach(n=>mar.addEventListener(n,solta));
bot.forEach((b,i)=>b.addEventListener("click",()=>{vai(i);dica.classList.add("off")}));
escolhe(1);mede();new ResizeObserver(mede).observe(mar);
if(!PARADO)new IntersectionObserver(([e])=>{vendo=e.isIntersecting;if(vendo&&!vivo){ult=0;requestAnimationFrame(passo)}},{threshold:.2}).observe(mar);

/* Horário no fuso de Araraquara. ?quando=2026-12-28T10:00 simula */
const NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],util=d=>d.getUTCDay()%6&&!feriado(d),teste=new URLSearchParams(location.search).get("quando");
const agora=()=>{if(teste)return new Date(teste+":00Z");const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return new Date(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`)};
const feriado=d=>{const a=d.getUTCFullYear(),k=d.toISOString().slice(5,10);if(["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"].includes(k))return true;
  const c=Math.floor(a/100),g=a%19,e=(c-Math.floor(c/4)-Math.floor((8*c+13)/25)+19*g+15)%30,i=e-Math.floor(e/28)*(1-Math.floor(29/(e+1))*Math.floor((21-g)/11)),j=(a+Math.floor(a/4)+i+2-c+Math.floor(c/4))%7,l=i-j,m=3+Math.floor((l+40)/44),pas=Date.UTC(a,m-1,l+28-31*Math.floor(m/4));
  return Date.UTC(a,d.getUTCMonth(),d.getUTCDate())==pas-2*864e5};
function relogio(){const d=agora(),dia=d.getUTCDay(),v=d.getUTCHours()+d.getUTCMinutes()/60,st=$("[data-st]"),s2=$("[data-st2]");
  if(feriado(d)){st.textContent="Hoje é feriado";s2.textContent="confirme pelo WhatsApp"}
  else if(util(d)&&v>=7&&v<20){st.textContent="Aberto agora";s2.textContent="até as 20h, com hora marcada"}
  else{let n=util(d)&&v<7?0:1;while(!util(new Date(+d+n*864e5)))n++;st.textContent="Fechado agora";s2.textContent=`abre ${n==0?"hoje":n==1?"amanhã":"na "+NOME[(dia+n)%7]}, às 7h`}
  $$("[data-dia]").forEach(l=>l.classList.toggle("hoje",l.dataset.dia==dia))}
relogio();setInterval(relogio,30000);

const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");o.unobserve(e.target)}}),{threshold:.18});$$("[data-v]").forEach(e=>PARADO?e.classList.add("v"):o.observe(e));
const barra=$(".barra"),rola=()=>{const on=scrollY>innerHeight*.72;barra.classList.toggle("on",on);$$(".barra__l,.barra__b").forEach(a=>on?a.removeAttribute("tabindex"):a.tabIndex=-1)};
addEventListener("scroll",rola,{passive:true});rola();
window.arion={estado:()=>({sel,pos:+pos.toFixed(2),alvo:+alvo.toFixed(2)})};
})();
