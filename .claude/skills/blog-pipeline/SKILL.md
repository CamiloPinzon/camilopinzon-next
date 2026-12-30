---
name: blog-pipeline
description: Flujo recurrente para mantener actualizado el blog de camilopinzon.dev - revisión de noticias de fuentes oficiales (lunes, miércoles y viernes), borrador para aprobación, versión final en/es, imágenes en Claude Design con alt en/es, y publicación bilingüe en Firestore más LinkedIn y newsletter. Incluye el cierre comercial de cada entrada (paquete según la categoría), un tema semanal de venta para pymes (cobrar con Wompi, catálogo de WhatsApp, factura electrónica), y un post de venta opcional para redes cuando una noticia se relaciona con un servicio. Úsala cuando el usuario pida noticias para el blog, elija una noticia o el tema de venta, pida un post de venta, apruebe un borrador o imágenes, o pida publicar una entrada.
---

# blog-pipeline — mantener el blog actualizado

Siete pasos con **tres puntos de aprobación** del usuario. Nunca saltar un punto de aprobación ni
adelantar el paso siguiente sin él. Cada respuesta indica en qué paso está el post y qué falta.

| Paso | Qué se hace | Termina cuando |
|---|---|---|
| 1. Noticias | Lista de 4-6 noticias de fuentes oficiales | El usuario elige una |
| 2. Borrador (es) | Análisis "para dummies" | **Aprobación 1** del borrador |
| 3. Versión final | `content.es.html` + `content.en.html` + `post.json` | — |
| 4. Imágenes | Portada en Claude Design | — |
| 5. Alt en/es | Alt de cada imagen | **Aprobación 2** de imágenes + alt |
| 6. Publicación | Blog en/es + LinkedIn + newsletter con `npm run blog:publish -- ... --commit`, luego commit y push | **Aprobación 3**: "publica" |
| 7. Verificación | Revisar /en, /es, LinkedIn y el envío del newsletter | Post visible en ambos idiomas y en LinkedIn, newsletter enviado |

## 1. Revisión de noticias (lunes, miércoles y viernes)

La tarea programada `camilopinzon-blog-news-review` la corre lunes, miércoles y viernes a las 8:00. También
se puede pedir a mano.

- **Solo fuentes oficiales**: el blog, changelog, documentación o avisos de seguridad de quien hace
  el anuncio. Ejemplos: nextjs.org/blog, github.com/vercel/next.js (releases y advisories),
  vercel.com/blog, react.dev/blog, wordpress.org/news, developers.google.com/search/blog,
  blog.google, developer.chrome.com, web.dev, anthropic.com/news, openai.com/news, github.blog.
  Nada de medios de terceros, agregadores ni rumores.
- Temas de la marca: aplicaciones web/SaaS, Next.js y React, WordPress, frontend/UI, rendimiento y
  SEO técnico, IA aplicada a productos web, pagos y formularios (Google Wallet/Pay).
- Ventana: el lunes cubre viernes-domingo; el miércoles, lunes-martes; el viernes, miércoles-jueves.
- Antes de armar la lista, revisar `articulos-del-mes.md` y `https://camilopinzon.dev/es/blog`, y
  descartar lo que ya se cubrió (ver "Lista mensual de artículos"). Si se descarta algo, decirlo en
  una línea al final de la entrega.
- Abrir cada página antes de incluirla para verificar la fecha y el contenido.
- Entregar por noticia: título, fecha, fuente (nombre + enlace), resumen en 2 frases, a quién
  afecta y por qué sería un buen post. Ordenar por impacto para dueños de negocio y equipos no
  técnicos. Cerrar con una recomendación y pedir que elija.
- Si una noticia anuncia algo que todavía no salió (por ejemplo, un parche programado), decirlo y
  marcar en el borrador los datos que faltan con `[CONFIRMAR]`.
- **Analizar cada noticia para venta** (ver "Post de venta"): agregar a cada una la línea
  `Post de venta: <servicio> — <qué le resuelve>` o `Post de venta: no aplica`. Después de la
  recomendación del artículo, decir cuál daría el mejor post de venta, o que esta vez ninguna.

### Tema semanal de venta para pymes

Cada **lunes**, además de las noticias, la entrega trae una propuesta aparte: el tema de venta de
la semana. No es una noticia; es una guía práctica para que una pyme venda mejor, y lleva al
paquete que la resuelve. Camilo elige entre ella y las noticias; si prefiere una noticia, el tema
queda para la semana siguiente.

- **Los tres temas, en rotación:**

  | Tema | Fuente oficial a leer | Tag del post | Cierre que dispara |
  |---|---|---|---|
  | Cobrar con Wompi | docs.wompi.co | `IA y pagos` | Tienda |
  | Catálogo de WhatsApp | business.whatsapp.com y developers.facebook.com/docs/whatsapp | `Frontend y UI` | Arranque |
  | Factura electrónica | dian.gov.co | `Negocio` (fuera de la tabla) | Diagnóstico gratis |

- **Cuál toca:** el que lleva más tiempo sin publicarse según `articulos-del-mes.md` (las líneas
  de venta llevan `[venta]` después del slug). Si ninguno se publicó, el orden de la tabla. Si dos
  empatan, el de arriba.
- **Qué lleva la propuesta:** el ángulo concreto (una pregunta que se hace una pyme, por ejemplo
  "¿cómo cobro sin pasar datos de tarjeta por el chat?"), la fuente oficial verificada con fecha,
  y el paquete con el que cierra. Nada de precios, comisiones, plazos o requisitos legales que la
  fuente no diga: marcarlos `[CONFIRMAR]`.
- **Mismo pipeline:** una vez elegido, sigue los pasos 2 a 7 como cualquier entrada, con las
  mismas aprobaciones.
- Si un tema ya se cubrió hace menos de un mes y la fuente no cambió, no repetirlo: pasar al
  siguiente de la rotación y decirlo en una línea.

### Post de venta a partir de una noticia

Además del artículo, una noticia puede dar un post corto para LinkedIn e Instagram que invita a
contratar un servicio: qué cambió, qué significa para el negocio y qué servicio lo resuelve. Es
opcional, tiene su propia aprobación y no reemplaza el tema semanal de venta ni el cierre
comercial del artículo. No es una entrada del blog.

**Cuándo se propone.** Solo si la noticia le deja al cliente una tarea concreta que un servicio
resuelve. Relación forzada o muy débil: `no aplica`. Puede salir de cualquier noticia de la lista,
sea o no la elegida para el artículo.

| Si la noticia trata de | Servicio (página en `/es/servicios/<slug>`) |
|---|---|
| Versiones y parches de WordPress, WooCommerce, PHP o Next.js | `plan-cuidado` |
| Cambios de Google o de asistentes de IA en cómo leen, muestran o posicionan sitios | `auditoria-seo-geo`; con trabajo mensual, `plan-visibilidad` |
| Pagos y compras en línea | `tienda` |
| WhatsApp Business: mensajes, automatización | `automatizacion-whatsapp` |
| Tener o renovar la página del negocio | `arranque` o `sitio-corporativo` |

`ajustes-seo-geo` no se ofrece solo: sale del informe de la auditoría.

**Reglas de contenido.**

- Nada que la fuente no diga, y nada de miedo sin respaldo ("Google va a penalizar tu sitio").
- Lo que se promete del servicio sale de `lib/packages/package-content.ts`, con sus límites. No
  prometer posiciones en Google ni recomendaciones de un asistente de IA. Precio y plazo solo si
  se copian tal cual de ahí.
- Corto y para alguien no técnico. Enlace a la página del servicio, no al artículo. Sin emojis;
  máximo 5 hashtags en Instagram.
- `copy-camilopinzon` y luego `humanizer`, como última pasada.

**Estilo de venta.** Un post de venta se reconoce por todo su diseño, no por una etiqueta. Los
colores y la tipografía son los de la marca; la composición es la contraria a la del blog, que es
claro y centrado. Referencia: `content/promos/wordpress-7-2-plan-cuidado/`.

- Fondo Future Blue `#0071e3` a sangre en todas las piezas y texto blanco `#ffffff` pleno (sin
  opacidad: el contraste ya es justo, 4,7:1).
- Cartel tipográfico: un elemento gigante en la portada (cifra o palabra de la noticia) y titulares
  de 120 px o más a 1080 de ancho, alineados a la izquierda.
- Listas separadas por líneas blancas, con números grandes si son pasos. Sin cajas, viñetas,
  iconos ni ilustraciones.
- Última lámina con una franja blanca abajo para el llamado a escribir.
- El blog y los carruseles de sus artículos no usan el fondo azul completo.

**Pasos.**

1. El usuario pide el post de venta de una noticia. Releer la fuente completa. Si la misma noticia
   va como artículo, el post de venta se hace después de publicarlo.
2. Guardar en `content/promos/<slug>/` (mismo formato que `content/promos/mantenimiento-wordpress/`):
   `linkedin.txt`, `linkedin-cover.png`, `instagram/01.png`... (1080×1350) con `caption.txt`, y
   `alt.txt` con el alt de cada imagen. Diseño en Claude Design con el **estilo de venta** (abajo),
   no con el de la sección 4; revisar que se lea a 320 px de ancho.
3. **Aprobación del post de venta:** presentar textos, imágenes y alt. El "publica" del blog no
   la cubre.
4. **Publicar.** LinkedIn lo publica el usuario a mano. En Instagram,
   `npm run instagram:publish -- content/promos/<slug>` valida sin escribir nada; tras un "publica
   en Instagram" explícito, repetir con `--commit`. Guarda el id en `instagram/published.json` y no
   vuelve a publicar si ya existe: no borrar ese archivo.
5. `content/promos/` no se sube al repositorio. Para no repetir una promo, revisar sus carpetas
   antes de proponer.

### Lista mensual de artículos

`articulos-del-mes.md`, en esta misma carpeta, evita proponer dos veces el mismo tema.

- **Qué cuenta como cruce:** el mismo anuncio o hecho que ya cubrió un artículo, aunque venga de
  otra fuente o con otro título. Un hecho nuevo de fondo sobre el mismo producto no es cruce; se
  puede proponer, diciendo qué artículo existe y qué añade la noticia.
- **Cuándo se agrega una línea:** al publicar (paso 6) y cuando el usuario diga que un tema ya se
  hizo, indicando eso en el estado. Los posts creados desde `/admin` no pasan por el script: si la
  revisión encuentra uno en el blog que no está en la lista, tratarlo como cubierto y avisar al
  usuario.
- **Limpieza mensual:** al agregar una línea, crear la sección del mes si no existe y borrar las
  secciones anteriores al mes pasado. El mes pasado se conserva para detectar cruces en el cambio
  de mes.
- **Revisión programada:** solo lee la lista y no la modifica. Ignora las secciones anteriores al
  mes pasado si todavía no se han borrado.

## 2. Borrador para aprobación (español)

1. Leer de nuevo la fuente completa. No escribir nada que la fuente no diga.
2. Escribir siguiendo `.claude/skills/copy-camilopinzon/` (voz y estructura): qué pasó, qué
   significa, cómo te afecta (positivo y negativo), qué puedes hacer (si aplica) y
   fuente con enlace. Más título, slug, tag, tiempo de lectura, excerpt y 2-4 FAQs.
3. Pasar el texto por `.claude/skills/humanizer/` como última pasada.
4. **Elegir el cierre comercial.** La página pinta al final del post un bloque con el paquete
   relacionado; se decide por el `tag` (la tabla vive en `lib/blog/commercial-close.ts`,
   `CLOSE_BY_TAG`). No se escribe en el post: solo se elige el tag a propósito.

   | Tag | Cierre |
   |---|---|
   | `WordPress`, `Next.js` | Plan Cuidado |
   | `IA y pagos` | Tienda |
   | `Rendimiento y SEO técnico` | Auditoría SEO y GEO |
   | `Frontend y UI` | Arranque |
   | cualquier otro | Diagnóstico gratis de 20 minutos |

   Escoger el tag que dé el cierre que de verdad le sirve al lector de esa entrada. No forzar un
   paquete que no viene al caso: si ninguno encaja, dejar un tag fuera de la tabla. En el borrador,
   decir en una línea qué cierre saldrá y por qué. Si un tema necesita un cierre que la tabla no
   da, avisar para ajustar `CLOSE_BY_TAG`; no tocar el código desde este flujo.
5. Guardar el borrador en el scratchpad de la sesión (no en el repo) y mandarlo al usuario.
6. **Aprobación 1.** Aplicar los cambios que pida y repetir hasta tener un "aprobado" explícito.
   Incluye el tag y el cierre elegidos.

## 3. Versión final en/es

Crear la carpeta `content/blog/<slug>/`:

- `content.es.html`: el borrador aprobado en HTML semántico (`<h2>`, `<p>`, `<ol>`, `<ul>`, `<a>`).
  Sin `<h1>`, porque el título lo pinta la página. Los enlaces externos llevan
  `target="_blank" rel="noopener noreferrer"`. Tiene que enlazar a la fuente.
- `content.en.html`: versión en inglés escrita de forma nativa (no una traducción literal), con la
  misma estructura y datos. Pasa también por `copy-camilopinzon` y luego por `humanizer`.
- `post.json`: ver `content/blog/_template/post.json`. Un solo slug para los dos idiomas (en
  inglés, kebab-case). `publishedAt` es la fecha de publicación (AAAA-MM-DD). Las FAQs no se
  repiten dentro del HTML: la página las pinta desde `post.json`.
- `post.json` → `linkedin`: el texto del post de LinkedIn (`text`, 2-4 frases) y el idioma del
  artículo al que enlaza (`lang`, por defecto `es`). Hablar como la marca ("publicamos",
  "explicamos"), decir qué pasó y por qué le importa al lector, sin hashtags de relleno ni emojis.
  El enlace al artículo lo agrega el script al final. Pasa por `copy-camilopinzon` y `humanizer`.

Si en el paso 2 hubo `[CONFIRMAR]`, completar con la fuente oficial antes de seguir. Si cambia
algo de fondo, volver a pedir la aprobación 1.

## 4. Imágenes en Claude Design

- Herramienta: Artifact tool, `action: "quickstart"`, `intent: "design"`, y crear el diseño desde el
  tipo "Design" que devuelve. Título: `Blog cover — <slug>`.
- **Siempre dos portadas, cada una en su artboard del mismo canvas:**
  - **Escritorio: 1600×900 px (16:9)** (`Main.dc.html`). Se ve desde 640 px de ancho y es la que
    usan las redes, que la recortan a 1200×630 (~1.9:1): lo importante en la franja central
    (~1600×840), lejos de los bordes de arriba y de abajo.
  - **Móvil: 1080×1350 px (4:5)** (`Mobile.dc.html`). Se ve en pantallas de menos de 640 px. El
    mismo contenido apilado en vertical y más grande; nunca la de escritorio recortada.
- La página muestra cada una entera en un recuadro de su misma proporción (`.post-cover` en
  `app/globals.css`), así que no hay recortes. Los posts sin portada móvil mantienen el diseño
  antiguo de altura fija.
- Estilo Augen Pro: fondo Ghost White `#f2f2f4` o Midnight Ink `#0f1012`, acento único Future Blue
  `#0071e3`, tipografía PP Neue Montreal (o una grotesca similar), mucho espacio negativo. Sin
  logos de terceros ni capturas de sus sitios: representar el tema con formas abstractas o
  tipografía.
- Si el título va en la imagen, que sea corto y en el idioma neutro de la marca. Si hace falta
  texto distinto por idioma, hacer dos portadas y avisar (hoy el CMS guarda una sola).
- Exportar en PNG como `content/blog/<slug>/cover.png` y `content/blog/<slug>/cover-mobile.png`.
  Si el canvas no exporta, renderizar el HTML del artboard con Chrome headless al tamaño exacto
  (`--window-size=1600,900` o `1080,1350`, `--force-device-scale-factor=1`) y revisar el PNG.

## 5. Alt en/es y aprobación de imágenes

- Un alt por idioma en `post.json` (`translations.<lang>.coverImageAlt`): una frase que describa lo
  que se ve, de máximo ~125 caracteres, sin "imagen de"/"image of". Pasa por `copy-camilopinzon` y
  `humanizer`.
- Los alt describen las dos portadas: deben tener el mismo contenido.
- **Aprobación 2.** Presentar las dos portadas (el enlace al diseño y los dos PNG) junto a los dos
  alt. Si el usuario pide cambios, iterar en el mismo artifact de diseño.

## 6. Publicación

1. Validar sin escribir nada:
   `npm run blog:publish -- content/blog/<slug>`
   Muestra títulos y alt en/es, el texto exacto del post de LinkedIn con su enlace, y los
   suscriptores activos y el asunto del newsletter por idioma.
2. Mostrar ese resumen al usuario y pedir la **aprobación 3**: un "publica" explícito. Esa
   aprobación cubre el blog en los dos idiomas, el post de LinkedIn, el newsletter y el commit y
   push de la nota; no hace falta pedir otra.
3. Publicar:
   `npm run blog:publish -- content/blog/<slug> --commit`
   El script, en orden:
   - sube las dos portadas a Cloudinary (`camilopinzon-cms/<slug>` y `<slug>-mobile`); sin
     `cover-mobile.png` no publica;
   - crea `posts/<slug>` en Firestore con `isPublished: true` y las dos traducciones (si el slug ya
     existe, se niega salvo con `--overwrite`);
   - comparte el artículo en LinkedIn (mismo formato que el CMS) y guarda `linkedinPostId` en el
     documento. Si ya tiene `linkedinPostId`, no vuelve a compartir;
   - envía el newsletter a los suscriptores activos, cada uno en su idioma (mismo correo que el
     CMS), y guarda `newsletterSentAt`. Si ya lo tiene, no vuelve a enviar. Con `--overwrite` nunca
     envía, para no anunciar como nuevo un post corregido.
4. Si LinkedIn o el newsletter fallan, el post del blog ya quedó publicado y el otro canal sigue su
   curso. Corregir la causa (por ejemplo, el token `LINKEDIN_ACCESS_TOKEN` vencido) y reintentar
   solo ese canal con `--commit --linkedin-only` o `--commit --newsletter-only`. Un reintento del
   newsletter dentro de las 24 horas no repite el correo a quien ya lo recibió; pasado ese plazo,
   revisar en Resend a quién le llegó antes de reintentar.
5. `--skip-linkedin` y `--skip-newsletter` omiten ese canal, únicamente si el usuario lo pide.
6. Agregar el artículo a `articulos-del-mes.md`, con los temas o hechos que cubre. Si es el tema
   semanal de venta, escribir `[venta]` después del slug.
7. **Siempre** hacer commit de `content/blog/<slug>/` y de la lista, y push a `origin/main`, sin
   incluir otros cambios pendientes. Antes del push, avisar si hay otros commits sin subir, porque
   un push a `main` despliega producción.

### Instagram (@camilopinzon_developer)

Por ahora es un paso aparte, con su propia aprobación: el "publica" del blog no lo cubre.

- **Piezas:** `content/blog/<slug>/instagram/` con `01.png`, `02.png`... (2 a 10 láminas de
  1080×1350) y `caption.txt`. Se escriben con `copy-camilopinzon` y luego `humanizer`, máximo 5
  hashtags. Diseño en Claude Design, en un canvas con una lámina por artboard.
- **Enlaces:** en el caption no son clicables. El post dice "enlace en el perfil" y muestra
  `camilopinzon.dev/es/blog` como texto. El enlace del perfil debe apuntar a esa dirección.
- **Publicar:** `npm run instagram:publish -- content/blog/<slug>` valida sin escribir nada. Tras
  un "publica en Instagram" explícito, repetir con `--commit`. Guarda `instagramPostId` en el post
  y no vuelve a publicar si ya lo tiene.
- **Conexión, una sola vez y a cargo del usuario:**
  1. La cuenta debe ser profesional (Business o Creator). No hace falta página de Facebook.
  2. En developers.facebook.com, usar una app de Meta con el caso "Manage messaging & content on
     Instagram" y agregar `instagram_business_basic` e `instagram_business_content_publish`.
  3. En App roles, invitar a `@camilopinzon_developer` como "Instagram Tester" y aceptar en
     instagram.com, en Apps and websites → Tester Invites.
  4. En "API setup with Instagram login": Add account y Generate token.
  5. Guardar `IG_ACCESS_TOKEN="..."` en `.env.local`, nunca en el chat. Correr
     `npm run instagram:publish -- whoami` y guardar también el `IG_USER_ID` que imprime.
- **Mantenimiento:** el token vence a los 60 días. Renovar con
  `npm run instagram:publish -- refresh-token` cada ~30 días.

## 7. Verificación

- Las páginas usan `revalidate = 3600`: el post puede tardar hasta una hora en aparecer.
- Revisar `https://camilopinzon.dev/en/blog/<slug>` y `/es/blog/<slug>`: título, portada, alt,
  enlace a la fuente, FAQs y que aparezca en `/en/blog` y `/es/blog`. Al final del post, el cierre
  comercial es el que se aprobó (paquete, enlace y botón de WhatsApp) en los dos idiomas.
- **Revisar en móvil y en escritorio** con el navegador integrado (`resize_window`) a 320, 375,
  768 y 1440 px de ancho: que la portada correcta se vea completa (4:5 por debajo de 640 px, 16:9
  desde 640) y que no haya scroll horizontal. Volver el viewport a `desktop` al terminar.
- Confirmar que el post de LinkedIn salió (el script imprime su id) y cuántos correos del
  newsletter se enviaron (el script lo imprime).
- Informar al usuario con los dos enlaces del blog, el id del post de LinkedIn, los correos
  enviados y el commit subido.
