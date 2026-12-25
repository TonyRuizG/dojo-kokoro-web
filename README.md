# Dojo Kokoro · Karate-Do Shotokan

Sitio web de **Dojo Kokoro Karate-Do Shotokan**, Santa Bárbara de Heredia, Costa Rica. Clases para niños, jóvenes y adultos; **primera clase gratis**; programa extracurricular para escuelas, colegios e instituciones.

Es un sitio estático de tres páginas, sin dependencias, sin base de datos y sin cuentas de usuario. El contacto se hace por **WhatsApp** (+506 8514-5922).

> **Sitio publicado:** <https://dojokokoro.com> (Cloudflare Workers; dirección técnica del Worker: <https://dojo-kokoro-web.anthony-ruiz-g22.workers.dev>) · **Repositorio:** <https://github.com/TonyRuizG/dojo-kokoro-web>

| Página | Ruta | Para qué sirve |
|---|---|---|
| Inicio | `/` | Portada, filosofía y beneficios, senseis (resumen), horarios y ubicación, preguntas frecuentes, accesos a las otras páginas y formulario que continúa por WhatsApp. |
| Nuestro dojo | `/nuestro-dojo/` | Historia, misión y visión, ocho valores, Dojo Kun, senseis, metodología (Kihon, Kata, Bunkai, Kumite), criterios de evaluación, cinturones y su significado, desarrollo deportivo, logros (o «Construye una historia con nosotros»), respaldo institucional y galería (o «Próximamente»). |
| Programa educativo | `/programa-educativo/` | Propuesta de karate-do extracurricular para instituciones: objetivos, valores, metodología, niveles, condiciones, seguimiento y proceso de colaboración. |

## Contenido

- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos e instalación](#requisitos-e-instalación)
- [Comandos](#comandos)
- [Publicación: GitHub y Cloudflare](#publicación-github-y-cloudflare)
- [Cómo actualizar el contenido](#cómo-actualizar-el-contenido)
- [Qué no se publica](#qué-no-se-publica)
- [Calidad, accesibilidad y SEO](#calidad-accesibilidad-y-seo)
- [Derechos](#derechos)

## Tecnologías

- **HTML, CSS y JavaScript simples.** Sin React, Vite, Next.js ni `npm install`.
- **Generador propio de un archivo** (`build.mjs`, Node 18 o superior, sin dependencias): une plantillas, parciales, datos JSON, CSS y JS y escribe el sitio en `dist/`.
- **Tipografías** Oswald, DM Sans y Noto Serif JP (esta última solo con los kanji usados), desde Google Fonts.
- **Imágenes** WebP con tamaños declarados, carga diferida y `srcset`; íconos de los valores en SVG.
- **Hosting:** Cloudflare Workers (archivos estáticos) conectado al repositorio de GitHub. También hay `netlify.toml` y `vercel.json` opcionales.

## Estructura del proyecto

```
dojo-kokoro-web/
├── build.mjs                      Generador del sitio
├── package.json                   Atajos: npm run build / start / revisar
├── wrangler.jsonc                 Configuración del Worker de Cloudflare (carpeta dist y página 404)
├── netlify.toml · vercel.json     Configuración opcional para Netlify o Vercel
├── src/                           ← AQUÍ SE EDITA TODO
│   ├── site.json                  URL, teléfono, redes, mapas, mensajes de WhatsApp, avisos internos
│   ├── layout.html                Estructura común (<head>, SEO, Open Graph)
│   ├── pages/                     Una plantilla por página (index, nuestro-dojo, programa-educativo, 404)
│   ├── partials/                  Piezas reutilizables (encabezado, pie, respaldo institucional, etapas…)
│   ├── css/                       Estilos por tema; se unen en un solo archivo
│   ├── js/site.js                 Menú, barra lateral, formulario de WhatsApp y transición entre páginas
│   ├── data/
│   │   ├── valores.json           Los ocho valores (textos aprobados; sin japonés)
│   │   ├── logros.json            Logros confirmados
│   │   └── galeria.json           Fotos de la galería
│   ├── assets/
│   │   ├── img/                   Logos, fotos de los senseis, imagen para compartir
│   │   └── icons/                 Redes sociales y íconos SVG de los valores
│   └── static/                    Favicons y archivos que se copian a la raíz
├── tools/
│   ├── revisar-sitio.mjs          Revisión automática del sitio generado
│   ├── servir.mjs                 Servidor local con URLs limpias
│   └── optimizar-imagenes.py      (opcional) Prepara fotos para la galería
└── docs/
    ├── CAMBIOS.md                 Qué cambió y por qué
    └── PENDIENTES.md              Datos y fotos por confirmar (documento interno)
```

`dist/` y `dist-local/` se generan con `node build.mjs`; no se editan a mano ni se suben al repositorio. La carpeta `respaldo-original/` (copias de seguridad y material fuente, incluida la presentación comercial) es **privada**: está en `.gitignore` y no debe subirse.

## Requisitos e instalación

Solo necesitas [Node.js](https://nodejs.org) 18 o superior. No hay dependencias que instalar.

```bash
git clone https://github.com/TonyRuizG/dojo-kokoro-web.git
cd dojo-kokoro-web
```

## Comandos

```bash
node build.mjs                           # genera dist/
node tools/servir.mjs dist               # abre http://localhost:8080
node build.mjs && node tools/revisar-sitio.mjs dist    # genera y revisa
node build.mjs --local                   # genera dist-local/ (se abre con doble clic, sin servidor)
```

Los mismos atajos con npm: `npm run build`, `npm start`, `npm run revisar`.

**Pruebas en navegador.** `tools/pruebas/` tiene cuatro scripts con Playwright (`final`, `valores`, `layout`, `contraste`). Instalación única: `npm i --no-save playwright && npx playwright install chromium` (no se agrega a `package.json`, así que Cloudflare no instala nada extra). Después: `npm run pruebas`, o `node tools/pruebas/contraste.mjs` (los textos de la portada sobre imagen salen como falsos positivos).

**Trabajo con Claude Code.** El archivo `CLAUDE.md` guarda las reglas del proyecto (privacidad, contenido aprobado, versiones y forma de publicar); Claude Code lo lee solo al empezar cada sesión.

**Revisión automática.** `tools/revisar-sitio.mjs` comprueba enlaces, imágenes, CSS y JS locales; que cada ancla (`#seccion`) exista; los enlaces de WhatsApp (número y mensaje legible); Maps y Waze (sin mapa incrustado); el formulario (campos, etiquetas, plantilla con `{nombre}` y `{edad}`); título, descripción, canonical y Open Graph por página; un único `<h1>`; textos alternativos; que no queden variables sin reemplazar ni fechas de lanzamiento, y avisa si quedan avisos internos visibles. Termina con error si algo falla.

Variables de entorno opcionales del generador:

| Variable | Efecto |
|---|---|
| `SITE_URL=https://midominio.com` | Anula la dirección de `src/site.json` (canonical, Open Graph, sitemap, robots). |
| `SHOW_PENDING=true` | Muestra los avisos internos «Pendiente» (solo para trabajar; por defecto están apagados). |

## Publicación: GitHub y Cloudflare

El flujo es: **cambias archivos en `src/` → los subes a GitHub (`main`) → Cloudflare genera y publica el sitio**.

1. **Subir los cambios.** Con Git: `git add . && git commit -m "Describe el cambio" && git push`. Desde la web de GitHub: *Add file → Upload files* y confirma el commit en `main`. (La web **no sube archivos ni carpetas ocultas** como `.gitignore`, y **no borra** archivos que ya no existan: si eliminaste algo, bórralo también en GitHub.)
2. **Cloudflare publica solo.** El proyecto de Cloudflare Workers está conectado al repositorio y se actualiza con cada commit en `main`.
3. **Configuración del Worker: `wrangler.jsonc`.** El archivo versionado de la raíz define el Worker que publica Wrangler:
   - `name`: `dojo-kokoro-web` (debe coincidir con el nombre del Worker en el panel).
   - `compatibility_date`: fecha de compatibilidad fija.
   - `assets.directory`: `./dist`, la carpeta que genera `npm run build`.
   - `assets.not_found_handling`: `404-page`. Una ruta inexistente recibe `404.html` con código 404.
   - `assets.html_handling`: `auto-trailing-slash`. `/nuestro-dojo` redirige a `/nuestro-dojo/`.
   - `observability`: registros del Worker activados.

   El archivo no declara rutas ni dominios: el dominio propio se maneja en el panel, y sin `routes` Wrangler mantiene activa la dirección de `workers.dev`.
4. **Configuración en el panel de Cloudflare** (*Settings → Build*):
   - Comando de compilación: `npm run build`
   - Comando de despliegue: `npx wrangler deploy` (lee `wrangler.jsonc`)
   - Carpeta raíz: `/`
   - Versión de Node: 18 o superior (por ejemplo variable `NODE_VERSION=20`).
5. **Comprobar.** Abre el sitio, recarga con `Ctrl+Shift+R` y revisa las tres rutas (`/`, `/nuestro-dojo/`, `/programa-educativo/`), una ruta inexistente (debe mostrar la página 404), el formulario y los botones de WhatsApp.

### Dirección del sitio y dominio propio

La dirección pública es **`https://dojokokoro.com`** (desde la 4.4.4) y está en `src/site.json` → `url`. De ella salen las URL canónicas, Open Graph, los datos estructurados, `sitemap.xml` y `robots.txt`. Los enlaces internos son relativos, así que el sitio funciona igual en cualquier dominio, también en la dirección técnica de `workers.dev`, que sigue activa.

El dominio está registrado en Cloudflare Registrar y conectado al Worker (*Settings → Domains & Routes*); `www.dojokokoro.com` redirige con 301 a `dojokokoro.com`. Si algún día cambia, modifica `url` en `src/site.json` y vuelve a publicar (una variable `SITE_URL` en la compilación de Cloudflare tendría prioridad sobre ese valor).

## Cómo actualizar el contenido

| Quiero cambiar… | Dónde |
|---|---|
| Teléfono, Instagram, Facebook, dirección del sitio | `src/site.json` |
| Enlaces de Google Maps y Waze | `src/site.json` → `maps`, `waze`, `geo` |
| Mensajes de WhatsApp de los botones | `src/site.json` → `wa` |
| Enlaces de respaldo (sitio y Facebook de ISKF Costa Rica; correo y Facebook del CCDR) | `src/site.json` → `respaldo`. Los botones están en `src/partials/backers.html`, que aparece en Nuestro dojo y en Programa educativo |
| Mensaje del formulario (usa `{nombre}` y `{edad}`) | `src/site.json` → `formulario.mensaje` |
| Días, horarios y grupos (edades) | `src/pages/index.html` (portada, cinta de lemas, `#horarios`, preguntas, lista de «Empieza hoy» y nota del formulario), `src/pages/nuestro-dojo.html` (Entrenamientos), `src/pages/programa-educativo.html` (edades del programa) y `src/site.json` → `wa.ninos`, `wa.adultos` |
| Preguntas frecuentes | `src/pages/index.html` (sección `#preguntas`, un `<details>` por pregunta) |
| Misión y visión | `src/pages/nuestro-dojo.html` (`#mision`); ya no van en Inicio |
| Los ocho valores | `src/data/valores.json` (**no cambiar los textos sin autorización**; los valores no llevan japonés a propósito) |
| Historia del dojo | `src/pages/nuestro-dojo.html` (`#historia`) |
| Criterios de evaluación | `src/pages/nuestro-dojo.html` (`#criterios`, sección independiente después de la progresión por cinturones de Metodología y antes de «Cinturones y su significado»; textos aprobados, **no cambiarlos sin autorización**) |
| Cinturones y su significado | `src/pages/nuestro-dojo.html` (`#significado-cinturones`, sección independiente después de Criterios y antes de Desarrollo deportivo: nombre, nombre japonés, frase breve y texto ampliado de cada cinturón). Los colores de las ilustraciones están en `src/css/00-base.css` (`--obi-*`) |
| Datos de los senseis (grado, trayectoria, especialidades) | `src/pages/nuestro-dojo.html` (`#senseis`, perfil completo) y el resumen de `src/pages/index.html` (`#senseis`: años de experiencia, grado y selección nacional). Cambiar los dos a la vez |
| Programa educativo | `src/pages/programa-educativo.html` |
| Logros | `src/data/logros.json` |
| Fotos de la galería | `src/data/galeria.json` y `src/assets/img/galeria/` |
| Título y descripción para buscadores | comentario `<!--page {...}-->` al inicio de cada archivo de `src/pages/` |
| Colores y tipografías | `src/css/00-base.css` (variables al inicio) |
| Duraciones de las animaciones y áreas táctiles | `src/css/00-base.css`: `--dur-fast`, `--dur-base`, `--dur-slow`, `--dur-intro` y `--ease-out` (con movimiento reducido valen 0). Áreas táctiles de 44 px: `src/css/01-layout.css` («Área táctil mínima») |
| Redondeos anidados (radios concéntricos) | `src/css/01-layout.css`: clases `.r-in` y `.r-in--full`; cada contenedor declara `--R`, `--b` y `--p` |
| Espacio entre secciones y tamaño de los títulos de sección | `src/css/00-base.css`: `--sec-y` (espacio arriba y abajo de cada sección) y `--h2-k` (escala de todos los títulos `.h2`). Inicio tiene su propio `--sec-y`, más corto, en `src/css/01-layout.css` (`.pg-inicio`) |

Después de cualquier cambio: `node build.mjs && node tools/revisar-sitio.mjs dist`.

### Agregar un logro

Edita `src/data/logros.json` y agrega un objeto a la lista. Solo `titulo` es obligatorio; el resto se muestra únicamente si lo llenas:

```json
{
  "titulo": "Campeonato Nacional",
  "competencia": "Nombre oficial del torneo",
  "anio": "2025",
  "categoria": "Kata individual, 12–13 años",
  "atleta": "Nombre y apellido (solo con autorización)",
  "resultado": "Medalla de oro",
  "etiqueta": "Atleta del dojo",
  "foto": { "src": "nombre.webp", "alt": "Descripción de la foto", "w": 960, "h": 640 }
}
```

- Publica **solo resultados confirmados** e indica siempre el año: así los resultados históricos no se leen como actuales.
- La foto va en `src/assets/img/logros/` y solo se publica con autorización de la persona (o de sus padres si es menor).
- Si la lista queda vacía, la sección **Logros** y su acceso en la barra lateral se ocultan solos y se muestra «Construye una historia con nosotros».

### Agregar fotos a la galería

1. Copia las fotos reales del dojo a una carpeta y ejecuta `python3 tools/optimizar-imagenes.py CARPETA` (requiere Pillow). Las deja en `src/assets/img/galeria/` e imprime las entradas para el JSON.
2. Pega esas entradas en `src/data/galeria.json` (`src`, `alt`, `caption` opcional, `w`, `h`) y escribe un `alt` que describa cada foto.
3. Ejecuta `node build.mjs`. Se muestran 6 fotos y el resto queda en «Ver más fotos».

Mientras `galeria.json` no tenga fotos, la sección **Galería** muestra el aviso «Próximamente». Antes de publicar fotos de menores, confirma la autorización de sus padres o encargados.

### Avisos internos

Los datos que faltan por confirmar están en [`docs/PENDIENTES.md`](docs/PENDIENTES.md). En el sitio público **no se muestra ningún aviso de «pendiente»** (`"showPending": false` en `src/site.json`). Para verlos mientras trabajas en tu computadora: `SHOW_PENDING=true node build.mjs`.

## Qué no se publica

Por decisión del dojo, el sitio **no** muestra precios, tarifas, inversiones, cuotas federativas ni condiciones económicas de ninguna propuesta (horarios, costos e infraestructura se acuerdan con cada institución). Tampoco se publican teléfonos o correos personales: el único contacto es el WhatsApp oficial. Los documentos de trabajo con esos datos viven en `respaldo-original/`, fuera del repositorio.

## Calidad, accesibilidad y SEO

- HTML semántico, enlace «Saltar al contenido», navegación completa por teclado con foco visible, formulario con etiquetas y errores asociados al campo, kanji decorativos ocultos a lectores de pantalla y marcados con `lang="ja"`.
- **Los ocho valores** son botones con `aria-expanded` y `aria-controls`: se abren al pasar el cursor, al tocar, con Enter o Espacio, y se cierran al tocar otra vez, al tocar fuera o con Escape; la ventana se mantiene dentro de la pantalla. Sin JavaScript, las descripciones quedan visibles.
- **Preguntas frecuentes** con `<details>` nativo: funcionan con teclado y sin JavaScript.
- Respeta `prefers-reduced-motion`.
- Un título, descripción, URL canónica, Open Graph y Twitter Card distintos por página; datos estructurados (schema.org) sin reseñas ni calificaciones; `sitemap.xml` y `robots.txt`.
- Imágenes WebP con tamaños declarados y carga diferida; CSS y JS en un archivo cada uno, con versión en la URL.

## Derechos

© Dojo Kokoro Karate-Do Shotokan. Todos los derechos reservados.

El logo de Kokoro, las fotografías y los logos de ISKF Costa Rica y del CCDR de Santa Bárbara pertenecen a sus titulares. No se concede licencia para reutilizarlos. Si quieres que otras personas puedan reutilizar el **código**, agrega un archivo `LICENSE` (por ejemplo MIT) que cubra solo el código.
