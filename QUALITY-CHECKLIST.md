# Kokoro Web · Lista de control de calidad

> **Estado:** describe las verificaciones del sitio tal como está implementado (versión 4.4.4, con la configuración `wrangler.jsonc` descrita en `docs/CAMBIOS.md`, sección 24). Los estados corresponden a la revisión del **9 de diciembre de 2026**. No crea reglas visuales ni de contenido.
>
> **Fecha de referencia:** se actualiza en cada revisión completa del documento, no en cada cambio individual. Entre revisiones, el estado de una fila cambia solo cuando hay evidencia nueva sobre esa fila.
>
> **Relación con otros documentos:**
> - reglas visuales: [`DESIGN.md`](DESIGN.md);
> - componentes y su funcionamiento: [`COMPONENT-INVENTORY.md`](COMPONENT-INVENTORY.md);
> - contenido, privacidad y publicación: [`CLAUDE.md`](CLAUDE.md);
> - comandos e instalación: [`README.md`](README.md).
>
> Si esta lista no coincide con el sitio o con las pruebas, se corrige la lista.

## 1. Propósito y alcance

**Qué es:** una herramienta para auditar el estado actual de Kokoro Web. La lista:
- evalúa el sitio tal como está frente a criterios existentes: los de `CLAUDE.md`, las reglas oficiales de `DESIGN.md` y las comprobaciones que hacen las herramientas del repositorio;
- registra qué cumple, qué no cumple y qué no se ha podido verificar;
- documenta, para cada comprobación, el método, el resultado, la evidencia y sus limitaciones.

**Qué no es:** una lista de tareas, un registro de deuda técnica ni un plan de versiones. La lista:
- no genera tareas, compromisos, prioridades ni obligaciones de corrección;
- no determina qué debe implementarse en versiones futuras.

Las mismas comprobaciones se repiten cuando un cambio afecta a una pieza del sitio. La sección 12 resume cuáles corresponden antes y después de publicar.

**Qué cubre:**
- las cuatro páginas generadas: Inicio, Nuestro dojo, Programa educativo y la página 404;
- el formulario de WhatsApp y los componentes interactivos (menú, barra lateral, valores, cinturones, preguntas frecuentes);
- metadatos, respuestas HTTP y publicación en Cloudflare Workers.

**Qué no garantiza:**
- conformidad certificada con WCAG ni con ninguna otra norma;
- funcionamiento en navegadores, dispositivos o lectores de pantalla que no se probaron;
- métricas de rendimiento, que no se han medido;
- la ausencia de errores en lo que ninguna prueba cubre (sección 11).

Un estado «Verificado» o «No cumple» vale para la fecha, el navegador y el entorno en que se comprobó. Un cambio posterior en la pieza afectada devuelve la fila a «Pendiente».

## 2. Clasificación de resultados

### 2.1 Estados

| Estado | Significado |
|---|---|
| **Verificado** | Se comprobó y cumple el criterio. Hay evidencia: salida de un script, respuesta HTTP registrada u observación en un navegador. |
| **No cumple** | Se comprobó y no cumple un criterio vigente. La nota indica dónde está registrada la evidencia. |
| **Pendiente** | No se ha comprobado o no existe evidencia suficiente. Incluye las pruebas incompletas o no concluyentes y las piezas que cambiaron desde la última comprobación. |
| **No aplicable** | El criterio no corresponde a la pieza o a la situación revisada. |

Reglas para asignar un estado:
- lo que solo se supone, por ejemplo por el comportamiento normal del HTML, queda «Pendiente»;
- una prueba incompleta es «Pendiente», no «No cumple»;
- «No cumple» exige un criterio vigente, de `CLAUDE.md`, `DESIGN.md` (reglas oficiales) o de esta lista, y evidencia de la desviación. Las observaciones y las posibles mejoras no son criterios y nunca se marcan como «No cumple»;
- un estado solo cambia con evidencia nueva.

Qué significa «No cumple»:
- una comprobación encontró una desviación respecto a un criterio vigente;
- no indica que la desviación sea reciente: puede ser anterior a la fecha de referencia;
- no implica que deba corregirse de inmediato ni en una versión determinada;
- no genera por sí mismo una tarea ni una obligación de desarrollo;
- la decisión de corregirla, si corresponde, se toma por separado y fuera de esta lista.

### 2.2 Métodos de verificación

La columna «Método» indica cómo se obtuvo la evidencia. Un mismo estado puede venir de métodos con distinta solidez.

| Método | Qué es |
|---|---|
| **Script** | Comprobación automatizada y repetible con las herramientas del repositorio: `tools/revisar-sitio.mjs` o una prueba de `tools/pruebas/` (`final`, `valores`, `layout`, `contraste`). Se vuelve a correr en cada cambio. |
| **Puntual** | Comprobación hecha una vez, sin una prueba automatizada que la repita. Se hizo en Chromium (navegador o Playwright fuera del repositorio) y vale para la fecha de referencia; un cambio en la pieza obliga a repetirla. |
| **Manual** | Revisión hecha por una persona, en el navegador o sobre el código. |
| **Producción** | Comprobación del sitio publicado (`dojokokoro.com` y `workers.dev`), por consulta HTTP o en el navegador. |
| **Dispositivo** | Prueba en un celular o una tableta físicos. |
| **Lector** | Comprobación con un lector de pantalla (NVDA, VoiceOver, TalkBack). |

Las pruebas de `tools/pruebas/` usan Chromium con el servidor local `tools/servir.mjs`. La emulación de dispositivos no sustituye a un dispositivo físico.

## 3. Accesibilidad

### 3.1 Comprobaciones automatizadas

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| `lang="es"` en todas las páginas | Script (`final`) | Verificado | Incluye la página 404 |
| Un solo `h1` por página | Script (`revisar`, `final`) | Verificado | |
| Encabezados sin saltos de nivel | Script (`final`) | Verificado | `final` lo informa como aviso, no como fallo |
| Toda imagen con `alt`; decorativas con `alt=""` | Script (`revisar`, `final`) | Verificado | `final` revisa además que no haya imágenes rotas |
| Enlaces y botones con nombre accesible | Script (`final`) | Verificado | |
| Sin `id` duplicados | Script (`final`) | Verificado | |
| Campos del formulario con `<label for>` | Script (`revisar`) | Verificado | |
| Errores del formulario asociados al campo (`aria-invalid`, `aria-describedby`), foco en el primer campo con error y estado visible con enlace de respaldo | Script (`final`) | Verificado | El estado usa `role="status"` y `aria-live="polite"` |
| Valores: teclado y Escape | Script (`valores`) | Verificado | |
| Preguntas frecuentes con Enter y Espacio, con foco visible | Script (`final`) | Verificado | |
| Campos y botón del formulario de al menos 44 px de alto | Script (`final`) | Verificado | Escritorio y celular |
| Menú móvil: `aria-expanded` y Escape | Script (`final`) | Verificado | |
| Cinta de lemas: pausa con el cursor y con el foco del teclado, prioridad de la pausa manual, toques, movimiento reducido (también al cambiar con la página abierta), quieta y sin botón sin JavaScript, sin saltos al reanudar y orden de Tab | Script (`final`) | Verificado | Chromium a 1440 px e iPhone 13 emulado; Safari y Firefox sin probar |
| Botón de la cinta: 44 × 44 px, anillo de foco completo dentro de la banda, sin cruzarse con la barra lateral y contraste de al menos 3:1 | Script (`final`) | Verificado | A 360, 390, 768, 1024, 1280 y 1440 px |
| Contraste del texto en los escenarios que revisa `contraste.mjs` (umbrales AA: 4,5:1, o 3:1 para texto grande) | Script (`contraste`) | Verificado | A 390 px: 0 textos bajo el mínimo en las tres páginas. A 1440 px: 5 avisos por página, todos en el encabezado transparente; son falsos positivos (ver abajo). No equivale a una certificación de conformidad WCAG |
| Movimiento reducido en los valores | Script (`valores`) | Verificado | Sin transición ni desplazamiento |

**Alcance de `contraste.mjs`.** El script:
- revisa Inicio, Nuestro dojo y Programa educativo a 1440 × 900 y a 390 × 844 (no la página 404);
- mide el texto visible, sin contar el oculto a lectores de pantalla, las ventanas de valores cerradas ni el contenido de preguntas cerradas;
- calcula el fondo con los colores de fondo de los elementos que contienen el texto; cuando el fondo es una imagen o un degradado, lo marca pero no lo mide;
- no revisa el contraste de íconos, bordes ni contorno de foco, los estados de hover y foco ni los componentes abiertos;
- informa los resultados, pero no falla: termina con código 0 aunque encuentre textos bajo el mínimo.

**Falsos positivos conocidos.** A 1440 px, el encabezado es transparente y se dibuja sobre la portada azul noche, que no lo contiene. Por eso el script compara su texto con el fondo marfil de la página. Afecta a «KOKORO», «KARATE-DO · SHOTOKAN» y a los enlaces de navegación. El contraste real sobre azul noche, calculado a mano, es de 15,9:1 para el marfil y de 8,9:1 para el verde (el 1,79 que informa el script es verde sobre marfil). **El problema del script no está resuelto**: cada ejecución vuelve a mostrar estos avisos.

### 3.2 Comprobaciones puntuales y manuales

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| Recorrido completo con Tab: todos los controles visibles alcanzables, en orden | Puntual (teclado emulado, 1440 y 390 px) | Verificado | La parada nueva de Inicio (botón de la cinta, entre «Ver horarios» y Filosofía) la comprueba `final` |
| Recorrido con un teclado físico | Manual | Pendiente | |
| Foco visible en todos los controles y nunca tapado por el encabezado | Puntual | Verificado | |
| «Saltar al contenido»: primera parada de Tab, visible al recibir el foco | Puntual (Chromium) | Verificado | |
| «Saltar al contenido» en Safari: el foco pasa a `<main>` | Manual | Pendiente | `<main>` no tiene `tabindex` |
| Referencias ARIA válidas (`aria-controls`, `aria-labelledby`, `aria-describedby`) | Puntual (análisis del HTML) | Verificado | |
| Cinturones: botones con `aria-expanded`, teclado, Escape devuelve el foco | Puntual | Verificado | Sin script propio |
| Kanji decorativos con `aria-hidden` y `lang="ja"` | Puntual (análisis del HTML) | Verificado | |
| Nombre accesible del `h1` de las portadas | Puntual | Pendiente | Los `<span>` del título no tienen espacio entre sí. Dos árboles de accesibilidad de Chromium dieron resultados distintos; confirmar con un lector de pantalla |
| Áreas táctiles de al menos 44 × 44 px (`CLAUDE.md`) en el resto de los controles | Puntual (390 px) | Pendiente | Cajas visibles: ninguna menor de 24 px; enlaces del panel lateral, 44 px. El área invisible de los enlaces pequeños (`01-layout.css`) no se midió. El botón de la cinta mide 44 × 44 px (`final`) |
| Movimiento reducido en todo el sitio | Puntual | Verificado | Duraciones en 0, acomodo de Inicio apagado, cinta (quieta y sin botón; lo comprueba `final`), entrada de portada y pulso detenidos, sin transición entre páginas |
| Lectores de pantalla | Lector | Pendiente | No se ha probado ninguno. El botón de la cinta solo se revisó en el árbol de accesibilidad de Chromium |
| Zoom del navegador al 200 % y ancho de 320 px | Manual | Pendiente | `layout` empieza en 360 px |
| Modo de alto contraste del sistema (`forced-colors`) | Manual | Pendiente | El CSS no tiene reglas para ese modo |

## 4. Responsive y presentación

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| Sin desborde horizontal ni palabras cortadas en 9 tamaños (1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 412 × 915, 390 × 844, 375 × 667, 360 × 740) | Script (`layout`) | Verificado | Inicio, Nuestro dojo y Programa educativo; la página 404 no está incluida |
| Ventanas de los valores dentro de la pantalla y sin desborde | Script (`valores`) | Verificado | 1440 × 900, iPhone 13, Pixel 5, iPad Mini y 375 × 667 (emulados) |
| Menú móvil: aparece, abre, cierra y navega | Script (`final`) | Verificado | |
| Imágenes WebP con ancho y alto declarados; carga diferida fuera de la primera pantalla | Puntual (análisis del HTML) | Verificado | |
| Encabezado: pasa a compacto al desplazarse | Manual | Pendiente | Sin script propio ni comprobación registrada |
| Barra lateral: aparece al salir de la portada y marca la sección actual; en pantallas táctiles usa el botón con panel | Puntual | Verificado | Sin script propio |
| Celular en horizontal | Manual | Pendiente | |
| Estabilidad visual (sin saltos al cargar) | — | Pendiente | No se ha medido el CLS |
| Dispositivos reales (iOS y Android, celular y tableta) | Dispositivo | Pendiente | Solo hay emulación |

Los cortes y el comportamiento por tamaño están descritos en `DESIGN.md` §8.

## 5. Navegación y experiencia de usuario

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| Las tres páginas cargan sin errores de consola; la 404 se sirve en una ruta inexistente | Script (`final`) | Verificado | Servidor local |
| Enlaces internos (incluida la navegación principal), imágenes, CSS, JS y anclas apuntan a archivos y secciones que existen | Script (`revisar`) | Verificado | 183 recursos |
| Indicador de sección en la barra lateral | Puntual | Verificado | Sin script propio |
| Estado de foco según `DESIGN.md` §2.6 | Puntual | Verificado | |
| Estados de hover y presión según `DESIGN.md` §2.6 | Manual | Pendiente | Sin revisión visual registrada |
| Menú móvil: Escape cierra | Script (`final`) | Verificado | |
| Panel lateral: Escape cierra | Manual | Pendiente | |
| Menú y panel lateral: tocar fuera cierra y la página se atenúa mientras están abiertos | Manual | Pendiente | En los valores, «tocar fuera» sí lo comprueba `valores` |
| Enlaces externos con `target="_blank"` y `rel="noopener"` | Script (`final`) | Verificado | |
| WhatsApp: número oficial y mensajes legibles | Script (`revisar`) | Verificado | 6 enlaces distintos |
| WhatsApp, Google Maps y Waze abren su aplicación en un celular | Dispositivo | Pendiente | |
| Transición entre páginas: breve y omitida con movimiento reducido | Puntual (Chromium) | Verificado | |
| Volver con «Atrás» después de la transición | Manual | Pendiente | Solo se revisó el código (`pageshow`) |
| Página 404 en local: con `servir.mjs` y con `wrangler dev` | Script (`final`) y puntual | Verificado | `final` revisa la 404 de `servir.mjs` (idioma, `h1`, enlaces, imágenes). Con `wrangler dev`: código 404 y «Camino perdido» |
| Página 404 en producción: ruta inexistente → código 404, `text/html`, página completa con CSS y JS | Producción | Verificado | En `dojokokoro.com` y `workers.dev`. `/404` responde 200 y lleva `noindex` |
| Redirecciones: `/nuestro-dojo` → `/nuestro-dojo/` (307); `/404.html` → `/404` (307); `www` y `http` → `https://dojokokoro.com/` (301) | Producción | Verificado | |

Sin JavaScript, el menú móvil no se abre y la navegación queda en el pie y el logo (`DESIGN.md` §4.9). Es el comportamiento documentado, no un fallo de esta lista.

## 6. Formularios e interactividad

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| Nombre: al menos 2 caracteres, sin contar espacios sobrantes; máximo 80 (`maxlength`) | Script (`final`) | Verificado | Rechaza el nombre de 1 letra; acepta cualquier carácter |
| Edad: entero de 1 a 99; rechaza «0», «100», «-3», «12.5», «1e1» y «abc» | Script (`final`) | Verificado | |
| Formulario vacío: errores visibles en los dos campos y foco en el nombre; los errores se ocultan al corregir | Script (`final`) | Verificado | |
| Nota de grupos visible y asociada al campo de edad | Script (`final`) | Verificado | |
| Mensaje de WhatsApp exacto, armado desde `src/site.json`; lo que escribe la persona no se interpreta como plantilla | Script (`revisar`, `final`) | Verificado | |
| El primer toque en «Enviar» abre WhatsApp: el diseño no se mueve al salir de un campo | Script (`final`) | Verificado | También un segundo envío |
| Enlace de respaldo a WhatsApp dentro del mensaje de estado | Script (`final`) | Verificado | |
| No guarda datos (`localStorage`, cookies) ni hace peticiones a terceros al enviar | Script (`final`) | Verificado | |
| Confirmación ✓ en el botón durante 1,4 s | Manual | Pendiente | Sin comprobación registrada |
| Formulario sin JavaScript | Manual | Pendiente | Según el marcado, envía a `wa.me` sin validar y sin el mensaje (`DESIGN.md` §4.9) |
| Valores: cursor, toque, teclado, Escape, tocar fuera, una sola ventana abierta, sin JavaScript visibles | Script (`valores`) | Verificado | |
| Cinturones: el cursor abre a los 180 ms; teclado y toque; Escape; las demás tarjetas se atenúan; sin JavaScript visibles | Puntual | Verificado | Sin script propio |
| Preguntas frecuentes: cinco preguntas, teclado y una abierta a la vez | Script (`final`) | Verificado | `final` revisa además que no mencionen montos |
| Preguntas frecuentes sin JavaScript | Manual | Pendiente | Usan `<details>` nativo; no se comprobó por separado |

El detalle de cada componente y sus estados está en `COMPONENT-INVENTORY.md` §8 y §13.

## 7. Rendimiento y carga

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| Un solo CSS y un solo JS, con versión en la URL; JS con `defer` | Puntual (HTML) | Verificado | |
| Compresión en producción | Producción | Verificado | zstd o Brotli, según el navegador |
| Imágenes WebP con tamaños declarados y carga diferida | Puntual (HTML) | Verificado | |
| Kanji decorativos: Noto Serif JP pedida solo con los caracteres usados (`text=`) | Puntual (HTML) | Verificado | |
| Fuentes de Google con `display=swap` y `preconnect` | Puntual (HTML) | Verificado | Son dos hojas de estilo externas que bloquean el primer dibujado |
| Core Web Vitals (LCP, CLS, INP) y Lighthouse | — | Pendiente | **No se han medido** |

**Pesos de referencia** (9 de diciembre de 2026):

| Recurso | Sin comprimir | Transferido en producción |
|---|---|---|
| Inicio (HTML) | 27,1 KB | 8,3 KB |
| Nuestro dojo (HTML) | 51,7 KB | 13,6 KB |
| Programa educativo (HTML) | 35,9 KB | 10,1 KB |
| Página 404 (HTML) | 9,4 KB | 3,4 KB |
| `styles.css` | 74,1 KB | 16,8 KB |
| `site.js` | 19,3 KB | 6,1 KB |
| Carpeta `assets/img` completa | 528 KB | — |

Son mediciones de referencia, no límites.

## 8. SEO y metadatos

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| `<title>`, descripción, canonical y Open Graph en cada página | Script (`revisar`) | Verificado | |
| Twitter Card (`summary_large_image`) | Puntual (HTML) | Verificado | |
| Canonical con la dirección pública de `src/site.json` | Script (`revisar`) | Verificado | `https://dojokokoro.com` |
| Un solo `h1` y `lang="es"` | Script (`revisar`, `final`) | Verificado | |
| `sitemap.xml` con las tres páginas y el dominio oficial | Producción | Verificado | La 404 no se incluye |
| `robots.txt`: permite todo e indica el sitemap | Producción | Verificado | |
| Página 404 con `noindex,follow` | Puntual (HTML) | Verificado | |
| Datos estructurados (JSON-LD) sin reseñas ni calificaciones | Script (`revisar`) | Verificado | |
| Datos estructurados en el validador de resultados enriquecidos | Manual | Pendiente | |
| Respuestas HTTP: páginas 200; rutas inexistentes 404 con la página; redirecciones según la sección 5 | Producción | Verificado | |

Observaciones que no son fallos:
- `/favicon.ico` responde con la página 404; los íconos que declara el HTML sí existen;
- el `lastmod` del sitemap toma la fecha de cada compilación;
- las descripciones de Inicio (172 caracteres) y Programa educativo (179) pueden mostrarse recortadas en buscadores.

## 9. Contenido, privacidad y consistencia

Las reglas completas están en `CLAUDE.md` («Reglas de contenido»). Esta tabla indica cómo se comprueban.

| Comprobación | Método | Estado | Nota |
|---|---|---|---|
| Misión y visión oficiales, textuales | Script (`revisar`) | Verificado | |
| Ocho valores con nombre y descripción completos | Script (`revisar`) | Verificado | |
| Otros textos aprobados (cinturones, criterios de evaluación, historia) sin cambios no autorizados | Manual | Pendiente | Ningún script los compara; se revisan en el diff de cada cambio |
| Único teléfono: el WhatsApp oficial; únicos correos: los institucionales de respaldo (`src/site.json` → `respaldo`) | Script (`revisar`) | Verificado | |
| Sin precios ni montos | Script (`revisar`) | Verificado | El script detecta símbolos y monedas |
| Sin mensualidades, matrículas, descuentos, becas ni promociones | Puntual (búsqueda en `dist/`) | Verificado | El script no busca esas palabras |
| Sin fechas de apertura o lanzamiento ni textos internos o provisionales | Script (`revisar`) | Verificado | |
| Lista privada de datos prohibidos | Script (`revisar`, si existe la carpeta privada local) | Pendiente | La carpeta no estaba disponible en la última revisión |
| Sedes: «Sede Birrí» y «Sede Sta. Bárbara Centro: PRÓXIMAMENTE»; botones de Google Maps y Waze, sin mapa incrustado | Script (`revisar`) | Verificado | |
| Logros: sin logros publicados, se muestra «Construye una historia con nosotros» | Puntual | Verificado | |
| Galería: «Próximamente» mientras no haya fotos reales | Puntual | Verificado | |
| Fotografías de alumnos con autorización (de madres, padres o encargados si son menores) | Manual | No aplicable | No hay fotos de alumnos publicadas |
| Enlaces oficiales (Instagram, Facebook, ISKF Costa Rica, CCDR) presentes | Puntual | Verificado | Que los sitios externos sigan disponibles no se comprueba |
| Identidad Kokoro: paleta oficial, uso del color por función, botones y tipografías según `DESIGN.md` | Manual (revisión del código) | Verificado | Salvo los puntos de la fila siguiente |
| Colores solo mediante las variables de `src/css/00-base.css`, y duraciones y curvas solo con las variables de movimiento (`CLAUDE.md`) | Manual (revisión del código) | No cumple | Registrado en el anexo de `DESIGN.md`: colores escritos a mano en el CSS (A1), en atributos `style` (A2) y en el trazo del enso (A3), y curvas propias en la barra lateral (A10). Las excepciones justificadas de `DESIGN.md` §2.5 y §2.7, como logos y banderas de terceros, no cuentan |

## 10. Verificación técnica y publicación

| Paso | Comando o lugar | Cuándo | Resultado esperado | Última comprobación |
|---|---|---|---|---|
| Generar el sitio | `node build.mjs` (o `npm run build`) | Siempre | «4 páginas generadas en dist/» | Verificado |
| Revisar contenido y enlaces | `node tools/revisar-sitio.mjs dist` (`npm run revisar` hace los dos pasos) | Siempre | Sin errores; termina con código 1 si encuentra alguno | Verificado (183 recursos) |
| Pruebas de navegador | `npm run pruebas` (genera el sitio y corre `final`, `valores` y `layout`) | Si cambian maquetación, formulario, valores o interacción | 0 fallos, consola sin errores | Verificado |
| Contraste | `node tools/pruebas/contraste.mjs` | Si cambian colores, tipografía o fondos | 0 a 390 px; a 1440 px, solo los avisos conocidos del encabezado | Verificado |
| Configuración de Wrangler | `npx wrangler@<versión> deploy --dry-run` (lee `wrangler.jsonc` sin publicar) | Si cambia `wrangler.jsonc` | Lee la configuración y los archivos de `dist` | Verificado (Wrangler 4.172.1) |
| Página 404 como en producción | `npx wrangler@<versión> dev` y abrir una ruta inexistente | Si cambian `wrangler.jsonc` o la página 404 | 404 con «Camino perdido» | Verificado |
| Publicación | Panel de Cloudflare: *Workers & Pages → dojo-kokoro-web → Deployments → View build history* | Al integrar | La compilación del commit de `main` terminó con éxito y su versión es la implementación activa (*Active Deployment*) | Verificado (registro de la compilación y comprobación de GitHub del commit) |
| Comprobación posterior | Sitio publicado | Después de cada publicación | Tres páginas 200; ruta inexistente 404 con la página; `www` 301; el cambio visible tras recargar con `Ctrl+Shift+R` | Verificado |
| Revisión del cambio | Rama y Pull Request hacia `main` | Siempre | Revisión antes de integrar | — |

**Compilación de producción y vistas previas.**
- Solo las compilaciones de `main`, la rama de producción, publican el sitio: crean una versión y, con el comando de despliegue actual, la vuelven activa.
- Las compilaciones de otras ramas son de vista previa: no publican en `dojokokoro.com`. Según la documentación de Cloudflare, se activan o desactivan en *Settings → Build → Branch control*; ese ajuste no se ha revisado en el panel de este Worker.
- El resultado de cada compilación también aparece en GitHub, como la comprobación «Workers Builds: dojo-kokoro-web» del commit: icono de estado junto al commit, luego *Details*. Es una consulta complementaria, no un paso obligatorio. En un commit de `main` corresponde a producción; en otra rama, a una vista previa.
- La confirmación final es la comprobación posterior en el sitio publicado.

Notas:
- Las pruebas de navegador requieren `npm i --no-save playwright && npx playwright install chromium`. Playwright no se agrega a `package.json`.
- Wrangler no es dependencia del proyecto: `npx` lo descarga en la caché de npm. `wrangler dev` crea la carpeta `.wrangler/`, que no está en `.gitignore`; hay que borrarla después.
- `tools/servir.mjs` no se comporta igual que producción: redirige con 301 en vez de 307 y no reproduce las cabeceras. Para el comportamiento de Cloudflare, usar `wrangler dev`.

## 11. Cobertura actual y limitaciones

| Área | Lo que cubren las herramientas | Lo que no |
|---|---|---|
| Componentes | Formulario, menú móvil, preguntas frecuentes, valores, metadatos, enlaces | Sin prueba propia: cinturones, barra lateral, «Saltar al contenido», encabezado compacto, transición entre páginas, maquetación de la 404 y movimiento reducido fuera de los valores |
| Navegadores | Chromium | Safari y Firefox no se han probado |
| Lectores de pantalla | — | Ninguno probado |
| Dispositivos | Emulación en Chromium | Ningún dispositivo real |
| Zoom y anchos | 9 tamaños de 360 a 1920 px | 320 px, zoom al 200 % y 400 %, celular en horizontal |
| Rendimiento | Pesos y compresión medidos a mano | Core Web Vitals y Lighthouse sin medir |
| Cabeceras HTTP | — | No hay cabeceras de seguridad. Los recursos con versión en la URL se sirven con `max-age=0, must-revalidate`. Ninguna prueba revisa el sitio publicado |
| CI | Compilación de Cloudflare en `main` | No existe CI en GitHub (no hay carpeta `.github/`). En las compilaciones de vista previa revisadas hubo fallos: la del último commit de cada una de las 12 ramas consultadas falló, entre el 30 de octubre y el 9 de diciembre de 2026, incluida una rama que ya tenía `wrangler.jsonc`. La causa no se ha investigado. Con esos datos no se puede afirmar que todas las compilaciones de rama fallen, pero por ahora no sirven como señal de calidad |
| Contenido | Reglas públicas de `revisar-sitio.mjs` | La lista privada de prohibidos solo se aplica si la carpeta privada existe en la computadora |
| Pruebas | `contraste` existe | No forma parte de `npm run pruebas`, termina con código 0 aunque encuentre avisos y da falsos positivos en el encabezado a 1440 px (sección 3.1) |

## 12. Lista de revisión antes de publicar

**Siempre**
- [ ] El cambio está en una rama con Pull Request, no directamente en `main`.
- [ ] `npm run revisar` termina sin errores.
- [ ] El diff no agrega datos privados, montos, fechas no confirmadas ni cambios a textos aprobados sin autorización (`CLAUDE.md`).

**Si cambian maquetación, formulario, valores u otra interacción**
- [ ] `npm run pruebas` sin fallos.
- [ ] Recorrido con Tab de lo que cambió: foco visible y orden lógico.
- [ ] Revisión en un ancho de celular emulado.

**Si cambian colores, tipografía o fondos**
- [ ] `node tools/pruebas/contraste.mjs`, sin avisos nuevos fuera de los conocidos del encabezado.
- [ ] El cambio respeta `DESIGN.md`.

**Si cambian `wrangler.jsonc` o la página 404**
- [ ] `npx wrangler@<versión> deploy --dry-run` lee la configuración.
- [ ] `wrangler dev`: una ruta inexistente responde 404 con la página. Borrar `.wrangler/` al terminar.

**Después de integrar**
- [ ] En el panel de Cloudflare (*Deployments → View build history*), la compilación de `main` terminó con éxito y su versión es la activa.
- [ ] En `https://dojokokoro.com`: las tres páginas responden 200, una ruta inexistente muestra la página 404 con código 404 y `www` redirige con 301.
- [ ] El cambio se ve en el sitio tras recargar con `Ctrl+Shift+R`.
- [ ] `docs/CAMBIOS.md` actualizado (versión actual y sección nueva), y `README.md` si cambió algo que describe.
