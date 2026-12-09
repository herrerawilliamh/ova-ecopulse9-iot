(function () {
  'use strict';

  var ESTACIONES = [
    { n: 'Sensor', etapa: 'Etapa 1', t: 'El sensor mide el aire',
      x: 'El DHT mide temperatura y humedad. La placa lee el valor y lo dibuja en la pantalla OLED.',
      c: 'OLED\n  Temp: 24.6 °C\n  Hum:  61 %' },
    { n: 'Variable', etapa: 'Etapa 1', t: 'La lectura entra a una variable',
      x: 'Sola, una lectura es solo un número. En el programa vive en una variable.',
      c: 'temperatura = 24.6\nhumedad = 61' },
    { n: 'Diccionario', etapa: 'Etapa 2', t: 'Cada valor recibe un nombre',
      x: 'El diccionario de Python agrupa las lecturas con una clave que dice qué mide cada una.',
      c: 'datos = {\n  "temperature": 24.6,\n  "humidity": 61,\n  "light_pct": 38,\n  "pot_pct": 70\n}' },
    { n: 'JSON', etapa: 'Etapa 2', t: 'El diccionario se vuelve texto',
      x: 'JSON es el diccionario escrito como texto, listo para viajar por la red.',
      c: '{"temperature": 24.6, "humidity": 61, "light_pct": 38, "pot_pct": 70}' },
    { n: 'Tópico MQTT', etapa: 'Etapa 3', t: 'El texto sale hacia un tópico',
      x: 'La placa publica el JSON en un tópico. El token del dispositivo identifica quién publica.',
      c: 'tópico: v1/devices/me/telemetry\nusuario: (token del dispositivo)\nmensaje: el JSON' },
    { n: 'Tablero', etapa: 'Etapa 4', t: 'El tablero muestra el valor',
      x: 'ThingsBoard recibe el mensaje y lo dibuja. Con él puedes decidir si todo va bien.',
      c: 'Temperatura   24.6 °C\nHumedad       61 %\nÚltimo dato   hace unos segundos' }
  ];

  var lista = document.getElementById('estaciones');
  var paquete = document.getElementById('paquete');
  var detalle = document.querySelector('.ruta__detalle');
  var btnAv = document.getElementById('avanzar');
  var actual = 0;
  var botones = [];

  ESTACIONES.forEach(function (e, i) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<span class="ruta__nodo" aria-hidden="true">' + (i + 1) + '</span><span></span>';
    b.lastChild.textContent = e.n;
    b.addEventListener('click', function () { ir(i); });
    li.appendChild(b);
    lista.appendChild(li);
    botones.push(b);
  });

  function ir(i) {
    actual = i;
    botones.forEach(function (b, k) {
      if (k === i) { b.setAttribute('aria-current', 'step'); } else { b.removeAttribute('aria-current'); }
    });
    var e = ESTACIONES[i];
    document.getElementById('d-etapa').textContent = e.etapa;
    document.getElementById('d-titulo').textContent = e.t;
    document.getElementById('d-texto').textContent = e.x;
    document.getElementById('d-codigo').textContent = e.c;
    var y = botones[i].parentNode.offsetTop;
    paquete.style.setProperty('--y', y + 'px');
    detalle.classList.remove('cambia');
    void detalle.offsetWidth;
    detalle.classList.add('cambia');
    btnAv.textContent = i === ESTACIONES.length - 1 ? 'Volver al sensor' : 'Avanzar el dato';
  }
  btnAv.addEventListener('click', function () { ir((actual + 1) % ESTACIONES.length); });
  window.addEventListener('resize', function () { ir(actual); });
  ir(0);

  // Tema claro u oscuro
  var html = document.documentElement;
  var btnTema = document.getElementById('tema');
  function tema(t) {
    html.setAttribute('data-theme', t);
    btnTema.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    btnTema.textContent = t === 'dark' ? 'Claro' : 'Oscuro';
    try { localStorage.setItem('ova-tema', t); } catch (e) {}
  }
  var guardado = null;
  try { guardado = localStorage.getItem('ova-tema'); } catch (e) {}
  tema(guardado || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  btnTema.addEventListener('click', function () { tema(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });

  // Menú en pantallas estrechas
  var menu = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  function abrir(v) {
    nav.classList.toggle('abierto', v);
    menu.setAttribute('aria-expanded', v ? 'true' : 'false');
  }
  menu.addEventListener('click', function () { abrir(!nav.classList.contains('abierto')); });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && nav.classList.contains('abierto')) { abrir(false); menu.focus(); }
  });
  nav.addEventListener('click', function (ev) { if (ev.target.closest('a')) { abrir(false); } });

  // Indicador de dónde está la persona
  var enlaces = {};
  nav.querySelectorAll('a').forEach(function (a) { enlaces[a.getAttribute('href').slice(1)] = a; });
  var visibles = {};
  var obs = new IntersectionObserver(function (items) {
    items.forEach(function (it) { visibles[it.target.id] = it.isIntersecting ? it.boundingClientRect.top : null; });
    var mejor = null;
    Object.keys(visibles).forEach(function (id) {
      if (visibles[id] !== null && (mejor === null || visibles[id] < visibles[mejor])) { mejor = id; }
    });
    if (mejor) {
      Object.keys(enlaces).forEach(function (id) {
        if (id === mejor) { enlaces[id].setAttribute('aria-current', 'true'); } else { enlaces[id].removeAttribute('aria-current'); }
      });
    }
  }, { rootMargin: '-20% 0px -60% 0px' });
  Object.keys(enlaces).forEach(function (id) { var s = document.getElementById(id); if (s) { obs.observe(s); } });
})();
