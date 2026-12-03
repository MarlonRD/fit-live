'use strict';

/* =========================================================
   Fit Live · beta
   Prototipo: perfil corporal, escáner de comida, macros,
   rutinas de gym y modo claro/oscuro. Datos locales.
   ========================================================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const CLAVE_CUENTAS = 'at.cuentas';
const CLAVE_SESION = 'at.sesion';
const CLAVE_TEMA = 'at.tema';
const claveDatos = (id) => 'at.datos.' + id;

/* ---------- Base de alimentos (valores por 100 g) ---------- */
const COMIDAS = [
  { n: 'Pollo a la plancha', e: '🍗', kcal: 165, p: 31, c: 0, g: 3.6, s: 9 },
  { n: 'Pechuga de pavo', e: '🦃', kcal: 135, p: 29, c: 0, g: 1.6, s: 9 },
  { n: 'Huevo cocido', e: '🥚', kcal: 155, p: 13, c: 1.1, g: 11, s: 8 },
  { n: 'Atún en agua', e: '🐟', kcal: 116, p: 26, c: 0, g: 0.8, s: 10 },
  { n: 'Salmón a la plancha', e: '🍣', kcal: 208, p: 20, c: 0, g: 13, s: 10 },
  { n: 'Carne de res magra', e: '🥩', kcal: 217, p: 26, c: 0, g: 11, s: 7 },
  { n: 'Lentejas cocidas', e: '🫘', kcal: 116, p: 9, c: 20, g: 0.4, s: 10 },
  { n: 'Frijoles cocidos', e: '🫘', kcal: 127, p: 8.7, c: 22.8, g: 0.5, s: 9 },
  { n: 'Arroz blanco cocido', e: '🍚', kcal: 130, p: 2.7, c: 28, g: 0.3, s: 6 },
  { n: 'Arroz integral cocido', e: '🍚', kcal: 123, p: 2.6, c: 23, g: 1, s: 8 },
  { n: 'Pasta cocida', e: '🍝', kcal: 158, p: 5.8, c: 31, g: 0.9, s: 6 },
  { n: 'Pan blanco', e: '🍞', kcal: 265, p: 9, c: 49, g: 3.2, s: 4 },
  { n: 'Pan integral', e: '🍞', kcal: 247, p: 13, c: 41, g: 3.4, s: 7 },
  { n: 'Tortilla de maíz', e: '🌮', kcal: 218, p: 5.7, c: 45, g: 2.9, s: 6 },
  { n: 'Avena cocida', e: '🥣', kcal: 71, p: 2.5, c: 12, g: 1.5, s: 9 },
  { n: 'Papas fritas', e: '🍟', kcal: 312, p: 3.4, c: 41, g: 15, s: 2 },
  { n: 'Plátano', e: '🍌', kcal: 89, p: 1.1, c: 22.8, g: 0.3, s: 8 },
  { n: 'Manzana', e: '🍎', kcal: 52, p: 0.3, c: 13.8, g: 0.2, s: 9 },
  { n: 'Fresas', e: '🍓', kcal: 32, p: 0.7, c: 7.7, g: 0.3, s: 10 },
  { n: 'Naranja', e: '🍊', kcal: 47, p: 0.9, c: 11.8, g: 0.1, s: 9 },
  { n: 'Ensalada mixta', e: '🥗', kcal: 25, p: 1.5, c: 4, g: 0.3, s: 10 },
  { n: 'Brócoli cocido', e: '🥦', kcal: 34, p: 2.8, c: 6.6, g: 0.4, s: 10 },
  { n: 'Tomate', e: '🍅', kcal: 18, p: 0.9, c: 3.9, g: 0.2, s: 9 },
  { n: 'Zanahoria', e: '🥕', kcal: 41, p: 0.9, c: 9.6, g: 0.2, s: 9 },
  { n: 'Aguacate', e: '🥑', kcal: 160, p: 2, c: 8.5, g: 14.7, s: 9 },
  { n: 'Aceite de oliva', e: '🫒', kcal: 884, p: 0, c: 0, g: 100, s: 7 },
  { n: 'Almendras', e: '🌰', kcal: 579, p: 21, c: 22, g: 50, s: 9 },
  { n: 'Yogur griego natural', e: '🥛', kcal: 97, p: 9, c: 3.9, g: 5, s: 9 },
  { n: 'Leche entera', e: '🥛', kcal: 61, p: 3.2, c: 4.8, g: 3.3, s: 7 },
  { n: 'Queso blanco', e: '🧀', kcal: 264, p: 18, c: 4, g: 20, s: 6 },
  { n: 'Pescado blanco', e: '🐠', kcal: 96, p: 20, c: 0, g: 1.2, s: 10 },
  { n: 'Batido de proteína', e: '🥤', kcal: 120, p: 24, c: 3, g: 1.5, s: 8 },
  { n: 'Sopa de verduras', e: '🍲', kcal: 40, p: 1.5, c: 7, g: 1, s: 8 },
  { n: 'Pizza', e: '🍕', kcal: 266, p: 11, c: 33, g: 10, s: 3 },
  { n: 'Hamburguesa', e: '🍔', kcal: 295, p: 17, c: 24, g: 15, s: 3 },
  { n: 'Refresco', e: '🥤', kcal: 42, p: 0, c: 10.6, g: 0, s: 1 },
  { n: 'Chocolate', e: '🍫', kcal: 546, p: 4.9, c: 61, g: 31, s: 3 }
];

/* Color dominante del plato -> alimentos candidatos */
const CANDIDATOS = {
  verde: ['Ensalada mixta', 'Brócoli cocido', 'Aguacate', 'Lentejas cocidas'],
  rojo: ['Tomate', 'Carne de res magra', 'Fresas', 'Salmón a la plancha'],
  naranja: ['Naranja', 'Zanahoria', 'Salmón a la plancha', 'Huevo cocido'],
  amarillo: ['Huevo cocido', 'Plátano', 'Queso blanco', 'Arroz blanco cocido'],
  marron: ['Pollo a la plancha', 'Pan integral', 'Carne de res magra', 'Papas fritas'],
  blanco: ['Arroz blanco cocido', 'Pollo a la plancha', 'Yogur griego natural', 'Pasta cocida'],
  azul: ['Pescado blanco', 'Yogur griego natural', 'Ensalada mixta', 'Arroz blanco cocido']
};

const RUTINAS = [
  { id: 'full', nombre: 'Full body', sub: 'Cuerpo completo · principiante', ejercicios: [
    { n: 'Sentadilla con barra', d: '4 × 8-10', g: 'Pierna' },
    { n: 'Press banca', d: '4 × 8-10', g: 'Pecho' },
    { n: 'Remo con barra', d: '3 × 10', g: 'Espalda' },
    { n: 'Press militar', d: '3 × 10', g: 'Hombro' },
    { n: 'Curl de bíceps', d: '3 × 12', g: 'Bíceps' },
    { n: 'Plancha', d: '3 × 40 s', g: 'Core' }
  ]},
  { id: 'push', nombre: 'Push', sub: 'Pecho · hombro · tríceps', ejercicios: [
    { n: 'Press banca inclinado', d: '4 × 8', g: 'Pecho' },
    { n: 'Press militar mancuernas', d: '4 × 10', g: 'Hombro' },
    { n: 'Aperturas en polea', d: '3 × 12', g: 'Pecho' },
    { n: 'Elevaciones laterales', d: '3 × 15', g: 'Hombro' },
    { n: 'Fondos en paralelas', d: '3 × 10', g: 'Tríceps' },
    { n: 'Extensión tríceps polea', d: '3 × 12', g: 'Tríceps' }
  ]},
  { id: 'pull', nombre: 'Pull', sub: 'Espalda · bíceps', ejercicios: [
    { n: 'Dominadas asistidas', d: '4 × 6-8', g: 'Espalda' },
    { n: 'Remo con mancuerna', d: '4 × 10', g: 'Espalda' },
    { n: 'Jalón al pecho', d: '3 × 12', g: 'Espalda' },
    { n: 'Face pull', d: '3 × 15', g: 'Hombro' },
    { n: 'Curl con barra', d: '3 × 10', g: 'Bíceps' },
    { n: 'Curl martillo', d: '3 × 12', g: 'Bíceps' }
  ]},
  { id: 'pierna', nombre: 'Pierna', sub: 'Cuádriceps · femoral · glúteo', ejercicios: [
    { n: 'Sentadilla', d: '4 × 8', g: 'Cuádriceps' },
    { n: 'Peso muerto rumano', d: '4 × 8', g: 'Femoral' },
    { n: 'Prensa de piernas', d: '3 × 12', g: 'Cuádriceps' },
    { n: 'Curl femoral', d: '3 × 12', g: 'Femoral' },
    { n: 'Elevación de talones', d: '4 × 15', g: 'Pantorrilla' },
    { n: 'Hip thrust', d: '3 × 12', g: 'Glúteo' }
  ]},
  { id: 'cardio', nombre: 'Cardio + core', sub: 'Quema extra y abdomen', ejercicios: [
    { n: 'Cinta inclinada', d: '20 min', g: 'Cardio' },
    { n: 'Crunch en polea', d: '3 × 15', g: 'Core' },
    { n: 'Elevación de piernas', d: '3 × 12', g: 'Core' },
    { n: 'Plancha lateral', d: '3 × 30 s', g: 'Core' }
  ]}
];

const TITULOS = {
  inicio: 'Inicio',
  escanear: 'Escanear comida',
  entrenar: 'Entrenamiento',
  nutricion: 'Nutrición',
  plan: 'Mi plan de comidas',
  asistente: 'Asistente IA',
  deportes: 'Modo deportista',
  perfil: 'Mi perfil'
};

/* ---------- Estado ---------- */
let sesion = null;
let datos = datosVacios();
let authModo = 'entrar';
let resEstado = null;

function datosVacios() {
  return { perfil: null, comidas: [], sesiones: [], rutina: null, hechos: [], plan: null, chat: [], deporte: null };
}

/* ---------- Utilidades ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const numero = (v) => Math.round(Number(v) || 0);
const limitar = (v, min, max) => Math.min(max, Math.max(min, v));
const fechaHoy = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
};
const leerJSON = (clave, porDefecto) => {
  try {
    const v = JSON.parse(localStorage.getItem(clave));
    return v === null ? porDefecto : v;
  } catch (e) { return porDefecto; }
};
const guardarJSON = (clave, valor) => {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* modo privado */ }
};

let toastTimer = null;
function toast(texto) {
  const el = $('#toast');
  el.textContent = texto;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 2400);
}

/* ---------- Tema ---------- */
function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  guardarJSON(CLAVE_TEMA, tema);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', tema === 'oscuro' ? '#080c12' : '#f2f5f9');
  const btn = $('#btnTema');
  if (btn) {
    btn.title = tema === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    btn.setAttribute('aria-label', btn.title);
  }
}

/* ---------- Cuentas ---------- */
function huella(texto) {
  // shortcut: hash no criptográfico, solo para el prototipo beta
  let h = 2166136261;
  const s = 'at-beta::' + texto;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

// Cuentas locales con correo y clave. Compatible con cuentas viejas (usuario).
const cuentas = () => (leerJSON(CLAVE_CUENTAS, []) || []).map((c) => Object.assign({}, c, {
  email: String(c.email || c.usuario || '').toLowerCase()
}));
const guardarCuentas = (lista) => guardarJSON(CLAVE_CUENTAS, lista);

const emailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());

function crearCuenta(nombre, email, pass) {
  const correo = String(email).trim().toLowerCase();
  const lista = cuentas();
  if (!emailValido(correo)) return { error: 'Escribe un correo válido (ej. marlon@correo.com).' };
  if (String(pass).length < 4) return { error: 'La clave necesita al menos 4 caracteres.' };
  if (lista.some((c) => c.email === correo)) return { error: 'Ese correo ya tiene cuenta. Entra con tu clave.' };
  const cuenta = {
    id: 'u' + Date.now().toString(36),
    nombre: (nombre || '').trim() || correo.split('@')[0],
    email: correo,
    pass: huella(pass),
    creado: new Date().toISOString()
  };
  lista.push(cuenta);
  guardarCuentas(lista);
  return { cuenta };
}

function validarCuenta(email, pass) {
  const correo = String(email).trim().toLowerCase();
  const cuenta = cuentas().find((c) => c.email === correo);
  if (!cuenta) return { error: 'No encontramos esa cuenta. Crea una nueva.' };
  if (cuenta.pass !== huella(pass)) return { error: 'Clave incorrecta.' };
  return { cuenta };
}

function iniciarSesion(cuenta) {
  sesion = { id: cuenta.id, nombre: cuenta.nombre, email: cuenta.email, invitado: false };
  guardarJSON(CLAVE_SESION, sesion);
  cargarDatos();
  mostrarApp();
  toast('¡Hola de nuevo, ' + cuenta.nombre + '!');
  if (!datos.perfil) abrirOnboarding();
}

function entrarInvitado() {
  sesion = { id: 'invitado', nombre: 'Invitado', email: 'invitado@local', invitado: true };
  guardarJSON(CLAVE_SESION, sesion);
  cargarDatos();
  mostrarApp();
  toast('Estás en modo invitado: tus datos quedan en este dispositivo.');
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  sesion = null;
  datos = datosVacios();
  pararCamara();
  cerrarMenuUsuario();
  mostrarAuth();
  toast('Sesión cerrada');
}

function cargarDatos() {
  datos = Object.assign(datosVacios(), leerJSON(claveDatos(sesion.id), {}));
  if (!Array.isArray(datos.comidas)) datos.comidas = [];
  if (!Array.isArray(datos.sesiones)) datos.sesiones = [];
  if (!Array.isArray(datos.hechos)) datos.hechos = [];
}

function guardarDatos() {
  if (sesion) guardarJSON(claveDatos(sesion.id), datos);
}

/* ---------- Vistas ---------- */
function mostrarAuth() {
  $('#pantallaAuth').hidden = false;
  $('#app').hidden = true;
  $('#tabbar').hidden = true;
  $('#authError').hidden = true;
  $('#formAuth').reset();
  const campoCorreo = $('#aCorreo');
  if (campoCorreo) campoCorreo.classList.remove('valido', 'invalido');
  setAuthModo('entrar');
  setTimeout(() => { const campo = $('#aCorreo'); if (campo) campo.focus(); }, 60);
}

function mostrarApp() {
  if (!sesion) { mostrarAuth(); return; }
  $('#pantallaAuth').hidden = true;
  $('#app').hidden = false;
  $('#tabbar').hidden = false;
  pintarTodo();
  ir('inicio');
}

function ir(vista) {
  if (!TITULOS[vista]) return;
  $$('.vista').forEach((v) => v.classList.remove('activa'));
  const destino = $('#vista-' + vista);
  if (destino) destino.classList.add('activa');
  $$('.menu-item').forEach((b) => b.classList.toggle('activo', b.dataset.ir === vista));
  $$('.tab').forEach((b) => b.classList.toggle('activo', b.dataset.ir === vista));
  $('#tituloVista').textContent = TITULOS[vista];
  cerrarMenuUsuario();
  if (vista !== 'escanear') pararCamara();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Cálculos ---------- */
function categoriaImc(imc) {
  if (imc < 18.5) return 'Bajo peso';
  if (imc < 25) return 'Peso normal';
  if (imc < 30) return 'Sobrepeso';
  return 'Obesidad';
}

function metricas(perfil) {
  if (!perfil) return null;
  const alturaM = perfil.altura / 100;
  const imc = perfil.peso / (alturaM * alturaM);
  const tmb = 10 * perfil.peso + 6.25 * perfil.altura - 5 * perfil.edad + (perfil.sexo === 'm' ? 5 : -161);
  const tdee = tmb * perfil.actividad;
  const ajuste = perfil.objetivo === 'bajar' ? -400 : perfil.objetivo === 'subir' ? 300 : 0;
  const kcal = Math.max(1200, Math.round((tdee + ajuste) / 10) * 10);
  const prot = Math.round(perfil.peso * (perfil.objetivo === 'bajar' ? 2.2 : perfil.objetivo === 'subir' ? 2 : 1.8));
  const gras = Math.round(Math.max((kcal * 0.25) / 9, perfil.peso * 0.6));
  const carb = Math.max(0, Math.round((kcal - prot * 4 - gras * 9) / 4));
  return { imc, imcCat: categoriaImc(imc), tmb: Math.round(tmb), tdee: Math.round(tdee), kcal, prot, gras, carb };
}

const ETIQUETA_OBJETIVO = { bajar: 'Déficit · bajar grasa', mantener: 'Mantenimiento', subir: 'Superávit · ganar músculo' };

function comidasDeHoy() {
  const h = fechaHoy();
  return datos.comidas.filter((c) => c.fecha === h);
}

function totales(lista) {
  const t = { kcal: 0, prot: 0, carb: 0, gras: 0, saludPeso: 0, gramos: 0 };
  lista.forEach((c) => {
    t.kcal += c.kcal;
    t.prot += c.p;
    t.carb += c.c;
    t.gras += c.g;
    t.saludPeso += (c.s || 5) * c.gramos;
    t.gramos += c.gramos;
  });
  t.salud = t.gramos ? t.saludPeso / t.gramos : 0;
  return t;
}

function etiquetaSalud(s) {
  if (s >= 8.5) return 'Muy saludable: comida densa en nutrientes.';
  if (s >= 6.5) return 'Saludable: buen aporte para tu día.';
  if (s >= 4.5) return 'Moderado: aceptable, cuida la porción.';
  if (s >= 2.5) return 'Poco saludable: procesado o muy calórico.';
  return 'Muy poco saludable: mejor como excepción.';
}

/* ---------- Render general ---------- */
function pintarTodo() {
  pintarCabecera();
  pintarInicio();
  pintarNutricion();
  pintarPerfil();
  pintarEntrenar();
  pintarPlan();
  pintarDeportes();
  pintarChat();
  rellenarSelects();
  pintarTopeManual();
}

function pintarCabecera() {
  const nombre = sesion.nombre || 'atleta';
  $('#saludo').textContent = 'Hola, ' + nombre;
  $('#usuarioNombre').textContent = nombre;
  $('#avatar').textContent = (nombre.trim()[0] || 'A').toUpperCase();
  $('#muNombre').textContent = nombre;
  $('#muSub').textContent = sesion.invitado ? 'Modo invitado · beta' : 'Cuenta beta';
  $('#cuentaNombre').textContent = sesion.email || sesion.nombre;
  $('#btnSalir').textContent = sesion.invitado ? 'Salir del modo invitado' : 'Cerrar sesión';
  $('#btnSalir2').textContent = sesion.invitado ? 'Salir del modo invitado' : 'Cerrar sesión';
}

function pintarInicio() {
  const p = datos.perfil;
  const m = metricas(p);
  const t = totales(comidasDeHoy());

  $('#avisoPerfil').hidden = !!p;

  $('#statPeso').textContent = p ? p.peso : '—';
  $('#statPesoPie').textContent = p ? ETIQUETA_OBJETIVO[p.objetivo] : 'Sin datos';
  $('#statAltura').textContent = p ? p.altura : '—';
  $('#statAlturaPie').textContent = p ? (p.edad + ' años · ' + (p.sexo === 'm' ? 'hombre' : 'mujer')) : 'Sin datos';
  $('#statImc').textContent = p ? m.imc.toFixed(1) : '—';
  $('#statImcPie').textContent = p ? m.imcCat : 'Sin datos';
  $('#statTdee').textContent = p ? m.tdee : '—';
  $('#statTdeePie').textContent = p ? 'Gasto estimado' : 'Sin datos';
  $('#chipObjetivo').textContent = p ? ETIQUETA_OBJETIVO[p.objetivo] : 'Configura tu perfil';

  const meta = m ? m.kcal : 0;
  $('#kcalHoy').textContent = numero(t.kcal);
  $('#kcalMeta').textContent = m ? numero(meta) : 0;
  $('#gProt').textContent = numero(t.prot) + ' g';
  $('#gCarb').textContent = numero(t.carb) + ' g';
  $('#gGras').textContent = numero(t.gras) + ' g';

  const restante = meta - t.kcal;
  $('#kcalRest').textContent = m
    ? (restante >= 0 ? numero(restante) + ' kcal' : 'Te pasaste ' + numero(-restante) + ' kcal')
    : '— kcal';

  const pct = meta ? limitar((t.kcal / meta) * 100, 0, 100) : 0;
  $('#anillo').style.setProperty('--p', pct.toFixed(1));

  const filaMacro = (clave, objetivo) => {
    const pctM = objetivo ? limitar((t[clave] / objetivo) * 100, 0, 100) : 0;
    return { pctM, texto: numero(t[clave]) + '/' + numero(objetivo) + ' g' };
  };
  const mp = filaMacro('prot', m ? m.prot : 0);
  const mc = filaMacro('carb', m ? m.carb : 0);
  const mg = filaMacro('gras', m ? m.gras : 0);
  $('#txtProt').textContent = mp.texto; $('#barProt').style.width = mp.pctM + '%';
  $('#txtCarb').textContent = mc.texto; $('#barCarb').style.width = mc.pctM + '%';
  $('#txtGras').textContent = mg.texto; $('#barGras').style.width = mg.pctM + '%';

  const ultimos = datos.comidas.slice().sort((a, b) => (b.hora || 0) - (a.hora || 0)).slice(0, 4);
  pintarListaComidas($('#ultimosEscaneos'), ultimos, 'Todavía no has escaneado nada. Prueba el escáner 📷');
}

function pintarListaComidas(contenedor, lista, vacio) {
  if (!lista.length) {
    contenedor.innerHTML = '<li class="vacio">' + esc(vacio) + '</li>';
    return;
  }
  contenedor.innerHTML = lista.map((c) => (
    '<li>' +
      '<span class="comida-ico">' + esc(c.e || '🍽️') + '</span>' +
      '<span><span class="comida-nombre">' + esc(c.n) + '</span>' +
        '<span class="comida-det">' + numero(c.gramos) + ' g · P ' + numero(c.p) + ' · C ' + numero(c.c) + ' · G ' + numero(c.g) +
        ' · <b>' + numero(c.s || 0) + '/10</b></span></span>' +
      '<span class="comida-kcal">' + numero(c.kcal) + '<small>kcal</small></span>' +
      '<button class="btn-borrar" data-borrar="' + esc(c.id) + '" aria-label="Borrar ' + esc(c.n) + '" title="Borrar">✕</button>' +
    '</li>'
  )).join('');
}

function pintarNutricion() {
  const p = datos.perfil;
  const m = metricas(p);
  const hoy = comidasDeHoy();
  const t = totales(hoy);

  $('#nutKcal').textContent = numero(t.kcal);
  $('#nutKcalMeta').textContent = m ? '/ ' + numero(m.kcal) : '';
  $('#nutProt').textContent = numero(t.prot) + ' g';
  $('#nutCarb').textContent = numero(t.carb) + ' g';
  $('#nutGras').textContent = numero(t.gras) + ' g';
  $('#chipComidas').textContent = hoy.length + (hoy.length === 1 ? ' comida' : ' comidas');

  const s = t.salud;
  $('#nutSalud').textContent = hoy.length ? s.toFixed(1) : '0';
  $('#nutSaludBar').style.width = (hoy.length ? s * 10 : 0) + '%';
  $('#nutSaludTxt').textContent = hoy.length
    ? etiquetaSalud(s)
    : 'Añade comidas para ver la puntuación de tu día.';

  pintarListaComidas($('#listaHoy'), hoy.slice().sort((a, b) => (b.hora || 0) - (a.hora || 0)), 'Aún no has añadido comidas hoy.');
}

function pintarPerfil() {
  const p = datos.perfil;
  if (p) {
    $('#fNombre').value = p.nombre || '';
    $('#fEdad').value = p.edad;
    $('#fSexo').value = p.sexo;
    $('#fPeso').value = p.peso;
    $('#fAltura').value = p.altura;
    $('#fActividad').value = String(p.actividad);
    $('#fObjetivo').value = p.objetivo;
  }

  const plan = $('#planPerfil');
  const m = metricas(p);
  if (!m) {
    plan.innerHTML = '<p class="suave">Completa tus datos para ver tu plan de calorías y macros.</p>';
    return;
  }
  plan.innerHTML = [
    ['IMC', m.imc.toFixed(1) + ' · ' + m.imcCat],
    ['Metabolismo basal', numero(m.tmb) + ' kcal'],
    ['Gasto diario', numero(m.tdee) + ' kcal'],
    ['Objetivo', ETIQUETA_OBJETIVO[p.objetivo]],
    ['Proteína', numero(m.prot) + ' g'],
    ['Carbohidratos', numero(m.carb) + ' g'],
    ['Grasas', numero(m.gras) + ' g']
  ].map((f) => '<div class="plan-fila"><span>' + f[0] + '</span><b>' + f[1] + '</b></div>').join('') +
    '<div class="plan-fila destacada"><span>Calorías objetivo</span><b>' + numero(m.kcal) + ' kcal</b></div>';
}

function pintarEntrenar() {
  const cont = $('#listaRutinas');
  const deporte = datos.rutina && String(datos.rutina).indexOf('dep-') === 0 ? buscarRutina(datos.rutina) : null;
  const chips = RUTINAS.map((r) => (
    '<button class="chip' + (datos.rutina === r.id ? ' activo' : '') + '" data-rutina="' + r.id + '">' +
      esc(r.nombre) + ' · ' + esc(r.sub.split('·')[0].trim()) +
    '</button>'
  ));
  if (deporte) {
    chips.unshift('<button class="chip activo" data-rutina="' + deporte.id + '">' + esc(deporte.nombre) + ' · deporte</button>');
  }
  cont.innerHTML = chips.join('');

  const rutina = buscarRutina(datos.rutina);
  const tarjeta = $('#tarjetaSesion');
  if (!rutina) { tarjeta.hidden = true; return; }
  tarjeta.hidden = false;
  $('#sesionTitulo').textContent = rutina.nombre;
  $('#sesionSub').textContent = rutina.sub + ' · ' + datos.hechos.length + ' de ' + rutina.ejercicios.length + ' ejercicios';

  $('#listaEjercicios').innerHTML = rutina.ejercicios.map((e, i) => (
    '<li data-ejercicio="' + i + '" class="' + (datos.hechos.includes(i) ? 'hecho' : '') + '">' +
      '<span class="ej-check">✓</span>' +
      '<span><span class="ej-nombre">' + esc(e.n) + '</span><br><span class="ej-det">' + esc(e.d) + '</span></span>' +
      '<span class="ej-grupo">' + esc(e.g) + '</span>' +
    '</li>'
  )).join('');

  $('#barSesion').style.width = ((datos.hechos.length / rutina.ejercicios.length) * 100) + '%';
  const total = datos.sesiones.length;
  $('#historialTexto').textContent = total
    ? 'Has completado ' + total + (total === 1 ? ' sesión' : ' sesiones') + '. La última: ' + datos.sesiones[total - 1].nombre + '.'
    : 'Aún no has completado sesiones.';
}

/* ---------- Selects ---------- */
function rellenarSelects() {
  const opciones = COMIDAS
    .slice()
    .sort((a, b) => a.n.localeCompare(b.n, 'es'))
    .map((c) => '<option value="' + esc(c.n) + '">' + esc(c.e + ' ' + c.n) + '</option>')
    .join('');
  const res = $('#resAlimento');
  const man = $('#manualAlimento');
  if (res && !res.options.length) res.innerHTML = opciones;
  if (man && !man.options.length) man.innerHTML = opciones;
}

function pintarTopeManual() {
  const sel = $('#manualAlimento');
  const slider = $('#manualGramos');
  if (!sel || !slider) return;
  const base = buscarComida(sel.value);
  aplicarTopeSlider(base, slider, $('#manualTope'));
  const txt = $('#manualGramosTxt');
  if (txt) txt.textContent = slider.value + ' g';
  const topeDia = $('#topeDiaTxt');
  if (topeDia) {
    const m = metricas(datos.perfil);
    const t = totales(comidasDeHoy());
    topeDia.textContent = m
      ? 'Tope del día: ' + numero(Math.round(m.kcal * TOPE_DIARIO)) + ' kcal · llevas ' + numero(t.kcal) + '.'
      : 'Configura tu perfil para activar el tope diario.';
  }
}

const buscarComida = (nombre) => COMIDAS.find((c) => c.n === nombre) || COMIDAS[0];

/* ---------- Registro de comidas ---------- */
const TOPE_DIARIO = 1.5; // el día no puede pasar del 150 % de tus calorías objetivo

// Máximo de gramos permitido por alimento (los muy calóricos, menos).
function maxGramos(base) {
  if (base.kcal >= 450) return 100;
  if (base.kcal >= 250) return 300;
  if (base.kcal >= 120) return 400;
  return 500;
}

function aplicarTopeSlider(base, slider, etiqueta) {
  const tope = maxGramos(base);
  slider.max = String(tope);
  if (!slider.value || Number(slider.value) > tope) slider.value = String(tope);
  if (etiqueta) etiqueta.textContent = 'máx. ' + tope + ' g';
  return tope;
}

function comidaDesde(nombre, gramos) {
  const base = buscarComida(nombre);
  const gramosOk = limitar(Math.round(Number(gramos) / 5) * 5, 10, maxGramos(base));
  const f = gramosOk / 100;
  return {
    id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    fecha: fechaHoy(),
    hora: Date.now(),
    n: base.n,
    e: base.e,
    gramos: gramosOk,
    kcal: Math.round(base.kcal * f),
    p: Math.round(base.p * f * 10) / 10,
    c: Math.round(base.c * f * 10) / 10,
    g: Math.round(base.g * f * 10) / 10,
    s: base.s
  };
}

function superaTopeDiario(comida) {
  const m = metricas(datos.perfil);
  if (!m || !comida) return false;
  const t = totales(comidasDeHoy());
  return t.kcal + comida.kcal > Math.round(m.kcal * TOPE_DIARIO);
}

function agregarComida(comida) {
  if (!comida) return false;
  if (superaTopeDiario(comida)) {
    const m = metricas(datos.perfil);
    toast('Tope del día alcanzado (' + numero(Math.round(m.kcal * TOPE_DIARIO)) + ' kcal). No se añadió.');
    return false;
  }
  datos.comidas.push(comida);
  guardarDatos();
  pintarTodo();
  return true;
}

function borrarComida(id) {
  datos.comidas = datos.comidas.filter((c) => c.id !== id);
  guardarDatos();
  pintarTodo();
  toast('Comida eliminada');
}

/* ---------- Escáner ---------- */
let streamCamara = null;

function avisoCamara(texto) {
  const el = $('#avisoCamara');
  el.textContent = texto;
  el.hidden = false;
}

function pararCamara() {
  if (streamCamara) {
    streamCamara.getTracks().forEach((t) => t.stop());
    streamCamara = null;
  }
  const v = $('#video');
  if (v) { v.srcObject = null; v.hidden = true; }
  const b = $('#btnAbrir');
  if (b) b.hidden = false;
  const f = $('#btnFoto');
  if (f) f.hidden = true;
  const c = $('#btnCerrarCam');
  if (c) c.hidden = true;
}

async function abrirCamara() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    avisoCamara('La cámara en vivo necesita HTTPS o localhost. Usa "Subir foto": abre la cámara del teléfono y analizamos la foto igual.');
    return;
  }
  try {
    streamCamara = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false
    });
    const v = $('#video');
    v.srcObject = streamCamara;
    v.hidden = false;
    await v.play();
    $('#escenarioVacio').hidden = true;
    $('#foto').hidden = true;
    $('#btnAbrir').hidden = true;
    $('#btnFoto').hidden = false;
    $('#btnCerrarCam').hidden = false;
    $('#tarjetaResultado').hidden = true;
    $('#avisoCamara').hidden = true;
  } catch (e) {
    avisoCamara('No pudimos abrir la cámara (' + (e.name || 'error') + '). Revisa el permiso del navegador o usa "Subir foto".');
  }
}

function tomarFoto() {
  const v = $('#video');
  if (!streamCamara || !v.videoWidth) { toast('La cámara aún no está lista'); return; }
  const c = document.createElement('canvas');
  c.width = v.videoWidth;
  c.height = v.videoHeight;
  c.getContext('2d').drawImage(v, 0, 0);
  procesarFotograma(c);
}

function procesarFotograma(canvas) {
  const img = $('#foto');
  try {
    img.src = canvas.toDataURL('image/jpeg', 0.82);
  } catch (e) { /* sin dataURL: seguimos igual */ }
  img.hidden = false;
  $('#video').hidden = true;
  $('#escenarioVacio').hidden = true;
  $('#tarjetaResultado').hidden = true;
  $('#lineaEscaneo').hidden = false;
  pararCamara();

  setTimeout(() => {
    const r = analizarPlato(canvas);
    $('#lineaEscaneo').hidden = true;
    mostrarResultado(r);
  }, 850);
}

/* Heurística beta: color dominante + cobertura del plato */
function analizarPlato(canvas) {
  const lado = 96;
  const c = document.createElement('canvas');
  c.width = lado;
  c.height = lado;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const w = canvas.width;
  const h = canvas.height;
  const recorte = 0.7;
  const sw = Math.max(1, Math.floor(w * recorte));
  const sh = Math.max(1, Math.floor(h * recorte));
  ctx.drawImage(canvas, Math.floor((w - sw) / 2), Math.floor((h - sh) / 2), sw, sh, 0, 0, lado, lado);

  let datosPix;
  try { datosPix = ctx.getImageData(0, 0, lado, lado).data; }
  catch (e) { return { dominante: 'blanco', confianza: 50, candidatos: CANDIDATOS.blanco, gramos: 180 }; }

  const cuenta = { verde: 0, rojo: 0, naranja: 0, amarillo: 0, marron: 0, blanco: 0, azul: 0 };
  let total = 0;

  for (let i = 0; i < datosPix.length; i += 4) {
    const r = datosPix[i] / 255;
    const g = datosPix[i + 1] / 255;
    const b = datosPix[i + 2] / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    const s = max === 0 ? 0 : d / max;
    total++;
    if (max < 0.16) continue; // sombras

    let hh = 0;
    if (d > 0) {
      if (max === r) hh = 60 * (((g - b) / d) % 6);
      else if (max === g) hh = 60 * ((b - r) / d + 2);
      else hh = 60 * ((r - g) / d + 4);
    }
    if (hh < 0) hh += 360;

    if (s < 0.16) {
      if (max > 0.62) cuenta.blanco++;
      else cuenta.marron++;
      continue;
    }
    if (hh < 16 || hh >= 345) cuenta.rojo++;
    else if (hh < 42) cuenta[max < 0.55 ? 'marron' : 'naranja']++;
    else if (hh < 68) cuenta.amarillo++;
    else if (hh < 165) cuenta.verde++;
    else if (hh < 255) cuenta.azul++;
    else cuenta.rojo++;
  }

  const orden = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a]);
  const dominante = orden[0];
  const proporcion = total ? cuenta[dominante] / total : 0;
  const blancoProp = total ? cuenta.blanco / total : 0;

  const confianza = Math.round(limitar(proporcion * 190, 36, 95));
  // Un plato blanco puede ser arroz o el propio plato: se compensa con una base.
  const gramos = Math.round(limitar(300 * (0.5 + 0.5 * (1 - blancoProp)), 120, 380) / 10) * 10;

  return {
    dominante: dominante,
    confianza: confianza,
    candidatos: CANDIDATOS[dominante] || CANDIDATOS.blanco,
    gramos: gramos
  };
}

function mostrarResultado(r) {
  const select = $('#resAlimento');
  rellenarSelects();
  const primero = r.candidatos[0];
  select.value = primero;
  $('#resGramos').value = limitar(r.gramos, 30, 500);
  $('#chipConfianza').textContent = 'Confianza ' + r.confianza + '%';
  $('#resSugerencias').innerHTML = r.candidatos.map((n) => {
    const comida = buscarComida(n);
    return '<button class="chip" data-sug="' + esc(n) + '">' + esc(comida.e + ' ' + n) + '</button>';
  }).join('');
  $('#tarjetaResultado').hidden = false;
  pintarResultado();
}

function pintarResultado() {
  const nombre = $('#resAlimento').value;
  const base = buscarComida(nombre);
  const tope = aplicarTopeSlider(base, $('#resGramos'), $('#resTope'));
  const gramos = limitar(Number($('#resGramos').value) || 100, 10, tope);
  const f = gramos / 100;
  resEstado = { nombre: base.n, gramos: gramos };

  $('#resKcal').textContent = numero(base.kcal * f);
  $('#resPorcion').textContent = numero(gramos) + ' g de ' + base.n;
  $('#resGramosTxt').textContent = numero(gramos) + ' g';
  $('#resProt').textContent = (Math.round(base.p * f * 10) / 10) + ' g';
  $('#resCarb').textContent = (Math.round(base.c * f * 10) / 10) + ' g';
  $('#resGras').textContent = (Math.round(base.g * f * 10) / 10) + ' g';
  $('#resSalud').textContent = base.s;
  $('#resSaludBar').style.width = base.s * 10 + '%';
  $('#resSaludTxt').textContent = etiquetaSalud(base.s);
}

function leerArchivo(file) {
  const img = new Image();
  img.onload = () => {
    const max = 1000;
    const escala = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.round(img.width * escala);
    c.height = Math.round(img.height * escala);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    procesarFotograma(c);
    URL.revokeObjectURL(img.src);
  };
  img.onerror = () => toast('No pudimos leer esa imagen');
  img.src = URL.createObjectURL(file);
}

/* ---------- Entrenamiento ---------- */
let tempInterval = null;

function empezarDescanso(segundos) {
  clearInterval(tempInterval);
  let resto = segundos;
  const caja = $('#temporizador');
  const txt = $('#tempTxt');
  caja.hidden = false;
  txt.textContent = resto;
  tempInterval = setInterval(() => {
    resto--;
    if (resto <= 0) {
      clearInterval(tempInterval);
      caja.hidden = true;
      toast('¡Descanso terminado! A la siguiente serie 💪');
      return;
    }
    txt.textContent = resto;
  }, 1000);
}

function alternarEjercicio(indice) {
  const rutina = buscarRutina(datos.rutina);
  if (!rutina) return;
  if (datos.hechos.includes(indice)) {
    datos.hechos = datos.hechos.filter((i) => i !== indice);
  } else {
    datos.hechos.push(indice);
    empezarDescanso(60);
  }
  guardarDatos();
  pintarEntrenar();
}

function terminarSesion() {
  const rutina = buscarRutina(datos.rutina);
  if (!rutina) return;
  if (!datos.hechos.length) { toast('Marca al menos un ejercicio para guardar la sesión'); return; }
  datos.sesiones.push({
    fecha: fechaHoy(),
    nombre: rutina.nombre,
    hechos: datos.hechos.length,
    total: rutina.ejercicios.length
  });
  datos.hechos = [];
  guardarDatos();
  clearInterval(tempInterval);
  $('#temporizador').hidden = true;
  pintarEntrenar();
  toast('Sesión guardada · ' + rutina.nombre + ' 💪');
}

/* ---------- Menú de usuario ---------- */
function abrirMenuUsuario() {
  $('#menuUsuario').hidden = false;
  $('#btnUsuario').setAttribute('aria-expanded', 'true');
}
function cerrarMenuUsuario() {
  const m = $('#menuUsuario');
  if (m && !m.hidden) {
    m.hidden = true;
    $('#btnUsuario').setAttribute('aria-expanded', 'false');
  }
}

/* ---------- Autenticación UI ---------- */
function setAuthModo(modo) {
  authModo = modo;
  $$('.auth-tab').forEach((tab) => {
    const activo = tab.dataset.auth === modo;
    tab.classList.toggle('activo', activo);
    tab.setAttribute('aria-selected', String(activo));
  });
  $('#campoNombre').hidden = modo !== 'crear';
  $('#btnAuth').textContent = modo === 'crear' ? 'Crear cuenta y entrar' : 'Entrar';
  $('#aPass').setAttribute('autocomplete', modo === 'crear' ? 'new-password' : 'current-password');
  $('#authError').hidden = true;
}

function mostrarErrorAuth(texto) {
  const el = $('#authError');
  el.textContent = texto;
  el.hidden = false;
}

function enviarAuth(e) {
  e.preventDefault();
  const correo = $('#aCorreo').value.trim().toLowerCase();
  const pass = $('#aPass').value;
  const nombre = $('#aNombre').value.trim();

  if (!emailValido(correo)) { mostrarErrorAuth('Escribe un correo válido, por ejemplo: marlon@correo.com'); return; }
  if (pass.length < 4) { mostrarErrorAuth('La clave necesita al menos 4 caracteres.'); return; }

  if (authModo === 'crear') {
    const r = crearCuenta(nombre, correo, pass);
    if (r.error) { mostrarErrorAuth(r.error); return; }
    iniciarSesion(r.cuenta);
  } else {
    const r = validarCuenta(correo, pass);
    if (r.error) { mostrarErrorAuth(r.error); return; }
    iniciarSesion(r.cuenta);
  }
}

/* =========================================================
   ONBOARDING (peso, estatura, objetivo y déficit)
   ========================================================= */
let onbPaso = 1;
let onbObjetivo = 'mantener';

function abrirOnboarding() {
  const p = datos.perfil;
  onbPaso = 1;
  onbObjetivo = p ? p.objetivo : 'mantener';
  $('#onbPeso').value = p ? p.peso : '';
  $('#onbAltura').value = p ? p.altura : '';
  $('#onbEdad').value = p ? p.edad : '';
  $('#onbSexo').value = p ? p.sexo : 'm';
  marcarObjetivo();
  pintarPasoOnb();
  $('#pantallaOnboarding').hidden = false;
  $('#app').hidden = true;
  $('#tabbar').hidden = true;
  window.scrollTo(0, 0);
}

function marcarObjetivo() {
  $$('.opcion').forEach((o) => o.classList.toggle('activo', o.dataset.objetivo === onbObjetivo));
  const notas = {
    bajar: 'Déficit: unas 400 kcal menos que tu gasto diario para bajar grasa.',
    mantener: 'Mantenimiento: comes lo que gastas, para mantener o recomponer.',
    subir: 'Aumento: unas 300 kcal extra al día para ganar músculo.'
  };
  $('#onbNota').textContent = notas[onbObjetivo];
}

function pintarPasoOnb() {
  $$('.onb-paso').forEach((el) => el.classList.toggle('activo', Number(el.dataset.paso) === onbPaso));
  $('#onbBarra').style.width = (onbPaso / 3) * 100 + '%';
  $('#onbAtras').hidden = onbPaso === 1;
  $('#onbSiguiente').textContent = onbPaso === 3 ? 'Generar mi plan (10 s)' : 'Continuar';
  const titulos = ['Cuéntame de ti', 'Tu objetivo', 'Todo listo'];
  const subs = [
    'Con tu peso, estatura y objetivo calculamos tus calorías del día.',
    'Elige tu objetivo de alimentación: déficit calórico, mantener o aumento.',
    'Revisa el resumen. Al continuar generamos tu plan en 10 segundos.'
  ];
  $('#onbTitulo').textContent = titulos[onbPaso - 1];
  $('#onbSub').textContent = subs[onbPaso - 1];
  if (onbPaso === 3) pintarResumenOnb();
}

function leerOnb() {
  return {
    peso: Number($('#onbPeso').value),
    altura: Number($('#onbAltura').value),
    edad: Number($('#onbEdad').value),
    sexo: $('#onbSexo').value
  };
}

function validarPaso1() {
  const d = leerOnb();
  if (!(d.peso >= 30 && d.peso <= 300)) { toast('Revisa tu peso (30 a 300 kg)'); $('#onbPeso').focus(); return false; }
  if (!(d.altura >= 120 && d.altura <= 230)) { toast('Revisa tu estatura (120 a 230 cm)'); $('#onbAltura').focus(); return false; }
  if (!(d.edad >= 10 && d.edad <= 100)) { toast('Revisa tu edad (10 a 100)'); $('#onbEdad').focus(); return false; }
  return true;
}

function pintarResumenOnb() {
  const d = leerOnb();
  const perfil = {
    nombre: sesion ? sesion.nombre : '',
    edad: d.edad || 25,
    sexo: d.sexo || 'm',
    peso: d.peso || 75,
    altura: d.altura || 175,
    actividad: 1.55,
    objetivo: onbObjetivo
  };
  const m = metricas(perfil);
  $('#onbResumen').innerHTML = [
    ['Peso', d.peso + ' kg'],
    ['Estatura', d.altura + ' cm'],
    ['IMC', m.imc.toFixed(1) + ' · ' + m.imcCat],
    ['Objetivo', ETIQUETA_OBJETIVO[onbObjetivo]],
    ['Proteína', m.prot + ' g'],
    ['Carbohidratos', m.carb + ' g'],
    ['Grasas', m.gras + ' g']
  ].map((f) => '<div class="plan-fila"><span>' + f[0] + '</span><b>' + f[1] + '</b></div>').join('') +
    '<div class="plan-fila destacada"><span>Calorías al día</span><b>' + numero(m.kcal) + ' kcal</b></div>';
}

function siguienteOnb() {
  if (onbPaso === 1) {
    if (!validarPaso1()) return;
    onbPaso = 2;
    pintarPasoOnb();
    return;
  }
  if (onbPaso === 2) {
    onbPaso = 3;
    pintarPasoOnb();
    return;
  }
  finalizarOnboarding();
}

function finalizarOnboarding() {
  const d = leerOnb();
  if (!validarPaso1()) { onbPaso = 1; pintarPasoOnb(); return; }
  datos.perfil = {
    nombre: (datos.perfil && datos.perfil.nombre) || (sesion ? sesion.nombre : '') || '',
    edad: d.edad,
    sexo: d.sexo,
    peso: d.peso,
    altura: d.altura,
    actividad: (datos.perfil && datos.perfil.actividad) || 1.55,
    objetivo: onbObjetivo
  };
  guardarDatos();
  generarPlanConEspera(function () {
    datos.plan = generarPlan(datos.perfil);
    guardarDatos();
    $('#pantallaOnboarding').hidden = true;
    mostrarApp();
    ir('plan');
    toast('Plan listo: ' + numero(datos.plan.kcal) + ' kcal en ' + datos.plan.comidas.length + ' comidas');
  });
}

/* =========================================================
   GENERADOR DE PLAN ALIMENTICIO (10 segundos)
   ========================================================= */
const PLANTILLAS = {
  bajar: [
    { nombre: 'Desayuno', pct: 0.25, items: [['Huevo cocido', 150], ['Avena cocida', 200], ['Fresas', 120]] },
    { nombre: 'Almuerzo', pct: 0.35, items: [['Pollo a la plancha', 180], ['Arroz integral cocido', 150], ['Ensalada mixta', 150]] },
    { nombre: 'Merienda', pct: 0.10, items: [['Yogur griego natural', 150], ['Almendras', 20]] },
    { nombre: 'Cena', pct: 0.30, items: [['Pescado blanco', 180], ['Brócoli cocido', 150], ['Aguacate', 50]] }
  ],
  mantener: [
    { nombre: 'Desayuno', pct: 0.25, items: [['Huevo cocido', 150], ['Pan integral', 80], ['Plátano', 120]] },
    { nombre: 'Almuerzo', pct: 0.35, items: [['Carne de res magra', 160], ['Arroz blanco cocido', 200], ['Ensalada mixta', 150]] },
    { nombre: 'Merienda', pct: 0.10, items: [['Batido de proteína', 250], ['Manzana', 150]] },
    { nombre: 'Cena', pct: 0.30, items: [['Pollo a la plancha', 170], ['Pasta cocida', 180], ['Tomate', 100]] }
  ],
  subir: [
    { nombre: 'Desayuno', pct: 0.25, items: [['Avena cocida', 300], ['Plátano', 150], ['Leche entera', 200]] },
    { nombre: 'Almuerzo', pct: 0.35, items: [['Pollo a la plancha', 200], ['Arroz blanco cocido', 250], ['Aguacate', 60]] },
    { nombre: 'Merienda', pct: 0.10, items: [['Batido de proteína', 300], ['Almendras', 30]] },
    { nombre: 'Cena', pct: 0.30, items: [['Salmón a la plancha', 180], ['Pasta cocida', 220], ['Brócoli cocido', 150]] }
  ]
};

// Cambios para que cada plan generado no sea idéntico.
const CAMBIOS = {
  'Pollo a la plancha': ['Pechuga de pavo', 'Pescado blanco', 'Carne de res magra'],
  'Pescado blanco': ['Salmón a la plancha', 'Atún en agua', 'Pollo a la plancha'],
  'Carne de res magra': ['Pollo a la plancha', 'Pechuga de pavo'],
  'Arroz integral cocido': ['Arroz blanco cocido', 'Pasta cocida'],
  'Arroz blanco cocido': ['Arroz integral cocido', 'Pasta cocida', 'Tortilla de maíz'],
  'Pasta cocida': ['Arroz blanco cocido', 'Arroz integral cocido'],
  'Avena cocida': ['Pan integral', 'Tortilla de maíz'],
  'Ensalada mixta': ['Brócoli cocido', 'Tomate', 'Zanahoria'],
  'Fresas': ['Manzana', 'Naranja', 'Plátano'],
  'Manzana': ['Fresas', 'Naranja'],
  'Yogur griego natural': ['Leche entera', 'Batido de proteína'],
  'Plátano': ['Manzana', 'Naranja', 'Fresas']
};

function generarPlan(perfil) {
  const m = metricas(perfil) || metricas({ peso: 75, altura: 175, edad: 25, sexo: 'm', actividad: 1.55, objetivo: 'mantener' });
  const plantilla = PLANTILLAS[perfil.objetivo] || PLANTILLAS.mantener;

  const comidas = plantilla.map(function (comida) {
    const objetivo = m.kcal * comida.pct;
    const items = comida.items.map(function (par) {
      let nombre = par[0];
      const alternativas = CAMBIOS[nombre];
      if (alternativas && Math.random() < 0.3) nombre = alternativas[Math.floor(Math.random() * alternativas.length)];
      return { base: buscarComida(nombre), gramos: par[1] };
    });
    const kcalCrudo = items.reduce((s, it) => s + (it.base.kcal * it.gramos) / 100, 0);
    const factor = kcalCrudo ? limitar(objetivo / kcalCrudo, 0.6, 1.8) : 1;
    const finales = items.map(function (it) {
      const gramos = limitar(Math.max(10, Math.round((it.gramos * factor) / 5) * 5), 10, maxGramos(it.base));
      const f = gramos / 100;
      return {
        n: it.base.n,
        e: it.base.e,
        gramos: gramos,
        kcal: Math.round(it.base.kcal * f),
        p: Math.round(it.base.p * f * 10) / 10,
        c: Math.round(it.base.c * f * 10) / 10,
        g: Math.round(it.base.g * f * 10) / 10,
        s: it.base.s
      };
    });
    return {
      nombre: comida.nombre,
      items: finales,
      kcal: finales.reduce((s, i) => s + i.kcal, 0)
    };
  });

  const planos = comidas.reduce((acc, c) => acc.concat(c.items), []);
  const t = totales(planos);
  return {
    creado: Date.now(),
    fecha: fechaHoy(),
    objetivo: perfil.objetivo,
    kcalObjetivo: m.kcal,
    kcal: Math.round(t.kcal),
    prot: Math.round(t.prot),
    carb: Math.round(t.carb),
    gras: Math.round(t.gras),
    salud: t.salud,
    comidas: comidas
  };
}

let cuentaAtrasTimer = null;

function generarPlanConEspera(alTerminar) {
  const overlay = $('#overlayPlan');
  overlay.hidden = false;
  let n = 10;
  $('#contadorPlan').textContent = n;
  $('#barraPlan').style.width = '0%';
  $('#overlayTitulo').textContent = 'Generando tu plan...';
  $('#overlaySub').textContent = 'Calculando tus calorías';
  clearInterval(cuentaAtrasTimer);
  cuentaAtrasTimer = setInterval(function () {
    n--;
    $('#contadorPlan').textContent = Math.max(n, 0);
    $('#barraPlan').style.width = ((10 - n) / 10) * 100 + '%';
    if (n === 7) $('#overlaySub').textContent = 'Eligiendo desayuno, almuerzo y cena';
    if (n === 4) $('#overlaySub').textContent = 'Repartiendo proteína y carbohidratos';
    if (n === 1) $('#overlaySub').textContent = 'Revisando porciones…';
    if (n <= 0) {
      clearInterval(cuentaAtrasTimer);
      $('#overlaySub').textContent = '¡Listo!';
      setTimeout(function () {
        overlay.hidden = true;
        if (typeof alTerminar === 'function') alTerminar();
      }, 320);
    }
  }, 1000);
}

function pintarPlan() {
  const plan = datos.plan;
  const cont = $('#planLista');
  const comidas = plan && Array.isArray(plan.comidas) ? plan.comidas : null;
  if (!plan || !comidas) {
    $('#chipPlan').textContent = 'Sin generar';
    $('#planResumen').textContent = datos.perfil
      ? 'Aún no tienes plan. Genera uno ajustado a tus calorías.'
      : 'Configura tu perfil y luego genera tu plan.';
    cont.innerHTML = '';
    return;
  }
  $('#chipPlan').textContent = 'Listo · ' + numero(plan.kcal) + ' kcal';
  $('#planResumen').textContent = 'Objetivo ' + numero(plan.kcalObjetivo) + ' kcal · plan ' + numero(plan.kcal) +
    ' kcal · P ' + numero(plan.prot) + ' g / C ' + numero(plan.carb) + ' g / G ' + numero(plan.gras) +
    ' g · calidad ' + Number(plan.salud || 0).toFixed(1) + '/10';
  cont.innerHTML = comidas.map(function (c, i) {
    return '<div class="plan-comida">' +
      '<div class="plan-comida-cab"><b>' + esc(c.nombre) + '</b><span>' + numero(c.kcal) + ' kcal</span></div>' +
      '<ul>' + c.items.map(function (it) {
        return '<li><span>' + esc(it.e + ' ' + it.n) + '</span><span>' + it.gramos + ' g · ' + numero(it.kcal) + ' kcal</span></li>';
      }).join('') + '</ul>' +
      '<button class="btn btn-mini" data-plan-add="' + i + '">Añadir esta comida</button>' +
    '</div>';
  }).join('');
}

function agregarComidaDelPlan(indice) {
  const plan = datos.plan;
  if (!plan || !Array.isArray(plan.comidas) || !plan.comidas[indice]) return;
  const comida = plan.comidas[indice];
  let sumados = 0;
  let kcal = 0;
  comida.items.forEach(function (it) {
    const nueva = comidaDesde(it.n, it.gramos);
    if (agregarComida(nueva)) { sumados++; kcal += nueva.kcal; }
  });
  if (sumados) toast('Añadido ' + comida.nombre + ': ' + numero(kcal) + ' kcal');
}

/* =========================================================
   ASISTENTE (reglas locales, sin servicios externos)
   ========================================================= */
const SUGERENCIAS_CHAT = [
  '¿Qué rutina hago hoy?',
  '¿Cuántas calorías me quedan?',
  '¿Cómo llego a mi proteína?',
  'Genera mi plan',
  'Consejos para bajar grasa'
];

const normalizar = (texto) => String(texto || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

const mensajeDe = (texto, acciones) => ({ de: 'ia', texto: texto, acciones: acciones || [] });

function bienvenidaIA() {
  const m = metricas(datos.perfil);
  const hoy = totales(comidasDeHoy());
  const nombre = sesion ? sesion.nombre : '';
  const texto = m
    ? 'Hola ' + nombre + '. Hoy llevas ' + numero(hoy.kcal) + ' de ' + numero(m.kcal) + ' kcal. Puedo armar tu rutina, tu plan o resolver dudas de macros.'
    : 'Hola ' + nombre + '. Configura tu perfil y te armo la rutina y el plan a tu medida.';
  return mensajeDe(texto, [
    { label: 'Rutina para mí', tipo: 'recomendar' },
    { label: 'Ver macros', tipo: 'vista', dato: 'nutricion' }
  ]);
}

function recomendarRutina() {
  const objetivo = datos.perfil ? datos.perfil.objetivo : 'mantener';
  const m = metricas(datos.perfil);
  if (objetivo === 'bajar') {
    return mensajeDe('Para bajar grasa combina fuerza y cardio: Full body 3 días + 1 día de cardio/core.' +
      (m ? ' Con tu objetivo de ' + numero(m.kcal) + ' kcal, entrena 4 días y camina los demás.' : ''), [
      { label: 'Usar Full body', tipo: 'rutina', dato: 'full' },
      { label: 'Usar Cardio + core', tipo: 'rutina', dato: 'cardio' }
    ]);
  }
  if (objetivo === 'subir') {
    return mensajeDe('Para ganar músculo te conviene la división Push / Pull / Pierna, 5-6 días, subiendo cargas poco a poco.' +
      (m ? ' Con ' + numero(m.kcal) + ' kcal al día tienes margen para progresar.' : ''), [
      { label: 'Usar Push', tipo: 'rutina', dato: 'push' },
      { label: 'Usar Pull', tipo: 'rutina', dato: 'pull' },
      { label: 'Usar Pierna', tipo: 'rutina', dato: 'pierna' }
    ]);
  }
  return mensajeDe('Para mantener y recomponer: 3-4 días de cuerpo completo o una división Push / Pull / Pierna. Puedes elegirla a mano en Entrenar.', [
    { label: 'Usar Full body', tipo: 'rutina', dato: 'full' },
    { label: 'Ver rutinas', tipo: 'vista', dato: 'entrenar' }
  ]);
}

function responderIA(texto) {
  const t = normalizar(texto);
  const m = metricas(datos.perfil);
  const hoy = totales(comidasDeHoy());

  if (!t) return mensajeDe('Escríbeme qué necesitas: rutina, calorías, proteína, plan o deporte.');

  if (/^(hola|buenas|hey|saludos|que tal)/.test(t) || /ayuda|que puedes|opciones/.test(t)) {
    return mensajeDe('Puedo ayudarte con:\n• Tu rutina de hoy (según tu objetivo)\n• Cuántas calorías y macros te quedan\n• Cómo llegar a tu proteína\n• Generar tu plan de comidas\n• Rutinas y comidas por deporte\n\nY si prefieres, eliges la rutina a mano en Entrenar.', [
      { label: 'Rutina', tipo: 'recomendar' },
      { label: 'Plan', tipo: 'plan' },
      { label: 'Deportes', tipo: 'vista', dato: 'deportes' }
    ]);
  }

  if (/caloria|kcal|cuanto me queda|restante|deficit/.test(t)) {
    if (!m) return mensajeDe('Primero configura tu perfil (peso, estatura y objetivo) y te digo exactamente cuánto te queda.', [
      { label: 'Configurar perfil', tipo: 'vista', dato: 'perfil' }
    ]);
    const restante = m.kcal - hoy.kcal;
    return mensajeDe('Tu objetivo es ' + numero(m.kcal) + ' kcal y llevas ' + numero(hoy.kcal) + ' kcal.\n' +
      (restante >= 0 ? 'Te quedan ' + numero(restante) + ' kcal.' : 'Te pasaste ' + numero(-restante) + ' kcal.') + '\n' +
      'Macros restantes: P ' + numero(Math.max(0, m.prot - hoy.prot)) + ' g · C ' + numero(Math.max(0, m.carb - hoy.carb)) +
      ' g · G ' + numero(Math.max(0, m.gras - hoy.gras)) + ' g.', [
      { label: 'Ver macros', tipo: 'vista', dato: 'nutricion' },
      { label: 'Ver plan', tipo: 'vista', dato: 'plan' }
    ]);
  }

  if (/proteina|musculo|prote/.test(t) && !/rutina|entren/.test(t)) {
    if (!m) return mensajeDe('Configura tu perfil y calculo tu proteína diaria (1.8 a 2.2 g por kilo).', [
      { label: 'Configurar perfil', tipo: 'vista', dato: 'perfil' }
    ]);
    const falta = Math.max(0, m.prot - hoy.prot);
    return mensajeDe('Tu meta de proteína es ' + m.prot + ' g y llevas ' + numero(hoy.prot) + ' g.\n' +
      (falta > 0 ? 'Te faltan ' + numero(falta) + ' g = unos ' + numero(Math.ceil((falta / 62) * 200)) + ' g de pollo, o ' +
        numero(Math.ceil((falta / 24) * 200)) + ' g de batido de proteína.' : '¡Meta cumplida! Mantén el ritmo.') + '\n' +
      'Reparte la proteína en 3-4 comidas para aprovecharla mejor.', [
      { label: 'Añadir pollo 200 g', tipo: 'comida', dato: 'Pollo a la plancha' },
      { label: 'Añadir batido', tipo: 'comida', dato: 'Batido de proteína' }
    ]);
  }

  if (/plan|menu|comida|comer|desayuno|almuerzo|cena/.test(t) && !/deporte|futbol|baloncesto|beisbol/.test(t)) {
    return mensajeDe('Te genero un plan de 4 comidas ajustado a tus calorías. Tarda 10 segundos y luego puedes añadir cada comida al día.', [
      { label: 'Generar plan', tipo: 'plan' },
      { label: 'Ver plan actual', tipo: 'vista', dato: 'plan' }
    ]);
  }

  if (/futbol|baloncesto|basket|beisbol|atletismo|natacion|boxeo|deporte/.test(t)) {
    return mensajeDe('En Modo deportista tienes rutina y comida específica para fútbol, baloncesto, béisbol, atletismo, natación y boxeo.', [
      { label: 'Abrir Modo deportista', tipo: 'vista', dato: 'deportes' }
    ]);
  }

  if (/rutina|entren|gym|ejercicio|hoy|pecho|pierna|espalda|cardio/.test(t)) {
    if (/push|pecho/.test(t)) return mensajeDe('Push: press banca, press militar, aperturas y tríceps. 4-6 ejercicios, 3-4 series.', [{ label: 'Usar Push', tipo: 'rutina', dato: 'push' }]);
    if (/pull|espalda/.test(t)) return mensajeDe('Pull: dominadas, remo, jalón al pecho y curl de bíceps.', [{ label: 'Usar Pull', tipo: 'rutina', dato: 'pull' }]);
    if (/pierna|cuadriceps|femoral/.test(t)) return mensajeDe('Pierna: sentadilla, peso muerto rumano, prensa, curl femoral y gemelos.', [{ label: 'Usar Pierna', tipo: 'rutina', dato: 'pierna' }]);
    if (/cardio|correr|hiit/.test(t)) return mensajeDe('Cardio + core: 20 min de cinta inclinada y trabajo de abdomen.', [{ label: 'Usar Cardio + core', tipo: 'rutina', dato: 'cardio' }]);
    return recomendarRutina();
  }

  if (/grasa|bajar|perder|deficit|adelgazar/.test(t)) {
    return mensajeDe('Para bajar grasa sin perder músculo:\n• Déficit moderado (−400 kcal), no más.\n• Proteína alta: ' + (m ? m.prot + ' g al día' : '2 g por kilo') + '.\n• Fuerza 3-4 días + 7-8 mil pasos.\n• Duerme 7-8 h.', [
      { label: 'Generar plan', tipo: 'plan' },
      { label: 'Usar Full body', tipo: 'rutina', dato: 'full' }
    ]);
  }

  if (/ganar|volumen|subir|masa/.test(t)) {
    return mensajeDe('Para ganar músculo: superávit suave (+300 kcal), 2 g de proteína por kilo, sobrecarga progresiva y 3-4 comidas con carbohidrato alrededor del entreno.', [
      { label: 'Generar plan', tipo: 'plan' },
      { label: 'Usar Push', tipo: 'rutina', dato: 'push' }
    ]);
  }

  if (/agua|hidrat|beber/.test(t)) {
    const litros = datos.perfil ? (datos.perfil.peso * 33 / 1000).toFixed(1) : '2.5';
    return mensajeDe('Apunta a unos ' + litros + ' litros al día. Antes de entrenar 500 ml, y repón 1.5 ml por cada kcal quemada en sesiones largas.');
  }

  return mensajeDe('No te entendí del todo. Prueba con:\n• "¿Qué rutina hago hoy?"\n• "¿Cuántas calorías me quedan?"\n• "Genera mi plan"\n• "Consejos para bajar grasa"', [
    { label: 'Rutina', tipo: 'recomendar' },
    { label: 'Plan', tipo: 'plan' }
  ]);
}

function pintarChat() {
  const cont = $('#chatMensajes');
  if (!cont) return;
  if (!Array.isArray(datos.chat)) datos.chat = [];
  if (!datos.chat.length) datos.chat.push(bienvenidaIA());

  cont.innerHTML = datos.chat.map(function (m) {
    const acciones = (m.acciones || []).map(function (a) {
      return '<button class="btn btn-fantasma" data-accion="' + esc(a.tipo) + '" data-dato="' + esc(a.dato || '') + '">' + esc(a.label) + '</button>';
    }).join('');
    return '<div class="msg ' + (m.de === 'yo' ? 'msg-yo' : 'msg-ia') + '">' + esc(m.texto) +
      (acciones ? '<div class="msg-acciones">' + acciones + '</div>' : '') + '</div>';
  }).join('');

  cont.scrollTop = cont.scrollHeight;
  $('#chatSugerencias').innerHTML = SUGERENCIAS_CHAT.map(function (s) {
    return '<button class="chip" data-chat="' + esc(s) + '">' + esc(s) + '</button>';
  }).join('');
}

function enviarChat(texto) {
  const limpio = String(texto || '').trim();
  if (!limpio) return;
  if (!Array.isArray(datos.chat)) datos.chat = [];
  datos.chat.push({ de: 'yo', texto: limpio });
  if (datos.chat.length > 40) datos.chat = datos.chat.slice(-40);
  pintarChat();
  guardarDatos();
  setTimeout(function () {
    datos.chat.push(responderIA(limpio));
    if (datos.chat.length > 40) datos.chat = datos.chat.slice(-40);
    pintarChat();
    guardarDatos();
  }, 420);
}

function accionChat(tipo, dato) {
  if (tipo === 'recomendar') {
    datos.chat.push(recomendarRutina());
    pintarChat();
    guardarDatos();
    return;
  }
  if (tipo === 'rutina') {
    datos.rutina = dato;
    datos.hechos = [];
    guardarDatos();
    pintarEntrenar();
    toast('Rutina cargada en Entrenar');
    ir('entrenar');
    return;
  }
  if (tipo === 'plan') {
    ir('plan');
    toast('Pulsa "Generar plan (10 s)"');
    return;
  }
  if (tipo === 'vista') {
    ir(dato);
    return;
  }
  if (tipo === 'comida') {
    const c = comidaDesde(dato, 200);
    if (agregarComida(c)) toast('Añadido: ' + numero(c.kcal) + ' kcal de ' + c.n);
  }
}

/* =========================================================
   MODO DEPORTISTA
   ========================================================= */
const DEPORTES = [
  {
    id: 'futbol', nombre: 'Fútbol', emoji: '⚽', demanda: 'Resistencia + sprint',
    descripcion: '90 minutos de carrera intermitente: fuerza de piernas y capacidad aeróbica.',
    entreno: [
      { n: 'Sprints 20 m', d: '8 × 3', g: 'Velocidad' },
      { n: 'Sentadilla', d: '4 × 8', g: 'Pierna' },
      { n: 'Peso muerto rumano', d: '3 × 8', g: 'Femoral' },
      { n: 'Zancadas', d: '3 × 12', g: 'Pierna' },
      { n: 'Cinta continua', d: '15 min', g: 'Cardio' }
    ],
    comidas: { antes: [['Avena cocida', 250], ['Plátano', 120]], despues: [['Pollo a la plancha', 180], ['Arroz blanco cocido', 200]] },
    hidratacion: '500 ml antes + 150 ml cada 15 min',
    tip: 'Come 2-3 horas antes del partido y evita comidas muy grasas.'
  },
  {
    id: 'baloncesto', nombre: 'Baloncesto', emoji: '🏀', demanda: 'Salto + agilidad',
    descripcion: 'Cambios de ritmo y saltos: potencia de pierna y core estable.',
    entreno: [
      { n: 'Saltos al cajón', d: '4 × 6', g: 'Potencia' },
      { n: 'Sentadilla búlgara', d: '3 × 10', g: 'Pierna' },
      { n: 'Hip thrust', d: '3 × 12', g: 'Glúteo' },
      { n: 'Plancha lateral', d: '3 × 30 s', g: 'Core' },
      { n: 'Agilidad en escalera', d: '4 × 30 s', g: 'Agilidad' }
    ],
    comidas: { antes: [['Arroz blanco cocido', 200], ['Huevo cocido', 100]], despues: [['Batido de proteína', 300], ['Plátano', 150]] },
    hidratacion: '600 ml por partido + electrolitos',
    tip: 'Los carbohidratos antes del partido te dan energía para los últimos cuartos.'
  },
  {
    id: 'beisbol', nombre: 'Béisbol', emoji: '⚾', demanda: 'Potencia + rotación',
    descripcion: 'Explosividad de cadera y hombro con control de rotación.',
    entreno: [
      { n: 'Peso muerto', d: '4 × 6', g: 'Potencia' },
      { n: 'Press militar', d: '3 × 8', g: 'Hombro' },
      { n: 'Remo con mancuerna', d: '3 × 10', g: 'Espalda' },
      { n: 'Rotación con banda', d: '3 × 15', g: 'Rotación' },
      { n: 'Lanzamiento de balón', d: '3 × 8', g: 'Potencia' }
    ],
    comidas: { antes: [['Pan integral', 80], ['Pechuga de pavo', 120]], despues: [['Carne de res magra', 180], ['Arroz integral cocido', 200]] },
    hidratacion: '3-4 litros en día de juego',
    tip: 'Calienta hombro y cadera antes de batear o lanzar.'
  },
  {
    id: 'atletismo', nombre: 'Atletismo', emoji: '🏃', demanda: 'Velocidad + fondo',
    descripcion: 'Depende de la prueba: velocidad pura o resistencia de fondo.',
    entreno: [
      { n: 'Series 400 m', d: '6 × 400 m', g: 'Velocidad' },
      { n: 'Zancadas con peso', d: '3 × 12', g: 'Pierna' },
      { n: 'Sentadilla', d: '3 × 10', g: 'Fuerza' },
      { n: 'Core antirrotación', d: '3 × 30 s', g: 'Core' },
      { n: 'Trote suave', d: '20 min', g: 'Fondo' }
    ],
    comidas: { antes: [['Avena cocida', 250], ['Plátano', 120]], despues: [['Pollo a la plancha', 160], ['Arroz integral cocido', 200]] },
    hidratacion: '400-600 ml por hora de carrera',
    tip: 'En series largas, repón carbohidratos cada 45 minutos.'
  },
  {
    id: 'natacion', nombre: 'Natación', emoji: '🏊', demanda: 'Espalda + hombros',
    descripcion: 'Mucho volumen de hombro y espalda con respiración controlada.',
    entreno: [
      { n: 'Dominadas asistidas', d: '4 × 6', g: 'Espalda' },
      { n: 'Jalón al pecho', d: '3 × 12', g: 'Espalda' },
      { n: 'Press militar', d: '3 × 10', g: 'Hombro' },
      { n: 'Remo con barra', d: '3 × 10', g: 'Espalda' },
      { n: 'Nado continuo', d: '1500 m', g: 'Cardio' }
    ],
    comidas: { antes: [['Avena cocida', 200], ['Plátano', 100]], despues: [['Salmón a la plancha', 160], ['Arroz blanco cocido', 200]] },
    hidratacion: '500 ml antes + 250 ml por cada 30 min',
    tip: 'Cuida el hombro: calienta con banda antes de cada sesión.'
  },
  {
    id: 'boxeo', nombre: 'Boxeo', emoji: '🥊', demanda: 'Potencia + cardio',
    descripcion: 'Trabajo de potencia, core y fondo en rounds cortos.',
    entreno: [
      { n: 'Salto de cuerda', d: '5 × 2 min', g: 'Cardio' },
      { n: 'Sentadilla con salto', d: '3 × 10', g: 'Potencia' },
      { n: 'Flexiones', d: '3 × 15', g: 'Pecho' },
      { n: 'Golpes al saco', d: '6 × 2 min', g: 'Técnica' },
      { n: 'Plancha', d: '3 × 45 s', g: 'Core' }
    ],
    comidas: { antes: [['Arroz blanco cocido', 180], ['Huevo cocido', 100]], despues: [['Pollo a la plancha', 200], ['Pasta cocida', 180]] },
    hidratacion: '500 ml por round de sparring',
    tip: 'Come carbohidrato 3 horas antes y proteína al terminar.'
  }
];

function rutinasTodas() {
  return RUTINAS.concat(DEPORTES.map(function (d) {
    return { id: 'dep-' + d.id, nombre: d.nombre, sub: 'Deportista · ' + d.demanda, ejercicios: d.entreno };
  }));
}

const buscarRutina = (id) => rutinasTodas().find((r) => r.id === id);

function pintarDeportes() {
  const chips = $('#listaDeportes');
  if (!chips) return;
  chips.innerHTML = DEPORTES.map(function (d) {
    return '<button class="chip' + (datos.deporte === d.id ? ' activo' : '') + '" data-deporte="' + d.id + '">' +
      d.emoji + ' ' + esc(d.nombre) + '</button>';
  }).join('');

  const dep = DEPORTES.find((d) => d.id === datos.deporte);
  const tarjeta = $('#tarjetaDeporte');
  if (!dep) { tarjeta.hidden = true; return; }
  tarjeta.hidden = false;

  $('#deporteNombre').textContent = dep.emoji + ' ' + dep.nombre;
  $('#deporteSub').textContent = dep.descripcion;
  $('#deporteDemanda').textContent = dep.demanda;

  $('#deporteEntreno').innerHTML = dep.entreno.map(function (e) {
    return '<div class="deporte-ej"><div><b>' + esc(e.n) + '</b><small>' + esc(e.d) + '</small></div>' +
      '<span class="ej-grupo">' + esc(e.g) + '</span></div>';
  }).join('');

  const bloques = [
    ['Antes', dep.comidas.antes],
    ['Después', dep.comidas.despues]
  ].map(function (bloque) {
    const filas = bloque[1].map(function (par) {
      const base = buscarComida(par[0]);
      return '<p><span>' + esc(base.e + ' ' + base.n) + '</span><span>' + par[1] + ' g · ' + numero((base.kcal * par[1]) / 100) + ' kcal</span></p>';
    }).join('');
    return '<div class="deporte-comida"><h3>' + bloque[0] + '</h3>' + filas + '</div>';
  }).join('');

  $('#deporteComidas').innerHTML = bloques +
    '<div class="deporte-comida"><h3>Hidratación</h3><p><span>' + esc(dep.hidratacion) + '</span><span>💧</span></p></div>';

  $('#deporteTip').textContent = dep.tip;
}
function cargarDemo() {
  datos.perfil = {
    nombre: sesion.nombre || 'Marlon',
    edad: 22,
    sexo: 'm',
    peso: 78,
    altura: 178,
    actividad: 1.55,
    objetivo: 'bajar'
  };
  datos.comidas = [
    comidaDesde('Avena cocida', 250),
    comidaDesde('Pollo a la plancha', 180),
    comidaDesde('Arroz integral cocido', 200),
    comidaDesde('Ensalada mixta', 150)
  ];
  datos.rutina = 'full';
  datos.plan = generarPlan(datos.perfil);
  guardarDatos();
  pintarTodo();
  toast('Datos de demo cargados, con plan y rutina');
}

/* ---------- Demo rápida (URL ?demo=1) ---------- */
function entrarDemo() {
  const lista = cuentas();
  let cuenta = lista.find((c) => c.email === 'demo@fitlive.app');
  if (!cuenta) {
    const r = crearCuenta('Marlon', 'demo@fitlive.app', 'demo1234');
    cuenta = r.cuenta;
  }
  sesion = { id: cuenta.id, nombre: cuenta.nombre, email: cuenta.email, invitado: false };
  guardarJSON(CLAVE_SESION, sesion);
  cargarDatos();
  mostrarApp();
  if (!datos.perfil) cargarDemo();
}

/* ---------- Arranque ---------- */
function iniciar() {
  aplicarTema(leerJSON(CLAVE_TEMA, 'oscuro'));

  // Alternar tema
  $('#btnTema').addEventListener('click', () => {
    aplicarTema(document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro');
  });

  // Navegación
  $$('[data-ir]').forEach((b) => b.addEventListener('click', () => ir(b.dataset.ir)));

  // Login
  $$('.auth-tab').forEach((tab) => tab.addEventListener('click', () => setAuthModo(tab.dataset.auth)));
  $('#formAuth').addEventListener('submit', enviarAuth);
  $('#btnOjo').addEventListener('click', () => {
    const campo = $('#aPass');
    campo.type = campo.type === 'password' ? 'text' : 'password';
    $('#btnOjo').setAttribute('aria-label', campo.type === 'password' ? 'Mostrar contraseña' : 'Ocultar contraseña');
  });
  $('#btnInvitado').addEventListener('click', entrarInvitado);

  // Validación en vivo del correo (mismo estilo que la clave)
  const revisarCorreo = () => {
    const campo = $('#aCorreo');
    const valor = campo.value.trim();
    campo.classList.remove('valido', 'invalido');
    if (valor) campo.classList.add(emailValido(valor) ? 'valido' : 'invalido');
  };
  $('#aCorreo').addEventListener('input', revisarCorreo);
  $('#aCorreo').addEventListener('blur', revisarCorreo);

  // Sesión
  $('#btnUsuario').addEventListener('click', () => {
    if ($('#menuUsuario').hidden) abrirMenuUsuario(); else cerrarMenuUsuario();
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#menuUsuario') && !e.target.closest('#btnUsuario')) cerrarMenuUsuario();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenuUsuario(); });
  $('#btnSalir').addEventListener('click', cerrarSesion);
  $('#btnSalir2').addEventListener('click', cerrarSesion);

  // Perfil
  $('#formPerfil').addEventListener('submit', (e) => {
    e.preventDefault();
    const edad = Number($('#fEdad').value);
    const peso = Number($('#fPeso').value);
    const altura = Number($('#fAltura').value);
    if (!(edad >= 10 && edad <= 100)) { toast('Revisa tu edad (10 a 100)'); $('#fEdad').focus(); return; }
    if (!(peso >= 30 && peso <= 300)) { toast('Revisa tu peso (30 a 300 kg)'); $('#fPeso').focus(); return; }
    if (!(altura >= 120 && altura <= 230)) { toast('Revisa tu altura (120 a 230 cm)'); $('#fAltura').focus(); return; }

    datos.perfil = {
      nombre: $('#fNombre').value.trim(),
      edad: edad,
      sexo: $('#fSexo').value,
      peso: peso,
      altura: altura,
      actividad: Number($('#fActividad').value),
      objetivo: $('#fObjetivo').value
    };
    guardarDatos();
    pintarTodo();
    toast('Perfil guardado: ' + numero(metricas(datos.perfil).kcal) + ' kcal al día');
    ir('inicio');
  });

  $('#btnDemo').addEventListener('click', cargarDemo);
  $('#btnOnboarding').addEventListener('click', abrirOnboarding);
  $('#btnBorrar').addEventListener('click', () => {
    if (!confirm('¿Borrar tu perfil, comidas, plan y sesiones de este dispositivo?')) return;
    datos = datosVacios();
    guardarDatos();
    pintarTodo();
    toast('Datos borrados');
    ir('perfil');
  });

  // Onboarding
  $('#onbSiguiente').addEventListener('click', siguienteOnb);
  $('#onbAtras').addEventListener('click', () => {
    if (onbPaso > 1) { onbPaso--; pintarPasoOnb(); }
  });
  $('#onbObjetivos').addEventListener('click', (e) => {
    const op = e.target.closest('[data-objetivo]');
    if (!op) return;
    onbObjetivo = op.dataset.objetivo;
    marcarObjetivo();
  });

  // Plan alimenticio
  $('#btnGenerarPlan').addEventListener('click', () => {
    if (!datos.perfil) { toast('Primero configura tu perfil'); abrirOnboarding(); return; }
    generarPlanConEspera(function () {
      datos.plan = generarPlan(datos.perfil);
      guardarDatos();
      pintarPlan();
      toast('Plan regenerado: ' + numero(datos.plan.kcal) + ' kcal');
    });
  });
  $('#planLista').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-plan-add]');
    if (btn) agregarComidaDelPlan(Number(btn.dataset.planAdd));
  });

  // Asistente
  $('#chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const valor = $('#chatInput').value;
    $('#chatInput').value = '';
    enviarChat(valor);
  });
  $('#chatSugerencias').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-chat]');
    if (chip) enviarChat(chip.dataset.chat);
  });
  $('#chatMensajes').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion]');
    if (btn) accionChat(btn.dataset.accion, btn.dataset.dato);
  });
  $('#btnLimpiarChat').addEventListener('click', () => {
    datos.chat = [];
    pintarChat();
    guardarDatos();
  });
  $('#fabIA').addEventListener('click', () => ir('asistente'));

  // Deportes
  $('#listaDeportes').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-deporte]');
    if (!chip) return;
    datos.deporte = chip.dataset.deporte;
    guardarDatos();
    pintarDeportes();
  });
  $('#btnCargarDeporte').addEventListener('click', () => {
    const dep = DEPORTES.find((d) => d.id === datos.deporte);
    if (!dep) { toast('Elige un deporte primero'); return; }
    datos.rutina = 'dep-' + dep.id;
    datos.hechos = [];
    guardarDatos();
    pintarEntrenar();
    ir('entrenar');
    toast('Rutina de ' + dep.nombre + ' cargada');
  });
  $('#btnComidaDeporte').addEventListener('click', () => {
    const dep = DEPORTES.find((d) => d.id === datos.deporte);
    if (!dep) { toast('Elige un deporte primero'); return; }
    let sumados = 0;
    dep.comidas.antes.concat(dep.comidas.despues).forEach((par) => {
      if (agregarComida(comidaDesde(par[0], par[1]))) sumados++;
    });
    if (sumados) toast('Añadidas ' + sumados + ' comidas de ' + dep.nombre);
  });

  // Escáner
  $('#btnAbrir').addEventListener('click', abrirCamara);
  $('#btnFoto').addEventListener('click', tomarFoto);
  $('#btnCerrarCam').addEventListener('click', pararCamara);
  $('#inputArchivo').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) leerArchivo(file);
    e.target.value = '';
  });
  $('#resAlimento').addEventListener('change', pintarResultado);
  $('#resGramos').addEventListener('input', pintarResultado);
  $('#resSugerencias').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-sug]');
    if (!chip) return;
    $('#resAlimento').value = chip.dataset.sug;
    pintarResultado();
  });
  $('#btnAgregar').addEventListener('click', () => {
    if (!resEstado) return;
    const comida = comidaDesde(resEstado.nombre, resEstado.gramos);
    if (agregarComida(comida)) toast('Añadido: ' + numero(comida.kcal) + ' kcal de ' + comida.n);
  });

  // Listas: borrar comidas
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-borrar]');
    if (btn) borrarComida(btn.dataset.borrar);
  });

  // Nutrición manual (con tope por alimento y tope diario)
  $('#manualAlimento').addEventListener('change', function () {
    const base = buscarComida(this.value);
    aplicarTopeSlider(base, $('#manualGramos'), $('#manualTope'));
    $('#manualGramosTxt').textContent = $('#manualGramos').value + ' g';
  });
  $('#manualGramos').addEventListener('input', () => {
    $('#manualGramosTxt').textContent = $('#manualGramos').value + ' g';
  });
  $('#btnManual').addEventListener('click', () => {
    const nombre = $('#manualAlimento').value;
    const gramos = Number($('#manualGramos').value);
    const comida = comidaDesde(nombre, gramos);
    if (agregarComida(comida)) toast('Añadido: ' + numero(comida.kcal) + ' kcal de ' + comida.n);
  });

  // Entrenamiento
  $('#listaRutinas').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-rutina]');
    if (!chip) return;
    datos.rutina = chip.dataset.rutina;
    datos.hechos = [];
    guardarDatos();
    pintarEntrenar();
  });
  $('#listaEjercicios').addEventListener('click', (e) => {
    const li = e.target.closest('[data-ejercicio]');
    if (!li) return;
    alternarEjercicio(Number(li.dataset.ejercicio));
  });
  $('#btnTerminar').addEventListener('click', terminarSesion);
  $('#btnDescanso').addEventListener('click', () => empezarDescanso(60));

  // Aviso de cámara según el contexto
  const seguro = window.isSecureContext || location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (!seguro) {
    avisoCamara('Estás en una URL HTTP: la cámara en vivo del navegador está bloqueada. Usa "Subir foto" (abre la cámara del teléfono) o entra por la URL HTTPS pública.');
    $('#lblSubir').className = 'btn btn-primario';
    $('#btnAbrir').className = 'btn btn-fantasma';
  }

  // Sesión guardada
  if (new URLSearchParams(location.search).get('demo') === '1') {
    entrarDemo();
    return;
  }

  const guardada = leerJSON(CLAVE_SESION, null);
  if (guardada && guardada.id) {
    if (guardada.invitado) {
      sesion = guardada;
      cargarDatos();
      mostrarApp();
    } else {
      const cuenta = cuentas().find((c) => c.id === guardada.id);
      if (cuenta) {
        sesion = { id: cuenta.id, nombre: cuenta.nombre, email: cuenta.email, invitado: false };
        cargarDatos();
        mostrarApp();
        if (!datos.perfil) $('#avisoPerfil').hidden = false;
      } else {
        mostrarAuth();
      }
    }
  } else {
    mostrarAuth();
  }
}

document.addEventListener('DOMContentLoaded', iniciar);
