{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const wa=t=>"https://wa.me/5549989073896?text="+encodeURIComponent(t),PADRAO="Olá! Vi o site da Sport Center Reação e quero saber como começar a treinar.";
const liga=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,a.dataset.wa||PADRAO));$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const s=document.createElement("span");s.className="w";s.style.setProperty("--i",i);s.textContent=x;return i?[" ",s]:[s]}))});
// menu
const nav=$(".nav"),bg=$(".nav__b"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__m a").forEach(a=>a.onclick=()=>abre(false));
// tocar na logo: as letras de Reação pulam de novo
const marca=$(".marca");marca.onclick=()=>{marca.classList.remove("pula");void marca.offsetWidth;marca.classList.add("pula")};
// horário de Chapecó
const H={1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,22],6:[8,12],0:null},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],M=s=>s[0].toUpperCase()+s.slice(1);
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour+p.minute/60]};
let sel=null,visto=calmo;
const mostra=()=>{const[d,h]=agora(),q=sel??d,o=H[q];$$(".dias button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.d==q));$("[data-dia]").textContent=M(D[q])+(q==d?", hoje":"");$("[data-faixa]").textContent=o?`${o[0]}h às ${o[1]}h`:"Fechada";
if(visto){const a=$(".arco");a.style.strokeDasharray=o?`${o[1]-o[0]} 24`:"0 24";a.style.strokeDashoffset=o?-o[0]:-12;const p=$(".pont");p.classList.toggle("on",q==d);p.style.transform=`rotate(${h*15}deg)`}};
const status=()=>{const[d,h]=agora(),o=H[d],on=!!o&&h>=o[0]&&h<o[1];let s;if(on)s=`até as ${o[1]}h de hoje`;else if(o&&h<o[0])s=`abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;const q=(d+k)%7;s=`abre ${k==1?"amanhã":D[q]} às ${H[q][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s;mostra()};
status();setInterval(status,6e4);$$(".dias button").forEach(b=>b.onclick=()=>{sel=+b.dataset.d;mostra()});
// teste de reação
const alvo=$(".alvo"),T=$("[data-alvo]"),dica=$("[data-dica]"),seg=m=>(m/1e3).toFixed(3).replace(".",",")+" s";let t0=0,tm,mel=0,trava=0;
const fase=(e,a,b)=>{alvo.dataset.e=e;T.textContent=a;dica.textContent=b},conta=$("[data-conta]");liga(conta,PADRAO);
const poe=(s,v)=>{const e=$(s);e.textContent=v;e.classList.remove("novo");void e.offsetWidth;e.classList.add("novo")};
const toca=t=>{const e=alvo.dataset.e;if(e=="espera"){clearTimeout(tm);trava=t+500;return fase("cedo","Cedo demais.","Toque para tentar de novo")}
if(e=="ja"){const m=Math.max(1,Math.round(t-t0));trava=t+700;poe("[data-ult]",seg(m));if(!mel||m<mel){mel=m;poe("[data-mel]",seg(m))}liga(conta,`Olá! Fiz ${seg(mel)} no teste de reação do site da Sport Center Reação e quero começar a treinar.`);conta.textContent="Contar para a academia";return fase("fim",seg(m),"Toque para tentar de novo")}
if(t<trava)return;fase("espera","Espere...","Toque quando ficar vermelho");tm=setTimeout(()=>{fase("ja","Agora!","Toque já");requestAnimationFrame(()=>t0=performance.now());t0=performance.now()},1400+Math.random()*2600)};
alvo.addEventListener("pointerdown",e=>{if(e.button==0)toca(performance.now())});alvo.addEventListener("keydown",e=>{if((e.key==" "||e.key=="Enter")&&!e.repeat){e.preventDefault();toca(performance.now())}});
// leitor de tela e outros cliques sem ponteiro
alvo.addEventListener("click",e=>{if(e.detail==0&&!e.pointerType)toca(performance.now())});
// a logo do menu e o WhatsApp aparecem quando a logo grande sai da tela
let topo=true,jogo=false;const zap=()=>$(".wa").classList.toggle("off",topo||jogo);
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);topo=e.isIntersecting;zap()},{rootMargin:"-70px 0px 0px"}).observe(marca);new IntersectionObserver(([e])=>{jogo=e.isIntersecting;zap()},{threshold:.2}).observe(alvo);
// cada bloco entra uma vez, quando aparece
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(e.matches(".hor__r"))setTimeout(()=>{visto=true;mostra()},250)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e))}
