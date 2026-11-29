# MU Kirtash: contexto del proyecto para Gemini

Este archivo explica qué es el proyecto, qué se ha hecho, cómo se trabaja y qué queda pendiente. Léelo entero antes de tocar nada. Gemini CLI lo carga solo si está en la raíz del repo. En la app web de Gemini, adjúntalo junto con el zip del proyecto.

## 1. Qué es y cuál es el objetivo

- **MU Kirtash** («Guías · Database · Community») es una web propia de guías y base de datos de **MU Online**, en español. Está pensada para crecer a cientos de guías y cubrir varias Seasons.
- Generador estático: **Hugo** (probado con v0.166.0). Cada guía es un archivo Markdown en `content/<categoría>/`.
- Repositorio: `ismaismafdez/mu-kirtash2` en GitHub. Se publica en GitHub Pages (https://ismaismafdez.github.io/mu-kirtash2/) con `.github/workflows/hugo.yml` en cada push a `main`.
- **Fuente de referencia: https://www.guiamuonline.com.** El objetivo final es tener en la web **todo** lo que hay en esa página, completo al 100 %. Las guías existentes deben quedar completas respecto a ella antes de crear contenido nuevo propio.
- Las imágenes de la fuente que no tienen texto (árboles de skills) las va a **recrear el usuario con IA**. La web solo guarda sus rutas (ver sección 6).

## 2. Cómo quiere trabajar el usuario

- Escribe en español y quiere las respuestas en español, **concisas y técnicamente precisas**, sin relleno.
- Quiere **lotes muy grandes y autonomía**. No hay que consultarle cada poco: hay que tomar decisiones razonables, respetar las decisiones anteriores (sección 7) y seguir. Pregunta solo si una decisión no se puede deshacer y podría ir en cualquiera de los dos sentidos.
- Quiere **entender el porqué** de los cambios. Prefiere **diffs mínimos y dirigidos**, no refactorizaciones amplias.
- **No inventar datos.** Si algo no se puede leer o la fuente se contradice, se marca en la guía con `{{< nota >}}` y se apunta en `NOTAS-PENDIENTES.md`. No se rellena el hueco con suposiciones.
- No presentar como actual algo que no se ha comprobado. Muchas fichas de la fuente son de versiones antiguas, y hay que decirlo.
- Antes de descargar archivos en su ordenador o hacer acciones en su nombre, avisar y pedir permiso.

## 3. Estructura del repo

```
content/<categoría>/*.md   Guías. Categorías: personajes, skills, quests, eventos, mapas,
                           monstruos, items, sistemas, como-jugar, actualizaciones, item-drop (cada una con su _index.md)
data/categories.yaml       Categorías: nombre, color, icono, secciones plantilla y campos de ficha
data/seasons.yaml          Versiones: s21, s20, archivo
data/icons.yaml            Iconos SVG
layouts/                   Plantillas (home, section, page, home.json = índice del buscador)
layouts/_shortcodes/       consejo, nota, pendiente, guia, imagen
layouts/_markup/           render-table.html (tablas adaptables a móvil)
assets/css/main.css        Estilos (incluye .guide-image para figuras)
assets/js/app.js           Buscador, filtro de Season, índice activo
static/img/arboles/...     86 imágenes de árboles de skills (pendientes de recrear con IA)
tools/importar/            Importador antiguo (descargar.py + reescribir.py con la API de Claude). No se usa en el flujo actual
NOTAS-PENDIENTES.md        Lista viva de revisiones, dudas y contradicciones de la fuente
IMAGENES-POR-RECREAR.md    Manifiesto de las 86 imágenes: ruta, clase, versión y URL de origen
README.md                  Cómo arrancar, campos de una guía y shortcodes
```

En este momento hay unas 227 guías: eventos 22, items 61, mapas 29, monstruos 10, personajes 18, quests 17, sistemas 37 y skills 32 (cada número incluye el `_index.md` de la carpeta).

## 4. Formato de una guía

### Front matter (YAML)

```yaml
---
title: "Nombre de la guía"        # entre comillas si lleva ":" (si no, Hugo falla)
description: "Una frase: qué cubre la guía."
weight: 12                        # orden dentro de la categoría (menor = antes)
seasons: [s21, s20]               # o [archivo] para contenido histórico
status: demo                      # demo o verified
updated: "2026-11"                # mes de la última edición
tags: [alias, para, el, buscador]
stats:                            # ficha rápida
  - label: Tipo
    value: "..."
related: [slug-otra-guia, slug-otra]   # nombres de archivo sin .md
---
```

### Cuerpo

- Cada sección empieza con `##` (forman el índice lateral). El orden habitual es `## Resumen`, luego las secciones propias (Acceso, Fases, Monstruos, Recompensas…) y al final `## Fuentes`, con la lista de URLs usadas.
- Las tablas en Markdown se adaptan al móvil. Las listas numeradas se muestran como pasos.
- Shortcodes:
  - `{{< nota >}}Aviso, contradicción o dato antiguo{{< /nota >}}`
  - `{{< consejo >}}Consejo práctico{{< /consejo >}}`
  - `{{< pendiente >}}` marca un hueco sin contenido verificado.
  - `{{< guia "slug" >}}` enlaza otra guía por su nombre de archivo. Si no existe, el build avisa.
  - `{{< imagen src="img/arboles/<version>/<clase>.jpg" alt="..." >}}` muestra la imagen si existe en `static/`. Si no existe, muestra «Imagen pendiente de recrear».
- Estilo: español neutro y claro. Los nombres propios del juego van en inglés, tal como salen en el juego (Blood Castle, Jewel of Harmony, Hand of Maya…). Las cifras se copian tal cual de la fuente, con separador de miles con punto (1.500.000). Las erratas obvias de la fuente (Strenght, Figther, Convicition…) se corrigen al escribir.
- Cuando una guía tiene versiones antiguas del juego, se añade una sección «Versión original» o «Versiones anteriores» en vez de mezclarlas con la actual.
- Ejemplos de referencia del formato: `content/personajes/dark-knight.md`, `content/mapas/kanturu.md`, `content/sistemas/directorio-npc.md` y `content/items/set-soul.md`.

## 5. Flujo de trabajo y comprobación

1. Extraer el contenido de guiamuonline (sección 6).
2. Escribir o actualizar la guía en `content/<categoría>/<slug>.md`, con un diff mínimo si la guía ya existe.
3. **Build limpio desde la raíz del repo**: `hugo --quiet`. No debe dar errores. Revisar también los avisos de `guia` no encontrada.
4. Apuntar en `NOTAS-PENDIENTES.md` lo que quede dudoso.
5. Entrega al usuario. En el entorno anterior se generaban dos zips después de cada lote:
   - `content.zip`, solo con la carpeta `content/`: `cd content && zip -qr ../content.zip .`
   - `mu-kirtash.zip`, el proyecto completo sin `public/`, `.git/` ni `resources/`: `zip -qr mu-kirtash.zip . -x 'public/*' '.git/*' 'resources/*'`
   - Si trabajas directamente sobre el repo con git, basta con hacer commit en una rama y avisar.
6. Al terminar cada lote, un resumen breve en español: qué guías se crearon o cambiaron, qué queda pendiente y si el build sale limpio.

## 6. Cómo se extrae de guiamuonline.com

- La web es un **Joomla antiguo**. Un fetch normal de servidor (WebFetch o curl) suele devolver solo el menú, sin el contenido. Lo que funcionó fue **ejecutar JavaScript en una pestaña del navegador del usuario abierta en guiamuonline.com**: hacer `fetch` a la misma web, parsear con `DOMParser` y leer el contenido.
- El contenido del artículo cuelga de `td.contentheading`: subiendo 4 niveles de padre se llega al contenedor con el texto completo.
- Listados de categoría: `/component/content/category/<id>?start=N`, de 20 en 20. Los artículos son los enlaces que van después del enlace de cabecera «Autor» y antes de la paginación.
  - IDs de categoría: 96 Probabilidades, 44 Cómo crear items, 75 Items Ancient, 74 Guías de Master Skill Tree, 81 Combinaciones de socket, 52 Historia, 46 ¿Sabías que?
- Otras rutas útiles:
  - Árboles por clase en texto: `/personajes/<clase>/master-skill-tree`
  - Velocidad de ataque: `/personajes/<clase>/attack-speed-*`
  - Catálogo de skills: `/spanish/skill/<código>.html`, con los códigos dk, dw, elf, mg, dl, su, rf, gl, cs, varios, rw, sl, gc y km.
  - NPC: `/npc?start=N`
- Hay páginas que **solo son imágenes**: los árboles versionados `/master/`, `/mastersnew/`, `/masterss14/`, `/masterss15/`, `/masterss16/` y `/skillenhanced*/`. No se transcriben los números a partir de la imagen, porque da muchos errores. Se guardan en `static/img/arboles/` y se listan en `IMAGENES-POR-RECREAR.md`.
- `/item-drop` usa `/drop/drop.html` y no tiene texto legible. Queda pendiente.
- Al leer en bucle, va mejor lanzar una función asíncrona que guarde los resultados en `window` y consultarla después, para no superar el tiempo de espera del navegador.

Fragmento que se usó para leer un artículo (ejecutar en una pestaña de guiamuonline.com):

```js
const d = new DOMParser().parseFromString(await (await fetch('/rate-wingslvl3')).text(), 'text/html');
const h = d.querySelector('td.contentheading');
let c = h; for (let i = 0; i < 4 && c; i++) c = c.parentElement;
c.querySelectorAll('script,style').forEach(e => e.remove());
c.querySelectorAll('table').forEach(t => {               // tablas -> filas "a | b | c"
  const rows = [...t.querySelectorAll('tr')].map(tr => [...tr.children]
    .map(td => td.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | ')).filter(Boolean);
  const p = d.createElement('p'); p.textContent = '\n' + rows.join('\n') + '\n'; t.replaceWith(p);
});
c.innerText
```

## 7. Decisiones ya tomadas (no reabrirlas)

- Hugo como generador. Las URLs son propias por guía y el contenido va en Markdown.
- **Árboles de maestría:** las guías de texto (`content/skills/*-master-tree.md`) salen del artículo de 2012 «Para todas las Clases», que comparten en parte DW y Summoner. Las filas con lectura poco fiable están marcadas «revisar». Las versiones posteriores (S9 a S16 y Enhanced) se muestran como **galería de imágenes** en `content/skills/arboles-en-imagen.md` (86 imágenes) y no se transcriben.
- Grow Lancer: su página de master tree da 404 en la fuente.
- Las imágenes se mantienen en sus rutas actuales. El usuario las sustituirá por versiones recreadas con IA con el mismo nombre de archivo.
- Catálogos de items: no se asignan clases a partir de iconos. Los números de drop sin explicar se dejan anotados como tales. En los guantes, la 4.ª columna es velocidad de ataque. En los escudos, la columna de velocidad vacía no se incluye.
- Decisive (Holyangel, Magic Energy): revisar al final el Defense Base (+60).
- Las ubicaciones antiguas de NPC se marcan como «ubicación antigua». Desde la Season X casi todos los NPC de eventos están en el Event Map Square.

## 8. Estado actual y lo siguiente

Hecho recientemente:
- Árboles de maestría en texto (DK, DW, Summoner, MG, DL y RF), tablas de velocidad de ataque de 6 clases, galería de 86 imágenes de árboles, catálogo de 257 skills, directorio de 72 NPC y secciones de versiones antiguas en varios eventos, mapas y quests.
- Último lote: siete páginas generadas **automáticamente** a partir del JSON de 156 artículos:
  - `content/sistemas/probabilidades.md` (24)
  - `content/items/como-crear-items.md` (35)
  - `content/items/sets-ancient-guias.md` (52)
  - `content/skills/master-skill-tree-guias.md` (19)
  - `content/sistemas/combinaciones-socket.md` (15)
  - `content/sistemas/historia-mu.md` (7)
  - `content/sistemas/sabias-que.md` (4)

- Monstruos: 40 páginas `content/monstruos/monstruos-<mapa>.md` con las estadísticas de los 312 monstruos de la fuente (comprobadas con suma de control). Faltan las descripciones.
- Inventario de la fuente: `INVENTARIO-GUIAMUONLINE.md`. Barrido completo de categorías hecho: lo que queda es revisar a mano el texto convertido automáticamente.
- Lote 3: categoría `item-drop` (79 páginas), tips y soporte en `como-jugar`, `mapas/spots.md`, noticias por año y Season 8 en `actualizaciones`, árbol del DK en Season X EP2 y árbol de la Fairy Elf. Árboles de maestría corregidos con el texto íntegro de la fuente.
- Nuevas categorías `como-jugar` (36 guías) y `actualizaciones` (27 páginas, 331 artículos), registradas en `data/categories.yaml`. Conversión automática, pendiente de revisión. Las descripciones de monstruos están añadidas con su traducción original.

Siguiente paso recomendado, en este orden:
1. **Pulir esas siete páginas.** Ahora son texto convertido a máquina, con negritas sueltas y algún resto de navegación. Hay que reescribirlas al formato de la sección 4: resumen propio, tablas limpias con cabeceras correctas, `## Fuentes` y títulos en español («Cómo crear…»). Si alguna página queda demasiado larga, se puede dividir en guías individuales (por ejemplo, una por tipo de Wing o por objeto de probabilidad), enlazadas con `{{< guia >}}`.
2. Hecho: `sets-ancient-guias.md` enlaza los 11 sets que ya tienen página propia (`set-*.md`), que prevalecen si hay diferencias.
3. Repasar `NOTAS-PENDIENTES.md`: Mait y el Guard NPC (coordenadas contradictorias), los rangos de nivel del Devil Square, la errata 180–299 del Chaos Castle, las probabilidades del Illusion Temple Championship, el «Heroic Courage» duplicado de la quest semanal, las lecturas de Monster Attack SD Increment e item-drop.
4. Seguir recorriendo el menú de guiamuonline en busca de páginas que aún no estén en la web, y completar las existentes al 100 %.
