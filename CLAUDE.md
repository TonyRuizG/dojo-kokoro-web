# Dojo Kokoro Karate-Do Shotokan: sitio web (instrucciones para Claude)

Sitio web estático de Dojo Kokoro Karate-Do Shotokan, dojo de Santa Bárbara de Heredia, Costa Rica. Esta guía reúne la arquitectura, los comandos, las reglas de publicación y las decisiones de contenido y diseño aprobadas para mantener el sitio.
Dominio oficial (desde la 4.4.4): https://dojokokoro.com (Cloudflare Registrar y Workers; `www` redirige con 301 al dominio sin `www`). Sale de `src/site.json` → `url`, de donde se generan canonical, Open Graph, datos estructurados, sitemap y robots.txt.
La dirección técnica del Worker (https://dojo-kokoro-web.anthony-ruiz-g22.workers.dev) sigue activa: no la quites. El dominio, DNS, redirecciones y los comandos de compilación y despliegue se manejan desde el panel de Cloudflare. La configuración del Worker (nombre, fecha de compatibilidad, carpeta `dist`, `not_found_handling: "404-page"` y `html_handling: "auto-trailing-slash"`) vive en `wrangler.jsonc`: no agregues ahí `routes` ni dominios (sin `routes`, `workers.dev` sigue activo) y mantén `name` igual al del Worker en el panel.

## Criterios de trabajo y verificación
- No inventes datos (logros, grados, títulos, fotos, fechas, datos institucionales). Si falta algo, pídelo y anótalo en `docs/PENDIENTES.md`.
- No afirmes lo que no verificaste (sitio en vivo, celulares reales, tipografías reales).

## Arquitectura (no reconstruir ni agregar frameworks)
- Generador sin dependencias: `build.mjs` (Node 18 o superior). Sin React, Vite ni Next.js.
- `src/pages` (index, nuestro-dojo, programa-educativo, 404), `src/partials`, `src/data` (valores, logros, galería), `src/site.json` (URL, contacto, redes, mensajes de WhatsApp), `src/css`, `src/js`, `src/assets`.
- Comandos: `node build.mjs` (genera `dist/`), `node tools/revisar-sitio.mjs` (revisor de contenido y enlaces), `node tools/servir.mjs dist 8080` (servidor local).
- Pruebas en navegador (Playwright): `tools/pruebas/` (final, valores, layout, contraste). Requieren `npm i --no-save playwright` y `npx playwright install chromium`; no se agrega Playwright a `package.json`.
- Marcadores opcionales en las páginas: `<!--LOGROS-->` (solo si hay logros), `<!--SINLOGROS-->` (solo si no hay), `<!--GALERIA-->`. Los bloques `<!--PENDIENTE-->` solo se ven con `SHOW_PENDING=true`.

## Publicación
- Cloudflare Workers Builds publica la rama `main` del repositorio TonyRuizG/dojo-kokoro-web: lo que llega a `main` se publica solo.
- Prefiere trabajar en ramas independientes y pull requests, que fusiona el responsable del proyecto. No publiques directamente en `main` sin autorización expresa del responsable del proyecto.
- Para comprobar la compilación: `gh api repos/TonyRuizG/dojo-kokoro-web/commits/<sha>/check-runs` (si hay `gh`). Al leer el sitio publicado con herramientas web, pide `/index.html` o una ruta distinta: algunas herramientas guardan la página en caché unos 15 minutos.

## Versiones y entregas
- La versión vigente está al inicio de `docs/CAMBIOS.md` («Versión actual: 4.x»). La cuarta interfaz es la 4.0 (identidad visual oficial); cada tanda de cambios sube el número (4.1, 4.2…).
- Al terminar una tanda: sube «Versión actual», agrega una sección al final de `docs/CAMBIOS.md`, y ajusta `docs/PENDIENTES.md` y `README.md` si cambió algo.
- Si el responsable del proyecto pide un zip, nómbralo `dojo-kokoro-web-v4.X.zip`, sin `dist/`, `dist-local/`, `respaldo-original/`, `node_modules/` ni `.git/`, y comprueba que no lleve datos privados.
- Antes de publicar: `node build.mjs` y `node tools/revisar-sitio.mjs` sin errores. Si tocaste maquetación, formulario o valores, corre también `tools/pruebas/`.

## Reglas de contenido (decisiones aprobadas)
Privacidad (el repositorio es PÚBLICO):
- No publicar precios, tarifas, inversiones ni condiciones económicas, ni teléfonos o correos personales, ni el nombre legal completo (usar «Sensei Anthony Ruiz»). El único contacto público es el WhatsApp oficial +506 8514-5922 (`src/site.json`). Excepción aprobada (4.4.1): en «Respaldo» se enlazan los canales oficiales de ISKF Costa Rica (sitio y Facebook) y del CCDR de Santa Bárbara (correo institucional y Facebook), guardados en `src/site.json` → `respaldo`, para que cualquiera pueda verificar ese respaldo; `tools/revisar-sitio.mjs` solo acepta esos correos.
- Tampoco se publican mensualidades, matrículas, descuentos, becas, promociones ni diferencias de costo entre sedes, ni preguntas frecuentes o campos de formulario sobre dinero: las condiciones se conversan con cada persona. Lo único económico que se publica es que la primera clase es gratis.
- No publicar fechas de apertura o inauguración que el responsable del proyecto no haya confirmado, ni cuentas regresivas o campañas de lanzamiento. La sede Sta. Bárbara Centro sigue como «PRÓXIMAMENTE».
- `respaldo-original/` es PRIVADO (material privado y lista de datos prohibidos). Está en `.gitignore`, vive solo en la computadora del responsable del proyecto y no se sube nunca. Si existe, `tools/revisar-sitio.mjs` la usa para buscar fugas.
- No usar contenido del sitio de ISKF Costa Rica. Solo logos autorizados para el proyecto (ISKF Costa Rica en rojo y CCDR; ya tiene aprobación de ambos).
- Sin estadísticas tipo «20+ alumnos».

Contenido aprobado:
- Inicio (desde la 4.4, «Inicio esencial»): portada, filosofía con las tres tarjetas (cuerpo, mente, espíritu), frase azul, senseis en resumen, horarios con la sede al lado, cinco preguntas, accesos compactos a las otras páginas y «Empieza hoy». Kihon, Kata y Kumite, la progresión por cinturones y los perfiles completos de los senseis viven solo en Nuestro dojo: no volver a explicarlos en Inicio. En la portada solo va el botón «Ver horarios».
- Misión y visión oficiales, textuales, en Nuestro dojo (no van en Inicio). No cambiarlas.
- Ocho valores (`src/data/valores.json`): textos aprobados y SIN japonés (no se puede verificar). No cambiarlos sin autorización. El Dojo Kun va aparte de los valores.
- Senseis Anthony y Camila Ruiz como iguales (tarjetas del mismo tamaño), con recuadros «Seleccionado/a Nacional» y «1er Dan». Sin «Rol» ni «Enseñanza».
- Historia: dojo fundado en 2023 por dos hermanos; se presentó la oportunidad de unirse al CCDR de Santa Bárbara.
- Logros: por ahora ninguno publicado; la sección dice «Construye una historia con nosotros».
- Galería: «PRÓXIMAMENTE» hasta tener fotos reales (con permiso de los padres si salen menores).
- Camino deportivo: Iniciación → Formación → Competencia → Alto rendimiento, sin prometer selección ni clasificación.
- Cinturones y su significado (Nuestro dojo, `#significado-cinturones`, desde la 4.4.1): sección independiente, después de Criterios de evaluación y antes de Desarrollo deportivo; fondo azul noche y ocho tarjetas marfil (Blanco, Amarillo, Naranja, Verde, Azul, Morado, Café y Negro) con nombre japonés y frase breve; al pasar el cursor, tocar o usar el teclado, la tarjeta se amplía por dentro (no es ventana flotante). Textos aprobados: morado tiene 2 niveles, café 3, y en negro empiezan los grados dan (Sho-dan, Ni-dan, San-dan…) sin afirmar cuántos hay en total. No usar cinturones como divisores decorativos entre secciones (idea descartada).
- Criterios de evaluación (Nuestro dojo, `#criterios`): sección independiente que sigue a la progresión por cinturones de `#metodologia` (`#cinturones`) y precede a la sección independiente «Cinturones y su significado». Cuatro tarjetas (Kihon, Kata, Kumite, Espíritu y actitud) y el cierre «Los exámenes reflejan el progreso, no la perfección.», con textos textuales aprobados. Sin kanji ni requisitos por cinturón: es una explicación general, no un reglamento de exámenes.
- Programa educativo: sin precios; las condiciones se acuerdan con cada institución.
- Ubicación: «Sede Birrí» (Salón Comunal de ADI Birrí) y «Sede Sta. Bárbara Centro: PRÓXIMAMENTE». Botones de Google Maps y Waze, sin mapa incrustado. Desde la 4.4 es una tarjeta (`#ubicacion`) dentro del bloque de horarios de Inicio.
- Formulario de WhatsApp: el mensaje está en `src/site.json`. No muevas el diseño al salir de un campo: se pierde el clic en el botón de enviar.
- Identidad visual oficial (desde la 4.0, colores del logotipo): azul Kokoro #272F6A, verde Kokoro #79C8A2 y negro #000000. Complementarios: azul noche #12182D (portadas, fondos oscuros, pie) y marfil #F6F3EA (fondos claros); también azul grisáceo #AAB6CC (texto secundario sobre oscuro) y verde hondo #2A7352 (solo texto verde sobre fondo claro, por contraste). Todo vive como variables al inicio de `src/css/00-base.css`; no escribas colores sueltos.
- El rojo ya no es color de la interfaz: solo queda en los mensajes de error del formulario (`--error`) y en logos o banderas de terceros, que no se recolorean.
- Uso del color: azul para títulos, bordes, íconos y bandas de marca; verde para botones de acción, acentos sobre fondo oscuro, estados activos, hover y foco. Nunca texto verde ni blanco sobre verde: sobre verde el texto va en azul noche. Mantén la alternancia de secciones claras y oscuras.
- Botones: principal verde con texto azul noche (`btn-main--verde`); secundario azul noche o azul Kokoro (`btn-main--ink`, `btn-main--azul`). El pulso suave (3,6 s, `cta-h--pulso`) es solo para «¡Primera Clase Gratis!» del encabezado; no animes otros botones así.
- Tipografías: Oswald (títulos), DM Sans (texto), Noto Serif JP (kanji decorativos).
- Radios concéntricos (desde la 4.4.2): el diseño es de esquinas rectas; donde un elemento redondeado va dentro de otro, el contenedor declara `--R`, `--b` y `--p` (sin unidades) y el hijo usa `.r-in` o, si la separación es grande, `.r-in--full` con `--own` (`src/css/01-layout.css`). No escribir radios sueltos en esos pares.
- Acomodo suave del desplazamiento (desde la 4.4.1): solo en Inicio, con `scroll-snap-type: y proximity` (nunca `mandatory`), sin interceptar la rueda ni el toque; se apaga con movimiento reducido y mientras se usa el formulario, incluido el instante de presionar su botón (si no, el clic se pierde) (`src/css/01-layout.css`). Los saltos a secciones dejan cada sección justo debajo del encabezado compacto (71 px, `scroll-padding-top`), que se queda visible mientras dura el salto: si cambia la altura del encabezado, ajustar ese valor.
- Movimiento y usabilidad (desde la 4.4.3): duraciones solo con `--dur-fast` (120 ms: hover, presión, foco, colores), `--dur-base` (200 ms: abrir, cerrar, indicadores), `--dur-slow` (400 ms: menú, paneles), `--dur-intro` (900 ms: entrada de la portada) y la curva `--ease-out` (`src/css/00-base.css`); con movimiento reducido valen 0. Lo que se toca mide al menos 44 × 44 px (enlaces pequeños: área invisible en `01-layout.css`, «Área táctil mínima»). En tabletas y pantallas táctiles la barra lateral usa el botón con panel (`(pointer: coarse)`, igual en `04-snav.css` y `site.js`). Con el menú o el panel de secciones abiertos la página se atenúa y tocar fuera los cierra; con un valor o cinturón abierto, las demás tarjetas se atenúan. Títulos con revelado por máscara (`reveal`). El botón del formulario muestra ✓ 1,4 s al enviar (`.ico-swap`).
- Espaciado (desde la 4.3): `--sec-y` (espacio vertical de las secciones) y `--h2-k` (escala de los títulos de sección) viven en `src/css/00-base.css`. Inicio usa un `--sec-y` menor con la clase `pg-inicio` de `<body>` (`src/css/01-layout.css`); cada página lleva su clase `pg-<nombre>`. El título de las portadas también se limita por la altura de la pantalla (`vh`) para caber en portátiles pequeños: no quitar ese límite. Las tarjetas con poco texto no llevan alturas mínimas grandes y sus kanji van como marca de agua en una esquina. En celular, las cuadrículas compactas (Dojo Kun, etapas deportivas, criterios) se quedan en dos columnas cuando el ancho alcanza.

## Pendientes
Están en `docs/PENDIENTES.md` (cinturones, calendario de torneos, fotos reales, cartas de respaldo, revisión de kanji decorativos).
