(function () {
  var C = window.CONFIG, $ = function (s) { return document.querySelector(s); };
  document.documentElement.classList.add('js');

  /* ---- Rellenar textos con config.js ---- */
  document.title = 'Graduación · ' + C.nombre + ' ' + C.apellidos;
  var set = function (id, t) { var e = $('#' + id); if (e) e.textContent = t; };
  set('nombre', C.nombre); set('apellidos', C.apellidos); set('subtitulo', C.subtitulo);
  set('promo', C.promo); set('promo2', C.promo); set('fecha', C.fechaTexto); set('mensaje', C.mensaje);
  set('actoLugar', C.acto.lugar); set('actoHora', C.acto.hora);
  set('fiestaLugar', C.fiesta.lugar); set('fiestaHora', C.fiesta.hora); set('fiestaDir', C.fiesta.direccion);
  set('local', C.fiesta.lugar); set('direccion', C.fiesta.direccion); set('codigo', C.fiesta.codigo || '');
  set('vestimenta', C.vestimenta); set('nota', C.nota);
  set('antes', 'Confirma tu asistencia antes del ' + C.confirmarAntes);
  $('#mapa').href = C.fiesta.mapsUrl;
  if (C.acto.mapsUrl) { var am = $('#actoMapa'); am.href = C.acto.mapsUrl; am.hidden = false; }
  C.programa.forEach(function (p) {
    var li = document.createElement('li');
    li.innerHTML = '<b></b><span></span><em></em>';
    li.children[0].textContent = p.hora; li.children[1].textContent = p.titulo; li.children[2].textContent = p.detalle;
    $('#programa').appendChild(li);
  });
  /* Agregar al calendario (.ics, evento de todo el día) */
  $('#cal').onclick = function () {
    var d = C.fechaISO.slice(0, 10).replace(/-/g, '');
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'DTSTART;VALUE=DATE:' + d, 'SUMMARY:Graduación de ' + C.nombre,
      'LOCATION:' + C.acto.lugar, 'DESCRIPTION:Celebración familiar: ' + C.fiesta.lugar + ' - ' + C.fiesta.direccion + ' ' + C.fiesta.mapsUrl,
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'graduacion.ics'; document.body.appendChild(a); a.click(); a.remove();
  };
  var lista = function (id, arr) {
    var box = $('#' + id); box.innerHTML = '';
    arr.forEach(function (n, i) {
      if (i > 0) { var a = document.createElement('p'); a.className = 'amp'; a.textContent = '&'; box.appendChild(a); }
      var p = document.createElement('p'); p.textContent = n; box.appendChild(p);
    });
  };
  lista('padres', C.padres); lista('padrinos', C.padrinos);
  if (C.padrinosTorta && C.padrinosTorta.length) { $('#tortaBox').hidden = false; lista('torta', C.padrinosTorta); }
  ['f1', 'f2', 'f3'].forEach(function (id, i) { $('#' + id).src = C.fotos[i]; });

  /* ---- Cuenta regresiva ---- */
  var meta = new Date(C.fechaISO).getTime();
  function tick() {
    var s = Math.max(0, Math.floor((meta - Date.now()) / 1000));
    $('#d').textContent = Math.floor(s / 86400);
    $('#h').textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, '0');
    $('#m').textContent = String(Math.floor(s % 3600 / 60)).padStart(2, '0');
    $('#s').textContent = String(s % 60).padStart(2, '0');
  }
  tick(); setInterval(tick, 1000);

  /* ---- Música (si no existe el archivo, el reproductor se oculta) ---- */
  var au = new Audio(C.musica); au.loop = true; au.preload = 'metadata';
  var wave = $('#wave'), bars = [];
  for (var i = 0; i < 44; i++) {
    var b = document.createElement('i'); b.style.height = (14 + Math.abs(Math.sin(i * 1.7) * 30 + Math.cos(i * .6) * 14)) + 'px';
    b.style.animationDelay = (i % 7) * .1 + 's'; wave.appendChild(b); bars.push(b);
  }
  au.addEventListener('loadedmetadata', function () { $('#player').hidden = false; });
  au.addEventListener('timeupdate', function () {
    var p = au.duration ? au.currentTime / au.duration : 0;
    bars.forEach(function (b, i) { b.classList.toggle('on', i / bars.length < p); });
  });
  function ui() { $('#player').classList.toggle('playing', !au.paused); $('#play').textContent = au.paused ? '▶' : '❚❚'; }
  $('#play').onclick = function () { au.paused ? au.play() : au.pause(); };
  au.addEventListener('play', ui); au.addEventListener('pause', ui);
  $('#prev').onclick = function () { au.currentTime = 0; };
  $('#next').onclick = function () { au.currentTime = Math.min(au.duration || 0, au.currentTime + 10); };

  /* ---- Abrir el sobre ---- */
  $('#abrir').onclick = function () {
    $('#env').classList.add('open'); $('#intro').classList.add('opened');
    au.play().catch(function () {});
    setTimeout(function () {
      $('#intro').classList.add('gone'); document.body.classList.remove('lock'); window.scrollTo(0, 0);
      setTimeout(function () { $('#intro').remove(); }, 1000);
    }, 3000);
  };

  /* ---- Confirmar por WhatsApp ---- */
  var dlg = $('#dlg');
  $('#confirmar').onclick = function () { dlg.showModal(); };
  $('#cerrar').onclick = function () { dlg.close(); };
  $('#frm').onsubmit = function (e) {
    e.preventDefault();
    var n = $('#nom').value.trim(), k = $('#num').value, msg;
    msg = k === '0'
      ? 'Hola, soy ' + n + '. Lamentablemente no podré asistir a la graduación de ' + C.nombre + '. ¡Muchas felicidades!'
      : 'Hola, soy ' + n + '. ¡Confirmo mi asistencia a la graduación de ' + C.nombre + '! Asistiremos ' + k + ' persona(s).';
    window.open('https://wa.me/' + (C.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(msg), '_blank');
    dlg.close();
  };

  /* ---- Aparecer al deslizar ---- */
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('v'); io.unobserve(x.target); } }); }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
