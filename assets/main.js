/* ===== FOR Human Capital — JS compartido ===== */
(function(){
  // Header scroll state
  var header=document.getElementById('header');
  if(header){
    var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>20)};
    onScroll();addEventListener('scroll',onScroll,{passive:true});
  }
  // Mobile menu
  var menuBtn=document.getElementById('menuBtn'),navLinks=document.getElementById('navLinks');
  if(menuBtn&&navLinks){
    menuBtn.addEventListener('click',function(){navLinks.classList.toggle('open')});
    navLinks.addEventListener('click',function(e){if(e.target.tagName==='A')navLinks.classList.remove('open')});
  }
  // Reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4*60)+'ms';io.observe(el)});

  // Count-up
  var fmt=function(n){return n.toLocaleString('es-MX')};
  var countUp=function(el){
    var to=+el.dataset.to,suf=el.dataset.suffix||'',sep=el.dataset.sep,dur=1500,t0=performance.now();
    var step=function(now){var p=Math.min((now-t0)/dur,1),e=1-Math.pow(1-p,3),val=Math.round(to*e);
      el.textContent=(sep?fmt(val):val)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);
  };
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target)}})},{threshold:.6});
  document.querySelectorAll('.cv').forEach(function(el){cio.observe(el)});

  // Accordion
  document.querySelectorAll('.acc-head').forEach(function(btn){
    btn.addEventListener('click',function(){
      var item=btn.closest('.acc-item'),body=item.querySelector('.acc-body'),open=item.classList.contains('open');
      item.classList.toggle('open');
      body.style.maxHeight=open?null:body.scrollHeight+'px';
    });
  });

  // Forms (demo)
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return}
      var btn=f.querySelector('button[type="submit"]'),msg=f.getAttribute('data-success')||'✓ Gracias, te contactaremos en 24 h';
      btn.innerHTML=msg;btn.style.background='#fff';btn.style.color='#000';
      setTimeout(function(){f.reset();},300);
    });
  });
})();

/* ============================================================
   FX + Fory chatbot + WhatsApp  (inyectado en todas las páginas)
   ============================================================ */
(function(){
  // ▼▼ CAMBIA ESTE NÚMERO POR EL REAL DE FOR (formato internacional, sin + ni espacios) ▼▼
  var WA_NUMBER='5218128942420';
  var WA_TEXT=encodeURIComponent('Hola FOR Human Capital, me gustaría recibir más información.');
  var waLink='https://wa.me/'+WA_NUMBER+'?text='+WA_TEXT;
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MK='<svg viewBox="0 0 200 200" fill="none" aria-hidden="true"><g stroke="#000" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M52 70 L120 100" stroke-width="15"/><path d="M52 142 L120 100" stroke-width="15"/><path d="M118 100 H164" stroke-width="22"/></g></svg>';
  var ARR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---- Scroll progress ---- */
  var bar=document.createElement('div');bar.className='scroll-prog';document.body.appendChild(bar);
  addEventListener('scroll',function(){
    var h=document.documentElement,sc=h.scrollTop/((h.scrollHeight-h.clientHeight)||1);
    bar.style.width=(sc*100)+'%';
  },{passive:true});

  /* ---- Cursor spotlight (desktop) ---- */
  if(!reduce && matchMedia('(pointer:fine)').matches){
    var glow=document.createElement('div');glow.className='cursor-glow';document.body.appendChild(glow);
    var gx=0,gy=0,cx=0,cy=0,raf;
    addEventListener('mousemove',function(e){gx=e.clientX;gy=e.clientY;glow.style.opacity=1;if(!raf)raf=requestAnimationFrame(loop)});
    addEventListener('mouseout',function(){glow.style.opacity=0});
    function loop(){cx+=(gx-cx)*.16;cy+=(gy-cy)*.16;glow.style.left=cx+'px';glow.style.top=cy+'px';
      if(Math.abs(gx-cx)>.5||Math.abs(gy-cy)>.5){raf=requestAnimationFrame(loop)}else{raf=null}}
  }

  /* ---- Card 3D tilt ---- */
  if(!reduce && matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('.scard,.vcard,.feat,.case,.metric,.diff,.tcard,.bcard').forEach(function(el){
      el.addEventListener('mousemove',function(e){
        var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
        el.style.transition='transform .08s linear';
        el.style.transform='perspective(900px) rotateX('+(-py*5).toFixed(2)+'deg) rotateY('+(px*5).toFixed(2)+'deg) translateY(-5px)';
      });
      el.addEventListener('mouseleave',function(){el.style.transition='transform .5s cubic-bezier(.22,.61,.36,1)';el.style.transform='';});
    });
    /* ---- Magnetic primary buttons ---- */
    document.querySelectorAll('.btn-primary').forEach(function(btn){
      btn.addEventListener('mousemove',function(e){var r=btn.getBoundingClientRect();btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.4-2).toFixed(1)+'px)';});
      btn.addEventListener('mouseleave',function(){btn.style.transform='';});
    });
  }

  /* ---- WhatsApp + Fory launchers ---- */
  var stack=document.createElement('div');stack.className='fab-stack';
   stack.innerHTML=
     '<a class="fab fab-wa fab-round" href="'+waLink+'" target="_blank" rel="noopener" aria-label="WhatsApp"><span class="ring"></span>'+
       '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.52 0-3.01-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.46-1.38-1.71-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"/></svg>'+
     '</a>'+
     '<button class="fab fab-fory fab-round" id="foryOpen" aria-label="Chatea con Fory">'+
       '<img src="./assets/fory.png" alt="Fory" style="width:100%; height:100%; object-fit:cover; border-radius:50%; display:block;">'+
       '<span class="dot"></span>'+
     '</button>';
   document.body.appendChild(stack);

  /* attention tip */
  var tip=document.createElement('div');tip.className='fory-tip';
  tip.innerHTML='<span class="x" id="tipX">✕</span>¡Hola! Soy <b>Fory</b> 👋 ¿Te ayudo a lograr más eficiencia a menor costo en tu capital humano?';
  document.body.appendChild(tip);
  var tipT=setTimeout(function(){tip.classList.add('show')},4200);
  document.getElementById('tipX').addEventListener('click',function(e){e.stopPropagation();tip.classList.remove('show')});

  /* ---- Fory panel ---- */
  var panel=document.createElement('div');panel.className='fory-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Chat con Fory');
  panel.innerHTML=
    '<div class="fory-head"><div class="av">'+MK+'</div>'+
      '<div class="ttl"><b>Fory</b><span>Asistente de FOR · en línea</span></div>'+
      '<button class="fory-x" id="foryClose" aria-label="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
    '<div class="fory-body" id="foryBody"></div>'+
    '<form class="fory-foot" id="foryForm"><input id="foryInput" type="text" placeholder="Escríbele a Fory…" autocomplete="off"><button type="submit" aria-label="Enviar">'+ARR+'</button></form>'+
    '<div class="fory-note">Fory es IA · un asesor humano de FOR supervisa la conversación</div>';
  document.body.appendChild(panel);

  var body=document.getElementById('foryBody'),input=document.getElementById('foryInput'),started=false;

  function scrollDown(){body.scrollTop=body.scrollHeight}
  function addMsg(text,who){var m=document.createElement('div');m.className='msg '+who;m.innerHTML=text;body.appendChild(m);scrollDown();return m}
  function addQuick(opts){
    var q=document.createElement('div');q.className='quick';
    opts.forEach(function(o){var b=document.createElement('button');b.textContent=o;b.addEventListener('click',function(){q.remove();handle(o,true)});q.appendChild(b)});
    body.appendChild(q);scrollDown();
  }
  function typing(cb){
    var t=document.createElement('div');t.className='typing';t.innerHTML='<span></span><span></span><span></span>';body.appendChild(t);scrollDown();
    setTimeout(function(){t.remove();cb()},reduce?200:750);
  }
  function botSay(html,quicks){typing(function(){addMsg(html,'bot');if(quicks)addQuick(quicks)})}

  function cta(href,label,external){return '<br><a class="inline-cta" href="'+href+'"'+(external?' target="_blank" rel="noopener"':'')+'>'+label+' '+ARR+'</a>'}

  var QUICKS=['Reclutar personal','Administrar mi nómina','Desarrollar a mi equipo','Diagnóstico sin costo'];

  function reply(text){
    var t=text.toLowerCase();
    if(/(recluta|contrat|personal|vacante|candidat|selecc|talento nuevo|cubrir|headhunt|gerente|directivo)/.test(t))
      return {m:'¡Va! Con <b>Reclutamiento Especializado</b> captamos el talento correcto desde el inicio — puestos clave, gerenciales y directivos, con garantía de 30 a 60 días 🎯. También tercerizamos áreas estratégicas completas, como Estrategias de RH para Ventas.'+cta('soluciones-capital-humano.html','Ver Reclutamiento Especializado'),q:QUICKS};
    if(/(nómina|nomina|maquila|repse|administra|imss|infonavit|outsourc|terceriz|servicios especializados|incentivo)/.test(t))
      return {m:'En <b>Administración y Optimización</b> tenemos tres modelos: servicios especializados (REPSE), incentivos y mejores compensaciones que suman a la productividad, y maquila de nómina 📊. Con Garantía de Talento y Garantía Extendida — y esquemas con criterios de contadores y especialistas afines al SAT.'+cta('optimizacion-de-recursos.html','Ver Administración y Optimización'),q:QUICKS};
    if(/(desarroll|capacita|habilidad|skill|entrena|mntlgym|full skills|competenc|aprend)/.test(t))
      return {m:'Con nuestras metodologías propias <b>Full Skills</b> y <b>MNTLGYM</b> identificamos exactamente qué le falta a cada persona para lograr los objetivos del negocio — y lo desarrollamos 💪. No es capacitación genérica: es desarrollo con dirección.'+cta('desarrollo.html','Ver Desarrollo'),q:QUICKS};
    if(/(estructura|software|tecnolog|\bia\b|inteligencia|automat|legal|laboral|mentor|proces)/.test(t))
      return {m:'En <b>Estructura y Tecnología</b> te damos tecnología de RH, mentoría ejecutiva basada en indicadores y blindaje legal laboral 🛡️. Te estructuramos el área de RH — o la operamos por ti a menor costo.'+cta('ia-y-tecnologias.html','Ver Estructura y Tecnología'),q:QUICKS};
    if(/(eficien|rentab|costo|ahorr|indicador|kpi|roi|financier|utilidad)/.test(t))
      return {m:'Ahí está nuestro core 🎯: <b>más eficiencia, menor costo</b>. Revisamos tus indicadores actuales — y si no los tienes, los creamos — y trazamos un plan para mejorarlos. Focus on Results.'+cta('contacto.html','Quiero mi diagnóstico sin costo'),q:QUICKS};
    if(/(whats|whatsapp|llama|telefono|teléfono|humano|asesor|persona|hablar con)/.test(t))
      return {m:'¡Claro! Te paso con el equipo humano de FOR por WhatsApp 📲. Te responden en horario de oficina.'+cta(waLink,'Abrir WhatsApp',true),q:['Mejor déjame mis datos','Volver al inicio']};
    if(/(precio|cotiz|cuanto|cuánto|tarifa|presupuesto|plan)/.test(t))
      return {m:'Cada propuesta es a la medida de tu empresa, por eso el <b>primer diagnóstico es sin costo</b>: identificamos dónde están tus mayores oportunidades de rentabilidad y te presentamos un plan de acción.'+cta('contacto.html','Solicitar diagnóstico sin costo'),q:QUICKS};
    if(/(contacto|agenda|cita|reuni|diagn|demo|datos|cotizar)/.test(t))
      return {m:'Perfecto, agendemos 📅. Déjanos tus datos en el formulario y te contactamos en menos de 24 horas. Sin compromiso, con resultados claros.'+cta('contacto.html','Ir a Contacto'),q:QUICKS};
    if(/(industri|sector|manufactura|logist|retail|construc)/.test(t))
      return {m:'Servimos manufactura, logística, servicios, retail y construcción — con cobertura nacional e internacional (U.S.A., China y Corea) 🌎.'+cta('index.html#industrias','Ver industrias'),q:QUICKS};
    if(/(equipo|quien|quién|nosotros|experiencia|años|jorge|victoria|alicia|fernando|cofundador)/.test(t))
      return {m:'Somos una empresa especializada en maximizar el retorno de tu talento, con +20 años, +1,000 empresas impactadas y 4 cofundadores expertos en RH, neurociencia, fiscalidad y negocios 🧠.'+cta('cofundadores.html','Conocer a los cofundadores'),q:QUICKS};
    if(/(hola|buenas|hey|saludos|que tal|qué tal|holi)/.test(t))
      return {m:'¡Hola! 👋 Soy Fory, el asistente de FOR Human Capital. Te ayudo a lograr más eficiencia a menor costo en tu capital humano. ¿En qué te ayudo hoy?',q:QUICKS};
    if(/(gracias|grax|thank|perfecto|excelente|ok|vale|listo)/.test(t))
      return {m:'¡Con gusto! 🙌 Si quieres avanzar más rápido, agenda tu diagnóstico sin costo o te paso con el equipo por WhatsApp.'+cta(waLink,'Abrir WhatsApp',true),q:QUICKS};
    if(/(volver|inicio|menu|menú|empezar|regresar)/.test(t))
      return {m:'¿Sobre qué tema te ayudo? Elige una opción 👇',q:QUICKS};
    if(/(déjame mis datos|dejame mis datos|mis datos)/.test(t))
      return {m:'¡Va! Llena el formulario y un consultor de FOR te contacta en menos de 24 h.'+cta('contacto.html','Abrir formulario'),q:QUICKS};
    return {m:'Mmm, déjame asegurarme de ayudarte bien 🤔. Puedo orientarte en los 4 ejes de FOR: reclutamiento, administración y optimización, desarrollo, o estructura y tecnología — o te paso con un humano por WhatsApp.',q:QUICKS};
  }

  /* ---- Cerebro IA (con fallback a reglas) ---- */
  var chatHistory=[];
  var PAGE_RE=/\b(index|soluciones-capital-humano|optimizacion-de-recursos|desarrollo|ia-y-tecnologias|cofundadores|blog|contacto|beneficios-del-imss|carga-administrativa|seguro-medico-empresarial)\.html(#[a-z-]+)?\b/g;
  function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function aiToHtml(text){
    var h=escapeHtml(text);
    h=h.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
    h=h.replace(PAGE_RE,function(m){return '<a class="inline-cta" href="'+m+'">Abrir '+ARR+'</a>'});
    h=h.replace(/\n/g,'<br>');
    return h;
  }
  function askAI(text){
    if(!window.fetch||!window.AbortController)return Promise.reject(new Error('no-fetch'));
    var ctrl=new AbortController();var timer=setTimeout(function(){ctrl.abort()},20000);
    return fetch('/api/fory',{
      method:'POST',headers:{'Content-Type':'application/json'},signal:ctrl.signal,
      body:JSON.stringify({messages:chatHistory.concat([{role:'user',content:text}])})
    }).then(function(r){
      clearTimeout(timer);
      if(!r.ok)throw new Error('status '+r.status);
      return r.json();
    }).then(function(d){
      if(!d||!d.reply)throw new Error('empty');
      return d.reply;
    });
  }

  function handle(text,isQuick){
    addMsg(escapeHtml(text),'user');
    var typingEl=document.createElement('div');typingEl.className='typing';typingEl.innerHTML='<span></span><span></span><span></span>';
    body.appendChild(typingEl);scrollDown();
    askAI(text).then(function(aiReply){
      typingEl.remove();
      chatHistory.push({role:'user',content:text},{role:'assistant',content:aiReply});
      if(chatHistory.length>20)chatHistory=chatHistory.slice(-20);
      addMsg(aiToHtml(aiReply),'bot');
      addQuick(QUICKS);
    }).catch(function(){
      typingEl.remove();
      var r=reply(text);
      chatHistory.push({role:'user',content:text},{role:'assistant',content:r.m.replace(/<[^>]+>/g,'')});
      if(chatHistory.length>20)chatHistory=chatHistory.slice(-20);
      addMsg(r.m,'bot');if(r.q)addQuick(r.q);
    });
  }

  function start(){
    if(started)return;started=true;
    botSay('¡Hola! 👋 Soy <b>Fory</b>, el asistente de FOR Human Capital. Te ayudo a lograr <b>más eficiencia a menor costo</b> en tu capital humano — con nuestra metodología en 4 ejes. ¿Por dónde empezamos?',QUICKS);
  }

  function openPanel(){panel.classList.add('open');stack.style.display='none';tip.classList.remove('show');clearTimeout(tipT);start();setTimeout(function(){input.focus()},420)}
  function closePanel(){panel.classList.remove('open');stack.style.display='flex'}

  document.getElementById('foryOpen').addEventListener('click',openPanel);
  document.getElementById('foryClose').addEventListener('click',closePanel);
  tip.addEventListener('click',function(e){if(e.target.id!=='tipX')openPanel()});
  document.getElementById('foryForm').addEventListener('submit',function(e){
    e.preventDefault();var v=input.value.trim();if(!v)return;input.value='';handle(v,false);
  });
})();
