const EV=[
{id:'reagan',a:'Años 80',t:'Neoconservadurismo',k:'base',img:'img/neoconservadurismo.jpg',
 hecho:'Durante los mandatos de Ronald Reagan se gesta el movimiento neoconservador, que busca mantener la hegemonía indiscutible de Estados Unidos, aunque deba actuar de forma unilateral y prescindir del consenso de sus aliados y de Naciones Unidas.',
 inf:'Es la base ideológica que más tarde aprovechará el 11-S para convencer a la opinión pública.',f:'Segura (2007, p. 12)'},
{id:'unipolar',a:'1990',t:'«Momento unipolar»',k:'urss',img:'img/momento-unipolar.jpg',
 hecho:'El columnista Charles Krauthammer plantea la expresión «momento unipolar» para describir el orden posterior a la Guerra Fría, en el que una sola nación tenía una importancia decisiva.',
 inf:'Nombra la nueva situación: una sola potencia concentra la mayor parte del poder.',f:'Bacevich (2009)'},
{id:'urss',a:'1991',t:'Cae la URSS',k:'urss',img:'img/urss-1991.jpg',
 hecho:'La disolución de la Unión Soviética elimina el principal contrapeso al poder estadounidense. Se debilita el equilibrio de poderes y se produce un vacío de poder en distintas regiones.',
 inf:'Estados Unidos queda como la única superpotencia, sin un rival equivalente. Xu afirma que la desintegración volvió posible la promoción de una política neoimperial.',f:'Segura (2007); Xu (2006, p. 140)'},
{id:'golfo',a:'1991',t:'Guerra del Golfo',k:'urss',img:'img/golfo-1991.jpg',
 hecho:'La guerra del Golfo se justifica ante los aliados identificando a Irak como un nuevo enemigo, aunque no provocaba un temor comparable al de la URSS.',
 inf:'Muestra que Estados Unidos tenía el poder, pero todavía necesitaba un enemigo que ocupara el lugar de la Unión Soviética.',f:'Espinoza Piguave (2018, p. 113)'},
{id:'encuestas',a:'1995-96',t:'Opinión pública',k:'urss',img:'img/encuestas.jpg',
 hecho:'Las encuestas de 1995 y 1996 mostraban que la población apoyaba competir por el poder global y ejercerlo de manera unilateral. Sin embargo, tras la victoria sobre la URSS no hubo una gran celebración del poder alcanzado y existía una preferencia por reducir las responsabilidades internacionales.',
 inf:'Estados Unidos no contaba con una ideología imperial ampliamente aceptada por su propia población.',f:'Espinoza Piguave (2018, p. 113)'},
{id:'11s',a:'2001',t:'Atentados del 11-S',k:'s11',img:'img/11s-2001.jpg',
 hecho:'Los atentados demuestran que los estadounidenses no eran invulnerables. Al mismo tiempo se convierten en el argumento que necesitaban los neoconservadores para orientar la estrategia hacia una mayor militarización y una política más agresiva.',
 inf:'Se fortalece la idea de que Estados Unidos puede actuar unilateralmente cuando lo considere necesario, y el enemigo que faltaba desde 1991 vuelve a aparecer.',f:'Segura (2021, pp. 121 y 127)'},
{id:'afg',a:'2001',t:'Invasión de Afganistán',k:'s11',img:'img/afganistan-2001.jpg',
 hecho:'El 11-S fue utilizado para justificar la invasión de Afganistán.',
 inf:'Al Qaeda y otros grupos radicales fueron presentados como el nuevo enemigo absoluto, asociado principalmente con Medio Oriente.',f:'Segura (2021)'},
{id:'eje',a:'Ene 2002',t:'«Eje del mal»',k:'s11',img:'img/eje-del-mal.jpg',
 hecho:'George W. Bush define a Irak, Irán y Corea del Norte como el «eje del mal».',
 inf:'Retoma la idea del mal absoluto que antes se representaba en la URSS.',f:'Segura (2021, pp. 127-128)'},
{id:'esn',a:'Sep 2002',t:'Estrategia de seguridad',k:'s11',img:'img/estrategia-2002.jpg',
 hecho:'La estrategia de seguridad nacional reserva a Estados Unidos el derecho de actuar por su cuenta y atacar sin sentirse obligado por las instituciones internacionales.',
 inf:'Impone decisiones unilaterales, incluso cuando no coinciden con las resoluciones del Consejo de Seguridad, y reafirma la hegemonía posterior a la Guerra Fría.',f:'Segura (2021, pp. 127-128)'},
{id:'irak',a:'2003',t:'Guerra de Irak',k:'s11',img:'img/irak-2003.jpg',
 hecho:'El 11-S también se relacionó con la invasión de Irak, un país ubicado en una región de gran importancia por sus reservas de hidrocarburos.',
 inf:'Para Xu, marca el inicio de una estrategia global para construir un neoimperio: Estados Unidos se sintió lo bastante poderoso como para no dejarse limitar por la diplomacia ni por sus aliados.',f:'Xu (2006, p. 140)'},
{id:'limites',a:'Después',t:'Límites y balance',k:'limite',img:'img/balance.jpg',
 hecho:'Debido a los altos costos de las ocupaciones, Estados Unidos y sus aliados se retiran de Afganistán e Irak sin alcanzar sus objetivos. Bacevich concluye que la unipolaridad resultó ser una ilusión; Espinoza Piguave considera la guerra de Irak una «crisis terminal» para la hegemonía.',
 inf:'La consolidación fue más política y militar que económica: se ejerció una política imperial, pero mantenerla a largo plazo tuvo límites.',f:'Segura; Bacevich (2009, p. 34); Espinoza Piguave (2018, p. 118)'}];
const S=(c)=>'<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">'+c+'</svg>';
const CON=[
{n:'Hegemonía',d:'La capacidad de un Estado para liderar el sistema internacional gracias a su superioridad en distintos ámbitos. Brzezinski distingue cuatro:',amb:['Militar','Económico','Tecnológico','Cultural'],ev:'urss',
 svg:S('<circle cx="60" cy="40" r="16" fill="currentColor"/><circle cx="18" cy="14" r="7"/><circle cx="102" cy="14" r="7"/><circle cx="18" cy="66" r="7"/><circle cx="102" cy="66" r="7"/><path d="M26 19l22 14M94 19L72 33M26 61l22-14M94 61L72 47"/>')},
{n:'Unipolaridad',d:'Orden internacional en el que una sola potencia concentra la mayor parte del poder. En 1990 Krauthammer planteó el «momento unipolar» (Bacevich, 2009).',ev:'unipolar',
 svg:S('<circle cx="22" cy="40" r="11" opacity=".4"/><circle cx="52" cy="40" r="11" opacity=".4"/><path d="M68 40h12M74 34l6 6-6 6"/><circle cx="98" cy="40" r="18" fill="currentColor"/>')},
{n:'Imperialismo',d:'Proyección de poder sobre otros Estados mediante la fuerza, la búsqueda de hegemonía y la imposición de intereses propios. Para Xu Shicheng, el neoimperialismo estadounidense conserva rasgos del imperialismo tradicional: usa la fuerza, el unilateralismo y los ataques preventivos.',ev:'irak',
 svg:S('<circle cx="60" cy="40" r="10" fill="currentColor"/><path d="M60 26V8M54 14l6-6 6 6M60 54v18M54 66l6 6 6-6M46 40H14M20 34l-6 6 6 6M74 40h32M100 34l6 6-6 6"/>')},
{n:'Poder duro',d:'Influencia basada en la capacidad militar y económica, en lugar de la persuasión o la legitimidad.',ev:'esn',
 svg:S('<path d="M60 8l36 12v22c0 18-14 28-36 32C38 70 24 60 24 42V20z"/><path d="M60 24v36M44 40h32"/>')}];
const EXT=[
['Neoconservadurismo','«El movimiento político, gestado durante los mandatos de Ronald Reagan, que busca mantener la hegemonía indiscutible de Estados Unidos, aunque deba actuar de forma unilateral y prescindir del consenso de sus aliados y de Naciones Unidas» (Segura, 2007, p. 12).'],
['Unilateralismo','Tomar decisiones o actuar sin contar con el acuerdo de las instancias multilaterales.'],
['Guerra preventiva','Intervenir militarmente ante amenazas que se consideran futuras (Segura, 2007, p. 17).']];
const $=(s)=>document.querySelector(s);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function foto(src,alt){const f=el('figure'),i=new Image();i.alt=alt;
 const mal=()=>{const d=el('div','sin-imagen','Coloca tu imagen en '+src);i.replaceWith(d)};
 i.addEventListener('error',mal);i.src=src;f.append(i);return f}
// Línea del tiempo
let cur=0,tipo='todos';
const pista=$('#pista');
EV.forEach((e,n)=>{const b=el('button','nodo '+e.k);b.setAttribute('role','tab');b.append(el('b',null,e.a),document.createTextNode(e.t));b.addEventListener('click',()=>sel(n));pista.append(b)});
function sel(n,scroll){cur=(n+EV.length)%EV.length;const e=EV[cur];
 [...pista.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===cur);b.classList.toggle('tenue',tipo!=='todos'&&EV[i].k!==tipo&&EV[i].k!=='limite'&&EV[i].k!=='base'?true:false)});
 pista.children[cur].scrollIntoView({inline:'center',block:'nearest'});
 const d=$('#detalle');d.replaceChildren();const c=el('div');
 c.append(el('h3',null,e.a+' · '+e.t),el('p','etq','Qué ocurrió'),el('p',null,e.hecho),el('p','etq','Cómo influyó'),el('p',null,e.inf),el('p','cita','Fuente: '+e.f));
 d.append(foto(e.img,e.t),c);
 if(scroll)$('#linea').scrollIntoView()}
document.querySelectorAll('.filtros .chip').forEach(c=>c.addEventListener('click',()=>{document.querySelectorAll('.filtros .chip').forEach(x=>x.classList.remove('activo'));c.classList.add('activo');tipo=c.dataset.t;sel(cur)}));
$('#ant').addEventListener('click',()=>sel(cur-1));$('#sig').addEventListener('click',()=>sel(cur+1));
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')sel(cur+1);if(e.key==='ArrowLeft')sel(cur-1)});
// Conceptos
CON.forEach(c=>{const b=el('div','concepto');b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('aria-expanded','false');
 const s=el('div');s.innerHTML=c.svg;b.append(s.firstChild,el('h3',null,c.n),el('p',null,c.d));
 if(c.amb){const a=el('div','ambitos');c.amb.forEach(x=>a.append(el('span',null,x)));b.append(a)}
 const m=el('div','mas'),i=EV.findIndex(e=>e.id===c.ev),l=el('a','ir','Ver el hecho relacionado: '+EV[i].a+' · '+EV[i].t);l.href='#linea';
 l.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();sel(i,true)});m.append(l);b.append(m);
 const t=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');
 b.addEventListener('click',t);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}});$('#conceptos').append(b)});
EXT.forEach(x=>{const d=el('div','extra');d.append(el('h3',null,x[0]),el('p',null,x[1]));$('#extras').append(d)});
// Documento
const docEl=$('#doc');
DOCUMENTO.forEach((s,i)=>{const d=el('details');if(i===0)d.open=true;d.append(el('summary',null,s.titulo));
 const c=el('div','cuerpo');s.parrafos.forEach(p=>c.append(el('p',null,p)));d.append(c);docEl.append(d)});
const orig=[...docEl.querySelectorAll('p')].map(p=>p.textContent);
$('#buscar').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();let n=0;
 docEl.querySelectorAll('p').forEach((p,i)=>{const t=orig[i];p.replaceChildren();
  if(q&&t.toLowerCase().includes(q)){n++;let k=0,low=t.toLowerCase(),j;
   while((j=low.indexOf(q,k))>-1){p.append(t.slice(k,j));p.append(el('mark',null,t.slice(j,j+q.length)));k=j+q.length}p.append(t.slice(k))}
  else p.textContent=t});
 docEl.querySelectorAll('details').forEach(d=>{if(q)d.open=!![...d.querySelectorAll('mark')].length});
 $('#resultado').textContent=q?n+(n===1?' párrafo encontrado':' párrafos encontrados'):''});
sel(2);
