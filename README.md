# Fit Live · Beta v0.2

**App en vivo (cualquier PC o móvil):** https://marlonrd.github.io/fit-live/
**Demo con datos cargados:** https://marlonrd.github.io/fit-live/?demo=1

Prototipo todo-en-uno de **gimnasio + nutrición**: perfil corporal, escáner de comida con la cámara, calorías, macros, nota de salud (1-10), plan alimenticio generado en 10 segundos, asistente IA, modo deportista, login con correo y modo claro/oscuro con sol y luna.

> Es una **beta**: las estimaciones son aproximadas y los datos viven en el navegador de cada dispositivo (no hay servidor de cuentas).

---

## 1. Abrir la app

### Opción rápida (recomendada)
Doble clic en **`iniciar.bat`** → abre `http://localhost:8080`.

### Abrirla en el móvil (misma Wi-Fi)
La ventana del servidor muestra algo así:

```
En este PC   :  http://localhost:8080
En el movil  :  http://192.168.1.20:8080
```

Escribe esa segunda dirección en el móvil. Si Windows pregunta por el firewall, permite el acceso en redes privadas.

### Opción sin servidor
También puedes abrir `index.html` con doble clic, pero el navegador bloquea la cámara en `file://`; ahí solo funciona "Subir foto".

---

## 2. Que cualquiera entre desde cualquier lugar (URL pública)

### a) URL pública al instante, sin cuenta
Doble clic en **`publicar.bat`**: levanta el servidor y abre un túnel SSH con `localhost.run`.

En la ventana aparece un enlace tipo `https://55aecde6e0d336.app.lhr.life`.
Cualquier persona lo abre desde cualquier red, y al ser **HTTPS la cámara en vivo funciona en el móvil**.
Solo vive mientras la ventana esté abierta (el subdominio cambia cada vez) y necesitas internet en el PC.

### b) URL fija (permanente) — para entregar la beta
Es una app 100 % estática:

1. **GitHub Pages (recomendado, incluido)**: doble clic en **`desplegar-github.bat`**.
   - Pide tu usuario de GitHub y un **token** con permiso `repo` (se crea en `github.com/settings/tokens`).
   - El script crea el repositorio `fit-live`, sube la beta, activa Pages y te imprime la URL pública:
     `https://TU-USUARIO.github.io/fit-live/`
   - Tarda 1-2 minutos en activarse. El token no sale de tu PC.
   - También puedes hacerlo a mano: crea el repositorio, arrastra los archivos y activa *Settings → Pages → main / (root)*.
2. **Netlify Drop**: entra en `app.netlify.com/drop` y arrastra **esta carpeta completa**. Te da un `https://algo.netlify.app` fijo.

> Usa una sola opción a la vez: `iniciar.bat` y `publicar.bat` comparten el puerto 8080.

---

## 3. Flujo de registro y plan en 10 segundos

1. **Crear cuenta** con nombre, **correo** y **clave** (locales, sin servicios externos).
2. Al entrar, la app abre el **onboarding**:
   - **Paso 1:** peso, estatura, edad y sexo.
   - **Paso 2:** objetivo de alimentación → **déficit calórico (−400 kcal)**, **mantener** o **aumento (+300 kcal)**.
   - **Paso 3:** resumen con IMC, calorías y macros.
3. Al pulsar **"Generar mi plan (10 s)"** arranca una cuenta atrás real de 10 segundos y la app arma un **plan de 4 comidas** (desayuno, almuerzo, merienda y cena) ajustado a tus calorías.
4. El plan queda en **Mi plan**, donde puedes añadir cada comida al día con un botón o regenerarlo.

También puedes configurarlo después desde **Mi perfil** o con el botón "Configurar ahora" del inicio.

---

## 4. Qué incluye la beta

| Zona | Qué hace |
|---|---|
| **Login** | Crear cuenta con correo y clave, entrar, ver/ocultar clave, invitado y cerrar sesión. Todo local. |
| **Onboarding** | Peso, estatura, edad, sexo, objetivo y déficit/aumento → plan en 10 s. |
| **Inicio** | Anillo de calorías, barras de macros, IMC, estatura, peso, gasto diario y últimos escaneos. |
| **Escanear** | Cámara o foto: calorías, macros, porción, nota de salud /10. Corrige alimento y gramos. |
| **Mi plan** | Plan de 4 comidas generado, con opción de regenerar y añadir cada comida al día. |
| **Asistente IA** | Chat por reglas que responde sobre rutina, calorías restantes, proteína, plan y deportes, con botones de acción. |
| **Deportistas** | Fútbol, baloncesto, béisbol, atletismo, natación y boxeo: rutina y comida de antes/después. La rutina se carga en Entrenar. |
| **Entrenar** | Menú manual de rutinas, check por ejercicio, descanso 60 s y sesiones guardadas. |
| **Nutrición** | Resumen del día, calidad /10, añadir a mano y borrar comidas. |
| **Perfil** | Edad, sexo, peso, estatura, actividad y objetivo → IMC, metabolismo basal, calorías y macros. |
| **Tema** | Sol/luna para claro y oscuro; se recuerda en el dispositivo. |

Demo rápida sin registrarte: `http://localhost:8080/?demo=1` (cuenta `demo@fitlive.app` / `demo1234` con perfil, plan y rutina).

---

## 5. Límites de comida (nuevo)

Para que la beta no registre cantidades imposibles:

- **Tope por alimento:** aceite, frutos secos o chocolate máx. **100 g**; pan, queso o pizza máx. **300 g**; pollo, arroz o pasta máx. **400 g**; verduras y frutas hasta **500 g**. El deslizador se recorta solo y muestra "máx. X g".
- **Tope del día:** no deja añadir comidas que pasen del **150 % de tus calorías objetivo**. Avisa con el límite exacto.
- Los botones del plan y de deportes también respetan estos topes.

---

## 6. Cómo funciona el escáner (importante)

No hay IA ni servidor: es una **heurística de color** sobre la foto.

1. Se recorta el centro de la imagen y se analiza píxel a píxel (tono, saturación, brillo).
2. El tono dominante (verde, rojo, naranja, amarillo, marrón, blanco) propone 4 alimentos.
3. La cobertura del plato estima la porción y el % de confianza.
4. Los valores salen de una tabla de ~37 alimentos por cada 100 g.
5. La nota de salud es la media de la puntuación de esos alimentos, pesada por gramos.

Siempre revisa el alimento y los gramos antes de guardar.

**Cámara en el móvil:** el navegador solo permite la cámara en vivo en `https` o `localhost`. En `http` de red local usa "Subir foto" (abre la cámara del teléfono). Con la URL pública `https` funciona la cámara en vivo.

---

## 7. Estructura

```
index.html            pantallas: login, onboarding, app (8 vistas)
styles.css            estilos, temas claro/oscuro, responsive
app.js                lógica: cuentas, onboarding, plan, asistente, deportes, escáner
servidor.ps1          servidor local en PowerShell (sin instalar nada)
iniciar.bat           servidor + navegador (PC y móvil en la misma Wi-Fi)
publicar.bat          servidor + URL pública HTTPS con túnel SSH
pruebas/autocheck.js  autochequeo de cálculos, login, plan, asistente y escáner
```

## 8. Pruebas

```
node pruebas/autocheck.js
```

Cubre IMC y calorías, topes de comida, cuentas con correo, generación del plan (4 comidas y macros cercanos al objetivo), respuestas del asistente, deportes y detección de color del escáner.

## 9. Límites conocidos de la beta

- Cuentas y datos **locales**: no se sincronizan entre dispositivos y no hay recuperación de clave (el hash es de prototipo; no uses claves reales).
- El **asistente** es de reglas (no un modelo de lenguaje) y el **escáner** acierta con platos simples y de color dominante; falla con guisos mezclados.
- El IMC y los consejos son referencias generales, no diagnóstico médico.
- Sin conexión la app sigue funcionando: es toda local.
