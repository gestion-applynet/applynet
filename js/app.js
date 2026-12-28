(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clp = n => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const wa = (txt) => 'https://wa.me/' + EMPRESA.whatsapp + '?text=' + encodeURIComponent(txt || '');

  /* ---------- Enlaces comunes ---------- */
  $$('[data-portal]').forEach(a => a.href = EMPRESA.portalClientes);
  $$('[data-whatsapp]').forEach(a => { a.href = wa(a.dataset.whatsapp); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-correo]').forEach(el => el.textContent = EMPRESA.correo);
  $('#anio').textContent = new Date().getFullYear();

  /* ---------- Menú móvil ---------- */
  const burger = $('.burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

  /* ---------- Planes ---------- */
  let zona = ZONAS[0], modo = 'internet', decos = 1;
  const tabs = $('#tabsZona');
  ZONAS.forEach((z, i) => {
    const b = document.createElement('button');
    b.className = 'tab'; b.role = 'tab'; b.textContent = z.nombre;
    b.setAttribute('aria-selected', i === 0);
    b.onclick = () => { zona = z; $$('.tab', tabs).forEach(t => t.setAttribute('aria-selected', t === b)); pintar(); };
    tabs.appendChild(b);
  });
  $$('.modo__b').forEach(b => b.onclick = () => {
    modo = b.dataset.modo;
    $$('.modo__b').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    $('#decos').hidden = modo !== 'tv'; $('#notaTv').hidden = modo !== 'tv';
    pintar();
  });
  $$('#decos button').forEach(b => b.onclick = () => {
    decos = Number(b.dataset.deco);
    $$('#decos button').forEach(x => x.classList.toggle('is-on', x === b));
    pintar();
  });

  function pintar() {
    $('#sectores').textContent = '📍 ' + zona.sectores;
    $('#notaInstalacion').innerHTML = '<b>Instalación de internet desde ' + clp(zona.instalacion) + '.</b>';
    $('#notaTv').textContent = INSTALACION_TV;
    $('#planesGrid').innerHTML = zona.planes.map(p => {
      const precio = modo === 'tv' ? p.tv[decos - 1] : p.precio;
      const tvTxt = modo === 'tv' ? '+ TV con ' + decos + (decos === 1 ? ' decodificador' : ' decodificadores') : '';
      const msg = 'Hola, quiero contratar el plan de ' + p.mb + ' MB' + (modo === 'tv' ? ' + TV con ' + decos + ' deco(s)' : '') + ' en ' + zona.nombre + ' (' + clp(precio) + ' al mes).';
      return '<article class="plan' + (p.destacado ? ' plan--top' : '') + '">' +
        (p.destacado ? '<span class="plan__badge">Más elegido</span>' : '') +
        '<span class="plan__sp">Fibra óptica</span>' +
        '<div class="plan__mb">' + p.mb + ' <small>MB</small></div>' +
        '<div class="plan__price">' + clp(precio) + ' <small>/ mes</small></div>' +
        '<div class="plan__tv">' + tvTxt + '</div>' +
        '<ul><li>' + p.mb + ' MB de subida y de bajada</li><li>Tráfico ilimitado</li><li>Equipos en comodato</li><li>Soporte técnico local</li></ul>' +
        '<a class="btn btn--plan" target="_blank" rel="noopener" href="' + wa(msg) + '">Lo quiero</a>' +
        '</article>';
    }).join('');
  }
  pintar();

  /* ---------- Televisión ---------- */
  $$('[data-tvprecios]').forEach(el => el.innerHTML = TV.precios.map((pr, i) =>
    '<div><span>' + (i + 1) + (i ? ' decodificadores' : ' decodificador') + '</span><b>' + clp(pr) + '<small>/mes</small></b></div>').join(''));
  $('#tvCanales').textContent = TV.canales + '.';
  $('#tvAdicional').textContent = TV.adicionalInstalacion;
  $('#tvSolo').textContent = TV.soloTvInstalacion;
  $('#tvDestacados').innerHTML = TV.destacados.map(c => '<li>' + c + '</li>').join('') + '<li>Y mucho más</li>';
  $('#tvGrilla').textContent = TV.notaGrilla;

  /* ---------- Cobertura ---------- */
  $('#cobertura-lista').innerHTML = ZONAS.map(z =>
    '<div class="zona"><b>' + z.nombre + '</b><p>' + z.sectores + '</p><span>Planes desde ' + clp(Math.min(...z.planes.map(p => p.precio))) + ' / mes</span></div>'
  ).join('');

  /* ---------- Contacto y pie ---------- */
  $('#oficinas').innerHTML = EMPRESA.oficinas.map(o =>
    '<a class="ofi" href="' + o.mapa + '" target="_blank" rel="noopener"><b>📍 Oficina ' + o.ciudad + '</b><span>' + o.direccion + ' · Ver en el mapa</span></a>'
  ).join('');
  $('#horario').innerHTML = '<b>🕗 Horario de atención</b>' + EMPRESA.horario.map(h => '<span>' + h[0] + ': ' + h[1] + '</span>').join('');
  $('#lineaContacto').innerHTML = '📞 ' + EMPRESA.telefonos.map(t => '<a href="tel:' + t.replace(/\s/g, '') + '">' + t + '</a>').join(' · ') +
    '<br>✉️ <a href="mailto:' + EMPRESA.correo + '">' + EMPRESA.correo + '</a>';
  $('#legal').innerHTML = EMPRESA.razonSocial + '<br>' + EMPRESA.oficinas.map(o => o.direccion).join(' · ') +
    '<br>' + EMPRESA.telefonos.join(' · ') + ' · ' + EMPRESA.correo;
  $('#zonaForm').innerHTML = ZONAS.map(z => '<option>' + z.nombre + '</option>').join('') + '<option>Otra</option>';

  /* ---------- Formulario → Apps Script ---------- */
  const form = $('#form'), msg = $('#formMsg');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (d.sitio) return; // anti-spam
    if (!d.nombre.trim() || !d.telefono.trim()) { msg.className = 'form__msg err'; msg.textContent = 'Escribe tu nombre y teléfono.'; return; }
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Enviando…';
    try {
      if (!EMPRESA.urlFormulario) throw new Error('sin-url');
      await fetch(EMPRESA.urlFormulario, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) });
      form.reset();
      msg.className = 'form__msg ok'; msg.textContent = '¡Gracias! Recibimos tu mensaje y te contactaremos pronto.';
    } catch (err) {
      // Si el formulario aún no está conectado, se abre WhatsApp con los datos
      const txt = d.motivo + '\nNombre: ' + d.nombre + '\nTeléfono: ' + d.telefono + (d.correo ? '\nCorreo: ' + d.correo : '') +
        '\nZona: ' + d.zona + (d.direccion ? '\nDirección: ' + d.direccion : '') + (d.mensaje ? '\n' + d.mensaje : '');
      window.open(wa(txt), '_blank');
      msg.className = 'form__msg ok'; msg.textContent = 'Te abrimos WhatsApp con tus datos para que nos envíes el mensaje.';
    }
    btn.disabled = false; btn.textContent = 'Enviar';
  });

  /* ---------- App instalable (PWA) ---------- */
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  let promptInstalar = null;
  const btnInst = $('#btnInstalar');
  const instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (instalada) { $('#appOk').hidden = false; $$('[data-instalar]').forEach(a => a.hidden = true); }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); promptInstalar = e; btnInst.hidden = false;
  });
  async function instalar(ev) {
    if (!promptInstalar) return; // sin aviso nativo: se muestra la sección con instrucciones
    ev && ev.preventDefault();
    promptInstalar.prompt();
    await promptInstalar.userChoice;
    promptInstalar = null; btnInst.hidden = true;
  }
  btnInst.addEventListener('click', instalar);
  $$('[data-instalar]').forEach(a => a.addEventListener('click', instalar));
  window.addEventListener('appinstalled', () => { $('#appOk').hidden = false; btnInst.hidden = true; });
})();

/* ===== Animaciones: aparición al hacer scroll + globo del botón WhatsApp ===== */
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('visible')});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target);} });
  },{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e,i){ e.style.transitionDelay=((i%4)*90)+'ms'; io.observe(e); });
  // planes se dibujan por JS: observarlos también
  var grid=document.getElementById('planesGrid')||document.querySelector('.plans');
  if(grid){ new MutationObserver(function(){ grid.querySelectorAll('.plan:not(.visible)').forEach(function(p,i){p.classList.add('reveal');p.style.transitionDelay=(i*100)+'ms';requestAnimationFrame(function(){requestAnimationFrame(function(){p.classList.add('visible')})});}); }).observe(grid,{childList:true}); }
  var tip=document.getElementById('fabTip');
  if(tip){ setTimeout(function(){tip.classList.add('show'); setTimeout(function(){tip.classList.remove('show')},5000);},6000); }
})();
