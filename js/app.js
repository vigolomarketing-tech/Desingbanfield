(() => {
  const C = CONFIG, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = (t) => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(t)}`;

  // Links de WhatsApp y datos de contacto
  $$('[data-wa]').forEach(a => a.href = wa(C.contacto.mensajeWhatsapp));
  $('#d-tel').textContent = C.contacto.telefono;
  $('#d-ig').textContent = C.contacto.instagramUser; $('#d-ig').href = C.contacto.instagram;
  $('#d-mail').textContent = C.contacto.email; $('#d-mail').href = 'mailto:' + C.contacto.email;
  $('#d-zona').textContent = C.contacto.zona;
  $('#f-ig').href = C.contacto.instagram; $('#f-mail').href = 'mailto:' + C.contacto.email;
  $('#u-zona').textContent = C.contacto.zona;
  $('#mapa').src = C.contacto.mapsEmbed; $('#como-llegar').href = C.contacto.mapsLink;
  $('#anio').textContent = new Date().getFullYear();

  // Menú mobile
  const burger = $('#burger'), links = $('#links');
  const toggle = (v) => { links.classList.toggle('open', v); burger.setAttribute('aria-expanded', v) };
  burger.onclick = () => toggle(!links.classList.contains('open'));
  $$('a', links).forEach(a => a.addEventListener('click', () => toggle(false)));

  // Cinta
  const cinta = [...C.servicios.map(s => s.titulo), ...C.materiales.slice(0, 3)];
  const row = cinta.map(t => `<span>${t}</span><i>✦</i>`).join('');
  $('#marquee').innerHTML = row + row;

  // Servicios
  const ICON = {
    placard: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M9 12v2M15 12v2"/>',
    rack: '<rect x="3" y="4" width="18" height="10" rx="2"/><path d="M3 18h18M8 14v4M16 14v4"/>',
    comercio: '<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',
    cocina: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M9 7v1M15 7v1M9 16v1M15 16v1"/>',
    cama: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11h.01"/>',
    pergola: '<path d="M4 20V8M20 20V8M2 8h20M7 8v-3M12 8V5M17 8V5M4 14h16"/>',
  };
  $('#servicios-lista').innerHTML = C.servicios.map((s, i) => `
    <article class="card reveal"><span class="n">0${i + 1}</span>
      <div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[s.icono]}</svg></div>
      <h3>${s.titulo}</h3><p>${s.texto}</p></article>`).join('');
  // Tilt 3D en tarjetas
  if (matchMedia('(hover:hover)').matches) $$('.card').forEach(c => {
    c.addEventListener('pointermove', e => {
      const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      c.style.transform = `perspective(700px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  // Galería
  const car = $('#carrusel');
  car.innerHTML = C.trabajos.map((t, i) => `
    <button class="work" data-cat="${t.cat}" data-i="${i}" aria-label="Ver ${t.titulo}">
      <img src="${t.foto}" width="${t.w}" height="${t.h}" alt="${t.alt}" loading="lazy">
      <span class="cap"><small>${t.cat}</small><strong>${t.titulo}</strong><span>${t.detalle}</span></span>
    </button>`).join('');
  $('#filtros').innerHTML = C.filtros.map((f, i) => `<button class="chip" role="tab" aria-selected="${i === 0}" data-f="${f}">${f}</button>`).join('');
  $('#filtros').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.setAttribute('aria-selected', c === b));
    $$('.work').forEach(w => w.classList.toggle('hide', b.dataset.f !== 'Todos' && w.dataset.cat !== b.dataset.f));
    car.scrollTo({ left: 0, behavior: 'smooth' }); barra();
  });
  const step = () => { const w = $('.work:not(.hide)'); return (w ? w.offsetWidth : 300) + 18 };
  $('#prev').onclick = () => car.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#next').onclick = () => car.scrollBy({ left: step(), behavior: 'smooth' });
  const barra = () => { const m = car.scrollWidth - car.clientWidth; $('#barra').style.width = (m > 0 ? 20 + 80 * car.scrollLeft / m : 100) + '%' };
  car.addEventListener('scroll', barra, { passive: true }); barra();
  car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#next').click(); if (e.key === 'ArrowLeft') $('#prev').click() });
  // Lightbox
  const lb = $('#lightbox');
  car.addEventListener('click', e => {
    const w = e.target.closest('.work'); if (!w) return;
    const t = C.trabajos[w.dataset.i];
    $('#lb-img').src = t.foto; $('#lb-img').alt = t.alt; $('#lb-cap').textContent = `${t.titulo} — ${t.detalle}`;
    lb.showModal();
  });
  $('#lb-close').onclick = () => lb.close();
  lb.addEventListener('click', e => { if (e.target === lb) lb.close() });

  // Materiales y pasos
  $('#materiales-lista').innerHTML = C.materiales.map(m => `<span class="pill reveal">${m}</span>`).join('');
  $('#pasos-lista').innerHTML = C.pasos.map((p, i) => `
    <li class="step reveal"><b>${i + 1}</b><h3>${p.titulo}</h3><p>${p.texto}</p></li>`).join('');

  // Formulario → WhatsApp
  const opts = a => a.map(o => `<option>${o}</option>`).join('');
  $('#f-tipo').innerHTML = opts(C.tiposMueble); $('#f-term').innerHTML = opts(C.terminaciones);
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target), v = k => (f.get(k) || '').toString().trim();
    if (!v('nombre')) { e.target.nombre.focus(); return }
    const msg = ['¡Hola Leonel! Quiero pedir un presupuesto:',
      `• Mueble: ${v('tipo')}`, `• Terminación: ${v('term')}`,
      v('medidas') && `• Medidas: ${v('medidas')}`, v('localidad') && `• Localidad: ${v('localidad')}`,
      v('detalle') && `• Detalle: ${v('detalle')}`, `Nombre: ${v('nombre')}`].filter(Boolean).join('\n');
    window.open(wa(msg), '_blank', 'noopener');
  });

  // Abierto ahora (hora de Argentina)
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  $('#horarios').innerHTML = DIAS.map((d, i) => `<li><span>${d}</span><span>${C.horarios[i].length ? C.horarios[i].map(h => h.join(' a ') + ' hs').join(' · ') : 'Cerrado'}</span></li>`).join('');
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const g = t => p.find(x => x.type === t).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), min = (+g('hour') % 24) * 60 + +g('minute');
  const toMin = s => { const [h, m] = s.split(':'); return +h * 60 + +m };
  const abierto = C.horarios[dia].some(([a, b]) => min >= toMin(a) && min < toMin(b));
  const ab = $('#abierto'); ab.textContent = abierto ? 'Abierto ahora' : 'Cerrado ahora · escribinos y te respondemos apenas abrimos';
  ab.classList.toggle('off', !abierto);

  // Revelar al scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  // Cubo 3D
  const cube = $('#cube'), scene = $('.scene');
  let ry = -25, rx = -6, vel = .32, drag = false, lx = 0, ly = 0;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const draw = () => { cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)` };
  const loop = () => { if (!drag) { ry += vel; vel += (.32 - vel) * .02; rx += (-6 - rx) * .04 } draw(); requestAnimationFrame(loop) };
  scene.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; scene.setPointerCapture(e.pointerId) });
  scene.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    ry += dx * .6; vel = dx * .6; rx = Math.max(-25, Math.min(15, rx - dy * .3));
  });
  const end = () => drag = false;
  scene.addEventListener('pointerup', end); scene.addEventListener('pointercancel', end);
  draw(); if (!reduce) requestAnimationFrame(loop);
})();
