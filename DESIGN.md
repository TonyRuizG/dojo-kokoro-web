# Kokoro Web · Sistema de diseño

> **Estado:** contenido aprobado por Anthony, con asesoría de Zhad (Kokoro Web 4.5). Describe la identidad visual Kokoro 4.0 tal como está implementada en la versión 4.4.4. No crea reglas nuevas.
>
> **Autoridad:** `CLAUDE.md` manda en contenido, privacidad, operación y publicación. Si este documento contradice al código, se corrige el documento.
>
> Las variables están en `src/css/00-base.css` y las clases en los archivos de `src/css/`.

| Etiqueta | Significado | De dónde sale |
|---|---|---|
| **Oficial** | Decisión aprobada | `CLAUDE.md` o una decisión descrita en `docs/CAMBIOS.md` |
| **Implementado** | Existe en el código, pero no está aprobado como regla | El código |
| **Excepción** | Caso que se aparta de la regla general | Se indica en cada caso |
| **Pendiente** | Falta información o una decisión | Ver el anexo |

Documentar algo aquí no equivale a aprobarlo. Las observaciones técnicas (restos de versiones anteriores, valores duplicados, clases sin uso) no son reglas y están en el **Anexo** al final.

## 1. Brand and Design Philosophy · Marca y filosofía

### 1.1 Identidad

- Dojo Kokoro es un dojo de Karate-Do Shotokan en Santa Bárbara de Heredia, Costa Rica.
- En el sitio, «Kokoro» significa corazón, mente y espíritu. Los lemas de la portada son disciplina, respeto, constancia y corazón.
- La identidad 4.0 parte de los colores del logotipo (**Oficial**, CAMBIOS §15). Las tipografías son Oswald, DM Sans y Noto Serif JP (**Oficial**).

### 1.2 Principios visuales

| Principio | Cómo se ve | Estado |
|---|---|---|
| El logotipo da los colores | Azul y verde Kokoro, acompañados de azul noche y marfil | Oficial |
| Alternancia de secciones | Principio: «Mantén la alternancia de secciones claras y oscuras» (`CLAUDE.md`). El orden concreto de cada página es un patrón implementado (§5.4) | Principio: Oficial. Patrón: Implementado |
| Predominio de esquinas rectas | La mayoría de las superficies son rectas. Hay redondeos implementados (círculos, dos botones y la barra lateral) y dos excepciones (§6.2) | Regla general: Oficial |
| Movimiento con medida | Pocas duraciones fijas; todo se apaga con «reducir movimiento» | Oficial |
| Accesible a la vista y al uso | Contraste AA como criterio de diseño (§2.5), foco visible y 44 × 44 px en los objetivos táctiles que contempla la regla actual (§8.4) | Oficial |
| Información honesta | Sin estadísticas ni promesas; «Próximamente» donde aún no hay contenido real | Oficial |
| Inicio esencial | Un solo botón en la portada; el detalle vive en las otras páginas | Oficial |

### 1.3 Rasgos característicos (Implementado)

- **Portadas en azul noche:**
  - cuadrícula fina, resplandor azul y el círculo enso;
  - título en dos líneas, la primera en marfil y la segunda, más grande, en verde.
- **Títulos de sección** grandes, en Oswald y mayúsculas, precedidos de una etiqueta pequeña con un cuadrito de color.
- **Tarjetas** rectas con una barra de color en el borde superior.
- **Kanji** decorativos como marca de agua.
- **Bandas de marca** en azul Kokoro.
- **Pie** con la palabra «KOKORO» gigante.

### 1.4 Personalidad y propósito

- **Propósito (Implementado):** el sitio lleva a dos acciones. La primera es escribir por WhatsApp para la primera clase gratis; la segunda, en Programa educativo, es solicitar una propuesta institucional.
- **Personalidad (Pendiente):** no hay adjetivos de marca ni sensaciones definidos por escrito. Por ahora solo existen las palabras del contenido.

## 2. Color Palette and Theme · Color

### 2.1 Colores oficiales

| Nombre | Variable | HEX | Uso aprobado |
|---|---|---|---|
| Azul Kokoro | `--azul` | `#272F6A` | Títulos, bordes, íconos y bandas de marca |
| Verde Kokoro | `--verde` | `#79C8A2` | Botones de acción, acentos sobre fondo oscuro, estados activos, hover y foco |
| Negro Kokoro | `--negro` | `#000000` | Color del logotipo. En la interfaz solo pinta el rombo del cinturón negro (Implementado) |
| Azul noche | `--ink` | `#12182D` | Portadas, fondos oscuros, pie y texto principal |
| Marfil | `--cream` | `#F6F3EA` | Fondos claros |
| Azul grisáceo | `--on-dark` | `#AAB6CC` | Texto secundario sobre fondo oscuro |
| Verde hondo | `--verde-hondo` | `#2A7352` | Solo texto verde sobre fondo claro |
| Rojo de error | `--error` | `#B3261E` | Solo errores del formulario |

### 2.2 Variables auxiliares

Son **Implementado**: están en `00-base.css` y se usan de forma constante, pero no figuran entre los colores oficiales de `CLAUDE.md`. Si pasan a ser oficiales queda **Pendiente**.

| Variable | HEX | Uso |
|---|---|---|
| `--paper` (marfil profundo) | `#ECE8DF` | Secciones claras alternas y algunas tarjetas |
| `--ink-2` | `#1C2440` | Hover de tarjetas oscuras; fondo de fotos |
| `--verde-hover` | `#5FB68C` | Botón verde al pasar el cursor |
| `--muted`, `--muted-2` | `#4F524B`, `#5C5F57` | Texto secundario y etiquetas sobre fondo claro |
| `--line` | `#C9C5B8` | Líneas divisorias |
| `--on-dark-2` | `#D6D9F0` | Texto secundario sobre azul Kokoro y en tarjetas oscuras |
| `--focus` | (alias) | Azul en zonas claras, verde en zonas oscuras |

### 2.3 Colores de los cinturones (Oficial, uso restringido)

- `--obi-blanco` `#FFFFFF`, `--obi-amarillo` `#F2C230`, `--obi-naranja` `#E8812A`, `--obi-verde` `#3F9A52`, `--obi-azul` `#2F63B8`, `--obi-morado` `#7A4FA3`, `--obi-cafe` `#7A4A2B`, `--obi-negro` `#111111`.
- Solo se usan en las ilustraciones de los cinturones (CAMBIOS §20). No forman parte de la paleta de la interfaz.

### 2.4 Combinaciones según el fondo

| Fondo | Texto | Texto secundario | Títulos | Palabra destacada | Foco |
|---|---|---|---|---|---|
| Marfil o marfil profundo | Azul noche | `--muted`, `--muted-2` | Azul Kokoro (Oficial) | Verde hondo (Oficial) | Azul (Oficial) |
| Azul noche | Marfil | `--on-dark` (Oficial) | Marfil | Verde (Oficial) | Verde (Oficial) |
| Azul Kokoro | Marfil | `--on-dark-2` (Implementado) | Marfil | Verde | Verde |
| Verde Kokoro | Azul noche (Oficial) | Azul noche | Azul noche | — | — |

### 2.5 Restricciones y uso de variables

**Combinaciones prohibidas y límites (Oficial):**
- **Verde Kokoro como texto sobre fondo claro:** prohibido (contraste 1,79). Se usa verde hondo.
- **Texto blanco sobre verde:** prohibido (contraste 1,98). Sobre verde, el texto va en azul noche.
- **Rojo:** no es color de la interfaz. Solo aparece en los errores del formulario y en logos o banderas de terceros.
- **Logos y banderas de terceros:** conservan sus colores.

**Uso de variables:**
- **Regla (Oficial, `CLAUDE.md`):** «no escribas colores sueltos»; los colores se toman de las variables.
- **Estándar para trabajo nuevo:**
  - todo color nuevo en CSS o HTML usa una variable existente;
  - un color que no exista como variable necesita aprobación antes de agregarse (§9.3).
- **Valores que ya existen en la implementación (Implementado, no son regla):** el código todavía tiene colores escritos a mano. Se documentan tal como están, no se convierten en variables oficiales y no sirven como modelo para trabajo nuevo:
  - **Históricos (anterior a la 4.0):** transparencias y trazos del azul noche y del marfil anteriores, en CSS (A1), en atributos `style` de una sección (A2) y en el trazo del enso (A3).
  - **Vigentes sin variable:** transparencias de colores actuales y colores sólidos de apoyo (A1).
  - **Excepción justificada (Oficial):** la bandera de Costa Rica conserva sus colores por ser de un tercero (A3).
  - **Limitación técnica (Implementado):** `theme-color` repite el HEX de `--ink`, porque esa etiqueta del HTML no puede leer variables de CSS (A3).

**Contraste.** El nivel AA de WCAG es un criterio de diseño documentado (CAMBIOS §15). La tabla siguiente calcula, con la fórmula de WCAG 2.x, el contraste de las combinaciones de variables a partir de sus HEX; no se midió en pantalla. Por sí sola, la tabla no certifica el contraste de todos los elementos del sitio.

| Texto sobre fondo | Contraste |
|---|---|
| Azul noche sobre marfil | 15,85 |
| Azul Kokoro sobre marfil | 11,13 |
| `--muted` sobre marfil | 7,17 |
| `--muted-2` sobre marfil profundo | 5,32 |
| Verde hondo sobre marfil / marfil profundo | 5,15 / 4,68 |
| Marfil sobre azul noche | 15,85 |
| `--on-dark` sobre azul noche | 8,60 |
| Verde sobre azul noche / azul Kokoro | 8,87 / 6,23 |
| `--on-dark-2` sobre azul Kokoro | 8,84 |
| Azul noche sobre verde | 8,87 |
| `--error` sobre marfil | 5,89 |

La prueba `tools/pruebas/contraste.mjs` mide el contraste en el navegador.

### 2.6 Color en los estados

- **Hover, activo y foco:** verde (**Oficial**).
- **Página actual:** verde en el encabezado, el menú y el pie (**Implementado**).
- **Botones al pasar el cursor (Implementado):**
  - verde → `--verde-hover`;
  - azul noche → azul Kokoro;
  - azul Kokoro → un azul más claro escrito a mano (A1).
- **Tarjeta abierta (valores):** pasa a azul noche, con ícono y borde verdes; las demás bajan su opacidad (**Implementado**).
- **Error:** borde rojo, barra interior de 4 px y mensaje en rojo (**Implementado**).
- **Foco:** contorno de 3 px con `--focus`, separado 3 px; azul sobre fondo claro y verde sobre fondo oscuro (**Oficial**, CAMBIOS §15).
  - **Excepciones implementadas** (sin justificación registrada, **Pendiente**): contorno azul noche en preguntas, campos y valores; verde en los cinturones.

### 2.7 Excepciones de color relevantes

- **Tarjetas de criterios** (`.crit__card`): fondo blanco; es la única tarjeta blanca (**Excepción**, intención **Pendiente**).
- **Campos del formulario:** fondo blanco (**Implementado**).
- **Bandera de Costa Rica** en la ficha de los senseis: conserva sus colores (**Oficial**, ver §2.5).
- **Logos** de ISKF Costa Rica, del CCDR y del dojo: no se recolorean (**Oficial**).

## 3. Typography · Tipografía

### 3.1 Familias (Oficial)

| Uso | Familia | Variable | Pesos que se descargan |
|---|---|---|---|
| Títulos, cifras y menú móvil | Oswald | `--f-hd` (clase `.hd`) | 500, 600, 700 |
| Texto, etiquetas, botones y formulario | DM Sans | `--f-body` | 400, 500, 700 |
| Kanji decorativos | Noto Serif JP | `--f-jp` (clase `.jp`) | 700, solo con los kanji que se usan |

Se cargan desde Google Fonts con `display=swap` (`src/partials/fonts.html`).

### 3.2 Jerarquía (Implementado, salvo donde se indica)

| Nivel | Clase | Tipografía | Tamaño | Notas |
|---|---|---|---|---|
| Título de portada | `.hero__title .t1` / `.t2` | Oswald 700, mayúsculas | `.t1` hasta 148 px; `.t2` hasta 224 px; ambos limitados por el alto de la pantalla | `.t2` en verde. **Oficial:** el límite por el alto no se quita |
| Título de sección | `.h2` | Oswald 600, mayúsculas | `clamp(44px, 6vw, 92px)` × `--h2-k` (0,84) | Azul Kokoro sobre fondo claro (Oficial). Cada sección puede ajustarlo con `--fs` |
| Título de tarjeta | `h3` de cada tarjeta | Oswald 600, mayúsculas | Entre 18 y 66 px; el más común es `clamp(26px, 2.6vw, 34px)` | — |
| Etiqueta de sección | `.eyebrow` | DM Sans 700, mayúsculas | 11 px, espaciado 0,2 em | Cuadrito azul (verde en zonas oscuras) |
| Entrada | `.lede` | DM Sans 500 | `clamp(18px, 1.7vw, 22px)` | Interlineado 1,55 |
| Texto | `.copy` y párrafos | DM Sans 400 | 14–16 px | Interlineado 1,6–1,8 |
| Etiquetas pequeñas | `.k`, `.tag`, `__k` | DM Sans 700, mayúsculas | 10–11 px | Espaciado 0,1–0,2 em |
| Botones y navegación | `.btn-main`, `.nav-links a` | DM Sans 700, mayúsculas | 12 px | Espaciado 0,1–0,12 em |
| Campos | `.field input` | DM Sans 500 | 16 px | — |

### 3.3 Pesos y kanji

- **Pesos en uso:** principalmente 500, 600 y 700.
- **Pesos que se piden pero no se descargan (Pendiente):** DM Sans 600 y 800, y Oswald 400. En esos casos el navegador usa el peso descargado más cercano.
- **Kanji (Oficial):** siempre en Noto Serif JP; nunca en los valores ni en los criterios.
- **Kanji (Implementado):** llevan `lang="ja"` y se ocultan a los lectores de pantalla.

### 3.4 Tamaños pequeños: usos existentes que merecen evaluación

No hay una escala tipográfica definida: hay 20 tamaños fijos y muchos tamaños fluidos (`clamp`). Se registran sin recomendación:
- **9 px:** subtítulo de la marca («KARATE-DO · SHOTOKAN») y número de `.path__lead`; también es el mínimo de los recuadros de los senseis.
- **10 px:** 25 declaraciones, casi todas etiquetas en mayúsculas.

### 3.5 Títulos en distintos tamaños de pantalla

- Los tamaños crecen con el ancho de pantalla mediante `clamp`.
- En las portadas, el título también se limita por el alto de la pantalla (**Oficial**).
- El título de «Empieza hoy» se ajusta al ancho de su columna (unidades `cqi`). Con JavaScript, `fitTitle` lo reduce si la tipografía de respaldo no cabe.

## 4. Components and UI Patterns · Componentes

No hay una biblioteca de componentes: cada pieza es una clase de CSS más su marcado. Las clases citadas son las actuales.

### 4.1 Navegación

**Encabezado**
- **Dónde:** `.site-header`, en `src/partials/header.html` y `02-header.css`.
- **Contenido:** marca, tres enlaces, redes y botón de llamado (`.cta-h`).
- **Estados (Implementado):**
  - transparente sobre la portada;
  - sólido (azul noche al 94 %, 70 px de alto) desde que se baja un poco;
  - se oculta al bajar y reaparece al subir;
  - se queda visible durante los saltos a secciones.
- **Botón de llamado (Oficial):**
  - verde con texto azul noche y radio de 8 px;
  - pulso suave cada 3,6 s, solo en «¡Primera Clase Gratis!»;
  - en Programa educativo dice «Solicitar propuesta» y no pulsa.
- **Responsive:** el menú móvil aparece en pantallas de 1020 px o menos (§8).

**Menú móvil**
- **Dónde:** `.menu-btn` y `.mnav`.
- **Aspecto:** panel azul noche con los tres enlaces grandes en Oswald, el botón de llamado y las redes.
- **Comportamiento:** se cierra con Escape, al elegir un enlace o al tocar fuera. Mientras está abierto, la página se atenúa (**Oficial**).

**Barra lateral de secciones**
- **Dónde:** `.snav`, en `04-snav.css`; se genera en `build.mjs`.
- **Función:** aparece cuando la portada sale de la pantalla y marca la sección actual.
- **Con mouse y más de 700 px:** cápsula marfil a la derecha, con puntos. La sección actual se alarga y muestra su nombre sobre un indicador verde.
- **En pantallas de 700 px o menos y en pantallas táctiles (Oficial):**
  - dos botones redondos abajo a la derecha;
  - un panel con filas de 44 px;
  - atenúa la página y se cierra al tocar fuera.
- **Página 404:** no tiene barra.

**Pie**
- **Dónde:** `.site-footer`.
- **Contenido:**
  - marca;
  - navegación, con «Volver arriba»;
  - la palabra «KOKORO» gigante con el kanji 道 en verde;
  - una franja inferior con las redes.

### 4.2 Botones y enlaces

| Clase | Aspecto | Uso | Estado |
|---|---|---|---|
| `.btn-main--verde` | Verde, texto azul noche | Acción principal | Oficial |
| `.btn-main--ink` | Azul noche, texto marfil | Secundario (mapas, invitación, envío del formulario) | Oficial |
| `.btn-main--azul` + `.hero__go` | Azul Kokoro, borde verde, texto blanco, radio de 8 px | «Ver horarios» y «Conoce a los senseis» en las portadas | Oficial (CAMBIOS §15) |
| `.cta-h` | Ver encabezado | Llamado del encabezado | Oficial |

**Rasgos comunes (Implementado):**
- **Tamaño:** 58 px de alto mínimo (66 px en las portadas) y texto de 12 px en mayúsculas.
- **Ícono:** cada botón lleva un cuadro con ícono. ↗ abre otra página o aplicación; ↓ baja a una sección.
- **Al pasar el cursor:** el botón sube 3 px.
- **Oficial (CAMBIOS §22):** al presionarlo, se reduce al 95 %.
- **Oficial:** al enviar el formulario, el ícono cambia a ✓ durante 1,4 s.

**Un botón principal por sección (Implementado):** CAMBIOS §22 dice que cada sección tiene a lo sumo un botón principal verde. Es una descripción del estado actual, no una regla escrita.

**Enlaces (Implementado):**
- `.link-arrow`: texto de 11 px en mayúsculas, con línea inferior y flecha; al pasar el cursor, la flecha se separa.
- `.link-under`: blanco y subrayado, sobre fondo oscuro.
- Enlaces dentro de un texto: en negrita y subrayados.

### 4.3 Encabezados de sección

- `.sec-head` pone el título a la izquierda y un texto breve a la derecha. `.sensei-head` es la versión centrada (**Implementado**).
- El orden es `.eyebrow` (etiqueta), `.h2` (título) y, si hace falta, `.lede` (entrada).
- `.acc` marca la palabra destacada del título: verde hondo sobre fondo claro y verde sobre fondo oscuro (**Oficial**).
- Los títulos se revelan con una máscara al entrar en pantalla (**Oficial**).

### 4.4 Portadas

- **Dónde:** `.hero`, con las variantes `--sub` y `--sub --programa`. El fondo está en `src/partials/hero-bg.html`.
- **Composición (Implementado):** fondo, título en dos líneas, entrada y acciones. En Inicio se suman los datos de horario y el sello girado «1ª clase gratis».
- **Acciones:**
  - Inicio: solo «Ver horarios» (**Oficial**).
  - Nuestro dojo: «Conoce a los senseis» (**Oficial**).
  - Programa educativo: un botón verde y un enlace (**Implementado**).
- **Cinta de lemas** (`.ticker`, solo en Inicio): banda azul de 61 px en movimiento continuo. Se pausa mientras el cursor o el foco del teclado están en ella, y un botón circular de 44 px a la derecha fija la pausa; la pausa manual tiene prioridad (**Oficial**, CAMBIOS §25). Con «reducir movimiento», o si JavaScript no carga, queda quieta y sin botón.

### 4.5 Tarjetas

No hay una clase base. Esta descripción se refiere solo a las tarjetas de contenido: todas son rectas salvo la excepción de criterios, ninguna lleva sombra y casi todas tienen una barra de 3 o 4 px en el borde superior. No es una regla universal para toda la interfaz: los redondeos de otros componentes (círculos, botones y barra lateral) y la excepción de la bandera están en §6.2.

| Familia | Ejemplos | Fondo | Acento |
|---|---|---|---|
| Oscuras sobre sección clara | Cuerpo, mente y espíritu; senseis; Dojo Kun; misión y visión; pilares; beneficios | Azul noche (a veces azul Kokoro o verde) | Barra verde |
| Claras | Historia, sede, valores, cinturones, «por qué», valores breves | Marfil o marfil profundo | Barra azul (verde al abrirse) |
| Sobre banda azul | Etapas deportivas, respaldo | Transparente | Borde marfil translúcido; etapa destacada en verde |
| **Excepción** | Criterios (`.crit__card`) | Blanco | Borde de 1 px y radio de 2 px |

- **Implementado:** algunas tarjetas suben de 4 a 8 px al pasar el cursor, o cambian a `--ink-2`.
- **Oficial (4.3):** las tarjetas con poco texto no llevan alturas mínimas grandes, y su kanji va como marca de agua en una esquina.

### 4.6 Formulario

- **Dónde:** `.contact__card` y `.ask`, en Inicio (`#contacto`).
- **Aspecto (Implementado):**
  - tarjeta marfil con sombra;
  - etiquetas de 12 px en mayúsculas;
  - campos blancos de 50 px de alto, rectos, con borde de 2 px.
- **Estados:**
  - hover y foco;
  - error: borde rojo, barra interior y mensaje;
  - enviado: ✓, más un mensaje con un enlace por si WhatsApp no se abre.
- **Validación:** nombre de al menos 2 caracteres y edad de 1 a 99.
- **Oficial:**
  - el mensaje de WhatsApp sale de `src/site.json`;
  - el diseño no se mueve al salir de un campo;
  - el acomodo de Inicio se apaga mientras se usa el formulario.

### 4.7 Componentes de contenido interactivos

**Preguntas frecuentes** (`.faq-wrap` y `.faq`, Inicio)
- Introducción a la izquierda y lista de `<details>` a la derecha.
- Cada pregunta mide al menos 56 px de alto y tiene un «+» que gira al abrirse.
- Son cinco preguntas (**Oficial**).

**Valores** (`.vals8` y `.valor`, Nuestro dojo)
- **Aspecto:** tarjeta marfil con ícono, número, nombre y «+».
- **Al abrirse:** pasa a azul noche y aparece una ventana flotante. Solo una está abierta a la vez; las demás se atenúan.
- **Cómo se abre:** con mouse, al pasar el cursor; en pantallas táctiles, al tocar; con teclado, con Enter o Espacio.
- **Cómo se cierra:** con Escape o tocando fuera.
- **Oficial:** los textos están aprobados y no llevan japonés. Se conserva la ventana flotante (CAMBIOS §22).

**Cinturones y su significado** (`.obis` y `.obi`, Nuestro dojo)
- **Oficial:**
  - fondo azul noche con ocho tarjetas marfil;
  - la tarjeta se amplía por dentro, sin ventana flotante;
  - en escritorio van en filas de 3, 3 y 2.
- **Implementado:** con mouse se abre tras una breve espera. Al abrirse, el borde se pone verde y las demás tarjetas se atenúan.

**Senseis** (`.gs` y `.sensei`; `.gs--mini` es la versión breve de Inicio)
- **Oficial:**
  - tarjetas iguales;
  - recuadros «Seleccionado/a Nacional» y «1er Dan»;
  - sin «Rol» ni «Enseñanza».
- **Implementado:** tarjeta azul noche con borde verde, foto en proporción 4:5 y los años de experiencia en verde grande.

### 4.8 Otras piezas de contenido (Implementado)

| Página | Piezas |
|---|---|
| Inicio | Filosofía (`.philo`), frase (`.quote`), horarios (`.board`), sede (`.where`, botones de Maps y Waze, sin mapa: **Oficial**), accesos (`.explore`), «Empieza hoy» (`.contact`) |
| Nuestro dojo | Ficha (`.ident`), historia (`.hist`), progresión (`.belts`), criterios (`.crit`), etapas (`.stages`), respaldo (`.backers`), galería «Próximamente» (`.gal__soon`, **Oficial**), llamado final (`.cta-band`) |
| Programa educativo | Propuesta (`.prop`), objetivos (`.obj`), beneficios (`.bgrid`), pilares (`.g3b`), ficha (`.spec`), espacio (`.space`), proceso (`.process`), colaboración (`.collab`) |

### 4.9 Funcionamiento sin JavaScript (Implementado)

El sitio no está planteado como completamente funcional sin JavaScript. Este es el estado de cada pieza:

| Pieza | Sin JavaScript |
|---|---|
| Contenido, enlaces, mapas y botones de WhatsApp | Funcionan (son enlaces normales) |
| Preguntas frecuentes | Funcionan igual (`<details>` nativo) |
| Valores | La descripción se ve fija bajo cada tarjeta, sin ventana flotante ni atenuación |
| Cinturones | El texto ampliado se ve en todas las tarjetas |
| Revelado de títulos, entrada de la portada y acomodo de Inicio | Funcionan; dependen solo de CSS |
| Formulario | Envía a `wa.me` con el número del dojo, pero **sin validar y sin el mensaje con nombre y edad**, que arma JavaScript. El número directo bajo el formulario sigue disponible |
| Menú móvil (1020 px o menos) | **No se abre.** Quedan el logo (lleva a Inicio), el botón de llamado y la navegación del pie |
| Barra lateral de secciones | No aparece |
| Encabezado | No pasa a sólido ni se oculta: queda transparente, con texto marfil, en toda la página |

Si el funcionamiento sin JavaScript es un requisito del sistema queda **Pendiente**.

## 5. Layout and Spacing · Maquetación y espacios

### 5.1 Contenedor

- `.wrap` mide como máximo 1280 px (`--maxw`), con relleno lateral `--pad-x` (`clamp(20px, 4.5vw, 64px)`).
- El encabezado, la portada y el menú usan las mismas medidas.

### 5.2 Espaciado vertical

| Variable o clase | Valor | Estado |
|---|---|---|
| `--sec-y` | `clamp(56px, 7vw, 96px)` arriba y abajo de cada sección | Oficial (4.3) |
| `.pg-inicio` | `--sec-y: clamp(44px, 5vw, 68px)`, para un Inicio más compacto | Oficial (4.4) |
| `.sec--tight` | `clamp(40px, 5vw, 64px)`; solo en «Conoce», de Inicio | Implementado |
| `--h2-k` | `0,84`: escala de los títulos de sección | Oficial (4.3) |

Las separaciones más repetidas son 12 px entre tarjetas, 24–28 px en listas de columnas y `clamp(32px, 4vw, 48px)` bajo los encabezados de sección. **No forman una escala aprobada.**

### 5.3 Cuadrículas (Implementado)

| Pieza | Página | Escritorio | Cambios por tamaño |
|---|---|---|---|
| `.g3`: cuerpo, mente y espíritu | Inicio | 3 columnas unidas por una línea de 1 px | 1 columna en 860 px o menos |
| `.faq-wrap`: preguntas | Inicio | **2 columnas** desiguales: introducción (0,8) y preguntas (1,2) | 1 columna en 860 px o menos |
| `.explore`: accesos | Inicio | 2 columnas | 1 en 860 px o menos |
| `.start`: horarios y sede | Inicio | Lado a lado desde 1200 px (sede de 360 px) | Apilados por debajo de 1200 px |
| `.hist` / `.mv` | Nuestro dojo | 3 / 2 | 1 en 1000 px o menos |
| `.vals8`: valores | Nuestro dojo | 4 | 2 en 1000 px o menos; lista en 480 px o menos |
| `.g5`: Dojo Kun | Nuestro dojo | 5 | 2 en 1000 px o menos (la última a lo ancho) |
| `.gs`: senseis | Nuestro dojo | 2 (cada tarjeta en horizontal desde 1101 px) | Siempre 2 |
| `.gs--mini`: senseis | Inicio | 2 | 1 en 860 px o menos |
| `.crit`: criterios | Nuestro dojo | 2 × 2 | 2 × 2, más compacto en 560 px o menos (**Oficial**) |
| `.obis`: cinturones | Nuestro dojo | 3 + 3 + 2 | 2 en 900 px o menos; filas en 560 px o menos |
| `.stages`: etapas | Nuestro dojo y Programa | Flexible | 2 columnas en celular (**Oficial**) |
| `.g3b`: pilares | Programa | 3 | 1 en 860 px o menos |
| `.bgrid` / `.why` | Programa | 4 | 2 en 1000 px o menos; 1 en 560 px o menos |
| `.process` | Programa | 5 pasos | Vertical en 1200 px o menos |
| `.gal`: galería | Nuestro dojo | Automática, mínimo 260 px | — |

### 5.4 Composición y alineación

**Fondos de sección:** `.sec--cream` (marfil, M), `.sec--paper` (marfil profundo, P), `.sec--ink` (azul noche, N) y `.sec--navy` (azul Kokoro, A).

**Principio (Oficial):** `CLAUDE.md` dice «Mantén la alternancia de secciones claras y oscuras.» Un antecedente es la versión 3.4, donde «se alternaron los fondos de las secciones vecinas para que se sigan distinguiendo» (CAMBIOS §13).

**Orden actual (Implementado):**
- **Inicio:** portada N → cinta A → M → frase A → P → M → P → M → A.
- **Nuestro dojo:** portada N → M → P → N → M → P → A → M → P → M → N → A → M → N → P → A.
- **Programa educativo:** portada N → M → P → N → M → P → M → A → P → M → N → P → M → A.

**Patrón implementado (Implementado):** lo comprobé en las tres páginas.
- Dos secciones vecinas nunca comparten fondo.
- Las secciones claras van en tramos de una a cuatro, alternando marfil y marfil profundo.
- Entre tramos aparecen bandas oscuras, en azul noche o azul Kokoro. A veces van dos bandas oscuras seguidas: portada y cinta en Inicio, Cinturones y Deporte en Nuestro dojo.

**Pendiente:** si este patrón es la forma aprobada de cumplir el principio. Por ejemplo, cuántas secciones claras pueden ir seguidas, o si basta con que las vecinas tengan fondos distintos.

**Alineación (Implementado):** a la izquierda. Solo se centran los encabezados de los senseis y algunos llamados finales.

**Inicio (Oficial):**
- Acomodo suave del desplazamiento (`scroll-snap-type: y proximity`, nunca `mandatory`), sin interceptar la rueda ni el toque.
- El acomodo se apaga con «reducir movimiento» y mientras se usa el formulario.
- Los saltos a secciones dejan 71 px libres para el encabezado compacto (`scroll-padding-top`).

## 6. Depth, Borders and Visual Layers · Profundidad, bordes y capas

### 6.1 Bordes (Implementado)

- **Acento superior** de 4 px en las tarjetas; de 3 px en valores breves y en la ventana de los valores.
- **Acento izquierdo** de 4 px en `.teach` y `.bunkai`.
- **Líneas:** de 2 px en azul noche sobre listas y tablas; divisores de 1 px con `--line`.
- **Sobre fondo oscuro:** bordes marfil translúcidos.
- **Bordes discontinuos:** solo en «Próximamente» y en el tramo intermedio de la progresión de cinturones.

### 6.2 Esquinas y radios

**Regla general (Oficial):** predominan las esquinas rectas. `CLAUDE.md`: «el diseño es de esquinas rectas». La regla no es absoluta, porque existen los redondeos y excepciones siguientes. Los campos del formulario y los botones de los valores declaran radio 0 de forma explícita.

**Redondeos implementados (Implementado):**

| Redondeo | Dónde | Documentado en |
|---|---|---|
| Círculos | Logo del encabezado, redes, botón de menú, botón de pausa de la cinta, botones y puntos de la barra lateral, indicadores «+», flechas de horarios y accesos, ✓ de «Empieza hoy», punto de «abiertas», números del proceso | — |
| 8 px | Botón del encabezado (`.cta-h`) y botón de las portadas (`.hero__go`) | CAMBIOS §15 y §21 |
| 18 y 22 px | Cápsula y panel de la barra lateral | CAMBIOS §21 |

**Excepciones (Excepción; intención Pendiente):** 2 px en las tarjetas de criterios (`.crit__card`) y en la bandera de Costa Rica (`.sensei__extra svg`). No hay una justificación registrada.

**Radios concéntricos (Oficial, 4.4.2):** cuando una pieza redondeada va dentro de otra, el contenedor declara `--R`, `--b` y `--p`, y el hijo usa `.r-in` o `.r-in--full`. Hoy hay tres pares:
- botón de portada (8 · 2 · 10, con radio propio de 6 en la flecha);
- cápsula lateral (18 · 1 · 3);
- panel táctil (22 · 1 · 6).

No hay variables de radio. Este documento no propone ninguna.

### 6.3 Sombras (Implementado)

No hay una sombra compartida. Solo llevan sombra las piezas que flotan:
- la barra lateral y sus botones táctiles;
- la tarjeta del formulario;
- la ventana de los valores.

Las tarjetas del contenido no llevan sombra.

### 6.4 Capas y transparencias

**Orden de capas, de arriba abajo (Implementado):**
1. Enlace «Saltar al contenido».
2. Encabezado.
3. Atenuación con el menú abierto.
4. Barra lateral.
5. Atenuación con el panel abierto.
6. Ventana de un valor.

**Atenuación (Oficial, 4.4.3):**
- Con el menú o el panel de secciones abiertos, la página se cubre de azul noche al 50 %, y tocar fuera los cierra.
- Con un valor o un cinturón abiertos, las demás tarjetas bajan al 55 %.

**Transparencias decorativas (Implementado):**
- encabezado sólido al 94 %, con desenfoque;
- logo de la portada al 17 %;
- kanji de marca de agua entre el 10 y el 22 %.

### 6.5 Movimiento

**Oficial:** las duraciones salen de cuatro variables, con la curva `--ease-out`. Con «reducir movimiento» valen 0.

| Variable | Duración | Para qué |
|---|---|---|
| `--dur-fast` | 120 ms | Hover, presión, foco y colores |
| `--dur-base` | 200 ms | Abrir, cerrar e indicadores |
| `--dur-slow` | 400 ms | Menú y paneles |
| `--dur-intro` | 900 ms | Entrada de la portada |

**Patrones:**
- **Oficial:** revelado de títulos con máscara, pulso del botón del encabezado, ✓ del formulario, presión al 95 % y pausa de la cinta de lemas (cursor, foco del teclado y botón; CAMBIOS §25).
- **Implementado:** entrada escalonada de la portada, cinta de lemas continua y tarjetas que suben al pasar el cursor.

### 6.6 Decorativos

Todos son **Implementado**:
- en la portada: cuadrícula, resplandor y enso;
- kanji fantasma en «Empieza hoy», el llamado final y «Colaboración»;
- rombos, líneas cortas verdes y círculos con «+».

Los kanji llevan `aria-hidden`.

## 7. Design Do's and Don'ts · Qué hacer y qué no

### 7.1 Reglas que deben respetarse (Oficial)

- **Variables:** en todo trabajo nuevo, usar las variables de color, duración y tipografía, sin escribir valores sueltos. Los valores escritos a mano que ya existen se documentan en §2.5 y en el anexo (A1–A3), pero no sirven como modelo.
- **Color:**
  - azul Kokoro para títulos, bordes, íconos y bandas;
  - verde para acción, activo, hover, foco y acentos sobre fondo oscuro;
  - sobre verde, texto azul noche;
  - para texto verde sobre fondo claro, verde hondo.
- **Botones:** el principal es verde; el secundario, azul noche o azul Kokoro.
- **Tipografías:** Oswald para títulos, DM Sans para texto y Noto Serif JP solo para kanji.
- **Formas:** esquinas rectas como regla general (§6.2); en los redondeos anidados, radios concéntricos.
- **Composición:** mantener la alternancia de secciones claras y oscuras. Es el principio de `CLAUDE.md`; cómo se interpreta queda Pendiente (§5.4).
- **Interacción:**
  - objetivos táctiles de al menos 44 × 44 px, con el alcance actual descrito en §8.4;
  - con cursor, solo las particularidades ya documentadas;
  - foco visible;
  - respetar «reducir movimiento».
- **Inicio:** conservar la estructura esencial, su espaciado y el acomodo con sus excepciones.

### 7.2 Prácticas que deben evitarse (Oficial)

- **Color:**
  - texto verde sobre fondo claro;
  - texto blanco sobre verde;
  - rojo fuera de los errores y de los logos o banderas de terceros.
- **Movimiento:**
  - pulso en botones que no sean «¡Primera Clase Gratis!»;
  - acomodo `mandatory`, o interceptar la rueda o el toque.
- **Formulario:** cambios de diseño al salir de un campo.
- **Elementos:**
  - cinturones como divisores decorativos;
  - mapas incrustados;
  - kanji en los valores o en los criterios;
  - japonés en los valores.
- **Contenido:**
  - estadísticas, precios o fechas sin confirmar;
  - contenido del sitio de ISKF Costa Rica;
  - en Inicio, repetir Kihon, Kata y Kumite, la progresión o los perfiles completos.
- **Técnica:** frameworks o dependencias.

### 7.3 Excepciones justificadas (Oficial)

| Excepción | Justificación registrada |
|---|---|
| Puntos de la cápsula lateral de 28 × 26 px con mouse | Superan el mínimo de 24 px para cursor; en pantallas táctiles se usa el panel de 44 px (CAMBIOS §22) |
| Valores con ventana flotante (los cinturones se amplían por dentro) | Se decidió conservarla (CAMBIOS §22) |
| Botón del encabezado sin pulso en Programa educativo | El pulso es solo para «¡Primera Clase Gratis!» |
| Verde hondo en lugar de verde Kokoro | Contraste AA sobre fondo claro (CAMBIOS §15) |
| Acomodo de Inicio apagado con el formulario | Sin esa excepción se pierde el clic del botón |
| Colores propios en los logos y la bandera | Son de terceros y no se recolorean |

Hay excepciones sin justificación registrada: el radio de 2 px y el fondo blanco de criterios, el radio de la bandera y las variantes de foco. Quedan como **Pendiente**.

## 8. Responsive Design · Comportamiento por tamaño

### 8.1 Adaptación por dispositivo

No hay rangos de dispositivo oficiales: cada componente tiene sus propios cortes. Si se quieren rangos con nombre queda **Pendiente**. En la práctica funciona así:

| Rango | Navegación | Composición |
|---|---|---|
| Más de 1020 px | Enlaces completos; cápsula lateral con mouse | Cuadrículas completas |
| 701 a 1020 px | Menú móvil; cápsula con mouse o panel si es táctil | Casi todo en 2 columnas |
| Hasta 700 px | Menú móvil y panel de secciones | Casi todo en 1 columna; las cuadrículas compactas quedan en 2 (**Oficial**) |

### 8.2 Cortes relevantes (Implementado)

| Corte | Qué cambia |
|---|---|
| 1200 px | Horarios y sede lado a lado (desde 1200); proceso en vertical (hasta 1200) |
| 1101 px | Tarjetas de senseis en horizontal |
| 1020 px | Aparece el menú móvil |
| 1000 px | Varias cuadrículas pasan de 4–5 a 2 columnas |
| 900 / 860 px | Cinturones en 2 columnas; preguntas, accesos y senseis breves en 1 |
| 700 px o `(pointer: coarse)` | Barra lateral con botones y panel |
| 560 / 480 px | Versiones compactas; valores y cinturones en filas |
| 600, 460 y 350 px | Encabezado cada vez más reducido |

### 8.3 Navegación

- El corte de 1020 px y la condición `(max-width: 700px), (pointer: coarse)` coinciden en CSS y JavaScript.
- Las pantallas táctiles usan el panel de secciones aunque sean anchas (**Oficial**).

### 8.4 Áreas de interacción: toque y cursor

**Regla actual para objetivos táctiles (Oficial):** miden al menos 44 × 44 px. `CLAUDE.md` lo formula así: «Lo que se toca mide al menos 44 × 44 px». CAMBIOS §22 detalla a qué elementos se aplicó. Los objetivos que la regla contempla hoy son:
- **Por tamaño propio:**
  - botones principales (58 px o más), botón del encabezado (46 px) y botón de menú (44 px);
  - preguntas (56 px), campos (50 px) y flechas de horarios (48 px);
  - botones y filas del panel táctil de la barra lateral (44 px).
- **Con un área invisible de 44 × 44 px** (`01-layout.css`, «Área táctil mínima»):
  - redes y `.link-under`;
  - enlaces del pie, de los senseis y del respaldo;
  - número de WhatsApp.

  Esa área se aplica en todos los dispositivos, no solo en los táctiles (**Implementado**).

**Interacción con cursor: particularidades documentadas:**
- **Excepción oficial** (CAMBIOS §22): con mouse, la cápsula lateral usa puntos de 28 × 26 px y un botón de 28 px. En pantallas táctiles, o de 700 px o menos, se cambia por los botones de 44 px.
- **Pendiente:** el mínimo de 24 px para cursor aparece solo como justificación de esta excepción, no como regla general.

**Indicadores dentro de botones mayores (Implementado):** los círculos «+» de 28 px en preguntas, valores y cinturones no son zonas aparte. La zona que se toca es el botón completo.

**Enlaces dentro de párrafos:**
- **Implementado:** no cuentan con área ampliada. Ejemplos: «contacto» en las preguntas y el enlace del mensaje de envío.
- **Pendiente:** si la regla los incluye. La redacción de `CLAUDE.md` es general, pero lo implementado cubre solo los elementos de esta lista.

### 8.5 Títulos y portadas

- Los títulos son fluidos, con `clamp`.
- En las portadas, el título se limita por el alto de pantalla (**Oficial**).
- Los datos de la portada de Inicio se reacomodan en filas en celular (**Implementado**).

## 9. Design Guidelines for Future Contributors · Guía para quien colabore

**Autoridad:** `CLAUDE.md` sigue mandando en restricciones de contenido, privacidad, operación y publicación. Este documento describe el diseño; no lo reemplaza.

### 9.1 Cómo aplicar el sistema

1. Consulta las variables de `src/css/00-base.css` antes de escribir un estilo. En trabajo nuevo no escribas colores, duraciones ni tipografías sueltas, aunque el código actual tenga casos así (§2.5).
2. Reutiliza las clases existentes (secciones, `.sec-head`, botones, tarjetas, `.r-in`, `.ico-swap`) antes de crear otras.
3. Respeta la identidad oficial:
   - paleta y uso del color;
   - tipografías;
   - predominio de esquinas rectas (§6.2);
   - alternancia de secciones claras y oscuras (§5.4).
4. No agregues dependencias ni frameworks.
5. No introduzcas colores, tipografías ni variables nuevas sin aprobación.
6. No cambies los textos institucionales aprobados: misión y visión, valores, Dojo Kun, criterios, cinturones, historia y senseis.
7. Toda animación usa las variables de duración y se apaga con «reducir movimiento».
8. Preserva la accesibilidad:
   - contraste AA;
   - foco visible;
   - 44 × 44 px en los objetivos táctiles contemplados (§8.4);
   - `aria-*` en lo que se abre y se cierra.
9. Verifica en los cortes existentes; no agregues cortes sin una necesidad comprobada.
10. Al cambiar estilos, no alteres el funcionamiento de:
    - el formulario;
    - el acomodo de Inicio;
    - los menús y la barra lateral;
    - los valores y los cinturones.
11. Antes de publicar, ejecuta `node build.mjs` y `node tools/revisar-sitio.mjs`. Si tocaste maquetación, formulario o valores, ejecuta también `tools/pruebas/` (según `CLAUDE.md`).

### 9.2 Cómo documentar una excepción nueva

1. Descríbela aquí: qué componente, en qué se aparta de la regla y por qué.
2. Márcala como **Excepción** si está aprobada, o como **Pendiente** si aún no lo está.
3. Registra la decisión en `docs/CAMBIOS.md`, en la tanda en que se aprueba.
4. Si cambia una regla, actualiza también `CLAUDE.md`.

### 9.3 Qué requiere aprobación antes de volverse regla

Requiere la aprobación expresa de Anthony, con asesoría de Zhad:
- cualquier valor marcado como **Implementado** o **Pendiente**;
- cualquier cambio a lo marcado como **Oficial**;
- colores, tipografías, escalas de tamaño o espaciado, cortes, sombras y radios nuevos;
- la personalidad de marca.

## Anexo · Notas de implementación y puntos de revisión

No son reglas del sistema ni modelo para trabajo nuevo. Se registran tal como están para una revisión posterior.

| # | Observación | Dónde |
|---|---|---|
| A1 | **79 líneas de CSS con colores escritos a mano.** Incluyen transparencias del azul noche y del marfil **anteriores a la 4.0** (`rgba(15,16,25,α)` y `rgba(243,240,232,α)`), transparencias de colores vigentes y colores sólidos sin variable: `#FFF`, `#323C85`, `#E6E2D8`, `#CFC9BB`, `#D2D0C8`, `#D6D9F0`, `#C9CCE8`, `#E9E5DA`, `#A9A79D`, `#BDBBB1`, `#8F8E86`, `#6D6F68`, `#1E2747`. Implementado; no son reglas (§2.5) | `src/css/01` a `07` |
| A2 | **5 colores en atributos `style`**, todos del marfil anterior y en la sección «Significado de Kokoro». Son ajustes a mano de `.philo` y `.trio` (pensados para fondo claro) en una sección oscura | `nuestro-dojo.html`: línea 78, `color: rgba(243,240,232,.16)`; línea 85, `--line-c: rgba(243,240,232,.4)` (ningún CSS lee esa variable); líneas 86–88, `border-top-color: rgba(243,240,232,.4)` (3 veces) |
| A3 | **Otros colores en el HTML**, fuera de los atributos `style`: <br>• bandera de Costa Rica: excepción justificada de tercero (§2.5); <br>• trazo del enso en `#F3F0E8`: marfil anterior; <br>• `theme-color` `#12182D`: igual a `--ink`; esa etiqueta no puede leer variables | `nuestro-dojo.html:177`; `src/partials/hero-bg.html:4`; `src/layout.html:9` |
| A4 | **Íconos de valores con el rojo anterior** `#C4141B`. `build.mjs` lo cambia por `currentColor`, así que no se ve en el sitio | `src/assets/icons/valores/` |
| A5 | **Pesos que se piden y no se descargan:** DM Sans 600 y 800, Oswald 400 | `.crit__q`, `.sede-next`, `.crit__card h3 span` |
| A6 | **61 estilos escritos en el HTML** (sin contar `--obi`). De los 30 `--fs`, 23 repiten el valor por defecto | Páginas |
| A7 | **Clases sin uso:** `.btn-main--cream`, `.link-arrow--soft`, `.inst`, `.small-k` | `01`, `06`, `07` |
| A8 | **Comentario de cabecera desactualizado:** lista 6 módulos (son 7) y describe un formulario anterior | `src/js/site.js`, líneas 3–8 |
| A9 | **JavaScript repite medidas y tiempos del CSS** sin leerlos (tamaños de la barra lateral; umbrales de 30, 160 y 380 px). Los 71 px de `scroll-padding-top` dependen a mano del alto del encabezado | `site.js`, `00-base.css` |
| A10 | **La barra lateral usa curvas propias y `ease`**, aunque CAMBIOS §22 dice que «todas las transiciones» usan las variables | `04-snav.css` |
| A11 | **`.pillar` conserva `min-height: 360px` en escritorio**, aunque CAMBIOS §18 dice que «Tres pilares» ya no impone alturas grandes | `05-sections.css:73` |
| A12 | **El corte de 1200 px se usa como mínimo y como máximo**, en componentes distintos | `05`, `06`, `07` |
| A13 | **`--on-dark-2` se usa como texto secundario sobre azul**, pero no está en la lista oficial. También aparece escrito a mano en `.pillar--navy` | `00-base.css`, `05-sections.css` |
| A14 | **Valores y cinturones reaccionan distinto al cursor:** los valores se abren al instante y los cinturones tras 180 ms | `site.js` |
| A15 | **Redacción ambigua en `CLAUDE.md`:** «Criterios… justo después de los cinturones» se refiere a la progresión dentro de Metodología, no a la sección «Cinturones y su significado», que va después de Criterios | `CLAUDE.md` |
