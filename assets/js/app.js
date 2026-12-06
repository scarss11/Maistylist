/* MAISTYLIST · lógica de la página: vista Servicios y vista Agendar */
{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const dur = m => m < 60 ? m + ' min' : Math.floor(m/60) + ' h' + (m%60 ? ' ' + m%60 + ' min' : '');
const hasta = x => x.max || x.min;
const durRango = (a, b) => a === b ? dur(a) : dur(a) + ' – ' + dur(b);
const tiempo = x => durRango(x.min, hasta(x));
const nServ = n => n + (n === 1 ? ' servicio' : ' servicios');
const DS = ['dom','lun','mar','mié','jue','vie','sáb'], MS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const h12 = m => { const h = Math.floor(m/60), mm = m%60; return (h%12||12) + ':' + String(mm).padStart(2,'0') + (h<12?' a. m.':' p. m.'); };
const ls = { get(k){ try { return JSON.parse(localStorage.getItem('maistylist_'+k)); } catch(e){ return null; } }, set(k,v){ try { localStorage.setItem('maistylist_'+k, JSON.stringify(v)); } catch(e){} } };
const suave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const flecha = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* Cada servicio reservable tiene id = categoría + índice */
const OPC = {};
SERVICIOS.forEach(c => c.items.forEach((it,i) => OPC[c.id+'-'+i] = { id:c.id+'-'+i, cat:c, ...it }));
const R = { sel: [], fecha: null, hora: null, abiertas: new Set() };

/* Foto nueva y, si no existe, la de respaldo */
const img = (c, cls = '', extra = '') =>
  `<img class="${cls}" src="assets/img/servicios/nuevas/${c.foto}" alt="" ${extra} onerror="this.onerror=null;this.src='assets/img/servicios/${c.respaldo}'">`;
const rango = c => durRango(Math.min(...c.items.map(i => i.min)), Math.max(...c.items.map(hasta)));

/* ================= Vistas ================= */
function mostrar() {
  const v = location.hash === '#agendar' ? 'agendar' : 'inicio';
  $('#vista-inicio').hidden = v !== 'inicio';
  $('#vista-agendar').hidden = v !== 'agendar';
  $$('.tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.vista === v ? 'page' : 'false'));
  document.body.dataset.vista = v;
  $('#res').hidden = v !== 'agendar';
  const destino = v === 'agendar' && R.irA && $(`.acord>button[data-cat="${R.irA}"]`);
  if (destino) { destino.closest('.acord').scrollIntoView({ behavior: 'auto', block: 'start' }); destino.focus({ preventScroll: true }); }
  else scrollTo({ top: 0, behavior: 'auto' });
  R.irA = null;
  resumen();
}
addEventListener('hashchange', () => { if (location.hash === '#agendar' || location.hash === '#inicio' || !location.hash) mostrar(); });

/* ================= Vista 1: catálogo ================= */
const grupos = [...new Set(SERVICIOS.map(c => c.grupo))];
const corto = { 'Hidratación capilar':'Hidratación', 'Aminoácidos y keratina':'Aminoácidos', 'Manicura y pedicura':'Manos y pies', 'Cepillado y/o planchado':'Cepillado' };
$('#chips').innerHTML = SERVICIOS.map(c => `<a href="#cat-${c.id}" data-cat="${c.id}">${corto[c.nombre] || c.nombre}</a>`).join('');
function pintarCatalogo() {
  $('#catalogo').innerHTML = grupos.map(g => `<h2 class="grupo-t">${g}</h2><div class="tarjetas">` +
    SERVICIOS.filter(c => c.grupo === g).map(c => `<article class="cat" id="cat-${c.id}">
        ${img(c, 'foto', 'loading="lazy"')}
        <div class="cat-body">
          <h3>${c.nombre}</h3>
          <p class="res-cat">${c.resumen}</p>
          <ul class="etiquetas" aria-label="Servicios de ${c.nombre}">${c.items.map(it => `<li>${it.n}</li>`).join('')}</ul>
          <p class="meta">${nServ(c.items.length)} · ${rango(c)}</p>
        </div>
        <div class="abrir-wrap"><button class="abrir" data-agendar="${c.id}">Agendar</button></div>
      </article>`).join('') + `</div>`).join('');
}
/* Botón Agendar: lleva a la agenda con esa categoría abierta */
function irAgendar(catId) {
  R.abiertasAg = new Set([catId]);
  pintarElegir();
  R.irA = catId;
  if (location.hash !== '#agendar') location.hash = 'agendar'; else mostrar();
}
$('#catalogo').addEventListener('click', e => {
  const b = e.target.closest('[data-agendar]'); if (b) irAgendar(b.dataset.agendar);
});
$('#chips').addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return; e.preventDefault();
  const id = a.dataset.cat;
  $$('#chips a').forEach(x => x.classList.toggle('on', x === a));
  $('#cat-' + id).scrollIntoView({ behavior: suave(), block: 'start' });
});

/* ================= Vista 2: agenda ================= */
R.abiertasAg = new Set();
function pintarElegir() {
  $('#elegir').innerHTML = SERVICIOS.map(c => {
    const abierta = R.abiertasAg.has(c.id), n = R.sel.filter(s => OPC[s].cat.id === c.id).length;
    return `<div class="acord">
      <button aria-expanded="${abierta}" aria-controls="o-${c.id}" data-cat="${c.id}">${img(c)}<span><b>${c.nombre}</b><small>${nServ(c.items.length)}</small></span>${n ? `<span class="badge" aria-label="${n} elegidos">${n}</span>` : '<span></span>'}${flecha}</button>
      <div id="o-${c.id}" ${abierta ? '' : 'hidden'}>
        ${c.items.map((it,i) => { const id = c.id+'-'+i, on = R.sel.includes(id);
          return `<button class="opc${on?' on':''}" data-s="${id}" aria-pressed="${on}"><span class="ck">✓</span><span><b>${it.n}</b><small>${it.d}</small><span class="t">aprox. ${tiempo(it)}</span></span></button>`; }).join('')}
      </div></div>`; }).join('');
}
$('#elegir').addEventListener('click', e => {
  const c = e.target.closest('.acord>button');
  if (c) { const id = c.dataset.cat; R.abiertasAg.has(id) ? R.abiertasAg.delete(id) : R.abiertasAg.add(id); pintarElegir(); $(`.acord>button[data-cat="${id}"]`).focus(); return; }
  const o = e.target.closest('.opc');
  if (o) { const id = o.dataset.s; R.sel = R.sel.includes(id) ? R.sel.filter(x => x !== id) : [...R.sel, id];
    pintarElegir(); resumen(); $(`.opc[data-s="${id}"]`).focus(); }
});

/* Días y horas (disponibilidad de ejemplo; se conecta a la agenda real) */
const hoy = new Date(); hoy.setHours(0,0,0,0);
const DIAS = Array.from({ length: DIAS_A_MOSTRAR }, (_,i) => { const d = new Date(hoy); d.setDate(d.getDate() + i); return d; });
const iso = d => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
const semilla = s => { let h = 0; for (const ch of s) h = (h*31 + ch.charCodeAt(0)) >>> 0; return () => (h = (h*1103515245 + 12345) >>> 0) / 4294967296; };
function turnos(d) {
  const h = HORARIO[d.getDay()];
  if (!h) return [];
  const rnd = semilla(iso(d)), out = [];
  for (let m = h[0]; m <= h[1] - 60; m += INTERVALO_MIN) out.push({ m, libre: rnd() > .38 });
  if (iso(d) === iso(new Date())) { const ahora = new Date().getHours()*60 + new Date().getMinutes() + 60; out.forEach(t => { if (t.m < ahora) t.libre = false; }); }
  return out;
}
/* Calendario del mes: solo se pueden elegir los días dentro del rango con espacio */
const MESES = [...new Set(DIAS.map(d => d.getFullYear()*12 + d.getMonth()))];
let mesVisto = 0;
function pintarCal() {
  const clave = MESES[mesVisto], y = Math.floor(clave/12), m = clave % 12;
  const primero = new Date(y, m, 1), total = new Date(y, m+1, 0).getDate();
  const vacios = (primero.getDay() + 6) % 7;   /* la semana empieza el lunes */
  let celdas = '';
  for (let i = 0; i < vacios; i++) celdas += '<span></span>';
  for (let n = 1; n <= total; n++) {
    const d = new Date(y, m, n), f = iso(d), enRango = DIAS.some(x => iso(x) === f);
    const libres = enRango ? turnos(d).filter(t => t.libre).length : 0;
    const estado = !enRango ? 'fuera' : !HORARIO[d.getDay()] ? 'cerrado' : libres ? 'libre' : 'lleno';
    const etiqueta = `${DS[d.getDay()]} ${n} de ${MS[m]}: ${estado === 'libre' ? libres + ' horas libres' : estado === 'fuera' ? 'no disponible' : estado}`;
    celdas += `<button class="cal-dia ${estado}${R.fecha === f ? ' on' : ''}" data-f="${f}" ${estado === 'libre' ? '' : 'disabled'} aria-label="${etiqueta}" aria-pressed="${R.fecha === f}">${n}</button>`;
  }
  $('#dias').innerHTML = `<div class="cal">
    <div class="cal-cab">
      <button class="cal-nav" data-mes="-1" aria-label="Mes anterior" ${mesVisto ? '' : 'disabled'}>‹</button>
      <b>${MS[m].replace(/^./, c => c.toUpperCase())} ${y}</b>
      <button class="cal-nav" data-mes="1" aria-label="Mes siguiente" ${mesVisto < MESES.length - 1 ? '' : 'disabled'}>›</button>
    </div>
    <div class="cal-sem" aria-hidden="true"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span></div>
    <div class="cal-grid">${celdas}</div>
    <div class="cal-ley"><span><i class="pt libre"></i>Con espacio</span><span><i class="pt on"></i>Elegido</span><span><i class="pt no"></i>Sin espacio o cerrado</span></div>
  </div>`;
}
$('#dias').onclick = e => {
  const nav = e.target.closest('.cal-nav');
  if (nav) { mesVisto += +nav.dataset.mes; pintarCal(); return; }
  const b = e.target.closest('.cal-dia'); if (!b || b.disabled) return;
  R.fecha = b.dataset.f; R.hora = null; pintarCal(); pintarHoras(); resumen();
  $(`.cal-dia[data-f="${R.fecha}"]`).focus();
};
pintarCal();
function pintarHoras() {
  if (!R.fecha) return;
  const t = turnos(DIAS.find(x => iso(x) === R.fecha));
  const grupo = (tit, a, b) => { const g = t.filter(x => x.m >= a && x.m < b); return g.length ? `<div class="franja">${tit}</div><div class="horas">${g.map(x => `<button class="hora${R.hora===x.m?' on':''}" data-h="${x.m}" ${x.libre?'':'disabled'}>${h12(x.m)}</button>`).join('')}</div>` : ''; };
  $('#horas').innerHTML = grupo('Mañana', 0, 12*60) + grupo('Tarde', 12*60, 24*60);
}
$('#horas').onclick = e => { const b = e.target.closest('.hora'); if (!b) return; R.hora = +b.dataset.h; pintarHoras(); resumen(); };

/* Datos, resumen y envío */
const prev = ls.get('cliente') || {};
$('#nombre').value = prev.nombre || ''; $('#tel').value = prev.tel || '';
const fechaLarga = f => { const d = DIAS.find(x => iso(x) === f); return DS[d.getDay()].replace(/^./, c => c.toUpperCase()) + ' ' + d.getDate() + ' de ' + MS[d.getMonth()]; };
function quitarServicio(id) {
  R.sel = R.sel.filter(x => x !== id);
  pintarElegir();
  resumen();
}
function resumen() {
  const s = R.sel.map(id => OPC[id]), tSel = s.length ? durRango(s.reduce((a,x) => a + x.min, 0), s.reduce((a,x) => a + hasta(x), 0)) : '';
  $('#elegidos').hidden = !s.length;
  $('#elegidos').innerHTML = s.map(x => `<button type="button" class="quitar" data-q="${x.id}" aria-label="Quitar ${esc(x.n)}">${esc(x.n)}<i aria-hidden="true">×</i></button>`).join('');
  $('#resT').textContent = s.length ? (s.length === 1 ? s[0].n : s.length + ' servicios') : 'Elige un servicio';
  $('#resS').textContent = s.length ? 'aprox. ' + tSel + (R.fecha ? ' · ' + fechaLarga(R.fecha) + (R.hora != null ? ', ' + h12(R.hora) : '') : '') : 'Puedes elegir varios';
  $('#confirmar').disabled = !s.length;
  $('#confirmar').textContent = s.length && R.fecha && R.hora != null ? 'Confirmar' : !R.fecha ? 'Elegir día' : 'Elegir hora';
}
$('#elegidos').onclick = e => { const b = e.target.closest('[data-q]'); if (b) quitarServicio(b.dataset.q); };
const irA = sel => $(sel).closest('.paso').scrollIntoView({ behavior: suave() });
$('#confirmar').onclick = () => {
  if (!R.fecha) return irA('#dias');
  if (R.hora == null) return irA('#horas');
  const nombre = $('#nombre').value.trim(), tel = $('#tel').value.replace(/\D/g,'');
  if (nombre.length < 3 || tel.length < 7) {
    $('#err').textContent = nombre.length < 3 ? 'Escribe tu nombre para apartar el espacio.' : 'Escribe un celular válido para confirmarte.';
    return irA('#form');
  }
  $('#err').textContent = ''; ls.set('cliente', { nombre, tel });
  const s = R.sel.map(id => OPC[id]), tSel = durRango(s.reduce((a,x) => a + x.min, 0), s.reduce((a,x) => a + hasta(x), 0)), notas = $('#notas').value.trim();
  $('#detalle').innerHTML = `<dt>Servicios</dt><dd>${s.map(x => esc(x.cat.nombre) + ': ' + esc(x.n)).join('<br>')}</dd>` +
    `<dt>Fecha</dt><dd>${fechaLarga(R.fecha)}</dd><dt>Hora</dt><dd>${h12(R.hora)}</dd><dt>Tiempo aprox.</dt><dd>${tSel}</dd><dt>A nombre de</dt><dd>${esc(nombre)}</dd>` +
    (notas ? `<dt>Notas</dt><dd>${esc(notas)}</dd>` : '');
  const msg = `Hola MAISTYLIST, quiero agendar:\n${s.map(x => '• ' + x.cat.nombre + ': ' + x.n).join('\n')}\n📅 ${fechaLarga(R.fecha)}, ${h12(R.hora)}\n👤 ${nombre} · ${tel}${notas ? '\n📝 ' + notas : ''}`;
  $('#enviar').href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
  $('#copiar').onclick = async () => { try { await navigator.clipboard.writeText(msg); $('#copiar').textContent = 'Mensaje copiado'; } catch(e) { $('#copiar').textContent = 'No se pudo copiar'; } setTimeout(() => $('#copiar').textContent = 'Copiar mensaje', 2000); };
  $('#capa').classList.add('ver'); $('#enviar').focus();
};
const cerrar = () => { $('#capa').classList.remove('ver'); $('#confirmar').focus(); };
$('#cerrar').onclick = cerrar;
$('#capa').onclick = e => { if (e.target.id === 'capa') cerrar(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#capa').classList.contains('ver')) cerrar(); });
['nombre','tel'].forEach(id => $('#'+id).addEventListener('input', () => $('#err').textContent = ''));


const barra = $('.top'); const alBajar = () => barra.classList.toggle('bajando', scrollY > 10);
addEventListener('scroll', alBajar, { passive:true }); alBajar();
pintarCatalogo(); pintarElegir(); mostrar();
}
