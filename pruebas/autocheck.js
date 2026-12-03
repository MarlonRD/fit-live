/* Auto Trainer · autochequeo de la beta
   Ejecuta:  node pruebas/autocheck.js
   Verifica cálculos, login con correo, topes de comida, plan alimenticio,
   asistente y la heurística de color del escáner. */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.resolve(__dirname, '..');
const codigo = fs.readFileSync(path.join(raiz, 'app.js'), 'utf8');

function elemento() {
  return {
    hidden: true, textContent: '', innerHTML: '', value: '', width: 0, height: 0, max: '',
    dataset: {}, options: { length: 0 }, type: 'password',
    style: { setProperty() {}, width: '' },
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {}, setAttribute() {}, removeAttribute() {},
    focus() {}, reset() {}, closest() { return null; }, querySelector() { return elemento(); }
  };
}

const almacen = {};
const sandbox = {
  console,
  localStorage: {
    getItem: (k) => (k in almacen ? almacen[k] : null),
    setItem: (k, v) => { almacen[k] = String(v); },
    removeItem: (k) => { delete almacen[k]; }
  },
  document: {
    addEventListener() {},
    documentElement: { dataset: {} },
    querySelector: () => elemento(),
    querySelectorAll: () => [],
    createElement: (tag) => {
      if (tag !== 'canvas') return elemento();
      return {
        width: 0, height: 0, max: '',
        getContext: () => ({ drawImage() {}, getImageData: () => ({ data: sandbox.pixeles }) }),
        toDataURL: () => 'data:image/jpeg;base64,'
      };
    }
  },
  window: { isSecureContext: false, scrollTo() {} },
  location: { protocol: 'http:', hostname: 'localhost', search: '' },
  pixeles: new Uint8ClampedArray(96 * 96 * 4),
  URLSearchParams,
  setTimeout, clearTimeout, setInterval, clearInterval,
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL() {} },
  Image: function () {},
  confirm: () => true,
  Intl, Math, Date, JSON
};

const pruebas = `
let fallos = 0;
const ok = (cond, texto) => {
  console.log((cond ? '  OK   ' : '  FALLO') + '  ' + texto);
  if (!cond) fallos++;
};

/* ---------- 1. Perfil y calorías ---------- */
const m = metricas({ peso: 78, altura: 178, edad: 22, sexo: 'm', actividad: 1.55, objetivo: 'bajar' });
ok(Math.abs(m.imc - 24.6) < 0.1, 'IMC 78 kg / 178 cm = 24.6 (obtuvo ' + m.imc.toFixed(1) + ')');
ok(m.imcCat === 'Peso normal', 'categoria de IMC = Peso normal');
ok(m.tdee === 2771, 'gasto diario = 2771 kcal (obtuvo ' + m.tdee + ')');
ok(m.kcal === 2370, 'déficit = 2370 kcal (obtuvo ' + m.kcal + ')');
ok(m.prot === 172, 'proteina = 172 g (obtuvo ' + m.prot + ')');
ok(m.carb === 272, 'carbohidratos = 272 g (obtuvo ' + m.carb + ')');
ok(m.gras === 66, 'grasas = 66 g (obtuvo ' + m.gras + ')');

const mSubir = metricas({ peso: 78, altura: 178, edad: 22, sexo: 'm', actividad: 1.55, objetivo: 'subir' });
ok(mSubir.kcal > m.kcal, 'el objetivo de aumento da más calorías que el déficit');

/* ---------- 2. Topes de comida ---------- */
ok(maxGramos(buscarComida('Aceite de oliva')) === 100, 'aceite: máximo 100 g');
ok(maxGramos(buscarComida('Pollo a la plancha')) === 400, 'pollo: máximo 400 g');
ok(maxGramos(buscarComida('Ensalada mixta')) === 500, 'ensalada: máximo 500 g');

const aceite = comidaDesde('Aceite de oliva', 900);
ok(aceite.gramos === 100, 'pedir 900 g de aceite se recorta a 100 g (obtuvo ' + aceite.gramos + ')');
ok(aceite.kcal === 884, 'aceite recortado = 884 kcal (obtuvo ' + aceite.kcal + ')');

const pollo = comidaDesde('Pollo a la plancha', 200);
ok(pollo.kcal === 330 && pollo.p === 62, '200 g de pollo = 330 kcal y 62 g de proteína');

datos.perfil = { peso: 78, altura: 178, edad: 22, sexo: 'm', actividad: 1.55, objetivo: 'bajar' };
datos.comidas = [comidaDesde('Pollo a la plancha', 300)];
ok(superaTopeDiario(comidaDesde('Aceite de oliva', 100)) === false, 'una comida normal no supera el tope del día');
datos.comidas = [];
for (let i = 0; i < 5; i++) datos.comidas.push(comidaDesde('Aceite de oliva', 100));
ok(superaTopeDiario(comidaDesde('Pollo a la plancha', 100)) === true, 'el tope del día (150 %) bloquea cuando ya te pasaste');

/* ---------- 3. Cuentas con correo ---------- */
const alta = crearCuenta('Ana', 'ana@correo.com', 'clave1234');
ok(!alta.error, 'se crea la cuenta con correo');
ok(!!crearCuenta('Otra', 'no-es-correo', 'clave1234').error, 'rechaza un correo inválido');
ok(!!crearCuenta('Otra', 'ana@correo.com', 'clave1234').error, 'no deja repetir el correo');
ok(validarCuenta('ANA@correo.com', 'clave1234').cuenta !== undefined, 'entra con el correo en mayúsculas');
ok(!!validarCuenta('ana@correo.com', 'mala').error, 'rechaza la clave incorrecta');
ok(huella('abc') === huella('abc') && huella('abc') !== huella('abd'), 'huella determinista y distinta por texto');

/* ---------- 4. Plan alimenticio ---------- */
sesion = { id: 't1', nombre: 'Ana', email: 'ana@correo.com', invitado: false };
const perfil = { peso: 78, altura: 178, edad: 22, sexo: 'm', actividad: 1.55, objetivo: 'bajar' };
const plan = generarPlan(perfil);
ok(plan.comidas.length === 4, 'el plan trae 4 comidas (obtuvo ' + plan.comidas.length + ')');
ok(Math.abs(plan.kcal - plan.kcalObjetivo) < plan.kcalObjetivo * 0.12, 'el plan se acerca a las calorías objetivo (' + plan.kcal + ' vs ' + plan.kcalObjetivo + ')');
ok(plan.prot >= 90, 'el plan cubre proteína (' + plan.prot + ' g)');
ok(plan.salud > 6, 'calidad media del plan buena (' + plan.salud.toFixed(1) + '/10)');
ok(plan.comidas.every((c) => c.items.length >= 2), 'cada comida trae al menos 2 alimentos');
ok(plan.comidas.every((c) => c.items.every((it) => it.gramos <= maxGramos(buscarComida(it.n)))), 'ningún alimento del plan pasa su tope');

const planSubir = generarPlan({ peso: 78, altura: 178, edad: 22, sexo: 'm', actividad: 1.55, objetivo: 'subir' });
ok(planSubir.kcal > plan.kcal, 'el plan de aumento tiene más calorías que el de déficit');

/* ---------- 5. Asistente ---------- */
datos = { perfil: perfil, comidas: [comidaDesde('Pollo a la plancha', 200)], sesiones: [], rutina: null, hechos: [], plan: null, chat: [], deporte: null };
const rCal = responderIA('¿cuántas calorías me quedan?');
ok(/objetivo|quedan|pasaste/i.test(rCal.texto), 'el asistente responde sobre calorías');
const rRut = responderIA('¿qué rutina hago hoy?');
ok(Array.isArray(rRut.acciones) && rRut.acciones.length > 0, 'el asistente ofrece rutina con botones');
ok(rRut.acciones.some((a) => a.tipo === 'rutina'), 'la acción de rutina se puede cargar');
const rGrasa = responderIA('consejos para bajar grasa');
ok(/déficit|proteina|proteína|fuerza/i.test(rGrasa.texto), 'el asistente responde sobre bajar grasa');
const rPlan = responderIA('genera mi plan');
ok(rPlan.acciones.some((a) => a.tipo === 'plan'), 'el asistente ofrece generar el plan');

/* ---------- 6. Deportes ---------- */
ok(DEPORTES.length === 6, 'hay 6 deportes (obtuvo ' + DEPORTES.length + ')');
ok(DEPORTES.every((d) => d.entreno.length >= 4 && d.comidas.antes.length >= 2 && d.comidas.despues.length >= 2), 'cada deporte trae rutina y comidas');
ok(rutinasTodas().some((r) => r.id === 'dep-futbol'), 'la rutina de fútbol se puede cargar en Entrenar');

/* ---------- 7. Escáner ---------- */
pixeles = new Uint8ClampedArray(96 * 96 * 4);
for (let i = 0; i < pixeles.length; i += 4) { pixeles[i] = 42; pixeles[i+1] = 165; pixeles[i+2] = 62; pixeles[i+3] = 255; }
const rVerde = analizarPlato({ width: 400, height: 300 });
ok(rVerde.dominante === 'verde', 'plato verde detectado como "verde" (obtuvo ' + rVerde.dominante + ')');
ok(rVerde.candidatos[0] === 'Ensalada mixta', 'primera sugerencia = Ensalada mixta');
ok(rVerde.confianza >= 36 && rVerde.confianza <= 95, 'confianza dentro de rango (' + rVerde.confianza + '%)');

for (let i = 0; i < pixeles.length; i += 4) { pixeles[i] = 240; pixeles[i+1] = 238; pixeles[i+2] = 230; pixeles[i+3] = 255; }
const rBlanco = analizarPlato({ width: 400, height: 300 });
ok(rBlanco.dominante === 'blanco', 'plato blanco detectado como "blanco" (obtuvo ' + rBlanco.dominante + ')');
ok(rBlanco.gramos >= 120 && rBlanco.gramos <= 380, 'porcion estimada en rango (' + rBlanco.gramos + ' g)');

console.log(fallos === 0 ? '\\nTODO OK' : '\\nFALLOS: ' + fallos);
if (fallos) throw new Error('autochequeo con fallos');
`;

vm.runInNewContext(codigo + pruebas, sandbox, { filename: 'app.js' });
