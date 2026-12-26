# Kokoro Web · Inventario de componentes

> **Estado:** describe la implementación actual del sitio (versión 4.4.4). No crea reglas visuales.
>
> **Relación con otros documentos:**
> - las reglas visuales están en [`DESIGN.md`](DESIGN.md);
> - las de contenido, privacidad y publicación, en [`CLAUDE.md`](CLAUDE.md).
>
> Si este inventario no coincide con el código, se corrige el inventario.

## 1. Cómo leer este inventario

**Propósito.** Sirve para saber qué piezas tiene el sitio, dónde están, cómo funcionan y en qué páginas aparecen.

Cada entrada se describe con dos datos: **qué es** (su clase) y **de dónde sale su código** (su origen).

### Qué es cada entrada (clase)

| Clase | Significado |
|---|---|
| **Componente** | Pieza con función y clases propias |
| **Grupo** | Varias piezas relacionadas que se documentan juntas, como las tarjetas de una página o los elementos decorativos. Cada pieza conserva su propia clase y su propio origen |
| **Utilidades** | Clases de base que usan otros componentes: contenedores, textos y animaciones |
| **Decorativo** | Elemento cuya función es principalmente estética |
| **Patrón** | Estructura de composición que organiza componentes; no es una pieza visual |
| **Interno** | No aparece en el sitio publicado |

### De dónde sale su código (origen)

| Origen | Qué comparten | Significado | Ejemplos |
|---|---|---|---|
| **Compartido** | Marcado y estilos | Es una misma pieza: un parcial, una función de `build.mjs` o `layout.html` la insertan en varias páginas. Un cambio en ese origen llega a todas | Encabezado, pie, etapas, respaldo |
| **Compartido por CSS** | Solo estilos | Varias páginas usan las mismas clases, pero el marcado está escrito en cada una: idéntico, adaptado o en versiones distintas. Un cambio de CSS llega a todas; un cambio de texto o de estructura hay que hacerlo en cada copia | Senseis, progresión, Bunkai |
| **Específico** | — | Se usa en una sola página o sección. Un parcial que solo usa una página también es específico (`ticker.html`) | Formulario, cinturones |
| **Parecidos** | Nada | Se ven iguales o cumplen la misma función, pero cada uno declara sus propias clases y reglas | Llamados finales, barras superiores |
| **Mixto** | Depende de cada parte | Una misma entrada combina orígenes distintos. La entrada indica el origen de cada parte | Portada: marcado escrito en cada página y fondo en el parcial `hero-bg.html` |

**Marcas:**
- **Generado:** lo arma `build.mjs` a partir de datos o de la configuración de la página.
- **Condicional:** solo aparece con ciertos datos.
- **Con variantes:** tiene versiones mediante un modificador (`--algo`) o un contexto.

**La semejanza visual no basta.** Que dos piezas se vean iguales no indica que compartan código. El origen depende de dónde están su marcado y sus estilos, no de su aspecto.

**Referencias.** Se citan archivos y clases:
- estilos: `00-base.css` a `07-programa.css`, en `src/css/`;
- páginas: `src/pages/`;
- parciales: `src/partials/`;
- comportamiento: `src/js/site.js`.

Los números de línea solo aparecen como orientación en el §14 y pueden cambiar con cualquier edición.

**Páginas:** Inicio (**I**), Nuestro dojo (**D**), Programa educativo (**P**) y **404**.

## 2. Mapa general de componentes

| Entrada | Clase | Origen y marcas | Páginas | Archivos principales | § |
|---|---|---|---|---|---|
| Base y utilidades | Utilidades | Compartido por CSS | Todas | `00-base.css`, `01-layout.css` | 3 |
| Encabezado y botón de llamado | Componente | Compartido, con variantes | Todas | `header.html`, `02-header.css`, `build.mjs`, `site.js` | 4.1 |
| Menú móvil | Componente | Compartido (dentro de `header.html`) | Todas | `header.html`, `02-header.css`, `site.js` | 4.2 |
| Barra lateral de secciones | Componente | Compartido, generado | I, D, P | `build.mjs`, `04-snav.css`, `site.js` | 4.3 |
| Pie | Componente | Compartido | Todas | `footer.html`, `05-sections.css` | 4.4 |
| Saltar al contenido | Componente | Compartido | Todas | `layout.html`, `00-base.css` | 4.5 |
| Portada | Componente | Mixto: marcado compartido por CSS, con variantes; fondo compartido (`hero-bg.html`) | Todas | páginas, `hero-bg.html`, `03-hero.css` | 5.1 |
| Datos de portada | Componente | Compartido por CSS | I, D, P | páginas, `03-hero.css` | 5.2 |
| Sello | Decorativo | Específico | I | `index.html`, `03-hero.css` | 5.2 |
| Cinta de lemas | Componente | Específico (parcial que solo usa Inicio) | I | `ticker.html`, `03-hero.css`, `site.js` | 5.3 |
| Frase | Componente | Específico | I | `index.html`, `05-sections.css` | 5.4 |
| Llamados finales de página | Grupo (3) | Parecidos | I, D, P | páginas, `05`, `06`, `07` | 5.5 |
| Botones | Componente | Compartido por CSS, con variantes | Todas | `01-layout.css`, `03-hero.css` | 6 |
| Enlaces y redes | Componente | Compartido por CSS | Todas | `01-layout.css`, `02-header.css` | 6 |
| Botones circulares | Grupo (2) | Específicos, parecidos | I | `05-sections.css` | 6 |
| Tarjetas de Inicio | Grupo (3) | Específicos | I | `index.html`, `05-sections.css` | 7.1 |
| Tarjetas de Nuestro dojo | Grupo (5) | Específicos | D | `nuestro-dojo.html`, `06-dojo.css` | 7.2 |
| Tarjetas de Programa educativo | Grupo (6) | Específicos | P | `programa-educativo.html`, `05`, `07` | 7.3 |
| Senseis | Componente | Compartido por CSS (dos versiones de marcado) | I, D | páginas, `06-dojo.css` | 7.4 |
| Etapas deportivas | Componente | Compartido (parcial) | D, P | `stages.html`, `06-dojo.css` | 7.4 |
| Respaldo | Componente | Compartido (parcial) | D, P | `backers.html`, `06-dojo.css` | 7.4 |
| Bunkai y Destacado | Grupo (2) | Compartido por CSS (marcado idéntico copiado en cada página) | D, P | páginas, `06-dojo.css` | 7.4 |
| Preguntas frecuentes | Componente | Específico | I | `index.html`, `05-sections.css` | 8.1 |
| Valores | Componente | Específico, generado | D | `build.mjs`, `data/valores.json`, `06-dojo.css`, `site.js` | 8.2 |
| Cinturones y su significado | Componente | Específico | D | `nuestro-dojo.html`, `06-dojo.css`, `site.js` | 8.3 |
| Formulario de WhatsApp | Componente | Específico | I | `index.html`, `05-sections.css`, `site.js`, `site.json` | 8.4 |
| Galería y «Ver más fotos» | Componente | Específico, generado; fotos condicionales | D | `build.mjs`, `data/galeria.json`, `06-dojo.css` | 8.5 |
| Horarios | Componente | Específico | I | `index.html`, `05-sections.css` | 9 |
| Invitación y estado de inscripciones | Grupo (2) | Específicos | I | `05-sections.css` | 9 |
| Ficha del dojo | Componente | Específico | D | `06-dojo.css` | 9 |
| Camino, trío y método | Grupo (3) | Específicos | D | `05-sections.css`, `06-dojo.css` | 9 |
| Progresión por cinturones | Componente | Compartido por CSS (marcado adaptado) | D, P | páginas, `06-dojo.css` | 9 |
| Logros | Componente | Específico, generado, condicional | D | `build.mjs`, `data/logros.json`, `06-dojo.css` | 9 |
| Propuesta y necesidades | Grupo (2) | Específicos | P | `07-programa.css` | 9 |
| Ficha técnica | Componente | Específico | P | `07-programa.css` | 9 |
| Proceso | Componente | Específico | P | `07-programa.css` | 9 |
| Filosofía | Componente | Compartido por CSS | I, D | `05-sections.css` | 9 |
| Avisos internos | Interno | Generado, condicional | Ninguna publicada | `build.mjs`, `01-layout.css` | 12 |
| Elementos decorativos | Grupo (10 entradas) de elementos decorativos | Mixto: unos compartidos (`hero-bg.html`, palabra del pie), otros compartidos por CSS, específicos o parecidos | Todas | varios | 10 |
| Patrones de composición | Patrón | Compartido por CSS | Todas | `01`, `05`, `06`, `07` | 11 |

### 2.1 Componentes por página

| Página | Componentes |
|---|---|
| **Todas** | Encabezado, menú móvil, pie, saltar al contenido, portada |
| **Inicio** | Barra lateral, cinta de lemas, filosofía, cuerpo-mente-espíritu, frase, senseis (versión breve), horarios con sede, invitación, preguntas frecuentes, accesos, «Empieza hoy» con formulario |
| **Nuestro dojo** | Barra lateral, ficha del dojo, historia, filosofía con trío, misión y visión, valores, Dojo Kun, senseis (versión completa), enseñanza, método, camino, progresión, criterios, cinturones, etapas, bunkai, destacado, logros (condicional) o «Construye una historia con nosotros», respaldo, galería, llamado final |
| **Programa educativo** | Barra lateral, propuesta, necesidades, objetivos, beneficios, valores breves, pilares, bunkai, progresión, destacado, etapas, ficha técnica, espacio, respaldo, por qué, proceso, colaboración |
| **404** | Portada `--sub` con botón verde «Volver al inicio» y enlace con flecha. Sin datos de portada, sin entrada escalonada, sin barra lateral y sin secciones |

## 3. Base y utilidades

| Clase | Uso | Función | Definida en |
|---|---|---|---|
| `.wrap` | Estructura | Contenedor de ancho máximo con relleno lateral | `01-layout.css` |
| `.sec` | Estructura | Sección con espacio vertical (`--sec-y`). Fondos: `--cream`, `--paper`, `--ink`, `--navy`. Variante: `--tight` | `01-layout.css` |
| `.sec-head` (`__main`, `__side`) | Estructura de texto | Título a la izquierda, texto breve a la derecha | `01-layout.css` |
| `.eyebrow` | Texto | Etiqueta de sección con cuadrito de color | `01-layout.css` |
| `.h2` | Texto | Título de sección; tamaño ajustable con `--fs`; revelado con máscara | `01-layout.css` |
| `.acc` | Texto | Palabra destacada del título | `01-layout.css` |
| `.lede` | Texto | Párrafo de entrada | `01-layout.css` |
| `.copy` | Texto | Párrafo secundario | `01-layout.css` |
| `.hd` | Utilidad | Aplica la tipografía de títulos (Oswald) | `00-base.css` |
| `.jp` | Utilidad | Aplica la tipografía de los kanji (Noto Serif JP) | `00-base.css` |
| `.rise` + `.d1` a `.d4` | Animación | Entrada escalonada de la portada | `00-base.css` |
| `.r-in`, `.r-in--full` | Geometría | Radio interior concéntrico (ver DESIGN.md §6.2) | `01-layout.css` |
| `.sr-only` | Accesibilidad | Texto solo para lectores de pantalla | `00-base.css` |
| `.skip` | Accesibilidad | Enlace «Saltar al contenido» (§4.5) | `00-base.css` |
| `pg-<página>` | Estructura | Clase de `<body>` por página; solo `.pg-inicio` tiene estilos | `layout.html`, `01-layout.css` |

## 4. Navegación

### 4.1 Encabezado

- **Origen:** compartido (parcial `header.html`), con variantes.
- **Función:** marca, navegación principal, redes y botón de llamado.
- **Implementación:**
  - estilos en `02-header.css`: `.site-header`, `.hdr-in`, `.brand` (`__mark`, `__tx`), `.nav-links`, `.hdr-r`, `.soc`, `.cta-h` (`.long`, `.short`);
  - comportamiento en el módulo «Encabezado» de `site.js`.
- **Uso:** todas las páginas.
- **Variantes:** el botón de llamado pulsa (`.cta-h--pulso`) en Inicio, Nuestro dojo y 404. En Programa educativo dice «Solicitar propuesta» y no pulsa. `build.mjs` pone el texto y la clase de cada página.
- **Estados:**
  - `.is-solid`: fondo sólido y encabezado compacto;
  - `.is-hidden`: se oculta al bajar;
  - `.menu-open`: menú abierto;
  - página actual con `aria-current="page"`.
- **Responsive:**
  - 1180 px: botón más compacto;
  - 1020 px: se ocultan los enlaces y las redes, y aparece el menú;
  - 600 y 460 px: marca reducida;
  - 350 px: texto corto del botón.
- **Accesibilidad:** `aria-label` en la marca y en las redes; `nav` con `aria-label="Principal"`.
- **Observaciones:** sin JavaScript queda transparente en toda la página.

### 4.2 Menú móvil

- **Origen:** compartido; forma parte del parcial `header.html`.
- **Implementación:**
  - `.menu-btn` (líneas `.tl1` a `.tl3`), `.mnav`, `.mnav__in`, `.mnav__link`, `.mnav__foot` y `.mnav__soc`, en `02-header.css`;
  - comportamiento en el módulo «Encabezado».
- **Uso:** todas las páginas, en 1020 px o menos.
- **Accesibilidad:**
  - `aria-expanded` y `aria-controls`;
  - Escape lo cierra y devuelve el foco al botón;
  - también se cierra al elegir un enlace, al tocar fuera o al pasar de 1020 px;
  - atenúa la página (`body::after`).
- **Observaciones:** sin JavaScript no se abre.

### 4.3 Barra lateral de secciones

- **Origen:** compartido, generado. Una sola función la inserta en varias páginas, con una lista distinta en cada una.
- **Implementación:**
  - `snavHtml()` en `build.mjs`, a partir de la lista `snav` del encabezado de cada página;
  - `04-snav.css`: `.snav`, `.snav-list`, `.snav-ind`, `.snav-top`, `.snav-tog`, `.lb`;
  - comportamiento en el módulo «Barra lateral flotante».
- **Uso:** Inicio, Nuestro dojo y Programa. En la 404 la lista está vacía y no se genera.
- **Variantes:**
  - cápsula, con mouse y más de 700 px;
  - botones con panel, en 700 px o menos o con `(pointer: coarse)`.
- **Estados:** `.on` (visible), `.open` (panel abierto) y `aria-current="true"` en la sección actual.
- **Elevación:**
  - el contenedor `.snav` tiene posición fija (`position: fixed`) y se superpone al contenido;
  - con mouse, la sombra la lleva la cápsula;
  - en el modo táctil, la llevan los botones (`.snav-tog`, `.snav-top`) y el panel (`.snav-list`), que forman parte de la misma pieza.
- **Accesibilidad:**
  - `aria-label` en `aside` y `nav`;
  - `aria-expanded` y `aria-controls` en el botón del panel;
  - Escape y tocar fuera cierran el panel.
- **Observaciones:** sin JavaScript no aparece. Usa radios concéntricos (`.r-in`).

### 4.4 Pie

- **Origen:** compartido (parcial `footer.html`).
- **Implementación:** `.site-footer`, `.foot-top`, `.foot-nav`, `.foot-word`, `.foot-bot` y `.links`. Repite `.brand` del encabezado.
- **Accesibilidad:** los enlaces tienen un área táctil invisible de 44 × 44 px.

### 4.5 Saltar al contenido

- **Origen:** compartido (`layout.html`).
- **Implementación:** `.skip` lleva a `#contenido`. Es la capa más alta de la página.

## 5. Portadas y bandas

### 5.1 Portada

- **Origen:** mixto.
  - El marcado está escrito en cada página, así que es compartido por CSS, con variantes.
  - El fondo es una pieza compartida: el parcial `hero-bg.html` (`.hero__grid`, `.hero__glow`, `.hero__ring`).
- **Implementación:**
  - estilos en `03-hero.css`: `.hero`, `.hero__kanji`, `.hero__body`, `.hero__title` (`.t1`, `.t2`), `.hero__lede`, `.hero__actions`, `.hero__go`;
  - gancho `data-hero`, que usa la barra lateral.
- **Variantes:** base (Inicio), `.hero--sub` (Nuestro dojo, Programa y 404) y `.hero--sub.hero--programa` (Programa).
- **Acciones por página:**
  - Inicio: «Ver horarios» (`.hero__go`);
  - Nuestro dojo: «Conoce a los senseis» (`.hero__go`);
  - Programa: botón verde y enlace con flecha;
  - 404: botón verde «Volver al inicio» y enlace con flecha.
- **Responsive:** el título se limita por el ancho y el alto de la pantalla; los datos pasan a filas en 560 px o menos.
- **Accesibilidad:** kanji con `aria-hidden` y `lang="ja"`.
- **Observaciones:** la 404 no usa la entrada escalonada (`.rise`) ni datos de portada.

### 5.2 Datos de portada y sello

- **Datos de portada:** `.meta` (`__k`, `__v`) en Inicio, Nuestro dojo y Programa. Compartido por CSS.
- **Sello:** `.stamp`, solo en Inicio. Es decorativo y el único elemento girado del sitio.

### 5.3 Cinta de lemas

- **Origen:** específico. Es un parcial (`ticker.html`), pero solo lo usa Inicio.
- **Implementación:** `.ticker` (gancho `data-ticker`), `.ticker__view` (recorta la pista), `.ticker__track`, la animación `tick` (40 s), el botón `.ticker__btn` y el módulo «Cinta de lemas» de `site.js`.
- **Accesibilidad:** `role="img"` con `aria-label` en `.ticker__view`, así que los lectores de pantalla leen la frase una sola vez. El botón «Pausar la cinta de lemas» tiene nombre fijo y `aria-pressed`, que refleja solo la pausa manual. Mide 44 × 44 px y su foco es verde.
- **Movimiento:**
  - se pausa mientras el cursor (no en táctil) o el foco del teclado (`:focus-visible`) están en la cinta;
  - el botón fija la pausa, y solo el botón la quita;
  - «Reanudar» vence a la pausa automática hasta que el cursor y el foco salen; al volver a entrar, la pausa automática vuelve;
  - no se guarda entre cargas;
  - con «reducir movimiento» queda quieta y sin botón, también si la preferencia cambia con la página abierta;
  - sin `site.js` queda quieta y sin botón (`.is-ready`).
- **Posición del botón:** a la derecha, con el margen de la página; en pantallas con la barra lateral en columna, deja 8 px libres entre su anillo de foco y la barra.

### 5.4 Frase

- **Origen:** específico.
- **Implementación:** `.quote` (`__in`, `__k`, `__main`, `__sig`).
- **Uso:** banda azul de Inicio.

### 5.5 Llamados finales de página

Las tres páginas principales cierran con un llamado. **Cumplen la misma función, pero son tres implementaciones independientes** (parecidos):

| Página | Sección | Clases | Contenido |
|---|---|---|---|
| Inicio | `#contacto` | `.contact`, `__in`, `__l`, `__ghost`, `.checks` | Título que se ajusta (`data-fit`), lista con ✓ y formulario |
| Nuestro dojo | `#unete` | `.cta-band`, `__in`, `__ghost`, `.dot`, `.s` | Título, texto y botón verde |
| Programa | `#colaboracion` | `.collab`, `__in`, `__side`, `__ghost`, `.tagline`, `.fine` | Cita, texto, botón verde y nota |

Las tres llevan un kanji fantasma, cada una con sus propias reglas (§10).

## 6. Botones y enlaces

| Componente | Clases | Uso | Variantes y notas |
|---|---|---|---|
| Base de botón | `.btn` | Todas | Sube 3 px al pasar el cursor. Al presionar se reduce al 95 %, en una regla compartida con `.cta-h`, `.menu-btn`, `.snav-tog` y `.snav-top` |
| Botón principal | `.btn-main`, `.btn-main__ico` | Todas | `--verde`, `--ink` y `--azul` |
| Botón de portada | `.hero__go` + `.btn-main--azul` + `.r-in--full` | I, D | 66 px de alto, radio de 8 px, flecha con radio concéntrico |
| Ícono que cambia | `.ico-swap`, `.is-done` | I | ✓ durante 1,4 s al enviar el formulario |
| Botón del encabezado | `.cta-h` | Todas | Ver §4.1 |
| Enlace con flecha | `.link-arrow` | Todas | Al pasar el cursor, la flecha se separa |
| Enlace subrayado | `.link-under` | D, P | Sobre fondo oscuro; área táctil invisible |
| Redes | `.soc` | Todas | Círculo de 40 px con área táctil de 44 px |
| Botón circular de horarios | `.board__go` | I | 48 px |
| Flecha de accesos | `.tile .go span` | I | 44 px. La zona que se toca es toda la tarjeta |

Los botones y enlaces son compartidos por CSS: las clases son comunes, pero cada página escribe su marcado. Los dos botones circulares se parecen, pero cada uno tiene sus propias reglas.

**Estados:**
- **Hover:** cambio de color o elevación, según el componente (DESIGN.md §2.6).
- **Active:** solo el grupo de botones (reducción al 95 %).
- **Focus:** contorno general de `00-base.css`, con el color de `--focus` (verde sobre fondo oscuro); las excepciones están en §8.
- **Disabled:** no existe, porque no hay controles deshabilitados.

## 7. Tarjetas

No hay una clase base de tarjeta: cada familia declara sus propias reglas. DESIGN.md §4.5 describe su aspecto común.

### 7.1 Inicio

| Tarjeta | Clases | Contenedor | Variantes | Notas |
|---|---|---|---|---|
| Cuerpo, mente y espíritu | `.feat`, `__k`, `__kanji`, `.foot-row` | `.g3` | — | Rejilla con línea de 1 px; al pasar el cursor, fondo `--ink-2` |
| Accesos | `.tile`, `__k`, `__kanji`, `.go` | `.explore` | `--ink`, `--navy` | Sube 8 px |
| Sede | `.where`, `__go`, `.sede-next` | `.start` | — | Barra superior azul; botones de Maps y Waze |

### 7.2 Nuestro dojo

| Tarjeta | Clases | Contenedor | Variantes | Notas |
|---|---|---|---|---|
| Historia | `.hist__item`, `.hist__n` | `.hist` | — | Barra azul |
| Misión y visión | `.mv__card`, `__k`, `__t` | `.mv` | `--m`, `--v` | Barra verde |
| Dojo Kun | `.plaque--kun`, `.top`, `.n` | `.g5` | — | Modificador sin clase base; sube 6 px |
| Enseñanza | `.teach`, `__k`, `__t` | — | — | Borde izquierdo azul |
| Criterios | `.crit__card`, `__top`, `__ico`, `__num`; cierre `.crit__end`, `.crit__big` | `.crit` | — | Fondo blanco y radio de 2 px (excepción registrada en DESIGN.md) |

Los valores y los cinturones también son tarjetas, pero se documentan como componentes interactivos (§8).

### 7.3 Programa educativo

| Tarjeta | Clases | Contenedor | Variantes | Notas |
|---|---|---|---|---|
| Pilares | `.pillar`, `__top`, `__kanji`, `__body`, `__rule`, `.d` | `.g3b` | `--ink`, `--verde`, `--navy` | Sube 8 px; altura mínima de 360 px en escritorio |
| Beneficios | `.bcell` | `.bgrid` | `--note` | Rejilla con línea de 1 px |
| Objetivos | `.obj__gen`, `.obj__esp`, `.obj__k`, `.obj__t`, `.obj__list` | `.obj` | — | Barra verde o azul |
| Valores breves | `li` | `.vchips` | — | Barra de 3 px |
| Espacio | `.space__fig`, `.space__list`, `.big`, `.space-note` | `.space` | — | — |
| Por qué | `.why__card` | `.why` | — | Barra azul |

### 7.4 Compartidas entre páginas

Las cuatro piezas de este apartado aparecen en dos páginas, pero no del mismo modo:

| Pieza | Origen | Qué pasa al editarla |
|---|---|---|
| Etapas deportivas | Compartido (parcial) | Un cambio en `stages.html` llega a las dos páginas |
| Respaldo | Compartido (parcial) | Un cambio en `backers.html` llega a las dos páginas |
| Senseis | Compartido por CSS, con dos versiones de marcado | El CSS es común; el texto se edita en cada página |
| Bunkai y Destacado | Compartido por CSS, con marcado idéntico copiado | El CSS es común; el texto se edita en las dos copias |

**Senseis**
- **Implementación** (`06-dojo.css`):
  - `.gs` y `.gs--mini`;
  - `.sensei`, con `__ph`, `__body`, `__role`, `__yrs`, `__chips`, `__chip` y `__extra`;
  - `.sensei-head`.
- **Uso:** Inicio (versión breve, `.gs--mini`) y Nuestro dojo (versión completa, `.gs`).
- **Responsive:**
  - la versión completa siempre tiene 2 columnas y va en horizontal desde 1101 px;
  - la breve va en horizontal y pasa a 1 columna en 860 px o menos;
  - el kanji se oculta en escritorio y en 520 px o menos.
- **Accesibilidad:** la bandera tiene `role="img"` y `aria-label`; los enlaces llevan área táctil invisible.
- **Observaciones:**
  - las dos versiones se mantienen por separado (`README.md` indica actualizar las dos);
  - la frase destacada de Inicio usa `.crit__q`, una clase de Criterios (§14).

**Etapas deportivas**
- **Implementación:** parcial `stages.html`, con `.stages`, `.stage`, `.stage--hi`, `.stage__d`, `.k` y `.hd`.
- **Uso:** Nuestro dojo y Programa, dentro de `#deporte`.
- **Responsive:** 2 columnas en celular.

**Respaldo**
- **Implementación:** parcial `backers.html`, con `.backers`, `.backer`, `__logo` (`--ccdr`, `--kokoro`), `__links` y `.mail`.
- **Uso:** Nuestro dojo y Programa.
- **Observación:** los logos de terceros conservan sus colores.

**Bunkai y Destacado**
- **Implementación:**
  - `.bunkai`, con `__jp`, `__body` y `__k`;
  - `.callout`, con `__big` y `__txt`, seguido de la nota `.fine-print`.
- **Uso:** Nuestro dojo y Programa. El Destacado va en `#deporte`, dentro de `.stack-64` (§11).
- **Observación:** el marcado del Bunkai, del Destacado y de su nota es **idéntico y está escrito en las dos páginas**; no es un parcial. Se registra tal como está, sin suponer que deba unificarse.

### 7.5 Parecidas, pero independientes

Son rasgos que se ven iguales en varios lugares, pero que cada componente declara por separado. Son características implementadas, no decisiones oficiales.

| Rasgo | Dónde se declara | Diferencias |
|---|---|---|
| Barra superior de color | 13 declaraciones: `.where`, `.hist__item`, `.mv__card`, `.valor__btn`, `.valor__pop-in`, `.plaque--kun`, `.sensei`, `.obi`, `.stage`, `.why__card`, `.obj__gen`, `.obj__esp`, `.vchips li` | 3 o 4 px; azul, verde o marfil translúcido |
| Elevación al pasar el cursor | `.btn` (−3 px), `.valor__btn` (−4 px, solo con mouse), `.plaque--kun` y `.sensei` (−6 px), `.pillar` y `.tile` (−8 px) | Cinco distancias |
| Fondo `--ink-2` al pasar el cursor | `.feat`, `.bcell` | Misma técnica en dos componentes |
| Kanji de marca de agua | Ver §10 | Siete reglas con tamaños y transparencias distintas |

## 8. Componentes interactivos

**Qué resuelve cada tecnología**

| Componente | HTML nativo | CSS | JavaScript |
|---|---|---|---|
| Preguntas frecuentes | `<details>` / `<summary>` abren y cierran | Animación de apertura, «+» que gira | — |
| Valores | `<button>` | Ventana, estilos de abierto y atenuación (según la clase que pone JS) | Abre con cursor, toque o teclado; calcula la posición; cierra |
| Cinturones | `<button>` | Ampliación interna (`grid-template-rows`), atenuación | Abre con cursor (tras 180 ms), toque o teclado; cierra |
| Formulario | `<form>` con `action` a `wa.me` | Estados de los campos; apaga el acomodo de Inicio | Valida, arma el mensaje, muestra ✓ y el estado |
| Galería «Ver más fotos» | `<details>` | «+» | — |

### 8.1 Preguntas frecuentes

- **Origen:** específico.
- **Implementación:** `.faq-wrap` (dos columnas) y `.faq`, con `<details>`, `summary`, `i` y `.faq__a`, en `05-sections.css`. Animación `faq-in`.
- **Uso:** Inicio.
- **Responsive:** 1 columna en 860 px o menos.
- **Accesibilidad:** el foco tiene un contorno propio en azul noche. Funciona sin JavaScript.

### 8.2 Valores

- **Origen:** específico, generado.
- **Implementación:**
  - `valores()` en `build.mjs` lee `src/data/valores.json` e inserta los íconos SVG de `src/assets/icons/valores/` con trazo `currentColor`;
  - `06-dojo.css`: `.vals8`, `.valor`, `__btn`, `__ico`, `__num`, `__name`, `__more`, `__pop`, `__pop-in`, `__pop-t`;
  - módulo «Ocho valores» de `site.js`; gancho `data-valor`.
- **Uso:** Nuestro dojo.
- **Estados:** `.is-open` y `.is-up` (abre hacia arriba). Las demás tarjetas bajan al 55 %.
- **Elevación:** con JavaScript, la ventana (`.valor__pop`) tiene posición absoluta sobre las tarjetas vecinas y lleva sombra.
- **Responsive:**
  - 4 columnas, que pasan a 2 en 1000 px y a lista en 480 px;
  - la ventana se alinea según la columna.
- **Accesibilidad:**
  - `aria-expanded` en el botón;
  - Escape y tocar fuera cierran;
  - el foco tiene un contorno propio en azul noche;
  - sin JavaScript la descripción se ve fija debajo de cada tarjeta, sin superponerse ni llevar sombra.

### 8.3 Cinturones y su significado

- **Origen:** específico.
- **Implementación:**
  - ocho bloques escritos en `nuestro-dojo.html` (gancho `data-obi`);
  - `06-dojo.css`: `.obis`, `.obi`, `__btn`, `__ico` (ilustración pintada con `--obi`), `__name`, `__jp`, `__d`, `__more`, `__mas`, `__nota`;
  - módulo «Cinturones» de `site.js`.
- **Uso:** Nuestro dojo.
- **Estados:** `.is-open`. Las demás tarjetas bajan al 55 %.
- **Responsive:** filas de 3, 3 y 2; pasa a 2 columnas en 900 px y a filas en 560 px.
- **Accesibilidad:**
  - `aria-expanded` y `aria-controls`;
  - cada ampliación tiene `role="region"` con `aria-labelledby`;
  - Escape cierra y devuelve el foco al botón;
  - el foco tiene un contorno propio en verde;
  - sin JavaScript el texto ampliado se ve.

### 8.4 Formulario de WhatsApp

- **Origen:** específico.
- **Implementación:**
  - `index.html`: `#clase-gratis`, con `data-wa-form` y `data-template`;
  - `05-sections.css`: `.contact__card`, `.ask`, `.q`, `.field`, `.field--age`, `.field__err`, `.field__note`, `.ask__status`, `.fine`, `.direct`;
  - módulo «Formulario de WhatsApp» de `site.js`;
  - la plantilla del mensaje está en `src/site.json`.
- **Comportamiento:**
  - valida el nombre (al menos 2 caracteres) y la edad (de 1 a 99);
  - muestra los errores;
  - abre WhatsApp en otra pestaña con el mensaje preparado;
  - muestra ✓ durante 1,4 s y un mensaje de estado con un enlace de respaldo.
- **Elevación:**
  - `.contact__card` tiene sombra propia (`0 20px 52px`, negro al 18 %), pero no tiene `position` ni `z-index`;
  - es un elemento flexible de `.contact__in`, dentro del flujo normal de la sección `#contacto` (`.sec--navy`);
  - la sombra la separa visualmente de la banda azul, pero no se superpone a otro contenido.
- **Accesibilidad:**
  - etiquetas visibles;
  - `aria-invalid` y `aria-describedby`;
  - estado con `role="status"` y `aria-live="polite"`;
  - `novalidate`, porque la validación la hace el script;
  - foco de los campos: contorno propio en azul noche (`.field input`);
  - foco del botón y de los enlaces de la tarjeta: contorno general en azul Kokoro, porque `.contact__card` redefine `--focus` (en el resto de la banda azul es verde).
- **Observaciones:**
  - mientras se usa el formulario, se apaga el acomodo del desplazamiento de Inicio (`:has(.ask:focus-within, .ask:active)`);
  - sin JavaScript envía a `wa.me`, pero sin validar y sin el mensaje preparado;
  - la barra roja interior de los campos con error se hace con `box-shadow: inset`, pero es un indicador de error, no una sombra de elevación.

### 8.5 Galería y «Ver más fotos»

- **Origen:** específico, generado; las fotos son condicionales.
- **Implementación:** `galeria()` en `build.mjs` lee `src/data/galeria.json`; estilos en `06-dojo.css`.
- **Sin fotos (estado actual):** muestra «Próximamente» con `.gal.gal--empty`, `.gal__soon` y `.gal__badge`.
- **Con fotos:**
  - las 6 primeras como `.gal__item`, con carga diferida;
  - el resto dentro de `<details class="gal__more">`, con el texto «Ver más fotos».

### 8.6 Valores frente a cinturones

|  | Valores | Cinturones |
|---|---|---|
| Origen del contenido | Datos JSON + `build.mjs` | HTML escrito a mano (8 bloques) |
| Apertura | Ventana flotante (posición absoluta, con sombra) | Ampliación dentro de la tarjeta |
| Con cursor | Al instante | Tras 180 ms |
| Posición | JS calcula el desplazamiento y `.is-up` | No aplica |
| Foco | Contorno azul noche | Contorno verde |
| Lógica en JS | Módulo propio | Módulo propio, con la misma lógica de estado (fijar, cursor, cerrar las demás, Escape, tocar fuera) |

La ventana flotante de los valores es una decisión registrada en DESIGN.md.

## 9. Componentes informativos

| Componente | Clases | Páginas | Origen | Notas |
|---|---|---|---|---|
| Horarios | `.board-row` (`.board-head`, `.row`), `.board__grp`, `__n`, `__days`, `__time`, `__go` | I | Específico | 4 columnas; 2 en 700 px o menos; resalta la fila al pasar el cursor |
| Invitación | `.free-row`, `__txt` | I | Específico | Rombo verde |
| Estado de inscripciones | `.open-pill` | I | Específico | Punto en verde hondo |
| Ficha del dojo | `.ident`, `__logo`, `.facts`, `.k`, `.v` | D | Específico | — |
| Camino | `.path`, `__lead`, `__main`, `__steps`, `.arr` | D | Específico | — |
| Trío | `.trio` | D | Específico | En sección oscura, con ajustes en atributos `style` (DESIGN.md, anexo A2) |
| Método | `.method-cols` | D | Específico | 1 columna en 560 px o menos |
| Progresión | `.belts`, `__title`, `__track`, `.belt`, `--black`, `--mid` | D, P | Compartido por CSS | Marcado escrito en cada página, con textos adaptados; en vertical en 860 px o menos |
| Logros | `.ledger`, `__row`, `__n`, `__main`, `__tag`, `__meta`, `__ph` | D | Específico, generado, condicional | Hoy no se muestra; en su lugar aparece «Construye una historia con nosotros» |
| Propuesta | `.prop`, `__tags` | P | Específico | — |
| Necesidades | `.needs`, `__k` | P | Específico | — |
| Ficha técnica | `.spec`, `__row`, `__n`, `__v`, `__d` | P | Específico | Resalta la fila al pasar el cursor |
| Proceso | `.process`, `__step`, `__n` | P | Específico | 5 pasos; en vertical en 1200 px o menos |
| Filosofía | `.philo`, `__side`, `__kanji`, `__main`, `__row`, `__aside`, `.tag`, `.tag--soft` | I, D | Compartido por CSS | Marcado escrito en cada página. En Nuestro dojo lleva ajustes en atributos `style` para la sección oscura |

La galería está en §8.5.

## 10. Elementos decorativos

Esta sección es un grupo (10 entradas) de elementos de clase «Decorativo». Cada entrada puede reunir varios elementos y conserva su propio origen:

| Elemento | Clases | Dónde | Origen | Notas |
|---|---|---|---|---|
| Cuadrícula, resplandor y enso | `.hero__grid`, `.hero__glow`, `.hero__ring` | Portadas | Compartido (parcial `hero-bg.html`) | El enso es un SVG |
| Kanji de portada | `.hero__kanji` | Portadas | Compartido por CSS | Vertical |
| Kanji de marca de agua | `.feat__kanji`, `.pillar__kanji`, `.tile__kanji`, `.plaque--kun .jp`, `.sensei__body > .jp`, `.bunkai__jp`, `.space__fig .jp` | I, D, P | Parecidos | Siete reglas propias; transparencia del 10 al 22 % |
| Kanji sólido | `.philo__kanji`; `.jp` en método, camino y frase | I, D | Específicos | — |
| Kanji fantasma | `.contact__ghost`, `.cta-band__ghost`, `.collab__ghost` | I, D, P | Parecidos | Tres reglas casi iguales |
| Líneas verdes | `.rule` (34 × 2), `.pillar__rule` (33 × 2), cierre de criterios, línea de la etiqueta de portada | I, P, D, portadas | Parecidos | — |
| Rombos | Cinta de lemas, `.free-row`, `.space__list`, `.belt::before` | I, P, D | Parecidos | — |
| Círculos «+» | `.faq summary i`, `.valor__more`, `.obi__more` | I, D | Parecidos | Tres declaraciones idénticas |
| Palabra del pie | `.foot-word` | Todas | Compartido (parcial `footer.html`) | — |
| Sello | `.stamp` | I | Específico | — |

Los kanji y las líneas decorativas llevan `aria-hidden`.

## 11. Patrones de composición

Los patrones organizan los componentes; no son piezas visuales. Las reglas de espaciado, la alternancia de fondos y las cuadrículas están en DESIGN.md §5.

| Patrón | Implementación | Dónde | Notas |
|---|---|---|---|
| Contenedor | `.wrap` | Todas | El encabezado, la portada y el menú repiten sus medidas por separado |
| Sección | `.sec` + fondo | I, D, P (35 secciones) | La 404 no tiene secciones |
| Encabezado de sección | `.sec-head` | 23 usos | Alternativas propias: `.sensei-head`, `.belts__title`, `.philo`, `.contact__l`, `.cta-band__in`, `.collab__side`, `.lead` |
| Dos columnas grandes | `.philo`, `.faq-wrap`, `.prop`, `.space`, `.collab__in`, `.obj`, `.mv`, `.ident` | Varias | Cada una con su propia regla de columnas |
| Cuadrículas de tarjetas | `.g3`, `.g3b`, `.g5`, `.explore`, `.hist`, `.vals8`, `.gs`, `.crit`, `.obis`, `.bgrid`, `.why`, `.vchips`, `.gal` | Varias | No hay una clase de cuadrícula común |
| Rejilla con línea de 1 px | `.g3`, `.bgrid` | I, P | Separación de 1 px sobre un fondo de color |
| Listas de filas | `.board-row`, `.spec__row`, `.ledger__row`, `.faq details` | I, P, D | Cuatro estructuras independientes |
| Pila vertical | `.stack-64` | D, P | En `#deporte` agrupa el encabezado (`.lead`, con `.sub`), las etapas, el Destacado y la nota `.fine-print` |
| Horarios junto a la sede | `.start` | I | Lado a lado desde 1200 px |
| Llamado final | `.contact`, `.cta-band`, `.collab` | I, D, P | Ver §5.5 |
| Revelado y entrada | `.rise .d1`–`.d4` en portadas; máscara en `.h2` | Todas | Solo CSS |

## 12. Contenido generado y condicional

| Pieza | Origen | Condición | Estado actual |
|---|---|---|---|
| Parciales | `{{> nombre}}` con los archivos de `src/partials/`: `fonts`, `header`, `footer`, `hero-bg`, `ticker`, `stages`, `backers` | Siempre | 7 parciales. Todos se usan en varias páginas, salvo `ticker` (solo Inicio) |
| Barra lateral | `{{> snav}}` → `snavHtml()` con la lista `snav` de cada página | Si la lista tiene elementos | En I, D y P; no en la 404 |
| Valores | `{{> valores}}` → `valores()` + `src/data/valores.json` | Siempre | Visible en D |
| Logros | `{{> logros}}` → `logros()` + `src/data/logros.json`, dentro del bloque `<!--LOGROS-->` | Solo si hay logros | Oculto. Se muestra el bloque `<!--SINLOGROS-->` («Construye una historia con nosotros») |
| Galería | `{{> galeria}}` → `galeria()` + `src/data/galeria.json`, dentro del bloque `<!--GALERIA-->` (siempre activo) | Sin fotos: «Próximamente». Con fotos: 6 visibles más «Ver más fotos» | «Próximamente» |
| Avisos internos | Bloques `<!--PENDIENTE-->` y `.todo` | Solo con `showPending` en `site.json` o `SHOW_PENDING=true` | Ocultos |
| Botón de llamado | `build.mjs`: texto largo, texto corto y clase de pulso | Según la página | — |
| Página actual | `build.mjs`: `aria-current="page"` en la navegación | Según la página | — |
| Clase de página | `layout.html`: `pg-{{page.slug}}` | Siempre | — |
| Kanji de la fuente | `build.mjs` pide a Google Fonts solo los kanji que se usan | Siempre | — |

## 13. Estados y conexiones con JavaScript

`site.js` tiene ocho módulos: Encabezado, Barra lateral flotante, Formulario de WhatsApp, Ocho valores, Cinturones, Título que nunca se corta, Cinta de lemas y Transición entre páginas.

**Clases de estado**

| Clase | Elemento | Módulo | Cuándo | Efecto |
|---|---|---|---|---|
| `.js` | `<html>` | `layout.html` (script en línea) y el inicio de `site.js` | Al cargar con JavaScript | Activa los estilos que solo aplican con JS: ventana de valores, ampliación de cinturones, entrada de página |
| `.leaving` | `<html>` | Transición entre páginas | Al seguir un enlace interno (no con «reducir movimiento») | Desvanece la página durante 120 ms |
| `.is-solid` | `.site-header` | Encabezado | Después de bajar 30 px | Fondo sólido y encabezado compacto |
| `.is-hidden` | `.site-header` | Encabezado | Al bajar después de 380 px | Oculta el encabezado; se quita al subir o durante un salto a una sección |
| `.menu-open` | `.site-header` | Encabezado | Menú abierto | Muestra `.mnav` y atenúa la página |
| `.on` | `.snav` | Barra lateral | La portada salió de la pantalla | Muestra la barra |
| `.open` | `.snav` | Barra lateral | Panel abierto | Muestra el panel y atenúa la página |
| `.is-open` | `.valor`, `.obi` | Ocho valores, Cinturones | Tarjeta abierta | Estilos de abierto; atenúa las demás |
| `.is-up` | `.valor` | Ocho valores | Sin espacio debajo | La ventana se abre hacia arriba |
| `.is-done` | Botón del formulario | Formulario | Al enviar, durante 1,4 s | Muestra ✓ (`.ico-swap`) |
| `.is-ready` | `.ticker` | Cinta de lemas | Al cargar `site.js` | Permite el movimiento y muestra el botón (sin «reducir movimiento») |
| `.is-still` | `.ticker` | Cinta de lemas | Cursor o foco de teclado dentro, o pausa manual | Pausa la animación sin perder la posición |

**Ganchos `data-*`**

| Gancho | Elemento | Lo lee |
|---|---|---|
| `data-hero` | Portadas | Barra lateral (decide cuándo aparece) |
| `data-snav`, `data-id` | Barra lateral y sus enlaces | Barra lateral |
| `data-wa-form`, `data-template`, `data-ask-status` | Formulario | Formulario |
| `data-valor` | Cada valor | Ocho valores |
| `data-obi` | Cada cinturón | Cinturones |
| `data-fit` | Título de «Empieza hoy» | Título que nunca se corta |
| `data-ticker` | Cinta de lemas | Cinta de lemas |
| `data-valores`, `data-obis` | Contenedores de valores y cinturones | Ninguno (§14) |

**Atributos ARIA que actualiza JavaScript:**
- `aria-expanded`: menú, barra lateral, valores y cinturones;
- `aria-current`: barra lateral;
- `aria-invalid`: campos del formulario;
- `aria-pressed`: botón de pausa de la cinta.

## 14. Notas de implementación

### 14.1 Observaciones técnicas

Son hechos del código actual; no son reglas de diseño ni tareas. Los números de línea son solo orientación.

1. **Círculo «+» declarado tres veces** con las mismas reglas: `.faq summary i` (`05-sections.css`, ≈ l. 29), `.valor__more` (`06-dojo.css`, ≈ l. 50) y `.obi__more` (`06-dojo.css`, ≈ l. 187).
2. **Kanji fantasma:** tres reglas casi iguales (`.contact__ghost`, `.cta-band__ghost`, `.collab__ghost`). Usan `rgba(15,16,25,.1)`, una transparencia del azul noche anterior a la 4.0 (DESIGN.md, anexo A1).
3. **Kanji de marca de agua:** siete reglas, con tamaños y transparencias distintas.
4. **Barra superior:** 13 declaraciones independientes (§7.5).
5. **Elevación al pasar el cursor:** cinco distancias distintas (§7.5).
6. **Etiquetas pequeñas:** unas 47 declaraciones de 9 a 12 px con espaciado de letras, repartidas en unos 45 selectores. Existen `.eyebrow`, `.tag` y `.k`, pero muchos componentes definen su propia etiqueta.
7. **Color de hover de filas repetido:** `#E9E5DA` está escrito en `.board-row.row:hover` y en `.spec__row:hover`.
8. **Líneas verdes:** `.rule` (34 × 2) y `.pillar__rule` (33 × 2) difieren en 1 px.
9. **Lógica repetida en JavaScript:** valores y cinturones repiten la misma lógica de estado en dos módulos (§8.6).
10. **Marcado repetido:**
    - Bunkai, Destacado y su nota `.fine-print` son idénticos en Nuestro dojo y Programa;
    - la progresión se repite con textos adaptados;
    - los senseis existen en dos versiones.
11. **Clases sin uso:** `.btn-main--cream`, `.link-arrow--soft`, `.small-k` y `.inst`. Las clases de logros y de la galería con fotos sí se usan: dependen de los datos.
12. **Ganchos sin uso:** `data-valores` y `data-obis` no los lee ni el CSS ni el JavaScript.
13. **Nombres que no coinciden con su uso:**
    - `.crit__q` es de Criterios, pero también se usa en Senseis de Inicio (se registra sin decidir si es intencional);
    - `.stack-64` separa 44 px, no 64;
    - `.plaque--kun` es un modificador sin clase base;
    - `.fine` (con estilos según el contexto) y `.fine-print` son independientes;
    - `.lead` y `.lede` tienen nombres casi iguales y funciones distintas.
14. **Clases genéricas cortas** que dependen del contexto: `.k`, `.d`, `.n`, `.v`, `.s`, `.q`, `.go`, `.top`, `.big`, `.row`, `.arr`, `.dot`, `.sub`, `.links`, `.short`, `.long`, `.mail`, `.lb`.
15. **Ubicación de los estilos:** `.pillar` y `.g3b` están en `05-sections.css` aunque solo se usan en Programa; `.crit__q` está en `06-dojo.css` y se usa también en Inicio.
16. **`.js` se agrega dos veces:** en `layout.html` y al inicio de `site.js`.
17. **Comentario de cabecera de `site.js` desactualizado:** lista seis módulos, con un formulario anterior; hoy son ocho.
18. **Estados:** no hay estilos `:disabled`, porque no hay controles deshabilitados; `:active` solo existe en el grupo de botones.
19. **Movimiento reducido:** cada archivo de `00` a `06` tiene su propio bloque. `07-programa.css` no tiene, porque solo usa las variables de duración, que ya valen 0 en ese caso.
20. **Tres llamados finales**, con estructuras propias (§5.5).
21. **Sin JavaScript** no funcionan el menú móvil ni la barra lateral, y el encabezado no cambia (DESIGN.md §4.9).
22. **Sombra sin superposición:**
    - de las tres piezas con sombra, dos se superponen al contenido: la barra lateral, cuyo contenedor `.snav` tiene `position: fixed` y que incluye sus controles táctiles (`04-snav.css`), y la ventana de los valores (`position: absolute`, solo con JavaScript, `06-dojo.css`);
    - la tarjeta del formulario (`.contact__card`, `05-sections.css`, ≈ l. 203) está en el flujo normal y su sombra solo la eleva visualmente;
    - DESIGN.md §6.3 agrupa las tres como «piezas que flotan».

### 14.2 Oportunidades futuras

Son ideas para evaluar más adelante. **Ninguna está aprobada ni implementada**, y no son tareas pendientes.

| Idea | Relacionada con |
|---|---|
| Una sola clase para el círculo «+» | 14.1-1 |
| Una base común para el kanji fantasma | 14.1-2 |
| Parciales para Bunkai y Destacado, si el texto debe ser el mismo en las dos páginas | 14.1-10 |
| Una fuente única para los senseis | 14.1-10 |
| Decidir qué hacer con las clases sin uso | 14.1-11 |
| Agrupar las etiquetas pequeñas en pocas familias | 14.1-6 |
| Unificar `.rule` y `.pillar__rule` | 14.1-8 |
| Compartir la lógica JS de valores y cinturones, conservando sus diferencias | 14.1-9 |
| Actualizar el comentario de `site.js` | 14.1-17 |
| Revisar nombres que no coinciden con su uso | 14.1-13 |

**Piezas específicas por diseño** (varias registradas en DESIGN.md):
- el formulario;
- la tabla de horarios;
- el sello;
- la disposición 3 + 3 + 2 de los cinturones;
- la ventana flotante de los valores;
- el proceso de Programa;
- la portada de Inicio con un solo botón.
