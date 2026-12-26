(()=>{
/* WhatsApp do estúdio, só números com 55. Vazio: os botões levam ao Instagram. */
const ZAP="5516997016150";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const zap=(el,msg)=>{if(!ZAP)return;el.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,"Olá! Vi o site do Arion Studio de Pilates e quero marcar uma aula."));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura: tocar na logo repete */
const topo=$(".topo__l"),logo=$(".logo");logo.classList.add("toca");
topo.addEventListener("click",()=>{logo.classList.remove("toca");logo.getBoundingClientRect();logo.classList.add("toca")});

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
})();
