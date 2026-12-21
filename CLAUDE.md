# App Recordatorios

## QA
No usar herramientas de preview (screenshot, snapshot, eval, DOM inspection) para verificar cambios.
La usuaria hace el QA manualmente. Tras implementar, informar de los cambios y esperar.

## Sistema de diseño (`sistema-diseno.html`)

Página aparte (el icono del grupo de abajo del rail la abre en otra pestaña)
que carga `styles.css`. Su barra lateral lleva tres vistas, que se eligen por
el hash (`aplicarHash`): **Colores** (`#colores`, la de entrada) y, en
"Componentes", **Cards** (`#cards`) y **Post-it** (`#postits`: los post-it
del diagrama de un objetivo, en todos sus estados; los de las tareas, en el
diagrama de un proyecto, están en Cards > Tareas > Proyectos > Diagrama).

**Cards** tiene cuatro pestañas (`#cards/tareas`, `#cards/rutinas`,
`#cards/proyectos`, `#cards/objetivos`; en Rutinas, Repetición de una
rutina (Categoría, Completada), App lactancia y App tareas (Categoría Sofía, Completada), Prevista en la
Agenda (De App tareas, Categoría Sofía), Rutinas de mañana (Hoy; De App tareas, Categoría Sofía, Completada) y las filas de Planificadas) con todas las cards de la app y sus variantes, cada una
con su nombre, sus clases y dónde sale. Las pinta el script de la página con
**las mismas clases y estructura que `app.js`** (`tarea` ≈ `createTaskItem`,
`rutina` ≈ `renderPlanned`, `proyecto` ≈ `proyectoItemEl`, `objetivo` ≈
`objetivoItemEl`, `postitTarea` ≈ `tareaPostitEl`, `postitProyecto` ≈
`objetivoPostitEl`), con datos de ejemplo,
así que el estilo es el real. Las cuatro van dentro de un `#proyectos-index`,
del que cuelgan las reglas de las cards de Proyectos y Objetivos. Una variante
puede ser **interactiva**: en vez de varias cards fijas, una sola con
**toggles debajo**, uno encima de otro (los de la app, `hoy-switch`, en
`ds-controles`) que la
repintan al cambiarlos (`controles: [{id, label, on}]` + `pintar(estado)` en
la variante de `grupo`). Un toggle puede **depender** de otro (`depende:
{id, motivo}`, de uno que vaya antes; se pueden encadenar): con ese
apagado, se apaga y se deshabilita, sale a su
derecha un ⓘ (`ds-info`) con `motivo` en un tooltip al pasar el ratón o con
el foco, y al volver a encender el otro recupera lo que tenía. `wrap` (la
clase del div alrededor de la lista) puede ser también una función del
estado. **Todas las cards de Tareas, Proyectos y Objetivos son así**: una por
sección. En Tareas (con la tarea "Comprar semillas de tomate" del proyecto
"Huerto en la terraza") las secciones van bajo dos títulos de un nivel
superior (`superTitulo`, `.ds-super`): **Tareas**, **Proyectos** (Listado,
con Pensamientos, Destacada y Completada; Tablero, con Bloqueada; y
Diagrama, los post-it de las tareas en sus siete estados y Sin empezar en la Agenda) y **Objetivos**
(Tareas: una card por proyecto y otra por tipo, con Fecha, Hoy, Subtareas y
Completada; `objTareasVariante`). Bajo Tareas: Tareas, Digital, Desarrollos, Compras, Recados y Con Fer (Subtareas, Hoy y Desorden,
encendidos al entrar; Proyecto, Fecha, Pensamientos, Desorden, Destacada y
Completada; Desorden depende de Proyecto), Inbox (Notas,
Destacada, Completada; va la primera),
En espera (Subtareas, Proyecto, Fecha, Motivo, Desorden, que depende de
Proyecto, y Destacada; todos encendidos al entrar menos Destacada), Hoy (Subtareas,
encendido al entrar, Proyecto, Pospuesta y Completada) y Agenda (Subtareas y Hoy, encendidos al entrar,
Proyecto y Completada; sin Pospuesta, que en la Agenda no se ve). En Proyectos, las de Empezados, Todos, Pestañas de tipo y En espera llevan además Pensamientos (🤔, encendido al entrar). Las hay en Proyectos > Empezados (Subcategoría, Tareas, Desorden,
En listas, Objetivos, Empezado (apagado, En curso), En la cola, que depende de él, y Destacado; estos dos, apagados al entrar; En la cola está también, apagado, en Todos, tipo, personalizadas y En espera, y el grupo "En curso" lleva una card por sección; sin Tareas,
el byline no lleva progreso, y En listas se apaga y se deshabilita, con un ⓘ
cuyo tooltip explica por qué), Proyectos > Todos (una card por cada
"Agrupar por:" —categoría, estado, tipo, plazo y objetivo—, porque la fila
cambia: por categoría, Subcategoría; en el resto, Categoría y Subcategoría,
que depende de ella; en todas, Tareas, Desorden, En listas, que depende de
Tareas, y Objetivos; lo comparten en `todosVariante(agrupar)`), Proyectos >
Pestañas de tipo (igual, con sus dos vistas, categoría y estado, y sin el
tipo en el byline: `todosVariante(agrupar, true)`), Proyectos > En espera (Subcategoría, Tareas,
Motivo, Desorden, En listas y Objetivos; En listas depende de Tareas) y en
Objetivos: Todos > Agrupado por
categoría (Subcategoría y Proyectos), Todos > Agrupado por estado (Categoría,
Subcategoría y Proyectos), En curso (Categoría, Subcategoría y Proyectos; en las dos, Subcategoría depende de Categoría y, apagada, el
byline enseña la categoría, "Hogar", en vez de "Terraza") y
En espera (Subcategoría y Proyectos), todos encendidos al
entrar. Una variante sin `label` (la única de su grupo) va sin título. En la vista
Post-it, los post-it se ponen en fila (`.ds-canvas`, sin la posición absoluta del lienzo).
**Paleta editable** (Colores > Categorías, tabla "Paleta"): los diez colores
de `CAT_PALETA` tienen tres tonos, fondo (`bg`), intermedio (`mid`) y texto
(`text`). Fondo y texto se cambian aquí con un selector de color; el
intermedio sale siempre de los otros dos (`mezclaHex`: la media de cada
canal, con el .5 hacia arriba, en `app.js` y en la página). Lo cambiado
(solo lo que difiere de lo de siempre) se guarda en
`recordatorios/catPaleta` (`{<id de color>: {bg?, text?}}`) al soltar el
selector, con "Restablecer" por color y "Restablecer todos". La página usa
Firebase con la sesión de la app (mismo origen); sin sesión, solo se ve. En
la app, `catPaletaCambios` (+ IndexedDB `catPaleta`, con su listener; no va
en la copia) y `aplicarCatPaleta`, que vuelca los tonos en los objetos de
`CAT_PALETA` (los que leen los render; los de siempre quedan en
`CAT_PALETA_DEF`) y en las variables `--cat-<id>-bg/mid/text` de las
categorías fijas (`PRO_CATEGORIAS_DEF`: gris → general, ámbar → hogar…).
En la página, las cards de ejemplo (`CAT`) usan esas variables, así que
también siguen la paleta. Si se añade un color a `CAT_PALETA`, hay que
añadirlo también a `PALETA` de `sistema-diseno.html`.
**Regla: siempre que se cambie una card o un post-it** (estructura, clases,
estilos que cambien cómo se ve, una variante nueva o una que se retira), **se
actualiza también el Sistema de diseño** en el mismo cambio: su builder y sus
variantes en `sistema-diseno.html`. No hace falta pedirlo.

## Sección Rutinas (🔁 del rail)

Rutinas ya no es una pestaña de Tareas: es una **sección del rail**, entre
📁 Proyectos y ✅ Tareas, con el 🔁 del ＋. Se ocultan la barra lateral de
Tareas (`is-otra-seccion`), y lleva **su
propia barra lateral** (`rutinas-nav`) con dos pestañas:

- **Rutinas** (`repeticiones`, `#repeticiones`): las repeticiones pendientes
  de completar, como siempre. Es la de entrada.
- **Planificadas** (`planificadas`, `#planificadas`): lo que las genera
  (Todas / Semanalmente). Antes era una subpágina que se abría con un ⚙️ en
  la cabecera de Rutinas y se llevaba prestada la sección; se quitó: ahora
  `view-planificadas` es una vista normal.

En móvil, que no tiene barra lateral, cada una de las dos vistas lleva arriba
una fila de pestañas (`rutinas-tabs`, `data-rutinas-view`) con la suya ya
marcada en el HTML; en escritorio se oculta.

- `VIEW_SECTION` lleva las dos a `"rutinas"`; `SECTION_HOME.rutinas =
  "repeticiones"`. La pestaña del navegador dice "Rutinas", con una R
  (`favicon-rutinas.svg`).
- Cada barra lateral de sección cuelga de su clase en `#app-root`
  (`is-seccion-proyectos`, `is-seccion-rutinas`): se ve solo en su sección.
- El ＋ de Tareas sigue pudiendo crear una rutina.

## Sección Objetivos (🎯 del rail)

En el rail, entre 🗓️ Planificación y 📁 Proyectos. Es **el único
sitio de los objetivos**: la pestaña Objetivos de Proyectos se quitó (ver
"Pestaña Objetivos"). No tiene vista propia: sus tres vistas pintan en
`view-proyectos` (`vistaEl` en `activateView`) con `proyectosSel` fijo en el
eje `"objetivos"`, que `proyectosTabExiste` solo da por bueno en esta sección
(`enSeccionObjetivos()`: si la vista de ahora, o la que se le pase, es de
ella). La pestaña del navegador dice "Objetivos", con la O
(`favicon-objetivo.svg`).

Su barra lateral (`objetivos-nav`) lleva cuatro pestañas, en este orden:
**Todos**, **En curso**, **En espera** y **Sin planificar**, sin divisor (la
fila de móvil, igual). (Planificación fue una cuarta pestaña, debajo de En curso; ahora es
su propia sección del rail: ver "Sección Planificación".) Todos es la de
entrada
(`SECTION_HOME.objetivos` y el `lastViewBySection` inicial). Su nombre es
también el título de la cabecera (`renderObjetivos`):
- **Todos** (`objetivos`, `#objetivos`): todos, con "Agrupar por:" (ver
  "Pestaña Objetivos"). Cada fila lleva a la izquierda el **avatar** de
  Planificación > Listado (`avatarCardEl("objetivo", category)`: la diana
  sobre el color de su categoría; sin ella, gris). Solo aquí: En curso, En
  espera y Búsqueda, no. Tampoco lleva el **estado** (ni agrupando por categoría) ni el
  "📁 N/M" del final del byline
  (`objetivoItemEl(…, sinProg)`; las otras tres, sí): en su lugar, cómo está en
  **Planificación** la semana de ahora (`planPeriodosEl(o, true,
  "objetivo")`, con el calendario en trazo): **"En curso · Protagonista"**
  (algún periodo de esta semana lo es), **"En curso · Mantenimiento"**,
  **"En espera"** (solo periodos en otras semanas) o, sin ninguno, **"Sin
  planificar"** (sin tooltip). El tooltip dice el número de periodos ("2
  periodos:") y, debajo, sus fechas, como en el Listado (allí la línea sigue
  diciendo "2 periodos"). La card con el ratón encima
  sube de `z-index`, para que no tape el tooltip la de debajo. Lo calcula
  `planEstadoDe(o, tipo)` (`"protagonista"`, `"mantenimiento"`, `"espera"`,
  `"sin"`; nombres en `PLAN_ESTADOS`).
  **"Agrupar por: Por estado"** agrupa por ese mismo estado de
  Planificación: un bloque por cada uno de `PLAN_ESTADOS`, en ese orden y
  siempre los cuatro (vacío, "Sin objetivos todavía."), chip neutra,
  plegado `"objplan:<id>"`; solo "Sin planificar" lleva + (uno nuevo nace
  sin periodos). Ahí el byline no repite el estado: dice "2 periodos" (con
  su tooltip), y la categoría (u hoja). El estado del objetivo (En curso, En
  espera, Completado) ya no agrupa en Todos; sigue en sus pestañas.
  **Filtro por Planificación** (solo en Todos): un embudo en la cabecera, a
  la derecha de "Agrupar por:" (`objetivos-filtro-btn`), enseña u oculta una
  barra con un selector, **Planificación**, como los de las listas
  (`crearSelectorFiltro` + `conectarSelectorFiltro`; solo **Contiene** / **No
  contiene**), con esas cuatro opciones, siempre, y cuántos objetivos hay en
  cada una. Filtra los bloques de las dos agrupaciones (`objetivosBloques`);
  sin nada marcado, no filtra, y sin resultados, "Ningún objetivo con ese
  filtro.". Con filtro, la pastilla y el embudo se resaltan; ocultar la barra
  no lo quita, y al volver a Todos la barra está como se dejó. Vive en
  memoria (`objPlanFiltro`). Código: `objPlanFiltroEfectivo`,
  `pintarObjPlanFiltro`, `mostrarObjPlanFiltro`, `quitarObjPlanFiltro`.
- **En curso** (`objetivos-curso`): **lo mismo que Todos agrupado por
  estado**, pero con su propio "Agrupar por:" (ver abajo), sin filtro y,
  por defecto, con solo los dos bloques
  **"En curso · Protagonista"** y **"En curso · Mantenimiento"** (los de
  `planEstadoDe`, siempre los dos; plegado `"objplan-curso:<id>"`; sin +).
  Es decir, lo que tiene periodos en Planificación esta semana, sea cual sea
  el estado del objetivo. Las cards, las de Todos (avatar, categoría u hoja y
  "N periodos"). Su contador cuenta eso mismo (`objetivosCounts`). **Sin el + de la
  cabecera** (`proyectosAddBtn.hidden`, que `renderProyectosIndex` vuelve a
  enseñar en el resto): uno nuevo nace sin planificar y no saldría aquí.
  (Antes era una lista única de los objetivos con estado En curso que se
  reordenaba arrastrando: `enableObjetivosOrden` y `arrastrandoObjetivo` se
  quedan en el código, sin uso. El orden guardado del array `objetivos`
  sigue mandando dentro de cada bloque.) La posición (retirada) de abajo era
  de esa lista.
  **Posición (retirada)**: la fila llevaba a la izquierda su posición en la
  lista (1, 2, 3…, `objetivo-pos`), y donde se mencionaba un objetivo En
  curso se le anteponía: "#1 - Título". Se quitó todo: el orden sigue
  existiendo (el del arrastre), pero no se enseña. `objetivoNombre` se queda
  y devuelve solo el texto; las menciones (byline 🎯 de un proyecto, chip
  "🎯 N", campo Objetivos de sus ajustes, "Todos → Por objetivo", el filtro
  Objetivo de las listas, la página del objetivo, Planificación) siguen
  pasando por ella, y un sitio nuevo que nombre un objetivo, también.
- **En espera** (`objetivos-espera`): **como En curso**, pero con un solo
  bloque, **"En espera"** de Planificación: lo que solo tiene periodos en
  otras semanas (no el estado En espera del objetivo). Con su propio
  "Agrupar por:" (ver abajo), sin filtro ni +; las cards de Todos ("N periodos"); su contador
  cuenta eso mismo. Plegado `"objplan-espera:espera"`. Los bloques de cada
  pestaña salen de `PLAN_VISTA_BLOQUES`. (Antes enseñaba los objetivos con
  estado En espera, agrupados por categoría.)
- **Sin planificar** (`objetivos-sin`, `#objetivos-sin`): igual, con lo
  que no tiene ningún periodo. Tampoco lleva ningún + (ni en la cabecera ni
  en los bloques). En `OBJETIVOS_VISTA_ESTADO` va como `"sin"`, que no es un
  estado del objetivo: el título sale de ahí aparte y el + de la cabecera no
  lo pasaría a `openObjetivoNew`.
- **"Agrupar por:" de En curso**: **Por tipo** (la de entrada: sus dos
  bloques, Protagonista y Mantenimiento) o **Por categoría** (como abajo;
  ahí el byline sí dice "En curso · Protagonista" / "… Mantenimiento", que el
  bloque ya no dice). Es el mismo control que el de las dos de abajo, con
  otras opciones (`OBJ_PLAN_AGRUPAR_OPS`, las pone `renderObjetivos`).
- **"Agrupar por:" de En espera y Sin planificar** (`objetivos-plan-agrupar`,
  aparte del de Todos): **Sin agrupar** (la de entrada: una **lista única**,
  sin cabecera ni plegado, `sinCabecera`) o **Por categoría** (como Todos por
  categoría: un bloque por categoría padre y "Sin categoría", los vacíos no
  salen, plegado `"objcat-<espera|sin>:<id>"`, sin +). Cada pestaña recuerda
  la suya, en memoria (`objPlanAgrupar`). Vacía, "Ningún objetivo en
  espera." / "… sin planificar.".

Cada pestaña lleva su **contador**: Todos, los que no están Completados
(aunque los enseñe); En curso y En espera, los de su estado (`objetivosCounts`). En la barra es el `nav-count` de
siempre (`navCounts` → `updateNavCounts`), que aquí, a diferencia del resto,
**se ve también a 0**; en la fila de móvil, "Todos (5)" (y "(0)"), como las
de Proyectos (lo pone `renderObjetivos`).

El estado de cada pestaña sale de `OBJETIVOS_VISTA_ESTADO`. En las dos
filtradas, el + de la cabecera y el de cada bloque crean el objetivo ya con
ese estado. Vacías, "Ningún objetivo en curso." / "… en espera.". En móvil,
sin barra lateral, el índice lleva arriba una fila con las tres
(`objetivos-tabs`, `data-objetivos-view`; con la pinta de las de Rutinas,
`rutinas-tabs`, que en escritorio se oculta), y no sale dentro de un objetivo.

- Entrar en un objetivo, o en uno de sus proyectos, **no** salta a Proyectos:
  la URL va con la vista de la pestaña delante (`#objetivos/…`,
  `#objetivos-curso/…`, `#objetivos-espera/…`) en vez de `#proyectos/…`
  (`hashProyectos`, `volverHashProyectos`), así que "‹ Objetivos" vuelve a la
  pestaña de la que se salió. La barra pasa a ser la de Proyectos en su modo de
  dentro (`is-objetivos-dentro` en `#app-root`, que pone `renderProyectos`).
  Un proyecto sin objetivo al que volver dice "‹ Objetivos".
- No guarda la pestaña de Proyectos (`guardarProyectosTab` no hace nada aquí)
  y, al volver a Proyectos, esta recupera la suya (`restaurarProyectosTab`).
  Al recargar sobre Objetivos, la pestaña recordada de Proyectos llega de
  IndexedDB cuando ya se está aquí: `restaurarProyectosTab` solo la apunta, y
  `renderProyectosIndex` fuerza el eje `"objetivos"` en esta sección (si no,
  se pintaba Proyectos > Empezados).
- Abrir un objetivo desde cualquier otro sitio (el byline de la página de un
  proyecto en Proyectos) pasa a esta sección, a Todos (`openObjetivoPagina`),
  y una URL vieja `#proyectos/objetivo/<id>` se reescribe a
  `#objetivos/objetivo/<id>` (al principio de `activateView`).
- En móvil se ocultan las pestañas del índice de Proyectos (`proyectos-tabs`).


## Sección Planificación (🗓️ del rail)

**Móvil**: **sin barra de arriba** (`#app-rail` oculto). La barra inferior
lleva Hoy, **Agenda** (🗓️, `data-view="agenda"`: abre Planificación por su
pestaña Agenda, y se resalta con Planificación delante), Tareas y Más; el
menú Más, Búsqueda, Objetivos, Proyectos, Rutinas y Ajustes. GTD y el
Sistema de diseño no tienen acceso en móvil. La barra inferior se ve en
**todas** las secciones menos GTD, y es la que lleva de vuelta a Tareas;
el ＋ (FAB), también.

**Orden del rail** (grupo de arriba): 🔍 Búsqueda, 🗓️ Planificación,
🎯 Objetivos, 📁 Proyectos, 🔁 Rutinas y ✅ Tareas (en `index.html`; abajo,
GTD, Sistema de diseño y Ajustes).

Era una pestaña de Objetivos (`objetivos-plan`); ahora es su propia sección:
una sola vista (`planificacion`, `#planificacion`, `view-planificacion`, a todo
el ancho), **sin barra lateral** (como Búsqueda, con `is-otra-seccion`). Una
URL vieja `#objetivos-plan` se reescribe a `#planificacion` (al principio de
`activateView`). La pestaña del navegador dice "Planificación", con un
calendario (`favicon-planificacion.svg`). Abrir desde aquí un objetivo pasa a
la sección Objetivos (`openObjetivoPagina`) y un proyecto, a Proyectos
(`openProyectoTasks`): su "‹" vuelve a sus índices, no aquí.

- **Cuatro pestañas** debajo de la cabecera (`plan-vista-tabs`,
  `data-plan-vista`): **Agenda** (`plan-agenda`, la primera y la de
  entrada; ver abajo), **Semana** (`plan-semana-tipo`), **Calendario**
  (`plan-cal`) y **Listado** (`plan-listado`). La
  elegida (`planVista`) se recuerda entre cargas, solo en este dispositivo
  (IndexedDB, `IDB_KEY_PLAN_VISTA`; no se sincroniza); el + de la cabecera sale en las
  cuatro (en Agenda, "Nueva tarea" para hoy, `openFabEnDia(todayISO())`; en
  Semana, añade un bloque: hoy, a la primera hora del día).
- **Agenda**: era la vista Tareas > Agenda (`view-agenda`, retirada de la
  barra lateral de Tareas, de la barra inferior de móvil y de `VIEWS`). Es
  la misma de siempre (`renderAgenda`, `agenda-calendario` y
  `agenda-sections` dentro de `plan-agenda`; ver "Agenda en columnas" y lo
  que sigue), pintada por `renderPlanObjetivos` con esa pestaña delante.
  Una URL vieja `#agenda` se reescribe a `#planificacion` con esta pestaña
  (al principio de `activateView`, que la deja como pestaña recordada). Al
  entrar en la sección o en la
  pestaña se deja la columna de hoy a la vista (`agendaIrAHoy`), y sus
  modales (Ver rutinas, Asignar tarea) se cierran al salir de la sección.
- **Semana** (`renderPlanSemana`): el horario de una **semana tipo**, de
  lunes a domingo y **sin fechas** (siempre la misma), en el marco del
  calendario (`plan-cal plan-horario`). Debajo, la cabecera de los días y
  una fila por hora (`plan-horario-fila`, con la hora sobre su raya de
  arriba y la de fin sobre la última, `plan-horario-fin`).
- **Varios horarios, como páginas**: arriba del marco, a la izquierda, una
  pestaña por horario (`plan-horarios-tabs`), cada uno **independiente**,
  con sus bloques y sus horas; la elegida lleva un ✎ que abre su modal, y
  al final un **+** crea otro (`horario-overlay`, `openHorarioEdit(id |
  null)`: Nombre y, al editar, "🗑 Eliminar horario", que se lleva sus
  bloques, con confirmación; el último no se puede eliminar). Uno nuevo
  nace con las horas de por defecto y se pasa a él. A la derecha, dos
  selectores, **Empieza** y **Termina**, de la pestaña elegida (horas
  enteras, 0:00–24:00; el inicio siempre antes del fin; por defecto, de
  8:00 a 23:00, `PLAN_HORARIO_DEF`).
  - Datos: `planHorarios` (`{id, name, inicio, fin}`, en su orden;
    `recordatorios/planHorarios` + IndexedDB, con su listener y tumbas al
    eliminar; no va en la copia). El que se ve, `planHorarioSel`, solo en
    este dispositivo (IndexedDB `planHorarioSel`); `planHorarioActual()` lo
    resuelve (o el primero). Código: `savePlanHorarios`, `planHorarioNorm`,
    `planHorarioValido`.
  - Antes había uno solo, con sus horas en `recordatorios/planHorario`.
    Ya no se escribe: siembra el primero de `planHorarios`, de id fijo
    `"principal"` (`PLAN_HORARIO_PRINCIPAL`, `planHorarioPrincipal`, al
    cargar con lo de IndexedDB y, si la nube no tiene horarios, con lo de
    la nube), y los bloques sin `horario` son suyos.
- **Bloques de la Semana** (`planBloques`, `recordatorios/planBloques` +
  IndexedDB, con su listener y tumbas al quitar; no van en la copia): `{id,
  horario (el id del suyo; solo se pintan los de la pestaña elegida), dias, desde, hasta (minutos desde las 0:00), tipo}`, con `dias` uno o
  **varios** días (1 = lunes … 7, en orden): un mismo bloque sale en todos,
  a la misma hora (los primeros llevaban uno solo, `dia`: `planBloqueDias` /
  `planBloqueValido` los pasan a `dias` al leerlos), y con
  `tipo: "libre"`, `text` y, opcional, `category` (una categoría de los
  proyectos, la de primer nivel, que le da el color). Al principio un
  bloque podía ser también de un **objetivo** o un **proyecto** (`tipo` +
  `refId`; nombre y color de él, en vivo; sin él, no se pinta). El modal ya
  no lo ofrece, pero esos se siguen pintando y, al editarlos, se abren con
  su nombre y su categoría y pasan a libres al guardar. Encima de las rayas va una capa (`plan-horario-capa`) con una
  columna por día (`plan-horario-col`); cada bloque (`plan-bloque`, fondo
  claro de su categoría y raya izquierda en su color; sin ella, gris) se
  coloca en % del alto (`planFranjaEstilo`) y se recorta al horario; lo que
  cae entero fuera no se ve. Los que se pisan se reparten el ancho en
  carriles (`planBloquesColocados`). De 30 min o menos (`is-corto`), en una
  línea y sin las horas.
  - **Crear**: un clic o toque en una hora abre el modal con un bloque de
    esa hora en punto a la siguiente; con ratón, **arrastrar** en un día
    elige la franja, cada 15 min (`PLAN_BLOQUE_PASO`; se marca con
    `plan-bloque-sel` hasta cerrar el modal); y el + de la cabecera.
  - **Modal** (`bloque-overlay`, `openBloqueNew(dia, desde, hasta)` /
    `openBloqueEdit(id)`): Nombre (obligatorio), Categoría, Días (pastillas L–D,
    uno o varios, también al editar: desmarcar uno lo quita de ese día; como
    poco, uno) y Desde / Hasta (cada 15 min; si uno pasa al otro, el otro se
    corre). Tocar un bloque lo edita; "🗑 Quitar el bloque" lo quita de
    todos sus días (con confirmación, que dice cuántos).
  - **Mover arrastrando** (con ratón; en táctil no, por el scroll): a
    partir de 5 px empieza el arrastre (un clic quieto sigue abriéndolo).
    Cambia de día por la columna bajo el puntero (la más cercana) y de hora
    cada 15 min, con la misma duración, sin salirse del horario que se ve.
    En un bloque de varios días, el cambio de hora (y el de estirar) lo
    siguen todos, y el de día mueve solo el que se arrastra
    (`planBloqueMov.dia`; a un día en el que ya está, no se mueve de día).
    Se ve al momento (repinta con el bloque levantado, `is-arrastrando`), se
    guarda al soltar y Escape lo deja como estaba. Estado: `planBloqueMov`.
    **Estirar**: por sus **asas** de arriba y de abajo (`plan-bloque-asa`,
    6 px, cursor ↕; no en un lado recortado por el horario) cambia solo el
    inicio o el fin, cada 15 min, sin pasar del otro (como poco, 15 min) ni
    salirse del horario que se ve (`planBloqueMov.modo`: `"mover"`, `"ini"`
    o `"fin"`; `is-estirando`).
- **Semana del Listado**: arriba y **centradas** (con las columnas del
  paginado de meses), flechas ‹ / › para pasar de semana (hacia
  delante y hacia atrás, sin límite), con la semana en medio: su nombre
  ("Esta semana", "Próxima semana", "Semana pasada" o "Semana 51") y debajo
  su número y sus fechas ("S49 · 30 nov – 6 dic 2026";
  `plan-listado-semana`, `plan-listado-rango`). Fuera de la de ahora, un
  "Hoy" a la derecha vuelve a ella. Vive en memoria (`planListadoSemana`,
  semanas desde la de ahora; `planListadoLunes`) y vuelve a la de ahora
  cada vez que se entra en la sección. "La semana de ahora" de abajo es la
  elegida.
- **Listado** (`renderPlanListado`, lo llama `renderPlanObjetivos`): tres
  bloques con la pinta de los de Búsqueda (`busqueda-bloque
  plan-listado-bloque`, con su número; **no** `plan-bloque`, que es el
  bloque del horario de la Semana y les metía sus estilos). Un bloque **vacío no se enseña**; si lo están los tres, solo el
  aviso "Nada planificado en el calendario todavía.". **Protagonistas** y **Mantenimiento**: lo que
  tiene algún tramo que toca la **semana de ahora** (lunes a domingo), por
  el inicio de ese tramo; va en Protagonistas si alguno de esos tramos lo es
  y, si no, en Mantenimiento.
  **En espera**: lo que solo tiene tramos en **otras semanas**: primero lo
  que viene (el más cercano antes) y al final lo ya pasado (lo más reciente
  antes). Cada objetivo o proyecto sale **una vez**, en uno de los dos
  (`planListadoEntradas`); a igualdad, los objetivos antes. Fila
  (`planListadoItemEl`, `proyecto-item plan-item` + `is-objetivo` /
  `is-proyecto`): a la izquierda del todo, un **avatar** (`plan-item-avatar`, `avatarCardEl`, común con Objetivos > Todos:
  cuadrado de esquinas redondeadas con un icono en trazo en el centro,
  `planIcono(tipo)`: una **diana** de tres círculos para un objetivo y un
  **portapapeles con una lista** (dos puntos y dos rayas) para un proyecto
  (salvo los de tipo **Quiero**, con un **corazón**, y los de **Necesito**,
  con un **cerebro**: `planIcono(tipo, o)`, que mira `proyectoTipo(o)`; vale
  en todos los sitios del icono: avatares, barras y tooltip del calendario,
  bloques de la Semana); el icono va en el color de su
  categoría y el cuadrado, en su fondo; sin ella, gris), el nombre (en semibold, 600) y en el
  byline la categoría (u hoja) en su color y **cuántos periodos** tiene
  en el calendario (sin el estado): un calendario en trazo
  (`planIcono("calendario")`) y "2 periodos" / "1 periodo"
  (`plan-item-fechas`), con las fechas de cada uno en un **tooltip** al
  pasar por encima, con su semana del año delante: "S45 (2 – 8 nov 2026)",
  o "S45–S46 (…)" si cruza de semana (`planSemanasTexto`) (`data-tip`, una
  por línea, **debajo** del texto; la card con el ratón
  encima sube de `z-index` para que no la tape la siguiente; el cursor es
  el de la card, la mano); uno
  Completado, con el nombre en gris (sin tachar). En el bloque **Protagonistas**, la card va con el
  **fondo del color de su categoría** (sin ella, gris) y su borde rebajado
  al 25 %, como su barra en el calendario, y el avatar en blanco (`is-protagonista`,
  `--plan-bg`). En **Mantenimiento**, blanca con el **borde del color de su
  categoría** (`is-mantenimiento`, `--plan-fg`; rebajado al 25 % con
  `color-mix`, como el de la barra del calendario). En En espera, la de
  siempre. A la derecha, el ⚙️ (`proyecto-ajustes`; con
  ratón, solo al pasar por encima), que abre los ajustes del objetivo
  (`openObjetivoEdit`) o del proyecto (`openProyectoDetail`) sin salir de
  aquí. El resto de la fila abre el objetivo (en su sección) o el
  proyecto (en Proyectos). En el Sistema de diseño: grupos "Planificación" en Cards >
  Proyectos y Cards > Objetivos (`planItem`).
- **Datos**: en el propio objetivo o proyecto, `planes: [{id, desde,
  hasta}]` (ISO; sin ninguno, sin el campo), así que viajan con
  `recordatorios/objetivos` o `recordatorios/proyectos` y con la copia, y se
  van con su dueño. Cada uno puede ir **varias veces** y un día puede tener
  **varios**. Helpers: `planLista(tipo)`, `planDueno`, `planNombre`,
  `planCompletado`, `planGuardar` (`tipo`: `"objetivo"` | `"proyecto"`).
- **Pinta** (`renderPlanObjetivos`, al final de `renderProyectos` y solo con
  el calendario delante): arriba, ‹ / mes y año / › en el centro
  (`plan-cal-pag`) y "Hoy" a la derecha (`planMes`, en memoria;
  null = el de hoy), semanas de lunes a domingo con los días de fuera del
  mes apagados, el de hoy en un círculo y el día 1 con su mes. A la
  izquierda de cada semana, su **número de semana del año** ("S48",
  `plan-semana-num`, ISO por su jueves con `compNumSemana`, el de
  Completados; la de ahora, en el color de acento), en una columna propia
  con la cabecera vacía (`--plan-sem-w`). **Debajo del calendario** (solo
  en esa pestaña), una nota (`plan-cal-nota`, en el morado claro de
  acento): las entradas son **bloques de tiempo** para trabajar en el
  objetivo o proyecto, no fechas en las que deba estar completado; si no se
  termina, se añade otro bloque. Cada semana va en una fila
  (`plan-semana-fila`) con ese número y su rejilla. Cada semana
  es una rejilla (`plan-semana`): los días de fondo (`plan-dia`, en todas
  las filas) y una fila por **carril** con las barras (`plan-evento`), que
  abarcan sus días como **un solo evento**; cada tramo va en el primer
  carril libre (`planEventos`: por inicio, el más largo primero y, a
  igualdad, los objetivos antes). Si cruza de semana se parte, y el lado
  cortado va sin redondear (`is-corte-izq`/`is-corte-der`), con el mismo
  margen que los extremos de verdad. Uno Completado se
  ve como los demás (ni tachado ni apagado; lleva `is-completado`, sin
  estilo). Las semanas anteriores a la de ahora **ya no se
  apagan solas** (lo hacían, con `is-pasado`, que se quitó): solo va
  apagado lo apagado a mano. En la **semana de ahora y en las
  anteriores** (no en las que vienen) se puede **apagar a mano** o
  **poner en espera**: el tooltip de la barra lleva "🌑 Apagar" / "💡
  Encender" y "🕒 En espera" / "▶️ Quitar de espera". Apagado
  (`is-apagado`) va en gris, sin los colores de su categoría y
  semitransparente (Protagonista y Mantenimiento siguen con su tono); en
  espera (`is-espera`), igual, pero con 🕒 en vez de la diana o el
  documento (`plan-evento-ico.is-emoji`). Las dos se excluyen: poner una
  quita la otra. Se guardan en el tramo, `apagadas` y `esperas` (los lunes
  ISO de esas semanas; sin ninguna, sin el campo; `planApagadoEn`,
  `planSetApagado`, `planEsperaEn`, `planSetEspera`) y se conservan al
  editar el tramo. Solo cambian cómo se ve: el Listado y `planEstadoDe` no
  lo miran; la pestaña "Esta semana" sí (`semanaPlanDe`: ni apagado ni en
  espera cuenta como activo). Apagadas o en espera, **al pasar el ratón**
  (o con su tooltip abierto, `is-tip`) recuperan el color de su categoría.
  Por el botón, el tooltip admite el ratón: al salir de la barra se cierra
  tras 200 ms (`cerrarPlanTipLuego`), salvo que se entre en él. Con un
  tooltip a la vista, pasar por otra barra (la de debajo, camino del
  tooltip) no cambia al suyo al momento: espera 400 ms (`planTipCambio`), y
  entrar antes en el tooltip lo anula.
- **Papel de cada tramo** (campo Papel del modal, `plan-rol`; se guarda en
  el tramo, `rol`): **Protagonista** o **Mantenimiento** (`planRol`; los
  tramos de antes, sin `rol`, conservan su pinta: los de objetivos,
  Protagonista; los de proyectos, Mantenimiento). Uno nuevo nace con el
  último papel elegido (`planRolElegido`; al principio, Protagonista).
- **A la vista**: el **Protagonista** (`is-protagonista`, objetivo o
  proyecto) va con fondo del **tono intermedio** de su categoría (`mid` de
  `CAT_PALETA`, en `--plan-mid`; sin categoría, el del gris), sin borde, y
  texto e icono en **blanco**. El intermedio se edita en el Sistema de
  diseño (Colores > Categorías > Paleta), como el fondo y el texto: se guarda
  en `recordatorios/catPaleta` (`{<id>: {bg?, mid?, text?}}`) y, sin fijar,
  sale de la mezcla de los otros dos (`aplicarCatPaleta`, `mezclaHex`); el de **Mantenimiento** (`is-mantenimiento`), con el
  fondo claro de su categoría (`--plan-bg`, el que llevaban antes los
  protagonistas), texto de su color y sin borde (sin categoría, gris). Los colores
  van en `--plan-bg` / `--plan-fg`. Objetivo o proyecto lo dice el icono
  delante del nombre (`plan-evento-ico`, los SVG en trazo de
  `planIcono`: diana / portapapeles con lista), en el color del texto de la
  barra (`is-objetivo` / `is-proyecto`, sin estilo propio). En cada
  semana, los Protagonistas van **siempre encima**: llenan sus carriles
  primero y los de Mantenimiento empiezan debajo del último
  (`carrilesProta`, `carrilesMant`). Texto: el nombre del objetivo
  (`objetivoNombre`) o del proyecto; el `title` dice "Objetivo:" / "Proyecto:", el
  papel y las fechas.
- **Añadir**: el + de la cabecera (hoy, o el día 1 del mes que se ve), un
  toque en un día o, con ratón, **arrastrar** de un día a otro (resalta el
  tramo, `planArrastre`, `is-seleccion`) abren el modal (`plan-overlay`,
  `openPlanNew(desde, hasta)`): **Tipo** (pastillas 🎯 Objetivo / 📁
  Proyecto, `plan-tipo`, `planTipo`; se queda en el último elegido), el
  selector (con color y buscador; los no completados: objetivos en el orden
  de `objetivosEnOrden`, proyectos por nombre), Desde y Hasta (si uno se
  pasa del otro, el otro lo sigue).
- **Editar**: tocar una barra (`openPlanEdit(tipo, id, planId)`): los mismos
  campos (cambiar el objetivo o proyecto, incluso de tipo, mueve el tramo,
  con el mismo id), "🎯 Abrir el objetivo" / "📁 Abrir el proyecto" y
  "🗑 Quitar del calendario" (con confirmación).
- **Arrastrar una barra** (con ratón; en táctil no, para no pelear con el
  scroll): a partir de 5 px empieza el arrastre, y un clic quieto sigue
  abriendo el modal (`planTragarClic`). Por el medio la **mueve entera**
  (mismos días de duración); por sus **asas** de los extremos
  (`plan-evento-asa`, 8 px, cursor ↔; no en el lado cortado de una semana)
  cambia **solo el inicio o el fin**, sin pasar del otro (como poco, un
  día). El día bajo el puntero sale de la geometría de la rejilla
  (`planDiaEn`; fuera, el más cercano). Se ve al momento (repinta con la
  barra levantada, `is-arrastrando`), se guarda al soltar y Escape lo
  deja como estaba. Estado: `planMoviendo`.
- **Tooltip rico** (con ratón): al pasar por una barra, tras 350 ms, una
  tarjeta (`plan-tip`, en el body, fija debajo de la barra o, si no cabe,
  encima; sin `title` nativo, la barra lleva `aria-label`): el avatar,
  "Objetivo · Protagonista" (tipo y papel) y el nombre; debajo, Categoría
  (chip en su color), Estado (el del objetivo, o `proyectoEstadoTexto` / "🕑
  En espera" del proyecto), **Este periodo** ("S49–S50 · 1 – 7 dic 2026 (7
  días)"), Periodos (si tiene más de uno) y, de un proyecto, Tareas ("3 de 8
  hechas", `proyectoProgreso`) y sus Objetivos; de un objetivo, Proyectos ("1
  de 3 completados"). Abajo, una fila de acciones (`plan-tip-acciones`):
  en la semana de ahora y en las anteriores, Apagar / Encender y En espera / Quitar de espera, y siempre, a la derecha del
  todo, un **↗** (`plan-tip-abrir`) que abre el objetivo (en su sección) o
  el proyecto (en Proyectos). Se va al salir, al pulsar, al hacer scroll, mientras se
  arrastra y al repintar. Código: `planTipContenido`, `mostrarPlanTip`,
  `ocultarPlanTip`.
- **Reordenar las barras de un día**: en ese mismo arrastre (por el medio),
  llevarla arriba o abajo sobre otra barra **de su mismo papel** la pone
  delante (en la mitad de arriba de la otra) o detrás (en la de abajo); los
  Protagonistas siguen siempre encima de Mantenimiento. Cada tramo guarda
  `pos` (menos, más arriba), que manda en el reparto de carriles antes que
  el inicio y la duración; la primera vez, todos reciben su `pos` con el
  orden que tenían (`planNormalizarPos`), y uno nuevo, sin `pos`, va detrás.
  Al soltar se guardan objetivos y proyectos; Escape deshace también el
  orden (`posAntes`). Código: `planPosDe`, `planEventosOrdenados`,
  `planReordenar`.

## Sección Búsqueda (🔍 del rail)

La primera del rail, encima de 🗓️ Planificación. Una sola vista
(`busqueda`, `#busqueda`, `view-busqueda`), sin barra lateral (como GTD, con
`is-otra-seccion`) y en la columna estrecha de siempre. La pestaña del
navegador dice "Búsqueda", con una B (`favicon-busqueda.svg`).

- Un campo arriba (`busqueda-input`, con la pinta de `lista-buscar-input`),
  que se enfoca al entrar. Lo buscado vive en memoria (`busquedaTexto`) y se
  conserva al salir y volver.
- Busca **solo en los títulos** (`text`) de objetivos, proyectos y tareas,
  sin mayúsculas ni tildes (`textoBuscable`). Con varias palabras tienen que
  estar todas, en cualquier orden (`busquedaCoincide`).
- Tareas: las de todas las listas (`busquedaTareas`): Inbox, Tareas (y las
  repeticiones de rutinas, con procedencia "Rutina"), Digital, Desarrollos,
  Compras, Recados y las sin tipo.
- **Sin lo completado**: no salen los objetivos ni los proyectos Completados,
  ni las tareas completadas.
- Resultados en tres bloques (Objetivos, Proyectos, Tareas; `.busqueda-bloque`,
  con su número), con las filas de siempre: `objetivoItemEl(o, false, false)`
  (abre su página), `busquedaProyectoEl` (categoría · tipo · estado; abre el
  proyecto, y su ⚙️, los ajustes) y `createTaskItem` con su procedencia (se
  completa, se destaca y abre el panel como en su lista). Objetivos en el
  orden de su pestaña; proyectos y tareas, en el de su lista.
- Más de 30 en un bloque (`BUSQUEDA_MAX`): "Mostrar todos (N)"
  (`busquedaVerTodos`, que se vacía al cambiar lo buscado).
- Se repinta con los datos: `renderBusqueda` va al final de `renderList` y
  de `renderProyectos`, y solo pinta con la vista delante.
- En el Sistema de diseño: grupos "Búsqueda" en Cards > Proyectos y Cards >
  Objetivos (las tareas son las filas de las listas).

## Sección GTD (ℹ️ del rail)

El ℹ️ del grupo de abajo del rail (encima del Sistema de diseño y de Ajustes)
abre la sección `gtd`: la app **GTD 2** entera en un `<iframe>` (`#view-gtd` →
`gtd-frame`, que carga `gtd/index.html` la primera vez que se entra). En esta
sección se ocultan las dos barras laterales, la barra inferior y el ＋
(`is-otra-seccion` + `is-seccion-gtd` en `#app-root`); GTD trae su barra.

`gtd/` es una copia de `App GTD 2` con estos cambios, que hay que reaplicar si
se vuelve a copiar desde allí:
- Barra lateral en claro (variables `--nav-light-*` de `gtd/styles.css`).
- `DB_NAME = 'gtd2-recordatorios'` y `ACTIVE_SECTION_KEY = 'gtd2r-active-section'`
  en `gtd/app.js`: no comparte datos con App GTD 2 (que usa `gtd2`).
- `gtd/index.html` carga `sync.js` en vez de `app.js`.

### Datos en Firebase (`gtd/sync.js`)

Los datos viven en `recordatorios/gtd/<store>` (los 9 stores de `openDB`), y
la IndexedDB `gtd2-recordatorios` es solo su caché local. `app.js` no sabe nada
de Firebase: `sync.js` hace todo.
- Cada elemento va como **texto JSON** con clave `"i<id>"`, para que vuelva
  idéntico (Firebase se come `null` y arrays vacíos, y claves numéricas las
  devolvería como array).
- Usa el Firebase del padre (`window.parent.firebase`, mismo origen). Abierto
  suelto, fuera de Recordatorios, funciona solo en local.
- **Arranque**: vuelca la nube en la caché y luego inyecta `app.js`. Sin
  respuesta en 6 s, arranca con la caché.
- **Siembra**: la primera vez en cada navegador la caché se llena con lo de la
  `gtd2` de App GTD 2 (`gtd2r-cache-iniciada`), y si la nube no tiene
  `_meta`, se sube entera. Desde ahí, las dos apps van por separado.
- **Escrituras**: envuelve `IDBDatabase.prototype.transaction`; al completarse
  una `readwrite` sobre la caché, sube sus stores con un `update()` que solo
  lleva lo cambiado (y `null` lo borrado). Cubre también el Importar.
- **Sin conexión**: un store con cambios sin confirmar queda en
  `gtd2r-pendientes` (localStorage) y, al volver la nube, lo local manda.
- **Otro dispositivo**: lo que llega se vuelca en la caché; con GTD oculto se
  recarga el iframe, y si se está viendo sale un aviso "Actualizar".
- Si `openDB` cambia de versión o de stores, actualizar `DB_VERSION`/`STORES`.
- La copia de seguridad de Recordatorios **no** incluye GTD: tiene su propio
  Exportar/Importar en sus Ajustes.

## Pestaña "Destacadas" (retirada)

Era una vista de Tareas (`rutinas`, `#rutinas`, `view-rutinas`, `ctxRutinas`;
"Cuanto antes" en los comentarios más viejos) que reunía las tareas y los
recados destacados (★) más las rutinas y las tareas de App lactancia y App
tareas, con pestañas por procedencia. Se quitó (barra lateral, menú de
móvil, vista y contexto): las destacadas se siguen viendo, con su fondo y su
★, en su propia lista, y las rutinas y las de otras apps, en la sección
Rutinas (`ctxRepeticiones`, que ahora es también el contexto de una copia de
rutina en `findTaskEntry`). Una URL vieja `#rutinas` cae en Tareas (vista
desconocida). Donde el resto de este documento dice "Destacadas" o "Cuanto
antes", habla de esa pestaña retirada. El destacado (`starred`) sigue
existiendo.

## Listas de tareas

Son seis, en este orden (barra lateral, menú de móvil, ＋ y campo Tipo):
**Tareas** (`tasks`), **Digital** (`digital`), **Desarrollos**
(`desarrollos`), **Compras** (`compras`), **Recados** (`recados`) y
**Con Fer** (`conFer`, vista `confer`, 👫), más `sinTipo` (las que viven
solo dentro de su proyecto) y el Inbox. Donde este documento dice "las
cinco listas", incluye también Con Fer.

**Con Fer** es otra copia de Compras, como Digital y Desarrollos:
`ctxConFer`, `saveConFer`, `renderConFer`, `recordatorios/conFer` +
IndexedDB (`conFer`), con su listener, tumbas y en la copia de seguridad
(`conFer`). Procedencia en el byline: "Con Fer" (`ORIGEN.confer`). Sale en
todo lo que reúne las listas: En espera, Agenda/Hoy, Completados, Tiempo
libre, Búsqueda, pestañas personalizadas, Tareas de un objetivo ("Por
tipo"), progreso y chip "✅ N" de los proyectos, filtros y Pensamientos. En
el ＋, Inbox y Rutina van a todo el ancho para que el resto cuadre de dos en
dos.

**Sin formulario**: las cinco listas no tienen el campo "Añadir…" de arriba
(`task-form`, `digital-form`, `desarrollos-form`, `compras-form`,
`recados-form`, retirados): sus tareas se crean **solo desde el ＋** (FAB),
que existe en móvil y en escritorio. El Inbox sí conserva el suyo
(`inbox-form`).

**Proyecto desde el ＋**: el paso 2 del modal lleva, debajo del Nombre, el
campo **Proyecto** (`fab-project`, selector con color y buscador, como el del
panel) en todos los tipos menos Rutina (también en el Inbox). Ofrece "Sin
proyecto" y los no completados (`llenarSelectProyecto`, común con
`renderDetailProject`), y vuelve a "Sin proyecto" cada vez que se abre. Si el
proyecto elegido esconde sus tareas (no Empezado o En espera), al crear sale
el mismo aviso que en el panel (`avisarSiProyectoParado`), salvo en el Inbox.

Como atajo, cada una lleva en la cabecera, a la derecha de buscar, filtrar
y ordenar, un **＋** (`lista-crear-btn`, con la pinta `header-add-btn` del de
Proyectos; lo crea `proyectoTabs`) que abre el modal del ＋ ya en el paso 2,
con el tipo de esa lista elegido (`openFabCon(tipo)`; el tipo sale del id del
filtro, `<tipo>-filtro`). El ‹ del modal sigue llevando a elegir otro tipo.

**Orden en la navegación (a mano)**: en la barra lateral, las cinco se
reordenan arrastrando la pestaña misma, sin asa (`nav-listas`): con el botón
pulsado, a partir de 5 px de movimiento empieza el arrastre, y un clic quieto
sigue abriendo la lista. El orden se guarda en `ordenListas` (ids de vista,
`recordatorios/ordenListas` + IndexedDB; no va en la copia) y lo sigue también
el menú Tareas de móvil (`menu-listas`), donde no se arrastra. Lo aplica
`aplicarOrdenListas`; las que falten en el orden van al final. El ＋, el campo
Tipo y Tiempo libre conservan el orden de siempre. Los dos grupos son
`display: contents`, para no tocar la maquetación. Todas
comparten el mismo motor: un contexto (`ctxTareas`, `ctxDigital`,
`ctxDesarrollos`, `ctxCompras`, `ctxRecados`) que pasa por `renderList`, su
`save*()` y su clave en Firebase/IndexedDB.

**Digital** y **Desarrollos** son copias de Compras: filtro por proyecto,
"En espera", Agenda/Hoy (con fecha "En fecha" o "Añadir a Hoy"), En espera,
proyectos y copia de seguridad (`recordatorios/digital`,
`recordatorios/desarrollos`). Su procedencia en el byline es "Digital" /
"Desarrollo" (`ORIGEN`); `origenDeLista(t)` la resuelve para cualquier lista.

### Formato de una tarea (retirado)

Las tareas de Tareas tenían un campo **Formato** (Sin definir / 👩🏻‍💻 Digital /
🚶🏻‍♀️ Física), con su emoji en la fila y un segundo grupo en el filtro de
Tareas. Lo sustituyó la lista Digital y se quitó entero: panel, emoji, filtro y
estilos. Las tareas no se movieron (salvo las Digital, ver abajo), y las que lo
tuvieran conservan `formato` en los datos, que ya nada lee salvo la migración.

**Migración del Formato "Digital"** (`maybeMigrarFormatoDigital`, en
`startFirebaseSync`): las tareas de Tareas que tenían Formato "Digital" (y no
son copia de rutina) se movieron **una sola vez** a la lista Digital, como un
cambio de Tipo a mano (mismo id, conservan `formato`). Espera a la primera
llegada de la nube de `tasks` y `digital`, y la marca
`recordatorios/migraciones/formatoDigital` hace que corra en un solo
dispositivo: lo que se marque como Digital después se queda en Tareas. Una vez
hecha en todos los dispositivos, se puede retirar.

Las cinco llevan en la cabecera un **botón de filtro** (embudo,
`tareas-filtro`, `digital-filtro`, `desarrollos-filtro`, `compras-filtro`,
`recados-filtro`; `proyectoTabs()` en `app.js`) que **enseña u oculta una
barra** debajo del subtítulo (`filtro-barra`, `barraEl`, entre el buscador y
las chips; `mostrarBarraFiltro`) con **dos selectores, Proyecto y
Objetivo**, como el filtro de una base de datos de Notion. Hubo antes un
desplegable y luego un modal con casillas ("Filtrar por proyecto"); los
sustituyó esto.

**Un selector** (`crearSelectorFiltro(nombre, placeholder, ops)`,
`pintarSelectorFiltro`, `conectarSelectorFiltro(sel, {setModo, elegidos,
quitar, repintar})`; los dos funcionan igual, y el de la pestaña Tareas de
un objetivo también):
- Es una **pastilla** (`filtro-pill`) que dice "Proyecto" u "Objetivo" y,
  con un filtro puesto, lo que filtra ("Proyecto: A, B", "Proyecto: no
  contiene A", "Objetivo: está vacío"), resaltada (`is-filtrando`).
- Tocarla abre su **desplegable** (`filtro-pop`; solo uno abierto a la vez,
  `selectorFiltroAbierto`, `abrirSelectorFiltro`). Arriba, "<Nombre>
  **contiene ▾**": el operador es un botón (`filtro-op-btn`) con su propio
  menú (`filtro-op-menu`, `FILTRO_OPS`): **Contiene**, **No contiene**,
  **Está vacío** y **No está vacío**. A la derecha, **"Quitar"** (con algo
  puesto) lo devuelve a "contiene" sin nada marcado.
- Debajo, un **buscador** ("Seleccionar uno o varios…", sin mayúsculas ni
  tildes, `textoBuscable`; se vacía al abrir) y la **lista de opciones**
  con casillas, varias a la vez: el nombre en una chip (la de un proyecto,
  del color de su categoría; la de un objetivo, neutra) y su número de
  pendientes. Con "Está vacío" / "No está vacío" no hay buscador ni lista
  (lo marcado se conserva por si se vuelve a "contiene").
- Nada de lo de dentro cierra el desplegable; un toque fuera o Escape sí
  (Escape cierra primero el menú del operador; `cerrarFiltros`).
- Por dentro el operador se guarda como `"incluye"`, `"excluye"`, `"sin"`
  (está vacío) y `"con"` (no está vacío). Con "contiene" / "no contiene"
  y nada marcado, no filtra.

**Proyecto** (`ctx.proyectoModo` + `proyectosElegidos`): opciones, los
proyectos con alguna pendiente en la lista más los marcados, por nombre.
"Contiene": las de los marcados; "No contiene": las de **otros** proyectos
(las que no tienen proyecto, no); "Está vacío" / "No está vacío": sin / con
proyecto. `syncFiltroProyecto` lo traduce a `tabFilter` (`"all"`, `"sin"`,
`"con"`, `"proyectos"`, `"excluye"`), que es lo que filtra (`tabMatch`), y
`quitarFiltroProyecto` lo vacía. Un proyecto marcado que se borra se cae.

**Objetivo** (`ctx.objetivoModo` + `objetivosElegidos`): opciones, los
objetivos con alguna pendiente (por sus proyectos asignados, diagrama o
pendientes: `objetivoTieneProyecto`) más los marcados, en el orden de la
pestaña Objetivos. "Contiene": las de los proyectos de **cualquiera** de los
marcados (`tareaEnObjetivos`); "No contiene": las de un proyecto **con
objetivo** pero ninguno de los marcados; "Está vacío" / "No está vacío": las
de un proyecto sin / con objetivo (`tareaObjetivoModo`). Las que no tienen
proyecto no salen en ninguno de los cuatro. Va **aparte** de `tabFilter`
(`objetivoFiltroEfectivo`, `tareaPasaObjetivo`, `quitarFiltroObjetivo`).
Un objetivo borrado se cae, y cualquier cambio en los objetivos repinta las
cinco listas (`repintarListasPorObjetivos`, desde `saveObjetivos` y su
listener).

Los dos selectores **se suman** (sin excluirse entre sí). Con alguno
filtrando, el embudo se resalta (`is-filtrando`); ocultar la barra no quita
los filtros. Todo vive en memoria. Los widgets de Tiempo libre no tienen
filtro por objetivo; abrir una lista desde uno con filtro pone sus proyectos
en el selector Proyecto (Sin / Con, como "está vacío" / "no está vacío"),
quita el de Objetivo y enseña la barra.

**Chips del filtro**: con algún filtro puesto (búsqueda, orden, Proyecto u
Objetivo), debajo de la barra sale una fila (`filtro-chips`, `chipsEl`; la
pinta `pintarChipsFiltro` en cada `renderList`): cuántas pendientes salen de
cuántas ("3 de 12 tareas"), la chip de la búsqueda y la del orden, cada una
con su ×, y con más de un filtro, "Limpiar todo" (que quita también Proyecto
y Objetivo). Proyecto y Objetivo no llevan chip: ya se ven en sus pastillas.

**Buscador**: una lupa en la cabecera, a la izquierda del embudo
(`lista-buscar-btn`, creada por `proyectoTabs`), abre un campo debajo del
subtítulo (`lista-buscar`, encima de las chips) y lo enfoca. Busca por el
título y las notas, sin mayúsculas ni tildes (`textoBuscable`), y se suma al
filtro por proyecto; a diferencia de él, filtra también las completadas. Con
algo escrito, la lupa se resalta (`is-filtrando`) y las chips llevan la
primera "🔍 texto", cuya × borra la búsqueda y cierra el campo (como volver a
tocar la lupa o Escape en el campo: `cerrarBuscador`); "Limpiar todo" quita
búsqueda y filtro. La búsqueda vive en memoria (`ctx.busqueda`) y no afecta a
los widgets de Tiempo libre. La lupa, su campo y las chips los crea
`crearBuscadorLista(antesDe, plural, barraEl)`, común con el **Inbox**, que
lleva solo el buscador (sin filtros ni orden; la lupa va en su cabecera,
delante del hueco `inbox-buscar-sitio`): en sus chips, "N de M tareas" y
"🔍 texto". Sus eventos son los mismos (el `forEach` de los contextos con
filtro incluye `ctxInbox`).

**Ordenar**: tercer botón de la cabecera, a la derecha del embudo
(`lista-orden`, con la pinta del filtro), que abre un menú con los órdenes de
`ORDENES_LISTA`: **Por defecto** y **Más pensamientos primero** (por
`pensamientos`, de más a menos; los empates conservan el orden de siempre).
Ordena solo las pendientes, ya filtradas. Va como un filtro más: con uno
que no sea el de por defecto, el botón se resalta y las chips llevan
"↓ Más 🤔 primero", cuya × vuelve al orden de siempre ("Limpiar todo"
también). Vive en memoria (`ctx.orden`) y no afecta a Tiempo libre. Un toque
fuera o Escape cierran su menú (`cerrarFiltros`, `abrirOrden`). Para añadir
otro orden basta una entrada más en `ORDENES_LISTA` (`id`, `label`, `chip`,
`cmp`).

Por dentro va como las pestañas de Destacadas (`tabsEl`/`tabFilter`/`tabMatch`
de `renderList`; aquí `tabsEl` es la barra y hay además `filtroBtn`): filtra
solo las pendientes, y el resumen, el contador del rail y las completadas
siguen contando la lista entera. "Con proyecto" es que `taskProjectOf`
resuelva, así que una tarea cuyo proyecto se borró cuenta como sin proyecto.
La elección vive solo en memoria.

### 🤔 Pensamientos (votar una tarea)

Como los aplausos de Medium, pero en pensamientos: en las cinco listas, cada
fila **pendiente** lleva a la derecha, delante del 🔥 y la ☆, un botón
**"🤔 N"** (`piensos-btn`); cada toque suma uno, con un saltito y un "+1" que
sube y se va (`is-salto`, `piensos-mas`; quietos con `prefers-reduced-motion`).
A 0 (`is-cero`) el botón de añadir el primero **solo se ve al pasar el
ratón** por la fila (o con el foco del teclado), con el 🤔 apagado; sin ratón
(móvil) no sale, y el primero se añade desde el panel. Las completadas no lo
llevan.

- Se guarda en la tarea, `pensamientos` (sin el campo = 0), así que viaja con
  su lista y con la copia de seguridad.
- En el panel de la tarea, debajo de "En espera", la fila **Pensamientos** con
  − / 🤔 N / + para corregir (`detail-piensos-wrap`, `renderDetailPiensos`,
  colgado de `renderDetailType`; solo en los tipos de `TIPOS_CON_ESPERA`).
- Lo activa `itemOpts: { piensos: true }`, que pone `proyectoTabs` (las cinco
  listas con filtro); por eso sale también en sus widgets de Tiempo libre.
  No sale en el Inbox, En espera, Destacadas, Hoy ni la Agenda.
- No cambia el orden de la lista. Código: `sumarPensamiento(id, delta)`.
- **También en los proyectos**: cada fila del índice (`proyectoItemEl`: todas
  las pestañas de Proyectos y la Lista de un objetivo) que no esté Completada
  lleva el mismo botón, detrás del ⚙️ y delante de las chips (a 0, solo al
  pasar el ratón). Se guarda en el proyecto, `pensamientos`. En sus ajustes,
  encima de Destacado, la fila Pensamientos con − / 🤔 N / +
  (`renderProyectoPiensos`). No cambia el orden, no sale en Búsqueda,
  Planificación ni los post-it, y es independiente de los de sus tareas.
  Código: `sumarPensamientoProyecto(id, delta)`; comunes a los dos,
  `crearPiensosBtn`, `cambiarPensamientos` y `saltoPiensos`.

### Inbox (tareas sin tipo)

Pestaña **📥 Inbox**, la primera debajo del divisor de la barra lateral, encima
de Tareas (también en el menú Tareas de móvil y como primera opción del ＋, a
todo el ancho). Sirve para apuntar deprisa sin elegir tipo; el tipo se pone
después con el campo **Tipo** del panel, que lleva la opción **"Sin tipo
(Inbox)"** (`inbox` en `CTX_BY_TYPE`): elegir otra mueve la tarea a esa lista
(`moveTaskToList`, conserva el id), y se puede devolver al Inbox desde
cualquiera. Desde el ＋ solo se pide el nombre (`FAB_HINTS.inbox`).

- Lista propia: `inbox`, `ctxInbox`, `saveInbox`, `recordatorios/inbox` +
  IndexedDB (`IDB_KEY_INBOX`), con su listener, tumbas al borrar y en la copia
  de seguridad. **No** es `sinTipo` (eso son las que viven solo en su
  proyecto).
- La tarea con algo escrito en Notas lo dice en su byline, siempre debajo del
  título y al final de la línea: un icono de nota en trazo (SVG, en el color
  del byline) y la palabra "Notas" (`task-nota`; `showNota` en
  `ctxInbox.itemOpts`). Solo en el Inbox (y en su widget de Tiempo libre).
- Enseña **todas** sus tareas (`filter: () => true`): ninguna otra vista las
  pinta, así que esconder las que esperan fecha las perdería. Por lo mismo,
  **no** salen en Agenda, Hoy, En espera ni Destacadas, y no tienen el
  interruptor "En espera". Su contador cuenta todas las
  pendientes.
- Sí cuentan en su proyecto si se les asigna uno (`proyectoTasks`,
  `proyectoProgreso`; byline "Inbox"), y borrar el proyecto se lo quita.

### Tareas y rutinas no se convierten

Las rutinas son otro modelo y se gestionan aparte: el campo **Tipo** del panel
no ofrece "Rutinas", y en el panel de una rutina no sale (`detailTypeOf()`
devuelve `null` para ella, como para una copia suya). Una tarea, compra o
recado no puede pasar a rutina, ni al revés. Hubo esa conversión
(`taskToPlanned` / `plannedToTask`) y se quitó.

Compras va debajo de Tareas en la navegación. Sus tareas "En fecha" salen en
Agenda/Hoy y las que esperan, en "En espera". Las destacadas **no** van a Mis
tareas.

### Pendientes (lista retirada)

Hubo una cuarta lista, **Pendientes**. Se quitó, y sus tareas se movieron a
**Tareas**. No queda ni pestaña, ni opción "Pendiente" en el campo Tipo, ni
`ctxPendientes`.

Del modelo solo sobrevive lo justo para vaciar lo que quedara guardado:
`migrarPendientes()` mueve a `tasks` lo que encuentre en `pendientes` y borra el
rastro (IndexedDB y `recordatorios/pendientes`). Corre al arrancar, con el
respaldo local, y cada vez que llega algo por el listener de ese nodo, que sigue
escuchando porque un dispositivo sin actualizar todavía puede escribir ahí.
Conserva los ids, como mover una tarea de lista a mano, así que no apunta
ningún borrado. Al importar una copia de seguridad antigua, su lista
`pendientes` se une también a `tasks`.

Cuando ya no queden dispositivos viejos, se puede retirar todo ese bloque
(`migrarPendientes`, `pendientes`, `FB_KEY_PENDIENTES`, `IDB_KEY_PENDIENTES` y
su listener).

## Sección "Rutinas de mañana" (Hoy)

La **última sección de Hoy**, siempre debajo de todas (también de las
automáticas). No vive en `hoySections`: la pinta `hoyRutinasMananaEl` al
final de `renderHoyView`, no se renombra ni se reordena, y vacía no sale (en
modo edición, sí, con su aviso). Se pliega como las demás, pero el plegado
va en `seccionesPlegadas` (`"hoy:rutinas-manana"`, solo este dispositivo).
Cabecera con "hechas/total".

- **Qué enseña** (`rutinasMananaEntries`), lo que nacerá **mañana**, en
  este orden: nuestras rutinas (`plannedOccursOn`, sin las ya despejadas;
  si ya tienen copia de mañana, la copia), las de **App lactancia** (sus
  tareas con mañana encima, `lactDiaDe`, y la plantilla de "Durante el día",
  `extra === 0`, de la que aún no haya copia `auto` con `fecha` mañana) y
  las de **App tareas** (sus tareas con `addedDate` mañana y lo que anuncia
  `agendaAtPreviasFor`, como en la Agenda). Filas de `createTaskItem` con su
  procedencia y sin fecha (`is-manana`), con pinta de **borrador**: borde
  a rayas de 4px (raya y hueco), del color de siempre (#A1A0A0 al 20 %),
  dibujado por un SVG en `::after` porque `dashed` no deja elegir el largo,
  con su
  casilla. Las que aún no existen en su app no se abren ni suben al pasar
  el ratón (`is-external`); la rutina abre la rutina.
- **Orden a mano**: cada fila lleva el asa ⠿ (`dragHandle`) y se arrastra
  (`enableReorder` con `onCommit`). Se guarda en `dayOrder.manana` (junto al
  orden de cada día de la Agenda, así que se sincroniza), con **claves
  estables** de cada fila (`mananaClave`: `r:<rutina>`, `lp:<texto>` para la
  plantilla de lactancia y su copia, `l:<id>`, `a:<plantilla de App
  tareas>`…), no ids, para que una fila conserve su sitio al pasar de
  anuncio a tarea real. Lo que no está en el orden va al final. Al marcar
  una, antes se fija el orden que se ve (`guardarOrdenManana`), así que
  completarla no la mueve. Las claves de rutinas que no tocan mañana se
  conservan detrás.
- **Completar por adelantado** (`toggleRutinaManana`, por la opción
  `onToggle` de `createTaskItem`): se crea **hoy** la tarea de mañana, ya
  completada, para que mañana no vuelva a nacer:
  - Rutina: copia con `occurrenceDate` mañana, `completedAt` hoy y
    `anticipada: true` (sin `hoyDia`). `runPlannedMaterialization` **se
    salta las ocurrencias que ya tienen copia** (`plannedCopyFor`) y las da
    por despejadas.
  - Lactancia: copia `{auto, fecha: mañana, hecha}` en `tareas-mama`, con la
    op `"add"` de `enviarLact` (transacción; también en `lactOutbox`). Su
    `aplicarPlantillaDia` no repite un texto que ya tenga copia `auto` del
    día. Las suyas que ya existen (p. ej. "Bañar a Sofía") se marcan con
    `toggleLactDone`.
  - App tareas: tarea con `addedDate` mañana y su `seriesId`
    (`atSerieOcupada` la da por creada; réplica de su generación), más una
    `x` en `hoyFijadas` para que mañana no salga tachada en "Durante el día"
    por su plantilla (`reconcileFijadasDone`).
  - Desmarcar una anticipada la **borra** (mañana nace como siempre).
- **Lo pospuesto** ("Posponer a mañana", fuera del modo edición): los
  ítems propios de Hoy (`isHoyPostponed`, tipo `pospHoy`, fila de mentira
  con procedencia "Hoy" y el color de su categoría) y las tareas que están
  en Hoy por "Añadir a Hoy" (`isTaskPostponed`, tipo `posp`, la tarea real)
  **dejan de verse en su sección** (Durante el día o una propia) y salen
  aquí, las primeras si no tienen sitio en el orden (claves `ph:<id>` /
  `pt:<hoyOrdenClave>`). Una copia de rutina pospuesta tapa la previsión de
  su rutina (mañana no nacerá otra mientras siga pendiente), y una de App
  tareas, la de su plantilla. Tocarla abre su panel (donde se quita el
  posponer); marcarla la completa, pero **sigue pospuesta**, así que se
  queda aquí, tachada, y no vuelve a su sección (`toggleHoy(id, true)`;
  las tareas, por su toggle de siempre, que no toca el posponer). Al
  desmarcarla, sigue aquí. En modo edición todo sigue en su sección.
- `hoyPinnedTasks` no saca a Hoy las de lactancia o App tareas de un día que
  aún no ha llegado (`dia` en `lactToItem`, `_at.date`), aunque se
  completaran hoy.

## Secciones vacías en Hoy

Fuera del modo edición, una sección propia de Hoy sin tareas (ni ítems
propios ni rutinas que vayan a ella; las pospuestas a mañana no cuentan,
porque se van a "Rutinas de mañana") **no se enseña** (`renderHoyView`).
En modo edición sí, con su "Nada por ahora.", para poder añadir y soltar
tareas en ella. "Durante el día" se ve siempre (lleva el formulario para
añadir), y las demás automáticas ya se ocultaban vacías.

## Subtareas en Hoy

Las tareas propias de Hoy (`hoyViewItem`) llevan, como las de las listas, el
chip **"☑ hechas/total"** de sus subtareas (`subtask-badge`, dentro de
`hoy-view-text`), salvo en modo edición. Son las subtareas del día, así que
amanece a 0. Las de "Durante el día" ya lo llevaban (`createTaskItem`).

## Reordenar subtareas

En el panel de una tarea (`detail-subtasks`) y en el de una tarea de Hoy
(`hoy-detail-subtasks`), cada subtarea lleva delante un asa ⠿
(`subtask-asa`, con la pinta de `day-handle`; con ratón, solo al pasar por
la fila) que la arrastra a otro sitio de la lista (`enableReorder` con
`onCommit`). Al soltar, `reordenarSubtareas(item, ids)` pone `subtasks` en
el orden de la pantalla y se guarda (`saveOpenTask` / `saveHoy`); un toque
quieto en el asa no guarda nada.

## Arrastrar tareas entre secciones de Hoy

En modo edición, el asa ⠿ de una tarea de una sección propia de Hoy la
reordena dentro de su sección **y la lleva a otra** (`enableHoyItemsDrag`,
enganchado una vez a `hoy-view-sections`; sustituye al `enableReorder` que
tenía cada sección). Cada sección pinta sus ítems en un
`ul.hoy-items-list` con `data-section`. El destino es la primera sección
propia cuyo final queda por debajo del puntero (vale una vacía), y dentro,
delante de la primera tarea cuyo centro queda por debajo. Al soltar, cada
tarea toma la `section` de la lista en la que ha quedado, `hoy` sigue el
orden de la pantalla y se repinta. No entran las secciones automáticas ni
las repeticiones de rutinas que nacen en una sección.

En Hoy las filas de "Durante el día" van **sin fondo de destacada**, ni por
la ★ propia ni por su proyecto (`sinDestacado` en `dayEntryEl` con `from
=== "hoy"` y en la otra llamada de `renderHoyView`). En la Agenda no cambia.

## Pestaña "Esta semana" (Tareas)

Vista de Tareas (`semana`, `#semana`, `view-semana`), justo debajo de Hoy en
la barra lateral; en móvil, la primera del menú Tareas
(`TAREAS_MENU_VIEWS`). Lleva contador (`navCounts.semana`).

- **Qué enseña** (`semanaEntradas`): las tareas pendientes de los proyectos
  planificados en la **semana de ahora** (lunes a domingo): con un periodo
  propio en Planificación que la toca, o asignados a un objetivo
  (`objetivoTieneProyecto`) que lo tiene. Por `proyectoTasks`, así que de
  todas las listas (también Inbox y sin tipo) y aunque el proyecto no esté
  Empezado.
- **Apagados**: un tramo apagado esta semana (🌑 del tooltip del
  calendario, `planApagadoEn`) o en espera (🕒, `planEsperaEn`) no
  cuenta. Un proyecto con tramos esta
  semana y todos apagados queda **fuera**, aunque su objetivo esté
  encendido; un objetivo apagado solo deja de aportar sus proyectos
  (`semanaPlanDe`: `toca`, `activo`, `prota`).
- Sin las completadas, las descartadas, las bloqueadas por el diagrama
  (`proyectoBlockedIds`) ni las que esperan (`objetivoTareaEnEspera`), como
  las Tareas de un objetivo.
- Un bloque plegable por proyecto (`proyecto-sec`, plegado
  `"semana:<id>"` en `seccionesPlegadas`), con la chip del color de su
  categoría, el número y un ↗ que abre el proyecto; primero los
  Protagonistas (por un tramo propio o de su objetivo), luego el resto, en
  el orden de los proyectos. Filas de `createTaskItem` sin el proyecto.
- Subtítulo: "N tareas pendientes · S50 · 7 – 13 dic 2026".
- Se repinta con `renderList` y `renderProyectos` (`renderSemana`, que
  solo pinta con la vista delante).

## Pestaña "Tiempo libre" (retirada)

**Se quitó de la navegación** (barra lateral y menú Tareas de móvil) y de
`VIEWS` y `TAREAS_MENU_VIEWS`, así que nunca se enseña: una URL
`#tiempolibre` cae en Tareas (vista desconocida). Su HTML
(`view-tiempolibre`, siempre oculto), su código (`renderTiempoLibre`, que
no pinta con la vista oculta) y sus datos (`tiempoLibreWidgets`,
`tiempoLibreSecciones`, que se siguen sincronizando) se quedan. Lo de abajo
es cómo funcionaba.

Era una vista de Tareas (`tiempolibre`, `#tiempolibre`, `view-tiempolibre`), justo
debajo de Agenda en la barra lateral. En móvil, Agenda está en la barra
inferior, así que esta iba la primera del menú Tareas (`TAREAS_MENU_VIEWS`).
Tiene el mismo ancho que las listas (la columna centrada de `.app-main`; no
es `is-wide`).

Es un **panel de widgets**: cada uno asoma a una lista de tareas (Inbox,
Tareas, Digital, Desarrollos, Compras, Recados; `TL_LISTAS`). Se ven los que
se hayan añadido, apilados uno debajo de otro (`tl-widgets`).

- **Modo edición**, como el de Hoy: el botón "✏️ Editar" / "✓ Listo" de
  la cabecera (`tl-edit-btn`, `tlEditMode`, `setTlEditMode`). **Solo** en él
  están "+ Añadir widget", la × y el asa ⠿ de cada widget, "+ Nueva
  sección" y el ✎ / 🗑 de las secciones (`pintarTlEditMode` enseña y
  esconde lo de fuera de la rejilla; el resto lo pinta o no
  `renderTiempoLibre`). Se sale al tocar "✓ Listo" o al dejar la pestaña
  (`activateView`).
- **Añadir**: "+ Añadir widget" de la cabecera abre un menú (pinta de
  `filtro-menu`) con **todas** las listas, siempre: una lista puede tener
  varios widgets (cada uno con su id, su sitio y su plegado). Un toque fuera
  o Escape cierran el menú. El widget nuevo va arriba, fuera de las secciones.
- **Quitar**: la × del widget (con tumba, `rememberDeleted`).
- **Reordenar**: arrastrando el asa ⠿ de su cabecera (`tl-widget-asa`, con
  `touch-action: none` para que funcione en el móvil). El mismo arrastre
  cambia de sección: el destino es la primera sección cuyo final quede por
  debajo del puntero, y dentro, delante del primer widget cuyo centro quede
  por debajo. Al soltar se guardan el orden y la `seccion` de cada uno en
  `tiempoLibreWidgets`. Mientras se arrastra no se repinta (`arrastrandoTl`).
- **Secciones** (como las de Hoy, pero para widgets): `tiempoLibreSecciones`
  (`{id, name}`, en su orden), y cada widget apunta a la suya en `seccion`
  (sin ella, o con una que ya no existe, va arriba del todo, sin cabecera:
  `tl-sec.is-sin`, que vacía solo se ve mientras se arrastra, para poder
  sacar ahí un widget). Su cabecera es **solo el título**: ni se pliegan ni
  llevan número de widgets. En modo edición se añaden a la derecha ✎
  (renombrar en la propia cabecera: Enter o salir guardan, Escape descarta)
  y 🗑, y "+ Nueva sección", al final del panel (`tl-add-section`), crea una
  y abre su nombre para escribirlo. Eliminar una no borra sus widgets: pasan
  a estar fuera de las secciones (pide confirmación solo si tiene alguno).
  En modo edición una vacía lleva un aviso que hace de sitio donde soltar;
  fuera de él, una vacía no se enseña. **Reordenar** (en modo edición): el
  asa ⠿ delante del título (`tl-sec-asa`). Mientras se arrastra, cada una
  **conserva su contenido** (como en Hoy; esconder los widgets hacía saltar
  la página) y la arrastrada se levanta con fondo y sombra. Va delante de la
  primera cuyo centro quede por debajo del puntero (el bloque sin sección
  sigue siempre arriba); al soltar se guarda el orden de
  `tiempoLibreSecciones`. Código: `tlSeccionEl`,
  `addTlSeccion`, `empezarRenombrarTlSec`, `borrarTlSec`. (Hubo un plegado
  de secciones, `plegada`, que se quitó; lo que quede guardado no se lee.)
- **Plegar un widget** (en los dos modos): el ▼ delante del nombre o el
  hueco libre de la cabecera (`toggleTlWidgetPlegado`). Plegado (`is-plegado`) solo queda la cabecera.
  Se guarda en el propio widget (`plegado: true`), así que se sincroniza.
- Cada widget lleva el nombre de la lista (tocarlo lleva a ella), el número
  de pendientes (a la derecha; **solo fuera del modo edición**), sus **5 primeras
  pendientes** (`TL_POR_WIDGET`) y "Ver todas (N) →" (siempre con el total
  de pendientes), que abre la lista.
- **Ajustes (filtros) de un widget**: los widgets de las cinco listas (no
  el Inbox) llevan un ⚙️ en la cabecera, **solo en modo edición**
  (`tl-widget-ajustes`; no se resalta con un filtro puesto: ya lo dice el
  byline), que abre un
  modal (`tl-ajustes-overlay`) con el filtro por **Proyecto** de la
  cabecera de la lista (Todo / Sin / Con en pastillas y, debajo, proyectos
  concretos con casillas, varios a la vez: los que tienen pendientes en la
  lista más los elegidos). **Sin** Ordenar ni Buscar, a propósito.
  "Quitar todos los filtros" lo vacía; solo "Guardar" lo pasa al widget.
  Se guarda **en el widget** (`filtro`: `{proyecto, proyectos}`; con "Todo"
  no lleva `filtro`), así que se queda puesto y se sincroniza. Un proyecto elegido que se
  borra se cae (`tlFiltroDe`). Con filtro, el widget enseña y cuenta (número
  de la cabecera y "Ver todas (N)") solo lo que pasa el filtro
  (`tlFiltrar`), y debajo del título lleva un **byline de solo lectura** con
  los filtros (`tl-widget-filtro`, `tlFiltroTexto`; se ve también plegado).
  "Ver todas" y el título de un widget con filtro abren la lista con ese mismo filtro
  puesto en su cabecera (sus proyectos, en el selector Proyecto con
  "contiene", y la barra de filtros a la vista),
  y sin búsqueda ni orden (`tlFiltroALista`, en
  memoria). Código:
  `openTlAjustes`, `renderTlAjustes`.
- **Volver**: abrir una lista desde un widget (nombre o "Ver todas",
  `irDesdeTiempoLibre`) deja abajo, centrado sobre el contenido de la
  pestaña (`.app-main`, no la ventana; `centrarTlVolver`), un chip negro
  **"‹ Volver a Tiempo libre"** (`tl-volver`, en el body; en móvil, por
  encima de la barra inferior). Dura 8 s (`TL_VOLVER_MS`) y se va antes al
  tocarlo (vuelve a Tiempo libre) o al cambiar a otra vista (`activateView`
  lo quita si la vista no es `tlVolverVista`).
- Las filas son las de la lista (`createTaskItem` con su `itemOpts`), así que
  se completan, se destacan y se abren igual. Sin arrastre. Solo aquí, el
  título de cada tarea se corta a **dos líneas** con elipsis
  (`.tl-widget .task-text`); entero se ve en su panel. Las pendientes
  salen de `pendientesDeLista(ctx)`, que es lo que usa `renderList`: mismo
  filtro y mismo orden, pero **sin** el filtro por proyecto de la cabecera.
- `renderList` llama al final a `renderTiempoLibre`, que solo pinta con la
  vista delante; `activateView` la pinta al entrar.
- Datos: `tiempoLibreWidgets` (`{id, lista, seccion?, plegado?, filtro?}`, en su
  orden) en `recordatorios/tiempoLibreWidgets` y `tiempoLibreSecciones` en
  `recordatorios/tiempoLibreSecciones`, los dos + IndexedDB y con tumbas al
  quitar. **No** van en la copia de seguridad.

## Pestaña "Completados"

Vista de Tareas (`completados`, `#completados`, `view-completados`), debajo
de las cinco listas en la barra lateral (y encima de las pestañas
personalizadas, ver abajo), con un divisor
(`app-nav-sep`) entre medias. En móvil, al final del menú Tareas, también
tras un divisor. No se reordena con las listas (va fuera de `nav-listas`) y
no lleva contador.

- Cuenta, por su `completedAt`, las tareas completadas de las cinco listas
  (`COMP_LISTAS`). **No** cuenta el Inbox, ni las copias de rutinas (están en
  `tasks` pero no son de la lista Tareas), ni las "sin tipo".
- **Por semanas** (de lunes a domingo): arriba un paginador (`comp-semana`)
  con ‹ / › y en medio "Semana 46" (número de semana ISO del año,
  `compNumSemana`) y debajo, en un byline, las fechas: "9 – 15 nov 2026" o
  "26 oct – 1 nov 2026", siempre con el año (`compRangoSemana`). La semana que se ve es `compSemana`
  (0 = la de ahora, en memoria; vuelve a 0 al entrar). › no pasa de la de
  ahora y ‹ se apaga cuando no hay nada más antiguo. El subtítulo dice las
  completadas de la semana que se ve.
- Una fila por día de esa semana (`compDiaEl`), del más reciente al más
  antiguo y sin los que aún no han llegado; los días sin ninguna salen con
  un 0, apagados (`is-vacio`) y sin "Ver". Cada fila: "Hoy" / "Ayer" /
  "Mié, 4 nov 2026" (siempre con el año, `compFechaLarga`; también en el
  título del modal), el desglose por lista
  ("Tareas 3 · Digital 1", siempre entero: si no cabe, baja de línea) y el
  número. Sin barra: hubo una proporcional al día con más y se quitó. Antes
  se paginaba de 30 en 30 días ("Mostrar más días"); se cambió por semanas.
- Cada fila lleva a la derecha un botón **"Ver"** (`comp-ver`) que abre un
  modal (`comp-dia-overlay`, `openCompDia(iso)`) con las tareas exactas de ese
  día: título "Hoy · N completadas" (o la fecha), y por cada una ✓, su texto
  y debajo su lista y su proyecto. Solo lectura, en el orden de
  `COMP_LISTAS`. Se cierra con "Cerrar", un toque fuera o Escape; si cambian
  los datos estando abierto se repinta (`renderCompDia`) y se cierra solo si
  el día se queda sin ninguna.
- **Proyectos completados**: aunque sea de Tareas, cuenta también los
  proyectos que pasaron a Completado ese día (por su `completedAt`; los que
  no la tienen no salen). Van **aparte** del número de la fila, que sigue
  siendo solo tareas: una línea propia debajo del desglose ("📁 1 proyecto
  completado", `comp-proyectos`), en el subtítulo ("5 completadas y 1
  proyecto esta semana"), en el título del modal y, en el modal, primero,
  con 📁 en vez del ✓ y "Proyecto · categoría" debajo. Un día con solo
  proyectos no sale apagado. `renderProyectos` repinta la pestaña.
- Se calcula de lo que hay: lo que se borre con "Borrar completadas" deja de
  contar, y las completadas antes de que existiera `completedAt` llevan el
  25/07/2026 (`LEGACY_COMPLETED_DATE`).
- `renderList` llama al final a `renderCompletados`, que solo pinta con la
  vista delante. Código: `completadosPorDia`, `compEtiquetaDia`.

## Pestañas personalizadas (Tareas)

Debajo de Completados, tras un divisor (`app-nav-sep`), van las pestañas que
se crea la usuaria (`nav-personales`, las pinta `pintarNavPersonales`) y, al
final, **"+ Nueva pestaña"** (`nav-personal-add`, `app-nav-add`). En móvil,
lo mismo al final del menú Tareas (`menu-personales`, con 🔖; "＋ Nueva
pestaña" es `data-action="personal-new"`).

- Cada una: `{id, name, filtro?}` en `pestanasPersonales`
  (`recordatorios/pestanasPersonales` + IndexedDB, con tumbas al borrar; no
  va en la copia de seguridad). En `filtro` solo se guarda lo que filtra.
- **Una sola vista** para todas: `personal` (`view-personal`), con el id en
  la URL, `#personal/<id>` (`irAPersonal`); la que se ve es `personalId`. Sin
  id (volver por el rail) abre la última. Si la pestaña ya no existe (y ha
  llegado la nube, `personalesSync`), se pasa a Tareas.
- **Qué enseña** (`personalTareas`): las tareas **pendientes** (nunca las
  completadas) de todas las listas (`PERSONAL_LISTAS`: Inbox, Tareas,
  Rutinas —las copias de rutinas, aparte de Tareas—, Digital, Desarrollos,
  Compras, Recados y Sin tipo), en ese orden y en el de cada lista, con su
  procedencia en el byline (`createTaskItem`, como en Búsqueda). Se
  completan, se destacan y se abren como en su lista.
- **Filtros** (todos se suman; `personalFiltroDe` rellena los de por
  defecto): **Listas** (casillas; ninguna = todas), **Proyecto** y
  **Objetivo** (Cualquiera / Contiene / No contiene / Sin / Con, con casillas
  y buscador para los concretos; sin ninguno marcado, Contiene y No contiene
  no filtran; las mismas reglas que los selectores de las listas:
  `tareaEnObjetivos`, `tareaObjetivoModo`), **Destacada** (Da igual / Solo
  destacadas / Sin destacar; cuenta la ★ propia y la del proyecto,
  `tareaDestacada`), **Planificación esta semana** (Da igual / Esta
  semana: solo las tareas cuyo proyecto, o alguno de sus objetivos, tiene
  un periodo en Planificación que toca la semana de ahora, Protagonista o
  Mantenimiento, por `planEstadoDe`; las sin proyecto no salen;
  `tareaPlanEstaSemana`, `filtro.plan: "semana"`), **En espera** (Ocultarlas, por defecto / Incluirlas /
  Solo en espera; "en espera" es `isTaskHidden`: a mano, por fecha o de un
  proyecto parado) y **El título contiene** (todas las palabras, sin
  mayúsculas ni tildes).
- La cabecera lleva el nombre, "N tareas pendientes", un embudo y un ⚙️
  que abre el modal para editarla.
- **Filtro por tipo** (fuera del modal): el embudo (`personal-filtro-btn`)
  enseña u oculta una barra con un selector **Tipo**, igual que los de las
  listas (`crearSelectorFiltro` + `conectarSelectorFiltro`; solo Contiene /
  No contiene). Opciones: las listas de `PERSONAL_LISTAS` con alguna tarea
  en lo que enseña la pestaña, más las marcadas, con su número ("Inbox",
  "Sin tipo"…). Se suma a los filtros de la pestaña; con él, el subtítulo
  dice "3 de 12 tareas pendientes" y el embudo y la pastilla se resaltan.
  No se guarda: vive en memoria (`personalTipo`) y se vacía al cambiar de
  pestaña (la barra se queda como se dejó). El número de la barra lateral
  no lo mira. `personalTareas` da la lista de cada tarea (`lista`). Llevaba también un resumen de los filtros en una
  línea (`personal-filtros`, `personalFiltroTexto`); se quitó: el elemento
  queda siempre oculto y la función, sin uso.
- **Modal** (`personal-overlay`, `openPersonal(id | null)`): Nombre
  (obligatorio) y los filtros, sobre un borrador (`personalDraft`); solo
  Crear / Guardar lo guarda (y abre la pestaña). Al editar, "🗑 Eliminar
  pestaña" (con confirmación; las tareas no se tocan).
- Cada entrada lleva su número de pendientes (también a 0). Se repinta con
  las listas (`renderList` → `renderPersonal`; `updateNavCounts` →
  `pintarNavPersonales`) y con los proyectos y objetivos (`renderProyectos`).

## Pestaña "En espera"

Reúne lo apartado, por dos vías: **por fecha** (espera a que llegue) y **a
mano** (el interruptor "En espera" del panel de la tarea). Mientras espera, la
tarea **no aparece** en Tareas / Compras / Recados / Destacadas / Rutinas.

- Esperan por fecha: `dateMode` `"on"` ("En fecha"), `"from"` ("A partir de") y
  `"between"` ("Entre", por su `dateStart`; la de fin es solo el límite). Estas
  vuelven **solas** a su lista el día que la fecha se cumple.
- **No** espera `"before"` ("Antes de"): es un plazo, se puede hacer ya.
- Esperan a mano: las que llevan `enEspera: true`. **No** vuelven solas: se
  quedan hasta que se desmarque el interruptor. Este se ofrece solo en las
  tres listas propias (Tareas / Compras / Recados): en una copia
  de rutina no, porque vuelve a nacer sola, ni en una tarea "sin tipo", que ya
  tiene el estado "En espera" de su proyecto (`projectState`, otra cosa: ese
  aparta la tarea dentro del proyecto y **no** la trae a esta pestaña).
- **Estado**: en una tarea con proyecto, poner el interruptor pone su
  Estado (`projectState`) en "En espera"; quitarlo, si sigue en "En espera",
  lo devuelve a "Sin empezar" (sin `projectState`). Una tarea con el
  interruptor puesto y otro Estado (las apartadas antes de esto) se pone al
  día al abrir su panel (`renderDetailState`). Al revés, elegir en Estado
  otro que no sea "En espera" quita el interruptor y su motivo; elegir "En
  espera" no lo pone.
- **Motivo**: con el interruptor puesto, debajo aparece un campo de texto
  (`detail-espera-motivo`) que se guarda en `esperaMotivo`. Sale al final del
  byline, con el 🕑 delante (como "A partir de …"), de la tarea **solo** en la pestaña "En espera" (`ctxEspera.itemOpts` →
  `showMotivo` de `createTaskItem`). Al desmarcar el interruptor se borra.
- En esta pestaña la fecha y el motivo van en una **línea propia, la última**,
  debajo de la de procedencia y proyecto (`splitDateLine`, también en
  `ctxEspera.itemOpts`). El resto de listas no cambia.
- Vista de solo lectura en cuanto a creación: no tiene formulario. Los ítems son
  los objetos reales de sus listas, así que se editan y completan desde aquí.
- Orden: primero las de fecha, por `dateStart` ascendente (la que antes vuelve,
  primero), y al final las apartadas a mano, que no vuelven solas. Cada ítem
  lleva su procedencia en el byline (Tarea / Compra / Recado).
- Agenda y Hoy no cambian: una tarea "En fecha" sigue colocada en su día.
- "En espera" manda sobre "Añadir a Hoy": mientras espera, la tarea **no** sale
  en la sección "Durante el día" de Hoy, aunque tenga el fijado puesto. Vuelve a
  aparecer ahí sola en cuanto deja de esperar (`hoyPinnedTasks`).

Código (`app.js`): `isTaskWaitingByDate()` (solo la fecha), `isTaskWaiting()` =
`enEspera || isTaskWaitingByDate` (el predicado de la pestaña), `isTaskHidden()`
= `isTaskWaiting || isTaskOnHold` (el filtro que usan todas las listas),
`ctxEspera` y el hook `sortPending` de `renderList`. UI: `detail-espera` en
`index.html`, `renderDetailEspera()` (colgado de `renderDetailType()`).

## Planificadas recurrentes → tareas en "Destacadas"

Las tareas de la pestaña **Planificadas** con "Repetir" distinto de "Nunca" se
**materializan** automáticamente como tareas normales en **Destacadas**. Hay dos
frecuencias:
- **Semanalmente** (`repeat: "weekly"`, `repeatDay` 1=Lunes … 7=Domingo).
- **Mensualmente** (`repeat: "monthly"`, `repeatDom` 1-31; el día se recorta al
  máximo del mes, así el 31 cae el 30 en abril y el 28/29 en febrero).
- **Anualmente** (`repeat: "yearly"`, `repeatMonth` 1-12, `repeatDom` 1-31; el
  día se recorta al máximo del mes, así 29-feb en año no bisiesto pasa a 28-feb).
- **Trimestralmente** (`repeat: "quarterly"`, `repeatStart` ISO): ocurrencias en
  `repeatStart`, `+3 meses`, `+6 meses`, … (con recorte de día al mes destino).
- **Cada dos años** (`repeat: "biennial"`, `repeatStart` ISO): ocurrencias en
  `repeatStart`, `+2 años`, `+4 años`, … (mismo día/mes, con el mismo recorte).

  (Trimestral y "cada dos años" comparten el mismo campo `repeatStart` y, en la
  UI, el mismo wrap de "Fecha de inicio".)

Toda la lógica está en `app.js` y es común a las frecuencias (solo cambia el
cálculo de la "siguiente ocurrencia").

### Reglas
- Solo materializan las planificadas semanales (`repeatDay`), mensuales
  (`repeatDom`), anuales (`repeatMonth` + `repeatDom`), trimestrales o cada dos
  años (`repeatStart`).
- **Sin duplicados:** como máximo una copia *pendiente* por planificada.
  Mientras esa copia siga pendiente, no se crea otra.
- **Siguiente ocurrencia:** cuando la copia se **completa** o **elimina**, la
  siguiente aparece en la **primera ocurrencia estrictamente posterior** a esa
  fecha de despeje (completar el mismo día → la semana siguiente). Las tareas
  completadas siguen en la pestaña Completadas pero cuentan como despejadas.
- **Catch-up:** la comprobación corre en **cada carga**, no solo el día exacto.
  Si el día pasó con la app cerrada, la copia se crea en la siguiente apertura.
- **Copia = instantánea:** la tarea creada lleva `text` + `note` de la
  planificada, pero es independiente. Editar la planificada solo afecta a
  ocurrencias **futuras**, no a copias ya creadas.
- Fechas por la **hora local** del dispositivo.

### Modelo de datos
- Tarea (instancia): `sourcePlannedId` = id de la planificada de origen y
  `occurrenceDate` (ISO de la ocurrencia; se muestra en la 2ª línea con formato
  relativo hoy/ayer/mañana).
- Planificada: `createdAt` (ISO), `currentInstanceId` (id de la copia del ciclo
  actual, o null), `lastClearedAt` (ISO del último despeje, o null) y la config
  de repetición: `repeat` + (`repeatDay`) o (`repeatMonth`, `repeatDom`) o
  (`repeatStart`).

### Puntos clave del código (`app.js`)
- `runPlannedMaterialization()`: recorre `planned` recurrentes y aplica el
  algoritmo (resolver estado de la copia actual → generar la siguiente si toca).
- `plannedNextOccurrence(p, boundary, after)`: calcula la siguiente ocurrencia
  según `p.repeat`. Helpers de fecha: `dowOf`, `addDaysISO`,
  `firstOccurrenceOnOrAfter/After` (semanal);
  `monthlyOccurrenceOnOrAfter/After` (mensual, con recorte de día); `yearlyDateISO`,
  `yearlyOccurrenceOnOrAfter/After` (anual, con recorte de día);
  `biennialOccurrenceOnOrAfter/After` (cada dos años a partir de `repeatStart`);
  `addMonthsISO` + `quarterlyOccurrenceOnOrAfter/After` (cada 3 meses).
- UI del selector: `renderRepeat`, `populateDomOptions` (rellena "Día del mes"
  según el mes elegido; en mensual siempre ofrece los 31). El wrap
  `repeat-dom-wrap` ("Día del mes") lo comparten anual y mensual; el
  `repeat-year-wrap` ("Mes") es solo anual.
- Se ejecuta **una sola vez por carga**, tras la primera sincronización de la
  nube de `tasks` **y** `planned` (flags `tasksSynced`/`plannedSynced` +
  `materializationDone`), para evitar duplicados entre dispositivos y bucles con
  el `save()` interno. Se repite en cada **cambio de día** con la app abierta
  (ver "Cambio de día con la app abierta"); es idempotente, así que no duplica.
- `plannedIsRecurrent(p)` dice si una planificada genera tareas (tiene
  repetición y los datos que esa repetición necesita). Lo comparten la
  materialización y la Agenda.
- `deleteTask` registra el despeje por eliminación (fija `lastClearedAt` y
  limpia `currentInstanceId` de la planificada). La compleción no necesita
  enganche: la fecha la aporta `completedAt` y la recoge la comprobación.
- Migración: las planificadas semanales sin `createdAt` reciben la fecha de hoy
  en la primera comprobación (empiezan a generar desde su próxima ocurrencia).

### Ocurrencia a mano ("Crear ocurrencia")

Botón del panel de una rutina, encima de "Eliminar tarea"
(`detail-new-occurrence` → `crearOcurrenciaManual`). Crea una repetición extra
ahí mismo: nace como las automáticas (texto, instantánea de la nota y, si la
rutina lleva "Añadir a Hoy", también a "Durante el día"), y aparece en
**Rutinas** con el color y las instrucciones de su rutina.

**Fuera del ciclo automático**, que es lo que la hace inofensiva:
- No se apunta en `currentInstanceId`: no bloquea ni adelanta la ocurrencia
  automática (la rutina sigue esperando, o creando, la suya).
- Completarla o eliminarla no mueve `lastClearedAt`: `deleteTask` y
  `runPlannedMaterialization` solo miran la copia del ciclo.
- **Sin `occurrenceDate`**: no es la ocurrencia de ningún día, así que no sale
  en la Agenda ni tapa la previsualización del día que toca (`plannedCopyFor`
  busca por esa fecha). Su 2ª línea no lleva fecha.
- Lleva `manualOccurrence: true` para poder reconocerla.

Tras crearla se cierra el panel y, si se venía de la pestaña Planificadas, se
pasa a la de Rutinas, para dejar a la vista la lista donde ha aparecido.

### Instrucciones de una rutina

Campo **Instrucciones** del panel de una rutina (`instructions`): cómo se hace,
con formato básico (negrita, cursiva, lista con puntos, lista numerada, lista
de casillas y enlaces). Se guarda **HTML**, así que entra y sale siempre por
`sanitizeInstr`, que solo deja pasar `b/strong/i/em/u/ul/ol/li/br/p/div/a` y
ningún atributo, **salvo** tres: `class="instr-check"` en un `<ul>`, que es lo
que marca una lista de casillas, `class="is-checked"` en un `<li>` de esa
lista (un paso hecho, en el Plan de un proyecto) y el `href` de un enlace (de
las demás etiquetas conserva el texto). Pegar entra como texto plano.

**Enlaces:** el botón 🔗 enlaza lo seleccionado, o inserta la dirección como
texto si no hay nada seleccionado; sobre un enlace, lo quita. El destino pasa
por `safeHref`: solo `http(s)`, `mailto` y `tel`; lo que llega sin esquema
("www.algo.com") se entiende como https y cualquier otro esquema
(`javascript:`, `data:`…) o ruta relativa se descarta, y entonces el enlace se
queda en texto. En **solo lectura** se abren en una pestaña nueva
(`abrirEnlacesFuera` pone `target`/`rel` al pintar, no se guardan); en el editor
no navegan, porque dentro de un `contenteditable` el clic coloca el cursor.
Vale también para las Notas de App tareas, que se pintan en ese mismo bloque.

**Casillas:** en la rutina solo se dibuja el cuadrito (allí se definen los
pasos, no se marcan). En la repetición son casillas de verdad y lo marcado se
guarda **en esa tarea** (`instrChecked`, las posiciones de los pasos marcados en
orden de documento), así que la siguiente ocurrencia nace limpia. Al guardarse
por posición, reordenar los pasos de la rutina descoloca lo ya marcado en una
copia pendiente.

En la **lista de Planificadas** (la pestaña "Todas"), la rutina que trae
instrucciones lleva **📋 a la derecha del todo** (`instr-flag`, en
`renderPlanned`). Solo ahí: sus repeticiones, en las listas de tareas, no la
llevan. No es un botón, el toque abre la rutina como el resto de la fila.
La que lleva **"Añadir a Hoy"** (`addToHoy`) enseña al principio de su
byline la pastilla de las tareas añadidas a Hoy (`task-hoy`), con la sección
en la que nacen sus repeticiones: **"Hoy · Mañana"**, o **"Hoy · Durante el
día"** sin sección (o con una borrada). Renombrar o borrar una sección de Hoy,
o que lleguen de la nube, repinta la lista.

### Sección de Hoy de una rutina

Con "Añadir a Hoy" puesto, el panel de la rutina lleva debajo el campo
**Sección de Hoy** (`detail-hoysec`, `renderDetailHoySec`), **opcional**:
"Durante el día" (sin campo) o una de las secciones propias de Hoy
(`hoySeccionesPropias`, no las automáticas). Se guarda en `hoySeccion` de la
rutina; quitar "Añadir a Hoy" lo borra.

- Como `hoyDia`, es una **instantánea**: la copia (automática o "Crear
  ocurrencia") nace con `hoySeccion`, y cambiarlo en la rutina solo afecta a
  las siguientes.
- **Salvo** la copia que nace sin `hoySeccion` (la creó un dispositivo o una
  pestaña abierta con una versión anterior, que no la copiaba; pasó el
  30/11/2026): esa toma **en vivo** la de su rutina mientras siga con
  "Añadir a Hoy" (`hoySeccionDeTarea`, con `plannedOf`). Por eso cambiar la
  sección o el "Añadir a Hoy" de la rutina, o que lleguen rutinas de la nube,
  repinta Hoy.
- En Hoy, la copia con sección se pinta en esa sección y no en "Durante el
  día" (`hoySeccionDeTarea`; `hoyPinnedEntries` la deja fuera), con la fila
  de "Durante el día", y cuenta en su progreso (las pospuestas, no). Si la
  sección se borra, vuelve a "Durante el día".

### Orden de las rutinas dentro de una sección de Hoy

Los ítems propios de la sección y las rutinas (y las de App tareas / App
lactancia) que van a ella se pintan en **una sola lista**
(`ul.hoy-items-list`, cada fila con `hoy-mix-item`), en el orden que da
`hoySeccionMezcla(sec, secItems, secRutinas)`:

- **Fuera del modo edición**, las rutinas llevan el asa ⠿ (`day-handle`,
  como en "Durante el día") y se arrastran (`enableReorder` con `onCommit`):
  entre sí y **entre medias de los ítems propios**, que aquí no tienen asa y
  no se mueven. Al soltar se guarda en la sección **`orden`**: las claves de
  la lista en su orden (`hoyOrdenClave`: el id de la tarea o, en las de otras
  apps, su clave de `hoyFijadas`, porque el id de App tareas es su posición).
  Va con `hoySections` (nodo de Hoy), y una sección con `orden` ya no cuenta
  como "Hoy vacío" (`hoyIsEmpty`).
- Los **ítems propios** siguen siempre su orden de `hoy` (el del modo
  edición). De `orden` solo se saca, para cada rutina, **detrás de qué ítem
  propio** quedó (el último propio que siga en la sección antes de ella), así
  que reordenar los propios en modo edición se lleva con ellos las rutinas
  que tienen detrás. Una rutina nueva (sin sitio en `orden`) va arriba del
  todo.
- **En modo edición** las rutinas se ven en su sitio, sin asa: allí solo se
  arrastran los propios (`enableHoyItemsDrag`).

### Sección de Hoy de una tarea (moverla desde su panel)

El mismo campo **Sección de Hoy** (`detail-hoysec`) sale en el panel de
**cualquier tarea que esté en Hoy por "Añadir a Hoy"**: la copia de una
rutina, una fijada a mano y las de App tareas y App lactancia que su app
manda a Hoy (o que se fijaron aquí; no las de "Antes de la próxima
extracción", que ya tienen su sección). Lo pinta `renderDetailHoySecTarea`,
colgado de `renderDetailPostpone` (sale y se va con "Posponer a mañana",
`taskEnDuranteElDia`). Cambiarlo mueve la tarea de sección en Hoy al momento.

- **Las nuestras**: en la tarea, `hoySeccion`. Elegir "Durante el día" en una
  copia cuya rutina tiene sección guarda `hoySeccion: "auto-dia"`
  (`HOY_AUTO_ID`), para que no la recoja en vivo la de su rutina; si no, se
  borra el campo. Quitar "Añadir a Hoy" a la tarea lo borra también.
- **Las de otras apps**: no admiten campos nuestros, así que va en su
  registro de `hoyFijadas`, como el posponer: campo **`s`**
  (`setFijadaSeccion`, `fijadaSeccionOf`, `fijadaSeccionAt`;
  `fijadaConCampos` lo conserva). Quitarle el fijado borra el registro, y
  con él la sección.
- `hoySeccionDeTarea` resuelve las dos; una sección borrada cae en
  "Durante el día".

### Quitar de Hoy una tarea que va sola

El interruptor **"Añadir a Hoy"** del panel se ofrece también en las tareas
que van a Hoy solas, y apagarlo las saca de Hoy: siguen en **Rutinas**, que
las enseña estén o no en Hoy.

- **Copia de una rutina**: antes se ocultaba si la rutina lo llevaba puesto;
  ahora sale siempre. Apagarlo borra su `hoyDia` (y su `hoySeccion`): solo
  esa copia; la siguiente vuelve a nacer en Hoy.
- **App tareas / App lactancia** que su app manda a Hoy (`externAutoHoyApp` =
  `lactAutoHoy || atAutoHoy`): apagarlo apunta `x` en su registro de
  `hoyFijadas` (`setFijadaQuitada`, `fijadaQuitadaOf`; quita antes el fijado
  y lo demás del registro), y **`externAutoHoy` ya no la da por buena**: lo
  usan `hoyPinnedTasks`, `isEnHoy` y `taskEnDuranteElDia`. Encenderlo quita
  la `x`. Es por ocurrencia (la clave de App tareas lleva la fecha), así que
  la siguiente vuelve a Hoy. Lo que su app dice sin mirar la `x` es
  `externAutoHoyApp`.

Sus repeticiones lo muestran en **solo lectura**, debajo de "Repetir" y encima
de "Nota". **No se copia en la tarea:** se lee en vivo de la rutina
(`plannedOf`), así que corregirlo arregla también las repeticiones que ya
existan, y sin instrucciones no se enseña ni la etiqueta.

Código (`app.js`): `sanitizeInstr`, `instrVacio`,
`renderDetailInstr(mode, html, task)` (`"edit"` en la rutina, `"read"` en su
copia, `"none"` en el resto, que lo llaman las cuatro funciones `open*` del
panel), `guardarInstr` (input, blur y `closeDetail`; no reescribe el editor, que
movería el cursor), `pintarInstrChecks` + `marcarInstrCheck` (las casillas de la
copia), `safeHref` + `ponerInstrEnlace` + `abrirEnlacesFuera` (los enlaces),
`repararListas` (saca de un `<ul>`/`<ol>` lo que no sea un `<li>`: el editor
deja ahí colgando las líneas de después de la lista, y heredaban su sangría) e
`instrClosest` (lo más cercano al cursor que encaje con un selector, para los
botones de la barra). El formato se aplica con `execCommand` y `styleWithCSS`
apagado, para que salgan etiquetas y no `style` (que el colador se llevaría).
Los dos modos maquetan igual a propósito —la casilla de la copia va en línea,
donde el editor pinta su ☐—, para que no vuelvan a divergir. UI:
`detail-instr-wrap` / `detail-instr-read-wrap` en `index.html`.

### Notas de una tarea de App tareas

El panel de una tarea de App tareas (`openAtDetail`) enseña sus **Notas** en
solo lectura, en el mismo hueco que las instrucciones de una repetición
(`detail-instr-read-wrap`, `renderDetailInstr("notas", …)`) y con la misma
etiqueta, "Instrucciones". Sin notas no se enseña ni la etiqueta.

- Las notas son la `description` (HTML de Quill 1) de la **plantilla** que creó
  la tarea (`detail-tasks`, por `seriesId`), leída en vivo como hace la propia
  App tareas. Una tarea suya creada a mano no tiene.
- `atNotas(task)` las traduce a nuestro formato: la lista de casillas de Quill
  (`ul[data-checked]`) pasa a `ul.instr-check`, y lo marcado sale de
  `checklistState` de la plantilla (un sí/no por paso, en orden). Luego entra
  por `sanitizeInstr` como cualquier instrucción (las menciones `@material` se
  quedan en texto).
- Las casillas se **marcan** desde aquí, y lo marcado es de la **ocurrencia en
  curso**. Se guarda donde lo guarda App tareas: en `checklistState` de la
  plantilla (`guardarAtChecks`, que solo escribe
  `detail-tasks/<clave>/checklistState`; la clave sale de `atDetailKeys`).
  App tareas lo vacía al crear la ocurrencia siguiente, así que esta nace con
  las casillas vacías, y las dos apps ven lo mismo. `marcarInstrCheck` lo
  distingue por `_atPlantilla`, la marca del objeto que devuelve `atNotas`.

### Agenda en columnas

(La Agenda es ahora la pestaña Agenda de 🗓️ Planificación: ver "Sección
Planificación". Lo que dicen estos apartados de ella sigue valiendo.)

En escritorio, la Agenda es una **tabla**: una columna por día, de lunes a
domingo (`#agenda-sections`, rejilla de 7 de al menos 176px), a todo el ancho
(`is-wide`); si no caben, se desplaza en horizontal, y al entrar deja la de hoy
a la vista (`agendaIrAHoy`). De alto, como poco, lo que queda de pantalla
bajo la cabecera y las pestañas (`#plan-agenda`). La de hoy, en el morado claro de acento. Las cards
son las de siempre, más compactas, solo por CSS (`.agenda-tabla`, que usa
también el Sistema de diseño); el asa ⠿ va encima, en la
esquina, y con ratón solo sale al pasar por la card. Se reordena dentro de cada
día, no entre días. En **móvil**, un día debajo de otro, como antes,
y cada día **se pliega** tocando su título (con un ▼ delante,
`agenda-chevron`, `is-plegado`; en escritorio ni sale ni hace nada). Los
plegados valen para la semana en curso: se guardan con su lunes, solo en
este dispositivo (localStorage `recordatorios-agenda-plegados`, `{lunes,
dias}`; `agendaPlegados`, `toggleAgendaPlegado`), y con la semana nueva
(de domingo a lunes) todos vuelven a salir desplegados.

**Esta semana / Próxima semana**: encima de la tabla, centrado, un
paginador ‹ / › (`agenda-semana`, `pintarAgendaSemana`, con la pinta del
de la semana del Listado) con "Esta semana" o "Próxima semana" y debajo
"S51 · 14 – 20 dic 2026". Solo esas dos: ‹ se apaga en esta y › en la
próxima. Vive en memoria (`agendaSemana`, 0 / 1; `agendaLunes()`) y vuelve
a esta cada vez que se entra en Planificación o en la pestaña Agenda. En
la próxima no hay columna de hoy (se empieza por el lunes) y no salen los
apuntes viejos de la Agenda (van por día de la semana, sin fecha: solo en
la de ahora, `enSemanaActual`). Todo lo demás (tareas "En fecha", rutinas,
sus previstas, App tareas y lactancia, eventos de iOS, "Nueva tarea" y
"Asignar tarea") va por la fecha de cada columna. El plegado de móvil va
con el lunes de la semana que se ve. **Orden a mano**: el de la semana en
curso sigue en `dayOrder[dow]` (común con Hoy); el de la próxima va en
`dayOrder[<iso>]`, para no pisar el mismo día de esta, y cuando esa semana
llega manda hasta que se vuelva a ordenar el día (`dayOrderDe`,
`setDayOrder(dow, ids, from, iso)`, que borra los de fechas ya pasadas).

### Secciones de un día de la Agenda

Cada día (por su **fecha**, no por el día de la semana) puede llevar
secciones propias para agrupar sus **tareas** (las rutinas no: van en su
modal). Las que no están en ninguna van arriba, sin cabecera
(`agenda-sec-list is-sin`); debajo, cada sección (`agenda-sec`) con su
cabecera: nombre, número de tareas, ✎ (renombrar en la propia cabecera:
Enter o salir guardan, Escape descarta) y 🗑 (con confirmación si tiene
tareas, que pasan arriba); con ratón, ✎ y 🗑 solo al pasar. Vacía, "Arrastra
aquí una tarea", que hace de sitio donde soltar. Se crean con **"Nueva
sección"**, el tercer botón del pie (no en los días pasados), y nacen con el
nombre a la vista para escribirlo.

- **Arrastrar** (`enableAgendaDiaDrag`, por el asa ⠿; sustituye en la
  columna al `enableReorder` de `renderDayList`, que sigue en el modal de
  rutinas): reordena y cambia de sección, dentro del mismo día. Destino como
  en las secciones de Hoy (la primera lista cuyo bloque acaba por debajo del
  puntero). Mientras se arrastra, el hueco de arriba vacío se ve, para sacar
  ahí una tarea, y no se repinta (`agendaArrastrando`; tampoco mientras se
  escribe un nombre, `agendaRenombrando`): se repinta al soltar. Al soltar
  se guardan la sección de cada tarea y el orden del día (`dayOrder`, por
  `setDayOrder`, como siempre).
- **Reordenar las secciones**: por el asa ⠿ delante del nombre
  (`agenda-sec-asa`; con ratón, solo al pasar por la cabecera), en el mismo
  `enableAgendaDiaDrag` (`dragSec`). Va delante de la primera cuyo centro
  queda por debajo del puntero; las tareas sin sección siguen siempre
  arriba. Se mueve con su contenido, levantada (`is-arrastrando`), y al
  soltar se guarda el orden de `secs`.
- **Desde el panel de la tarea**: debajo de Fecha, el campo **Sección en
  la Agenda** (`detail-agendasec-wrap`, `renderDetailAgendaSec`), solo si
  la tarea está "En fecha" un día que tiene secciones (no en copias de
  rutinas ni en las de otras apps; `agendaSecDiaDe`). "Sin sección" y las
  del día, en su orden; cambiarlo la mueve al momento. Se repinta al
  cambiar la fecha y con cada `renderAgenda` (secciones nuevas, renombradas
  o que llegan de la nube).
- Datos: `agendaSecciones` (`{<iso>: {secs: [{id, name}], de: {<id de
  tarea>: <id de sección>}}}`), `recordatorios/agendaSecciones` + IndexedDB,
  con su listener; no va en la copia. Al soltar, `de` se rehace con las
  tareas del día (una que se cambió de fecha pierde la de su día anterior).
  Se podan los días de hace más de 60 y los que se quedan sin secciones
  (`saveAgendaSecciones`). Código: `agendaSecsDe`, `agendaSecDeTarea`,
  `addAgendaSeccion`, `empezarRenombrarAgendaSec`, `borrarAgendaSeccion`,
  `pintarAgendaDiaTareas`.

### Eventos del calendario de iOS (iCloud)

Una web no puede leer el calendario del iPhone, así que un **atajo de iOS** (lo
monta la usuaria; automatización diaria) lee los eventos y los deja en
`recordatorios/calendarioIOS`: `{actualizado, eventos}`, con `eventos` en un
texto, una línea por evento: `inicio;fin;todo el día;calendario;título` (fechas
`yyyy-MM-ddTHH:mm`; el título, el último, porque puede llevar ";"). El atajo
entra con un usuario de Firebase propio (REST: `signInWithPassword` y `PUT` con
`?auth=`). La app **solo lee** (listener + IndexedDB `calendarioIOS`; no va en
la copia). En cada día de la Agenda, delante de las tareas, salen sus eventos
(`agenda-eventos`), de solo lectura: todo el día primero y luego por hora; uno
de varios días, en todos. Bajo el título, cuándo se actualizaron
(`agenda-calendario`). Código: `calIOSLeer`, `calIOSDe`, `calIOSHora`,
`calIOSListaEl`.

### "Nueva tarea": crear una en un día con el formulario completo

Encima de "Asignar tarea" (tampoco en los días ya pasados), **"Nueva tarea"**
abre el modal del ＋ (`openFabEnDia(iso)`): primero el tipo, sin Inbox ni
Rutina, que no llevan fecha, y luego el formulario completo con Fecha "En
fecha" y ese día puestos (se pueden cambiar). `fabDia` guarda el día.

Los dos botones van al **pie de la columna** (`agenda-pie`), a la misma altura
en todos los días. Había además un campo "Añadir…" que creaba apuntes solo de
la Agenda, sin lista (`agenda`); se quitó (`addAgenda`). Los que ya existían se
siguen viendo, completando y editando.

### "Asignar tarea": traer una tarea de las listas a un día

Al final de cada día (no en los ya pasados), **"Asignar tarea"**
(`agenda-asignar-btn`) abre un modal (`agenda-asignar-overlay`,
`openAgendaAsignar(dow, iso)`) con las pendientes de las seis listas
(`COMP_LISTAS`, agrupadas, con su proyecto y la fecha que ya tengan) y un
buscador por título. Tocar una le pone **"En fecha"** ese día (`dateMode:
"on"`, `asignarADia`; lo mismo que en su panel) y el modal sigue abierto para
asignar más. Por eso, como cualquier "En fecha", hasta ese día está en "En
espera" y no en su lista. Si tenía un plazo o un "A partir de", pregunta antes
de cambiarlo. No se ofrecen (`agendaAsignable`) las que ya están en ese día,
las apartadas a mano, las retenidas por su proyecto ni las copias de rutinas.

### "Ver rutinas": las rutinas, en un modal

En la columna de cada día van solo las **tareas**. Sus rutinas (copias,
previstas y las de App lactancia y App tareas; todo lo de los tres apartados
siguientes) se ven en un modal (`agenda-rutinas-overlay`,
`openAgendaRutinas(dow, iso)`) que abre el botón **"Ver rutinas"**
(`agenda-rutinas-btn`), al principio de la lista de cada día, con
"hechas/total"; sin rutinas, en su lugar va el texto "No hay rutinas", que
ocupa lo mismo. También en móvil. Las filas son las de
siempre: se completan, se abren (el panel sale encima: el modal va a z-index
95) y se reordenan. El reparto lo hace `agendaDia`. El orden del día
(`dayOrder`) sigue siendo uno, común a las dos listas y a Hoy: arrastrar en una
solo recoloca las suyas (`mezclarDayOrder`). Se repinta con `renderAgenda`.

### Rutinas en la Agenda (semana del calendario)

Cada día de la pestaña **Agenda** incluye, en su modal, las rutinas que
tocan **ese día de la semana en curso**, para poder ver la semana entera por
delante (en Rutinas solo salen la de hoy y las pendientes de días anteriores).

- Si la copia de la rutina **ya existe** (la materialización la crea el día que
  toca), se pinta la **tarea real**: se completa, se abre y se reordena como
  cualquier otra entrada del día. Se muestra aunque esté completada: ese día se
  hizo. Va por `occurrenceDate`, así que una copia pendiente de una semana
  anterior no aparece en la semana de ahora.
- Si **aún no existe** (los días que no han llegado), se pinta una
  **previsualización** (`is-previa`): sin casilla, en borde punteado y apagada,
  y al tocarla se abre la **rutina**, no una tarea. No entra en `dayOrder` (su
  id, `rutina:<id>:<iso>`, no es el de ninguna tarea), así que se pinta al final
  del día y fuera del arrastre.
- Una ocurrencia ya despejada no deja fantasma: si la copia se **eliminó**,
  `lastClearedAt` la tapa (`plannedOccurrenceCleared`). Si se **completó**, se
  ve la copia.
- Esto es **solo de la Agenda**: "Durante el día" (Hoy) no cambia. Por eso las
  copias entran por el `extra` de `dayEntries` desde `renderAgenda`, y no dentro
  de `dayEntries`, que es común a las dos pestañas.

Código: `plannedIsRecurrent`, `plannedOccursOn` (compara con la primera
ocurrencia en o después de esa fecha), `plannedOccurrenceCleared`,
`plannedCopyFor`, `agendaRutinasFor`, `agendaRutinaPreviaEl` y la opción
`onOpen` de `createTaskItem`. `renderPlanned()` repinta la Agenda, porque
cualquier cambio en las rutinas la afecta.

### Tareas de App lactancia y App tareas en la Agenda

La Agenda también reparte por días las tareas de esas dos apps, con el día que
cada una lleva encima (`agendaExternasFor`, en el `extra` de `dayEntries` como
las copias de rutinas):

- **App tareas** (raíz `tasks`, solo Cristina): `addedDate`, la fecha con la que
  nace la tarea (la pone su propia repetición o el día en que se creó a mano).
- **App lactancia** (`tareas-mama`): `desde` si la tarea está diferida a un día
  futuro ("Bañar a Sofía" nace para dos días después de recoger el baño) y, si
  no lo tiene, `fecha`, que llevan las copias diarias de su plantilla
  (`lactDiaDe`).

Notas:
- Lo que no tiene ninguna de esas fechas —una tarea suelta de lactancia— no
  pertenece a ningún día y no sale en la Agenda: sigue en Cuanto antes/Rutinas.
- De **App lactancia** no se previsualiza nada: sus tareas no repiten por día de
  la semana, nacen de lo que se va registrando. De **App tareas** sí, ver abajo.
- Salen completadas incluidas, como el resto de la Agenda, y llevan su
  procedencia en el byline (`ORIGEN.lactancia` / `ORIGEN.appTareas`), que en
  Cuanto antes se omite porque allí basta el color.
- Su 2ª línea propia se oculta cuando es justo la fecha que las coloca en ese
  día; se conserva en las del baño ("Hace N días") mediante `keepByline`, que
  `dayEntryEl` traduce a `hideDate`.
- `renderRutinas()` repinta la Agenda, porque esos datos la alimentan.

### "Añadir a Hoy" de App lactancia y App tareas

Sus tareas van solas a "Durante el día" (Hoy) cuando su app lo dice, como
la copia de una rutina nuestra con `addToHoy`; además se pueden fijar a mano
desde el panel (`hoyFijadas`). Donde lo manda su app, el interruptor del
panel se oculta: se decide allí.

- **Lactancia** (`lactAutoHoy`): el flag `hoy` de la tarea o el de su
  plantilla de "Durante el día", casado por texto.
- **App tareas** (`atAutoHoy`): `addToHoy` de su **plantilla**
  (`detail-tasks`), buscada en vivo por el `seriesId` de la tarea
  (`_at.seriesId`): App tareas no lo copia a la tarea. Las escritas a mano
  allí, sin plantilla, no lo tienen.
- `externAutoHoy` junta las dos; lo usan `isEnHoy`, `taskEnDuranteElDia` y
  `hoyPinnedTasks`.
- Completada desde App tareas, una de estas no tiene registro en
  `hoyFijadas`: `reconcileFijadasDone` le crea uno de solo estado (`a`) con
  la fecha de hoy, **solo si su `addedDate` es hoy** (de las de días
  anteriores no se sabe cuándo se completaron). El listener de
  `AT_DETAIL_ROOT` repinta Hoy, para que cambiar el toggle allí se note aquí.

### Categoría "Sofía" de App tareas (en rosa)

Las tareas de App tareas cuya **plantilla** (`detail-tasks`, por
`seriesId`, leída en vivo como `atAutoHoy`) tiene la categoría **Sofía**
(`category: "sofia"`, `AT_CAT_MATERNIDAD`) se pintan como las de App
lactancia: fondo en el rosa de Maternidad (`is-at-mama`, sobre `is-at`) y la
procedencia "App tareas" del byline en ese rosa (`cat-maternidad`). Vale en
todas partes donde salen (Rutinas, Hoy, Agenda, sus previstas y "Rutinas de
mañana"). Las escritas a mano allí, sin plantilla, siguen en amarillo.
Código: `atEsMaternidad(task)`, `atPlantillaEsMaternidad(plantilla)`. En el
Sistema de diseño, el toggle "Categoría Sofía" de App tareas, Prevista en la
Agenda y Rutinas de mañana.

### Previsión de App tareas en la Agenda

Los días de la Agenda **que aún no han llegado** anuncian también lo que App
tareas creará, a partir de sus plantillas (`detail-tasks`).

`atOccursOn(t, iso)` es una **réplica de las reglas de repetición de App
tareas**. Vive en la otra app: si allí se tocan, hay que repasarla. Cubre sus
seis frecuencias (`AT_REPEATS`), y su `date` es la **fecha de inicio**:
- `daily`: todos los días desde el inicio.
- `weekly`: por `weekday` ('0'=Domingo … '6'=Sábado).
- `monthly`: mismo día del mes que el inicio (que es obligatorio; sin él no
  repite). App tareas **no recorta** el día al máximo del mes, así que una del
  31 no tiene ocurrencia en los meses de 30, y aquí tampoco.
- `quarterly`: mismo día del mes y meses desde el inicio múltiplos de 3.
- `yearly`: mismo día y mes que el inicio.
- `biannually`: mismo día y mes, y años desde el inicio pares.

Fuera quedan, a propósito:
- Las que **alternan** (`alternaTareas`): dependen del historial de App tareas
  (a cuál le tocó la vez anterior), que no tenemos.
- Su regla de "no acumular" (si queda una pendiente de esa serie, no crea la
  siguiente): es un guardarraíl del momento de crear, no del calendario, y hoy
  no dice si mañana estará pendiente.

`agendaAtPreviasFor(iso)` añade encima:
- **Solo a futuro** (`iso > todayISO()`): hoy y los días pasados enseñan lo que
  existe de verdad, para que una tarea que se creó y se borró en App tareas no
  vuelva aquí como si estuviera por venir.
- **Sin duplicar**: si App tareas ya creó la tarea de ese día, su plantilla no se
  anuncia. La marca fiable es `seriesId` (el id de la plantilla, que App tareas
  guarda en la tarea); el texto vale de apoyo para las creadas antes de que lo
  guardara.

Se pintan con `agendaPreviaEl` (común con las rutinas previstas) más `is-at`
(su amarillo) e `is-external`: no se abren, se editan en App tareas. El listener
de `AT_DETAIL_ROOT` repinta la Agenda.

### Tareas de App tareas creadas desde aquí

App tareas crea sus tareas repetidas solo al abrirse (`syncRecurringTasks`,
en su `app.js`). Para no tener que abrirla primero, **Recordatorios las crea
también** (`maybeGenerarAppTareas`): es una **réplica exacta** de esa función,
así que si allí se tocan las reglas, hay que repasarla aquí.

- Mismo registro, `daily-log` (`{id de plantilla: fecha de su última
  ocurrencia}`), que miran las dos apps: abra una u otra primero, cada
  ocurrencia nace una sola vez. Aquí se reclaman en una **transacción** de
  `daily-log` y luego se añaden al final de `tasks` en otra, que vuelve a
  comprobar que no estén (App tareas las ordena al pintar).
- Mismas reglas, también las suyas: "hoy" es la fecha **UTC** (`atHoyUTC`,
  su `todayStr`) y el día de la semana, el local; sin repetición o "never"
  cuenta como diaria; la semanal recupera la última ocurrencia; no acumula
  si hay una pendiente de la serie; las que alternan (`atTocaAlterna`),
  "Persistir completado" (`atSubtareasIniciales`) y las casillas de las
  Notas de la plantilla, que se vacían. De **todos los dueños** (Cristina y
  Fernando), como allí. La tarea lleva los campos de su `saveTasks`.
- Corre cuando han llegado `tasks`, `detail-tasks` y `daily-log`, al volver
  a la app y cada minuto (reloj de `startApp`); una vez generado el día, no
  hace nada hasta el siguiente (`atGenDia`).

`atWeeklyForDow(dow)` se queda para la **Previsión semanal**, que es una semana
tipo sin fechas y por eso no puede usar `atOccursOn`. Ahí las que alternan sí
se siguen viendo: esa vista no ha cambiado.

### Cambio de día con la app abierta

El reloj de `startApp` (cada minuto) ya no solo resetea "Hoy": cuando cambia la
fecha vuelve a materializar las rutinas (para que las del día nazcan sin
recargar) y repinta listas, Hoy y Agenda. Así, al cruzar de domingo a lunes, la
Agenda pasa sola a la semana nueva: se van las ocurrencias de la semana anterior
y entran las de esta. La materialización solo se repite si ya corrió una vez con
los datos de la nube delante (`materializationDone`, ahora de ámbito módulo).

### Previsión semanal
Tab "Previsión semanal" en Planificadas (junto a "Lista"): una semana tipo, de
lunes a domingo, sin fechas. Solo muestra las planificadas "Semanalmente",
agrupadas por su `repeatDay`, más las plantillas de **App tareas** con
Repetición "Semanalmente" (raíz Firebase `detail-tasks`, `repeat: "weekly"`,
`weekday` '0'=Dom…'6'=Sáb; solo owner Cristina y `enabled !== false`). Las de
App tareas llevan el byline "App tareas" y no se abren. Solo lectura. Código:
`applyPlannedTab`, `renderPlannedWeek`, listener de `AT_DETAIL_ROOT` en
`startFirebaseSync` (`atDetailRaw`).

### Almacenamiento
- Tareas: ruta Firebase `recordatorios/tasks` + IndexedDB (`tasks`).
- Planificadas: ruta Firebase `recordatorios/planned` + IndexedDB (`planned`).

## Estados de un proyecto

En orden (`PROYECTO_ESTADOS`, que es también el de los bloques de las vistas
"Por estado" y el del campo Estado): **En curso** (`encurso`), **Empezado**
(`curso`), **Sin empezar** (`sinempezar`) y Completado. En las vistas "Por estado", entre Sin empezar y
Completados va además el bloque "En espera", que no es un estado (ver
"Proyectos En espera"). Ninguno tiene pestaña propia
(`tab: false`); los En curso y los Empezados se ven, juntos, en la pestaña
Empezados (`proyectoEnEstadoTab`), cuyo byline dice cuál es cada uno. Los En
curso salen además en la pestaña **En curso**, con la cola (ver 'Pestaña "En
curso" y la cola').

- **En curso** (`encurso`, dic 2026): como Empezado a todos los efectos
  (`proyectoEnMarcha`: sus tareas salen en las listas y cuenta en el número
  del rail); dice en cuáles se está ahora. Antes, "En curso" era un Empezado y
  **destacado**, solo en el post-it y en las Tareas de un objetivo; ahora
  depende solo del estado, y la ★ solo destaca. **Migración de una sola
  vez** (`maybeMigrarEstadoEnCurso`, marca
  `recordatorios/migraciones/estadoEnCurso`): los Empezados con ★ pasaron a En
  curso (conservan la ★), y las pestañas personalizadas que filtraban por
  Empezado pasaron a pedir los dos. Una vez hecha en todos los dispositivos,
  se puede retirar.

- **Abandonado** y **Aparcado** se quitaron. `migrarProyectos` pasa a
  Completado cualquier proyecto que aún tenga uno de los dos (al arrancar, con
  cada llegada de la nube y al importar una copia): sin eso, un estado que ya
  no existe contaría como Empezado. No se puede dejar "sin estado": sin
  `status`, un proyecto es Empezado.

- "Empezado" se llamó antes **"En curso"** (no confundir con el de ahora,
  `encurso`). Solo cambió el nombre: el id sigue siendo `curso`, que es también el de por defecto (un proyecto sin `status`
  cuenta como empezado), así que los datos no se tocaron. Donde el
  código o lo más viejo de este documento hablan de `curso`, es Empezado.
- **Fecha de completado**: el proyecto guarda `completedAt` (ISO, como las
  tareas) al pasar a Completado, y la pierde al salir de él. Todo cambio de
  estado va por `setProyectoEstado` (ajustes, arrastre entre bloques "Por
  estado" y el modal Nuevo proyecto). Donde un byline enseña el estado (el del
  índice y el de la página del proyecto), sale `proyectoEstadoTexto`:
  "Completado hoy/ayer" o "Completado el 2 oct 2026" (`labelCompletada` con
  la palabra cambiada). Los que se completaron antes, o que pasó a Completado
  `migrarProyectos`, no tienen fecha y dicen solo "Completado".
- "Sin empezar" es nuevo. Como Completado, no está en marcha: sus tareas
  no salen en las listas (`isTaskProyectoParado`).
- Por eso, al elegir en el campo **Proyecto** del panel uno que no está
  En curso ni Empezado (o que está En espera), sale un aviso: la tarea deja de verse en
  su lista y está en la pestaña Tareas del proyecto. No en el Inbox ni en las
  sin tipo, que se siguen viendo donde estaban.
  El aviso es un modal (`proyecto-parado-overlay`, `avisarSiProyectoParado`),
  también al crear la tarea desde el ＋ o la Agenda, con dos botones: **Marcar
  como empezado** (pone Empezado y, si estaba apartado, le quita la espera; si
  solo estaba apartado dice "Quitar de En espera") y **Dejar sin empezar** (o
  "en espera" / "completado"), que no cambia nada, como un toque fuera o Escape.

### Aviso al completar la última tarea

Al completar una tarea de un proyecto que no está Completado, si ya no le
queda ninguna por hacer (todas las demás completadas o descartadas: ni
bloqueadas, ni sin empezar, ni en proceso, ni en espera), sale un aviso
(`ultima-tarea-overlay`): "Esta es la última tarea pendiente de completar en
<proyecto>. ¿Quieres marcar el proyecto como completado?". Tres botones:

- **Marcar como completado**: `setProyectoEstado(p, "completado")` y guarda.
- **Ir al proyecto**: cierra el panel de la tarea si estaba abierto y entra
  en el proyecto (`goToProyecto`).
- **Descartar** (también un toque fuera o Escape, que no cierra el panel de
  debajo): no hace nada.

Lo lanzan las tres vías de completar: la casilla (`toggleTask`, que usan
listas, Hoy, Agenda y la casilla del panel), el campo Estado del panel y el
arrastre a "Completadas" del board. Código: `avisarSiUltimaTarea(task)`,
`cerrarUltimaTarea`.

## Pestaña "En curso" y la cola (Proyectos)

La **primera** de la barra de Proyectos, encima de Empezados (eje e id
`"encurso"` en `proyectosSel`, `proyectosEnPestanaEnCurso`). La de entrada
sigue siendo Empezados. Dos secciones, siempre las dos (vacía, su aviso), que
se pliegan (`"cola:encurso"` / `"cola:cola"`):

- **Proyectos en curso**: los de estado En curso (`encurso`), en el orden de
  `proyectos`; se reordenan arrastrando (solo entre ellos).
- **En la cola**: los marcados con "Añadir a la cola", en su propio orden, que
  se cambia **arrastrando**. No se arrastra de una sección a otra. Su
  cabecera lleva un **+**: abre "Nuevo proyecto" con "Añadir a la cola" ya
  marcado (`openProyectoNew(tipo, cat, { cola: true })`) y con el tipo
  que se está viendo.

Su número cuenta las dos. Los apartados "En espera" no salen en ninguna (uno
de la cola conserva su puesto). Filas como las de Todos, pero el byline lleva
solo la categoría (u hoja) y, en la cola, el estado: ni el tipo (lo dicen las
pestañas de arriba) ni el progreso "✅ N/M". A la izquierda, solo en esta
pestaña, el **avatar** de Planificación > Listado (`avatarCardEl("proyecto",
category)`: el portapapeles sobre el color de su categoría; sin ella, gris).

- **Pestañas de tipo**: arriba, una fila (`proyectos-vista`, la misma de los
  plazos de Empezados): **Todos** (la primera, `EN_CURSO_TODOS`: todos los
  tipos, y el byline lleva el tipo detrás de la categoría), **Quiero** (la
  de entrada), Tengo, Necesito y Otros, en las dos secciones (Todos se
  quitó un tiempo y volvió; también se probó detrás de un embudo). "Sin tipo" solo sale si
  algún proyecto de la pestaña no tiene (`enCursoTipos`). El número de la
  pestaña En curso cuenta todos los tipos. La elección vive en memoria
  (`enCursoTipo`). Arrastrar solo recoloca los que se ven, en los puestos que
  ya ocupaban. Crear un proyecto de otro tipo pasa al suyo (en Todos, no:
  ahí sale; y el + de "En la cola" no le pone tipo).
- **Marcar**: el **⏭️** de la fila (`cola-btn`, detrás del 🤔; en todo el
  índice y en la Lista de un objetivo; sin estar en la cola, solo al pasar el
  ratón, y en móvil no sale) o el interruptor **Añadir a la cola** de los
  ajustes (`proyecto-detail-cola`). Uno nuevo va al final.
- **Ni los En curso ni los Completados** pueden estar en la cola
  (`proyectoPuedeCola`): no llevan ⏭️ ni interruptor, y pasar a uno de esos
  estados lo saca (`setProyectoEstado`).
- Datos: en el proyecto, `cola`, su puesto (1, 2, 3…; sin el campo, no está).
  Va aparte del orden de `proyectos`, así que ordenar la cola no cambia el
  resto de pestañas. Código: `proyectosCola`, `setProyectoCola`,
  `ordenarCola` (desde `commitOrder`, eje `"cola"`), `toggleProyectoCola`.
- Es independiente de la ★ y no cambia en qué listas salen sus tareas.

## Cards de Proyectos

En **todas** las pestañas de Proyectos (también las cards de los objetivos y
la lista de un objetivo), las filas van **sin sombra**, con un **borde suave**
(#A1A0A0 al 20 %) y, con ratón, al pasar por encima **suben 2px** y toman una
sombra ligera (sin movimiento con `prefers-reduced-motion`). Mientras se
arrastra un proyecto, este conserva su sombra y las de debajo no reaccionan.
Era el estilo de Empezados y Todos (la clase `is-cards-suaves`, retirada): las
reglas cuelgan ahora de `#proyectos-index .proyecto-item` / `.objetivo-item`.

**Las cards de tareas llevan el mismo estilo** en toda la app (listas, Inbox,
En espera, Rutinas, Agenda, Hoy, Tiempo libre, Búsqueda, tablero y Listado de
un proyecto, Tareas de un objetivo): `.task-item` y las propias de Hoy,
`.hoy-view-item`, junto a `.task-item` en `styles.css`. Las previstas de la
Agenda (`is-previa`) conservan su borde punteado, y las de App tareas
(`is-external`), que no se abren, no suben. Las filas de **Planificadas**
(`.planned-item`) no cambian: borde y sombra de antes.

## Pestañas personalizadas (Proyectos)

Como las de Tareas, pero de proyectos: al final de la barra lateral de
Proyectos, tras un divisor, las que se crea la usuaria y **"+ Nueva
pestaña"**; en móvil, lo mismo al final de la fila de pestañas del índice.

- Cada una: `{id, name, filtro?, agrupar?}` en `proyectosPersonales`
  (`recordatorios/proyectosPersonales` + IndexedDB, con tumbas al borrar; no
  va en la copia de seguridad). En `filtro` solo se guarda lo que filtra.
- Es **una pestaña más del índice**: `proyectosSel` en el eje `"personal"`
  con su id (el grupo lo añade `proyectosGrupos`). Se pinta como "Todos"
  (`proyectosComoTodos`): mismas filas, bloques, completados aparte y
  "Agrupar por:", que aquí **se guarda en la pestaña** (`agrupar`, por
  defecto categoría). Los bloques vacíos no salen, salvo al arrastrar.
  Reordenar solo recoloca los suyos (como la Lista de un objetivo).
- **Filtros** (se suman; `proPersonalFiltroDe`, `proPersonalProyectos`):
  Categoría (una padre incluye sus subcategorías; también "Sin categoría",
  `"_sin"`), Tipo, Estado y Plazo (varios a la vez; ninguno = todos),
  Objetivo (Cualquiera / Contiene / No contiene / Sin / Con, con las reglas
  de las tareas), Planificación esta semana (`proyectoPlanEstaSemana`),
  Destacado, Desorden, **En espera** (Ocultarlos, por defecto / Incluirlos /
  Solo en espera) y El título contiene. Una categoría u objetivo que ya no
  existe se cae del filtro.
- Con el Estado solo en Completado, los completados no se apartan al final:
  son la lista (`proPersonalSoloCompletados`).
- Su **número** (también a 0) no cuenta los completados, salvo en ese caso.
- Un apartado lleva "🕑 En espera" en el byline (no agrupando por estado) y
  su motivo en una línea propia, como en la pestaña "En espera".
- **Modal** (`pro-personal-overlay`, `openProPersonal(id | null)`): sobre un
  borrador; se edita con el ⚙️ de la cabecera (`pro-personal-edit-btn`), y al
  editar lleva "🗑 Eliminar pestaña" (se pasa a Empezados).
- "Nuevo proyecto" desde una viene con lo que su filtro fija a un solo valor
  (tipo, categoría, plazo y desorden; `proPersonalPrefill`); el estado sigue
  naciendo en "Sin empezar". Si el filtro lo deja fuera, se pasa a Empezados
  o a la pestaña de su tipo.
- En el Sistema de diseño: grupo "Pestañas personalizadas" de Cards >
  Proyectos (`todosVariante(agrupar, false, true)`).

## Pestañas dentro de Proyectos y de Objetivos

Como las de un navegador, pero dentro de la sección, 📁 Proyectos o 🎯
Objetivos, **cada una con las suyas** (solo escritorio: en móvil,
`seccionConPestanas` devuelve "" y todo va como siempre).

- **Abrir un proyecto o un objetivo, desde donde sea** (una fila, un
  post-it, el byline, Planificación, Búsqueda, una tarea…), lo abre en
  **una pestaña nueva** de su sección (los proyectos de un objetivo, en
  Objetivos) o, si ya tiene una, **va a ella**. Lo hacen
  `openProyectoTasks` y `openObjetivoPagina` (`abrirEnProPestana(proyectoId,
  objetivoId, ajustar)`) y, cuando se llega por la URL o desde otra sección,
  `entrarEnProPestana` (en `activateView`).
- **Sin nada abierto no hay barra**: se navega por las listas. Al abrir el
  primero salen **dos**: la **de las listas** ("📁 Empezados", "🎯 Todos"…),
  que es siempre la primera, **sin ×**, y la de lo abierto. Con más
  abiertos, más pestañas. En la de las listas se navega por todas las
  listas de la sección.
- **Volver a una lista** desde la pestaña de un proyecto u objetivo
  ("‹ Proyectos", "‹ Objetivos", el icono del rail) lleva a la primera
  pestaña, sin cerrar la de ahora (`volverAProPestanaListas`; desde el
  rail, `entrarEnProPestana`). "‹ Objetivo" de un proyecto abierto desde un
  objetivo va a la pestaña de ese objetivo (o a una nueva).
- Barra `proyectos-pestanas` (`pro-pestanas`, común a las dos), fija arriba
  del todo, **por encima de la barra lateral** de la sección y del contenido
  (a la derecha del rail); `is-con-pestanas` en `#app-root` los baja sus
  44px. Cerrar la de delante pasa a la de su izquierda; al quedar solo la
  de las listas, la barra se va y se sigue en ella.
- Cada una guarda su vista (`view`: en Objetivos, Todos, En curso…), lista
  (`sel`), plazo, proyecto, objetivo, la página de dentro de cada uno, a qué
  objetivo vuelve el "‹" y el scroll. Los "Agrupar por:", los filtros y los
  plegados son comunes a todas.
- Al volver a la sección desde otra se vuelve a la pestaña como se dejó.
- Cambiar de pestaña (y abrir en una) no añade historial (`replaceState`).
  Se guardan en `sessionStorage` (`recordatorios-pestanas`): sobreviven a
  recargar, no a cerrar la ventana; ni se sincronizan ni van en la copia.
  Borrar un proyecto o un objetivo quita las suyas.
- Hubo un botón **"Abrir en una pestaña nueva"** (↗, `proPestanaBtn`,
  `proyecto-abrir`) en cada fila; se quitó, porque ahora todo se abre así.
- Código: `proPestanas` (por sección), `proPestanaEsCosa`,
  `apuntarProPestana` (lo que se ve → la pestaña; en cada
  `renderProyectosTabs`), `cargarProPestana` (al revés), `irAProPestana`,
  `abrirEnProPestana`, `volverAProPestanaListas`, `entrarEnProPestana`,
  `cerrarProPestana`, `pintarProPestanas`.

## Pestaña "Objetivos"

Era la primera pestaña de Proyectos; se quitó de allí (`proyectosGrupos` ya no
la lleva) y ahora es la pestaña **Todos** de la sección 🎯 Objetivos del rail
(ver "Sección Objetivos"). Por dentro sigue siendo el índice de Proyectos con
`proyectosSel` en el eje e id `"objetivos"`, así que todo lo de abajo vale.

- **Objetivos**: un texto, en `objetivos` (`{id, text, estado?, category?}`).
  Se crean con el + de la cabecera (nace En espera y sin categoría) o con el
  + de un bloque (nace con su estado o su categoría: `openObjetivoNew(estado,
  cat)`); tocar uno abre **su página** (ver abajo), y su ⚙️ (el de su fila, a
  la derecha del todo, que con ratón solo se ve al pasar
  por encima, como el de un proyecto: `proyecto-ajustes`; o el de su página)
  abre el modal (`objetivo-overlay`): texto, categoría, estado y Eliminar.
- **Categoría**: las **mismas de los proyectos** (`proyectoCategorias`), con
  los dos campos encadenados del modal Nuevo proyecto (`objetivo-cat` y
  `objetivo-subcat`, que solo sale si la categoría tiene subcategorías; los
  dos con el selector con color). Se guarda la **hoja** en `category`, como
  un proyecto (`fillObjCatFields`, `setObjetivoCategoria`; sin categoría, sin
  el campo).
- **Estado** (`OBJETIVO_ESTADOS`, en este orden): **En curso**, **En
  espera** (el de por defecto) y **Completado**. Campo Estado del modal
  (`objetivo-estado`). Se guarda en `estado` solo si no es el de por defecto:
  sin el campo, En espera (`objetivoEstado`, `setObjetivoEstado`), así que
  los que ya había son En espera sin migrar nada.
- **"Agrupar por:"** en la cabecera, a la izquierda del + (`objetivos-agrupar`,
  con la pinta del de Proyectos > Todos; solo en esta pestaña, lo enseña
  `renderObjetivos` y lo esconde `renderProyectosIndex`). Dos opciones, y la
  elección (`objetivosAgrupar`, por defecto Categoría) **se recuerda** entre
  cargas hasta que se cambie, solo en este dispositivo (IndexedDB,
  `IDB_KEY_OBJETIVOS_AGRUPAR`; no se sincroniza ni va en la copia), a
  diferencia de la de Proyectos > Todos, que vive en memoria. Los bloques los da `objetivosBloques`:
  - **Por categoría**: un bloque por categoría padre, en su orden, y "Sin
    categoría" al final; los de una subcategoría caen en el de la suya. La
    chip del bloque va en su color. Las vacías no salen. El byline de la fila
    lleva su subcategoría en su color o, si no tiene, su categoría (el
    estado se quitó), y cómo está en Planificación ("Terraza · En
    curso · Protagonista", "Hogar · Sin planificar"). Plegado:
    `"objcat:<id>"`.
  - **Por estado** (en Todos, **el de Planificación**: ver abajo; lo que
    sigue era el de antes, por el estado del objetivo): un bloque por estado, en ese orden y **siempre los tres**
    (vacío, "Sin objetivos todavía."), con chip neutra. El byline lleva la
    categoría (u hoja) en su color; sin categoría, no hay byline. Plegado:
    `"objestado:<id>"`; **Completado** va plegado por defecto: para él se
    apunta lo contrario, que se ha desplegado
    (`"objestado-abierto:completado"`).
  - Dentro de cada bloque, el orden de `objetivosEnOrden` (estado a estado),
    que es también el que siguen los selectores de filtro, "Todos → Por
    objetivo", el campo Objetivos de un proyecto… Cambiar el estado lleva el
    objetivo al final de su nuevo bloque. Los completados van en su bloque
    (no se apartan como los de Proyectos). No hay arrastre.
- **Destacados (retirados)**: hubo una ☆/★ en la fila que guardaba `starred:
  true` y le ponía el fondo de destacado. Se quitó; lo guardado se conserva
  pero nada lo lee.
- **Secciones (retiradas, con sus datos)**: antes se agrupaban por secciones
  propias, que se creaban, renombraban y borraban (`obj-seccion-overlay`,
  "+ Nueva sección", el ✎ de cada una y el campo Sección del modal). Se quitó
  todo eso; los datos se conservan: `objetivoSecciones` se sigue cargando,
  escuchando, guardando y entrando en la copia, y cada objetivo conserva su
  `seccion`. Nada los lee para pintar.
- Cada objetivo (salvo en Todos) lleva al final del byline **"📁 N/M"** (texto suelto,
  `proyecto-prog`): de los M proyectos asignados que aún existen, N están
  Completados. Sin proyectos, no sale. Antes era una chip "✅ N/M" a la
  derecha de la fila; se quitó.
- Datos: `recordatorios/objetivos` y `recordatorios/objetivoSecciones` +
  IndexedDB, con tumbas al borrar (`rememberDeleted`), y entran en la copia
  de seguridad.

Código: `renderObjetivos` (lo llama `renderProyectosIndex` en esa pestaña),
`objetivosBloques`, `objetivoItemEl`, `objetivoEstado`, `openObjetivoNew`,
`openObjetivoEdit`.

### Página de un objetivo (su diagrama de proyectos)

En la sección Objetivos, como la de un proyecto (`objetivo-detail`, nunca a la
vez que `proyectos-detail`; `renderProyectos` decide cuál se ve). La URL es
`#objetivos/objetivo/<id>` (`HASH_OBJETIVO`), así que al recargar se vuelve a
ella. Mientras está abierta, la pestaña del navegador se llama **"Objetivo"**
en vez de "Objetivos", con su propio icono (una O en lugar de la P,
`favicon-objetivo.svg`; `OBJETIVO_TAB` en `applySectionTab`, que
`renderProyectos` vuelve a llamar). La cabecera lleva "+ Añadir proyecto", 💬, 🔤 y ⚙️.

La barra lateral es **la suya**, como la de un proyecto (`is-proyecto`,
`renderProyectosTabs`): arriba "‹ Objetivos" (`closeObjetivoPagina`) y sus
pestañas (`objetivoPagina`, en memoria): **Notas**, un divisor y dos grupos,
cada uno con su título encima (`app-nav-seccion`, `seccionAntes`):
**PROYECTOS**, con **Diagrama** (el diagrama tal cual; id `"proyectos"`) y
**Lista** (ver "Lista de proyectos de un objetivo"), y **TAREAS**, con
**Tareas** y **En espera** (ver "Tareas de un objetivo"). Se llamaban
"Proyectos", "Lista de proyectos" y "Tareas en espera": solo cambió el
nombre, los ids siguen igual. Entre "‹ Objetivos" y las
pestañas va el **nombre del objetivo** (`app-nav-titulo`), y a la derecha de
"‹ Objetivos", en su misma fila (`app-nav-backrow`), el **⚙️ de sus ajustes**
(`app-nav-icon-btn`, como el de categorías del índice). En escritorio el
"‹ Objetivos", el título y el ⚙️ de la cabecera (`objetivo-back`,
`objetivo-detail-title`, `objetivo-settings-btn`) se ocultan, y el resto de
sus botones quedan a la derecha; en
móvil, que no tiene barra, se quedan. En su lugar, en la pestaña Proyectos, la
cabecera lleva el título **"Diagrama"** (`objetivo-pagina-title`, solo
escritorio); en Notas no lleva ninguno. En esa pestaña, y solo en escritorio,
la cabecera es **fija** (`position: sticky`, fondo `--bg`): el título y los
botones siguen arriba al hacer scroll en la página. La regla mira si el marco
del lienzo se ve (`:has(> #objetivo-marco:not([hidden]))`), que es lo que
distingue Proyectos de Notas.

- **Notas** funciona como el Plan de un proyecto (mismo editor, barra de
  formato, listas con niveles, guardado a los 800 ms y al salir), y se guarda
  en el objetivo, en `notas` (HTML por `sanitizeInstr`; viaja con
  `recordatorios/objetivos`). En esa pestaña se ocultan el lienzo y sus
  botones de la cabecera.
- Un objetivo se abre por Notas (en móvil, por Proyectos:
  `objetivoPaginaInicial`); al volver de uno de sus proyectos se vuelve a su
  diagrama (`openObjetivoPagina(id, "proyectos")`).
- El editor es común a los dos: `editorTextoLargo(editor, toolbar, lista,
  campo, guardarTodo)`, que devuelve `render(dueño)` (`editorPlan`,
  `editorNotasObjetivo`).

- Es un lienzo como el diagrama de un proyecto (`objetivo-canvas`, clase
  `proyecto-canvas`), pero cada post-it es un **proyecto ya existente**: aquí
  no se crean, se añaden con el modal `objetivo-pick-overlay` (buscador sin
  tildes y la lista de los que aún no están, completados al final). Tocar uno
  cierra el modal y lo deja en el cursor, para colocarlo (ver "Texto, tarea o
  proyecto nuevo con el cursor"). **Sin flechas.**
- **Crear uno nuevo**: botón "+ Crear proyecto" de la cabecera, a la derecha
  de "+ Añadir proyecto" (`objetivo-proyecto-new-btn`; no en Notas ni en
  móvil). Abre "Nuevo proyecto" (`openProyectoNew(tipo, cat, { objetivoId,
  nombre })`; `nombre`, opcional, lo rellena). Al crearlo se queda en el
  cursor para colocarlo en el diagrama, y se sigue en su página: no se cambia
  de pestaña (`proyectoNewObjetivoId`; `addProyecto` devuelve el id). Mientras
  se coloca está en "Pendientes", así que si se descarta sigue en el objetivo.
  Desde "Lista de proyectos", que no tiene el diagrama delante, cae en el
  primer hueco libre (`addProyectoAObjetivo` sin `sitio`, `huecoLibreObjetivo`).
- **Selección múltiple**, como en el diagrama de un proyecto: Ctrl/Cmd/Mayús +
  clic marca, un rectángulo sobre el fondo encierra, y arrastrar uno de los
  marcados mueve todos (se guardan de una vez). Escape o un clic en el fondo
  la deshacen. Código: `objetivoSel`, `clearObjetivoSel`, `toggleObjetivoSel`.

### Lista de proyectos de un objetivo

Tercera pestaña de la barra del objetivo, debajo de Proyectos (`objetivoPagina`
`"lista"`; solo escritorio, como Notas). Lista **todos los proyectos
asignados** al objetivo (`objetivoTieneProyecto`: los del diagrama y los
pendientes) con **la pinta de "Todos"**: mismas filas (progreso en el
byline), los completados aparte, bloques plegables y arrastre.

- No es una vista propia: es el **índice de Proyectos** (`proyectos-index`)
  pintado por `renderProyectosIndex` con solo esos proyectos. `renderProyectos`
  enseña el índice en lugar de `objetivo-detail`, y `renderObjetivoPagina` no
  hace nada en esta pestaña. `proyectosSel` sigue siendo `"objetivos"`:
  `enListaObjetivo()` dice si se está aquí y `proyectosComoTodos()` hace que
  todo lo de "Todos" valga también aquí.
- "Agrupar por:" con las opciones de "Todos" **menos "Por objetivo"**, que se
  quita del `<select>` (`agruparOpcionObjetivo`). Su elección es aparte
  (`objetivoListaAgrupar`, en memoria, común a todos los objetivos).
- El título de la cabecera es "Lista". El + de la cabecera (y el
  de los bloques "Por tipo") crea un proyecto que entra en el objetivo
  (`desdeListaObjetivo`), como "+ Crear proyecto" del diagrama.
- Abrir un proyecto desde aquí: su "‹ Objetivo" vuelve a esta pestaña
  (`objetivoVueltaPagina`).
- Arrastrar reordena solo entre los suyos: `commitOrder` los recoloca en los
  huecos que ya ocupaban en `proyectos`, sin mover el resto.

### Tareas de un objetivo

Cuarta pestaña de la barra del objetivo, debajo de "Lista de proyectos"
(`objetivoPagina` `"tareas"`; solo escritorio). Lleva el contador de
pendientes (también a 0) y en la cabecera el título "Tareas", sin los
botones del diagrama. Es parte de `objetivo-detail` (`objetivo-tareas`), no
del índice.

- Reúne las tareas de **todos los proyectos asignados** (diagrama y
  pendientes, `objetivoProyectoIds`), por `proyectoTasks` de cada uno, así
  que salen también las de un proyecto parado (`objetivoTareas(o)`). **No**
  salen (ni cuentan en el contador) las pendientes que aún no toca hacer: las
  **bloqueadas** (`proyectoBlockedIds` de su proyecto: otra pendiente del
  diagrama les apunta), las de estado **"En espera"** en su proyecto
  (`projectState: "espera"`) y las que **esperan** a mano o por fecha
  (`isTaskWaiting`, las de la pestaña "En espera"). Vuelven solas en cuanto
  dejan de estarlo.
- Un bloque por proyecto con pendientes, en el orden del objetivo: el nombre
  en una chip del color de su categoría, el número y un ↗ que abre el
  proyecto (su "‹ Objetivo" vuelve a esta pestaña). Se pliegan
  (`seccionesPlegadas`, clave `"objtareas:<id del proyecto>"`). Las filas son
  las de las listas (`createTaskItem`, sin el proyecto en el byline), pero
  **sin destacado**: ni estrella ni fondo de destacada, aunque la tarea o su
  proyecto lo estén (`SIN_DESTACADO` = `hideStar` + `sinDestacado`, la opción
  de `createTaskItem` que quita el `is-starred`).
- **"Agrupar por:"** en la cabecera, a la derecha (`objetivo-tareas-agrupar`,
  con la pinta del de "Todos"; solo en esta pestaña): **Por proyecto** (lo
  de arriba, por defecto) o **Por tipo**, un bloque por lista en el orden de
  siempre (Inbox, Tareas, Digital, Desarrollos, Compras, Recados y "Sin
  tipo"; `OBJ_TAREAS_TIPOS`, por la procedencia de `proyectoTasks`), con
  chip neutra, sin ↗, y la fila con su proyecto pero sin procedencia. Se
  pliegan con la clave `"objtareas-tipo:<id>"`. La elección
  (`objetivoTareasAgruparPor`) es común a todos los objetivos y **se
  recuerda** entre cargas, solo en este dispositivo (IndexedDB,
  `IDB_KEY_OBJ_TAREAS_AGRUPAR`; no se sincroniza ni va en la copia).
- **Filtro** (solo en Tareas, no en En espera): un embudo en la cabecera,
  a la derecha de "Agrupar por:" (`objetivo-tareas-filtro-btn`), enseña u
  oculta una barra debajo del título (`objFiltro.barra`, `mostrarObjFiltro`)
  con **un selector, Proyecto**, igual que los de las cinco listas
  (`crearSelectorFiltro` + `conectarSelectorFiltro`; ver "Listas de
  tareas"): pastilla, desplegable con el operador, buscador y casillas.
  Aquí el operador ofrece solo **Contiene** / **No contiene** (todas las
  tareas tienen proyecto, así que "está vacío" no tiene sentido), y las
  opciones son los proyectos del objetivo con alguna pendiente más los
  marcados, en el orden del objetivo, con el color de su categoría y su
  número. Filtra solo las pendientes; sin ningún proyecto marcado no
  filtra. A su derecha, un segundo selector, **Estado del proyecto**
  (`objFiltro.selEstado`, `estadoModo` + `estados`), igual (solo Contiene /
  No contiene): filtra por el estado del proyecto de cada tarea, con las
  opciones de los bloques "Por estado" (`proyectoEstadoBloque`,
  `OBJ_FILTRO_ESTADOS`: **En curso**, Empezado, Sin empezar, En espera y
  Completado; `objFiltroEstadoDe`),
  **siempre las cinco**, aunque no tengan pendientes, con chip neutra y su
  número (a 0 no lo enseña).
  Los dos se suman. Con filtro, la pastilla y el embudo se resaltan. Ocultar la barra
  no quita el filtro; al volver a Tareas, la barra está como se dejó. Vive
  en memoria (`objFiltro`) y se reinicia al cambiar de objetivo; un
  proyecto que sale del objetivo se cae. Antes era un modal. Código:
  `objFiltroDe`, `pintarObjFiltro`, `quitarObjFiltro`,
  `quitarObjFiltroEstado`, `objFiltroEstadoEfectivo`.
- Las completadas van todas juntas al final, en la `done-section` plegada
  ("Mostrar completadas (N)", en memoria, `objetivoTareasDoneVisible`), con
  su proyecto en el byline. Sin "Borrar completadas".
- **En espera** (antes "Tareas en espera"): quinta pestaña, debajo de Tareas (`objetivoPagina`
  `"espera"`), con su contador. La misma vista (contenedor, "Agrupar por:",
  bloques y filas sin destacado) con justo las que Tareas deja fuera por
  esperar: pendientes con estado "En espera" en su proyecto o que esperan a
  mano o por fecha (`objetivoTareaEnEspera`, `objetivoTareas(o, true)`). Las
  bloqueadas no salen en ninguna de las dos. Sin completadas; la fila lleva
  el motivo (`showMotivo`). Sus plegados van aparte (prefijo `"objespera"`).
  Abrir un proyecto desde aquí vuelve a esta pestaña.
- Se repinta con `renderObjetivoPagina` (`renderObjetivoTareasPagina`), al
  que llega cualquier cambio de tareas por `renderAllLists` →
  `renderProyectos`.

### Zoom del diagrama de un objetivo

Solo **aleja**: del 100 % (el tamaño de siempre, que es el máximo) hasta lo
justo para ver todo el diagrama sin scroll. Controles en la cabecera
(`objetivo-zoom`, ocultos en Notas): − / el % (tocarlo vuelve al 100 %) / + /
⤢ **Ver todo** (`zoomVerTodo`: cabe a lo ancho del marco y a lo alto de lo que
queda de pantalla, con la página arriba). El − no baja de "Ver todo". También
con el pellizco del trackpad (Ctrl + rueda; en Safari, `gesture*`, también en
el móvil), que deja quieto el punto bajo el puntero. El zoom de cada objetivo
vive en memoria (`objetivoZooms`).

- El lienzo se escala con `transform` (origen arriba a la izquierda) dentro
  de un **marco** (`objetivo-marco`, `lienzo-marco`): por dentro mide
  `100% / zoom` de ancho, y `ajustarLienzo` le pide de alto la pantalla
  dividida por el zoom y le da al marco el alto ya escalado. El borde y las
  esquinas se agrandan por dentro (`--zoom`) para verse igual.
- Las posiciones guardadas no cambian. Todo lo que se lee del puntero pasa
  por el zoom del lienzo (`zoomDe`, `dataset.zoom`): `puntoEnLienzo`,
  `moverGrupo` y el punto de agarre (`agarreEn`). Sin zoom vale 1, así que el
  diagrama de un proyecto no cambia.
- Al cambiar el zoom se quitan el tope y el alto que impedían encoger el
  lienzo (`conservarScrollLienzo`), para medirlo desde cero.

Código: `aplicarZoomObjetivo(z, ancla)`, `ponerZoomLienzo`, `zoomObjetivo`,
`zoomVerTodo`, `pintarZoomObjetivo`, `altoDisponibleLienzo`.

### Selección múltiple en los diagramas (proyecto y objetivo)

Entran los **post-it, los textos y los comentarios** (`SEL_MARCABLES`): en
los dos diagramas se marcan con Ctrl/Cmd/Mayús + clic (en un comentario, sobre
su icono) o con el rectángulo del fondo, que usa el tamaño real de cada cosa.
Arrastrar cualquiera de lo marcado mueve todo, flechas incluidas. Un conjunto
de ids por diagrama (`proyectoSel`, `objetivoSel`): los ids son únicos en toda
la app. Lo marcado lleva `is-selected` (el contorno de acento).

- **Coordenadas**: el lienzo se desplaza por dentro (`overflow: auto`), así
  que toda posición del puntero (arrastres, rectángulo, doble clic, extremos de
  flecha) pasa por `puntoEnLienzo(canvas, e)`, que suma su `scrollLeft/Top` y
  descuenta el borde. Restar solo el `getBoundingClientRect()` del lienzo hacía
  que, con scroll, lo arrastrado se alejara del cursor.
- **Scroll al repintar**: repintar un lienzo lo vacía (`innerHTML = ""`) y el
  navegador le pone el scroll a 0, así que tras soltar algo se volvía a la
  esquina. `renderProyectoGrafo` y `renderObjetivoPagina` lo apuntan antes
  con `conservarScrollLienzo(canvas, duenoId)` y lo devuelven tras
  `ajustarLienzo`, solo si es el mismo proyecto u objetivo (otro empieza
  arriba del todo).
- **El lienzo no encoge** mientras se está en él: mide lo justo para lo más
  lejano, así que meter hacia dentro lo de más a la derecha o más abajo lo
  achicaba y el navegador recolocaba el scroll (el del lienzo en horizontal;
  el de la página en vertical, porque el lienzo crece de alto con lo que
  tiene). Lo sostienen un tope invisible (`lienzo-tope`, en la esquina más
  lejana a la que ha llegado, medida por `lienzoExtremo`) y el alto, que
  `ajustarLienzo` no rebaja mientras sea el mismo dueño (`altoDe` =
  `scrollDe`). Al abrir otro, todo vuelve a medir lo justo.
- **Estadísticas de lo marcado** (solo en el diagrama de un objetivo): con
  **dos o más proyectos** marcados, abajo de la pantalla, centrada sobre el
  contenido, sale una barra negra (sin selección de texto, `user-select:
  none`: el rectángulo la resaltaba) (`objetivo-sel-stats`,
  `pintarObjetivoSelStats`, que llaman `updateObjetivoSel` y
  `renderObjetivoPagina`) con el total y cuántos hay **Completados** ✅,
  **En curso** 🔄, **Empezados** ⏸️ y **Sin empezar**, como los iconos del post-it. Los textos y
  comentarios marcados no cuentan; los apartados "En espera" cuentan en el
  total pero en ninguno de los cuatro. Los que están a 0 salen apagados. Se
  va al deshacer la selección o al dejar la pestaña del diagrama.
- El rectángulo es común: `enableProyectoMarquee(canvas, sel)`, con `sel` =
  `selProyecto` / `selObjetivo` (`get`/`set` del conjunto, `clear`,
  `update`, `toggle` y `movido`).
- El arrastre en grupo, también: `empezarGrupo` (al agarrar), `moverGrupo`
  (rígido, sin salirse por arriba ni por la izquierda) y `soltarGrupo`, que
  apunta textos y comentarios en el dueño del lienzo y los post-it con
  `lz.apuntarPostit`, y guarda una vez. Cada lienzo trae su `sel`,
  `apuntarPostit` y `alMover` (redibujar las flechas, en el de un proyecto).
- El post-it lleva el nombre, la categoría (u hoja) en su color y el estado
  con las pintas del de una tarea (`OBJ_POSTIT_ESTADO`): En curso
  como "En proceso" 🔄; Empezado, en blanco con ⏸️; En espera 🕑, Completado ✅, Sin empezar en blanco.
  El post-it ya no lleva × para quitarlo del objetivo (se quita desde el
  campo Objetivos de sus ajustes). La categoría (u hoja) va
  **arriba**, encima del nombre (`postit-cat-arriba`), y el pie lleva a la
  izquierda dos chips y a la derecha el icono del estado. Las chips
  (`postit-chips`, solo si el proyecto tiene tareas y **no** está
  Completado; el de un completado lleva solo categoría, nombre y estado):
  **"✅ N"**, sus pendientes que ya están en una lista con tipo (Tareas,
  Digital, Desarrollos, Compras, Recados; no las sin tipo ni las del Inbox, ni
  las descartadas, ni las bloqueadas por otra en el diagrama del proyecto,
  `proyectoBlockedIds`; a 0 no sale), y **"hechas/total"**, el de `proyectoProgreso` (el
  progreso del índice). En la esquina de arriba a la derecha, un ⚙️ (con
  ratón, solo visible al pasar por encima del post-it)
  (`postit-ajustes`) abre "Ajustes del proyecto" (`openProyectoDetail`) sin
  salir del diagrama; sus cambios lo repintan por `renderProyectos`.
- Tocar un post-it abre el proyecto, y el "‹" de ese proyecto (barra y
  cabecera) dice **"‹ Objetivo"** y vuelve aquí (`objetivoVuelta`, que pasa
  `openProyectoTasks(id, vuelta)`). Elegir otra pestaña lo olvida.
- **Comentarios y textos sueltos**: los mismos del diagrama de un proyecto. Ese
  código va ahora por "lienzos" (`lienzoDeProyecto` / `lienzoDeObjetivo`:
  dueño, elemento, guardar, pintar y ajustar), y sus modales escriben en el
  que se está viendo (`lienzoAbierto`). Doble clic en el fondo = comentario.
- **Texto, tarea o proyecto nuevo con el cursor**: el 🔤 de la cabecera (en los dos
  diagramas, el de un objetivo y el de un proyecto) abre el modal sin posición (`openTextoNew(null, null)`) y, al
  aceptar, el texto va pegado al cursor (`texto-fantasma`, en el body, fijo y
  con el zoom del lienzo) hasta que se toca el lienzo: nace ahí, con su
  esquina en la punta del cursor (`puntoEnLienzo`). Un toque fuera del lienzo
  o Escape lo descartan. El toque se coge en captura, así que no llega a lo
  de debajo. Los proyectos que entran en el diagrama hacen lo mismo
  (`postit-fantasma`, con la pinta de su post-it y sin sus botones), vengan de
  "+ Añadir proyecto", de "+ Crear proyecto" o de un "Pendientes" suelto. Y
  también "+ Nueva tarea" con el diagrama de un proyecto a la vista: como un
  texto, la tarea no existe hasta que se coloca, así que descartarla no deja
  nada (`tareaPostitEl` es su post-it, común con `renderProyectoGrafo`). En la
  vista Tablero nace como siempre.
  Código: `empezarColocar` (el común, con un `alColocar`),
  `empezarColocarTexto`, `empezarColocarProyecto`, `cancelarColocar`,
  `enLienzoColocando`.
- **Dos tipos de texto suelto** (en todos los diagramas), que se eligen en el
  campo Tipo de su modal (`proyecto-texto-tipo`): **Heading**, el de siempre
  (grande y en negrita), y **Body text** (`.is-body`: más pequeño, peso
  normal). Solo los Body text guardan `tipo: "body"`; sin `tipo` es Heading,
  así que los textos que ya había son Headings sin migrar nada
  (`textoTipo`, `setTextoTipo`). Uno nuevo nace como Heading.
- En móvil, solo lectura como el de un proyecto: sin botones de editar, sin
  arrastre, y el toque abre el proyecto.
- Datos: en el propio objetivo, `proyectos` (`{id, x, y}`), `comentarios` y
  `textos`; viajan con `recordatorios/objetivos` y con la copia de seguridad.
  Borrar un proyecto lo quita de los objetivos (`deleteProyecto`); uno que ya
  no exista no se pinta. El listener de objetivos repinta con
  `renderProyectos`, para que la página no se quede con datos viejos.

Código: `openObjetivoPagina`, `closeObjetivoPagina`, `getObjetivoOpen`,
`renderObjetivoPagina`, `objetivoPostitEl`, `enableObjetivoPostitDrag`,
`objetivoProyectos` / `setObjetivoProyectos`, `addProyectoAObjetivo`,
`quitarProyectoDeObjetivo`, `renderObjetivoPick`, `pintarNotasLienzo`.

## Pestaña "En curso" de antes, retirada (Proyectos)

(No es la de ahora: ver 'Pestaña "En curso" y la cola'.)

El estado `curso` (hoy "Empezado") sigue existiendo, pero ya **no tiene pestaña**
(`tab: false` en `PROYECTO_ESTADOS`): sus proyectos se ven en **Empezados**, su
duplicada, que es la pestaña de por defecto (al arrancar,
cuando la elegida ya no existe y al crear un proyecto que no se vería donde
se está). "Todos" va justo debajo. `proyectosFiltros` pinta una duplicada
aunque su original no tenga pestaña.

### Secciones de "En curso" (retiradas, con sus datos)

"En curso" agrupaba sus proyectos por **secciones propias**, con un ⚙️ en la
cabecera para crearlas, renombrarlas, ordenarlas y borrarlas, y se repartían
arrastrando. Al quitar la pestaña se retiró todo eso: el botón, el modal, la
agrupación por secciones y el eje `"seccion"` del arrastre.

Los **datos se conservan**, por si vuelven: `seccionesCurso` (`{id, name}`, en
su orden) se sigue cargando, escuchando y guardando en
`recordatorios/seccionesCurso` + IndexedDB, y entra en la copia de seguridad;
cada proyecto conserva su `seccion`. Nada los lee para pintar. **No** confundir
con `proyectoSecciones` / `sectionId`: eso es de unas secciones aún más
antiguas que sustituyó el tipo, y la limpieza de entonces lo sigue borrando en
cada carga.

## Vistas por categoría y por estado (Proyectos)

Las pestañas de **tipo** (Quiero, Necesito, Tengo, Otros; no el resto "Sin
tipo", `proyectosEnTipo()`) y la pestaña **Todos** (justo debajo de "En curso",
eje `"todos"`, id `"todos"`, en el grupo de los estados) ofrecen dos vistas
(`renderProyectosVista`; `proyectosConVistas()`). En las de tipo son dos
pestañas arriba (`proyectos-vista`, elección en `proyectosTipoVista`); en
**Todos**, un selector **"Agrupar por:"** en la cabecera, a la izquierda del +
(`proyectos-agrupar`, `proyectos-agrupar-select`), con su propia elección
(`proyectosTodosAgrupar`) y tres agrupaciones más (ver "Todos: por tipo, por
plazo y por objetivo"). `proyectosVistaActual()` dice cuál rige ahora:

- **Por categoría** (por defecto): un bloque por **categoría padre** y "Sin
  categoría" al final (`proyectoCatGrupo(p)` resuelve en qué bloque cae; los
  proyectos de una subcategoría caen en el bloque de la suya).
  - Las categorías vacías no se ven, salvo mientras se arrastra un proyecto
    (`is-oculta-vacia`), para poder soltarlo en ellas.
  - Cabecera: triángulo ▼ delante, el nombre en una **chip** de su color y el
    número a la derecha del todo. Se **pliega** tocándola, como las secciones
    de "En curso": mismo registro `seccionesPlegadas`, con clave `"cat:<id>"`
    (solo de este dispositivo, común a todas estas pestañas).
  - En **Empezados**, cada bloque de categoría (también "Sin categoría"; no
    el de Destacados) lleva un **+** a la derecha del número: abre "Nuevo
    proyecto" con esa categoría puesta (`openProyectoNew(tipo, cat)`). El
    selector de categoría de ese modal ofrece las de los proyectos
    (`fillProyectoCatSelect`, al abrirlo).
  - Lo mismo en las pestañas de **tipo** (Quiero, Necesito…) con la vista
    "Por categoría": el + abre "Nuevo proyecto" con la categoría del bloque
    **y** el tipo de la pestaña puestos, y el estado en "Sin empezar" (ver
    "Modal Nuevo proyecto"). En "Por estado" no se ofrece.
  - Arrastrar un proyecto a otro bloque le cambia la categoría (`commitOrder`);
    reordenar dentro del mismo bloque no toca su subcategoría.
  - En el byline, la categoría (que ya dice su bloque) se sustituye por su
    **estado** (`proyecto-estado`, color neutro como el tipo). Si el proyecto
    está en una **subcategoría**, esta sí sale, en el color de su padre, y va
    **primero**, delante del estado ("Terraza · Empezado · Quiero").

### Todos: por tipo, por plazo y por objetivo

Solo en el selector "Agrupar por:" de **Todos** (las de tipo no las tienen):

- **Por tipo**: un bloque por tipo (y "Sin tipo" si queda alguno), con su +
  para crear uno de ese tipo. Arrastrar cambia el tipo. El byline no lleva el
  tipo (ya lo dice el bloque).
- **Por plazo**: un bloque por plazo (`PROYECTO_PLAZOS`). Arrastrar cambia el
  plazo (`commitOrder`, eje `"plazo"`; el de por defecto no se guarda).
- **Por objetivo**: un bloque por objetivo, en el orden de su pestaña
  (`objetivosEnOrden`: estado a estado), con los
  proyectos de su diagrama, y "Sin objetivo" al final. Un proyecto en varios
  objetivos sale en cada uno, así que aquí **no se arrastra**
  (`data-sin-arrastre` en `proyectos-list`) y los bloques vacíos no se pintan.

Las tres, como "Por categoría": sin los apartados a mano y con los
completados aparte, en su sección plegable. Todos los bloques del índice se
pliegan (`seccionesPlegadas`, prefijos `"tipo:"`, `"plazo:"` y
`"objetivo:"`). En las tres, el byline lleva la categoría (su hoja) y,
detrás, el **estado** (`estadoEnByline` en `proyectoItemEl`), que el bloque
no dice.

### Completados aparte (vistas "Por categoría")

Agrupando por categoría (`proyectosAgrupaPorCategoria`: Todos y las de tipo
con esa vista, y En espera; Empezados no tiene completados), los proyectos
**Completados** no van en su bloque ni en el de Destacados: se apartan al final
en la misma sección que las completadas de las listas de tareas (`done-section`,
`proyectos-done-section`, fuera de `proyectos-list` para no entrar en el
arrastre). Plegada por defecto: "Mostrar completados (N)" / "Ocultar
completados (N)", en memoria (`proyectosDoneVisible`), y se vuelve a plegar
cuando la pestaña no tiene ninguno. Como en las tareas, el aviso de vacío solo
mira a los que no están completados.

"Borrar completados" borra (con tumba, `deleteProyecto`) los de la pestaña
elegida, tras avisar de cuántos; sus tareas se quedan, sin proyecto. En "Por
estado" no cambia nada: ahí los completados ya tienen su bloque, que además es
destino del arrastre. Código: `renderProyectosDone`, `proyectosDoneItems`.

### Categorías de los proyectos (editables)

Son **propias de Proyectos**: no las de Hoy ni las de las tareas. Viven en
`proyectoCategorias` (`recordatorios/proyectoCategorias` + IndexedDB; entran en la
copia de seguridad) y se siembran la primera vez con `PRO_CATEGORIAS_DEF`.

- Cada una lleva `{id, name, color}`, con `color` de `CAT_PALETA`.
- Una **subcategoría** es una categoría con `parent` (el id de la suya) y **sin**
  `color`: hereda el de su padre (`proyectoCatColores`, que siempre resuelve
  hacia arriba con `proyectoCatPadreDe`). Solo hay dos niveles.
- Modelo: `proyectoCatsPadre()`, `proyectoCatsHijas(id)`, `proyectoCatPadreDe(id)`,
  `proyectoCatColores(id)`, `proyectoCatGrupo(p)`.
- Editor: ⚙️ de la barra lateral de Proyectos (`pro-cats-overlay`, modal
  `is-ancho`). El formulario de arriba crea **categorías**; cada categoría es un
  bloque (`pro-cat-bloque`) con su cabecera (nombre, color, 🗑), sus
  subcategorías y su propio formulario para añadir otra (`formSubcat`).
  Eliminar una categoría se lleva sus subcategorías, y los proyectos (y los
  objetivos, que usan las mismas) que apuntaran a cualquiera de ellas quedan
  sin categoría (lo avisa con el recuento). Código: `renderProyectoCatsEditor(force)` —`force` es un cambio
  hecho aquí, que se pinta siempre; el que llega de la nube espera si se está
  escribiendo un nombre—, `campoNombreCat`, `selectorColorCat`, `borrarCat`.
- En los ajustes de un proyecto son **dos campos encadenados**: Categoría
  ofrece las de primer nivel (`fillProyectoCatSelect`) y, debajo, si la elegida
  tiene subcategorías, aparece Subcategoría con las suyas
  (`proyecto-detail-subcat-wrap`, `fillProyectoSubcatSelect`; sin ninguna, el
  campo no sale). El proyecto guarda en `category` la **hoja**: el id de la
  subcategoría si está en una y, si no, el de la categoría. Cambiar de
  categoría vacía la subcategoría, y quitarla deja la categoría a secas.
  `renderProyectoCatFields(cual)` coloca los dos campos a partir de esa hoja.
- Los dos campos usan el **selector con color** (`colorSelect(select)`): un
  botón con la pinta del select y una lista propia (en el body, posición fija)
  con un círculo delante de cada opción, en el color de `data-punto` (sin él,
  círculo vacío punteado); el texto va en el color normal. El `<select>` sigue debajo, oculto, como fuente de
  verdad: se rellena, se lee y emite `change` como siempre; tras cambiarle
  opciones o valor desde el código hay que llamar a `pintarSelectElegido`, que
  repinta el botón. Teclado: flechas, Inicio/Fin, Enter/Espacio, Escape (cierra
  solo la lista, no el modal) y Tab. Sirve para cualquier otro select.
- **Con buscador**: `colorSelect(select, { buscar: "texto de ayuda" })` pone
  arriba de la lista un campo de búsqueda (fijo al hacer scroll) que filtra
  las opciones por su texto, sin mayúsculas ni tildes (`textoBuscable`); sin
  coincidencias, "Sin resultados". Al abrir se lleva el foco; desde él
  funcionan flechas, Enter (la resaltada, o la única que quede) y Escape, que
  devuelve el foco al botón. Mientras se escribe, un `resize`/`scroll` (el
  teclado del móvil) recoloca la lista en vez de cerrarla. Lo usa el campo
  **Proyecto** del panel de una tarea (`detail-project`, `renderDetailProject`),
  con el círculo en el color de la categoría de cada proyecto.
- **Por estado**: la vista de siempre de una pestaña de tipo (un bloque por
  estado; arrastrar cambia el estado). Sus bloques también se pliegan, con el
  estilo de las secciones de "En curso" (clave `"estado:<id>"` en
  `seccionesPlegadas`).

Lo elegido vive en `proyectosTipoVista`, una sola elección para todas, solo en
memoria. `proyectosAgrupaPorCategoria()` dice si el índice se agrupa por
categoría.

- El **tipo** no tiene color en ninguna parte de la app: va en el byline, en
  gris (`proyecto-tipo`), **detrás** de la categoría o subcategoría, en todas
  las pestañas (también en "Empezados", donde antes era una chip de color a la
  derecha de la fila).
- En las de tipo, el byline no lleva el tipo (sobra) y el título de la
  cabecera (`proyectos-title`) es el nombre del tipo en vez de "Proyectos".
- En "Todos" no se filtra nada, el byline **sí** lleva el tipo y el título es
  "Todos". Crear un proyecto desde ahí no cambia de pestaña.
- La chip **"🎯 N"** (misma pinta que "✅ N", `proyecto-en-listas`) dice en
  cuántos objetivos está el proyecto (ver "Página de un objetivo"); el título
  lista cuáles. Va a la derecha de la "✅ N". En Empezados va en su propio
  hueco (solo si algún objetivo tiene proyectos); en Todos, las de tipo y En
  espera, la última de las chips; en el resto, delante del aviso de estado ("N
  accionables", etc.), incluso sin "✅ N".
- **Espacio entre las chips** de la derecha de un proyecto (🔥 Desorden,
  "✅ N", "🎯 N" y el aviso de estado): **12px** exactos. En Empezados iban en
  huecos de ancho fijo para alinearse entre filas; se quitó: el hueco
  (`proyecto-en-listas-slot`) mide lo que su chip y, vacío, no se ve, así que
  si a un proyecto le falta una chip las demás se corren.
- **Empezados, Todos (y la lista de un objetivo), las pestañas de tipo y
  En espera**
  (`progEnByline` en `proyectoItemEl`): el aviso ("En espera" o
  "Completado") y el progreso ("✅ hechas/total") van como texto suelto al
  final del byline (`proyecto-prog`), y el número de accionables **no** sale
  (iba "N accionables" en el byline de Todos y en una chip, `proyecto-ready`,
  a la derecha de las de tipo, con el progreso "N/M" detrás; se quitó). En
  Empezados solo sale el progreso (y el estado del proyecto, En curso o
  Empezado): ni "En espera" ni "Completado". Un
  proyecto **sin tareas** no lleva progreso (no dice "✅ 0/0"). A la derecha
  del todo, las chips —"🔥 Desorden" (`proyecto-desorden`), "✅ N" (tareas en
  listas; antes "📋 N") y "🎯 N"—, con el ⚙️ delante (con ratón, solo al
  pasar por encima) y, en Empezados, la estrella detrás. En Todos, las de
  tipo y En espera, donde las chips cierran la fila, la card lleva 6px más de padding a
  la derecha (20px en vez de 14px, `is-chips-al-final`).
- En la de "Sin tipo", como antes: las
  chips, el aviso en chip ("N accionables" en el color de la categoría del
  proyecto, `proyecto-ready`; "✅ Completado"; "🕑 En espera"), el progreso
  "N/M" (`proyecto-count`) y el ⚙️ al final.

Código: `proyectosFiltros`, `proyectosGrupos` (el orden de las pestañas),
`renderProyectosIndex`.

## Objetivos en los ajustes de un proyecto

Campo **Objetivos** del modal "Ajustes del proyecto", debajo de Plazo
(`proyecto-detail-objetivos` + `proyecto-detail-objetivo-add`). Un proyecto
puede estar en varios.

- No es un dato del proyecto, sino del objetivo. Un proyecto está
  **asignado** a un objetivo si está en su diagrama (`objetivo.proyectos`) o
  en sus **pendientes** (`objetivo.pendientes`, solo ids):
  `objetivoProyectoIds(o)` / `objetivoTieneProyecto(o, id)`. Es lo que
  cuentan la chip "🎯 N", "Todos → Por objetivo", el byline de la página del
  proyecto y el "📁 N/M" de las filas de Objetivos. El diagrama pinta solo los
  de `proyectos`.
- Asignar desde aquí **no** lo mete en el diagrama: va a `pendientes`
  (`asignarProyectoAObjetivo`). La × lo quita del objetivo, esté pendiente o
  ya en el diagrama (`desasignarProyectoDeObjetivo`).
- Una chip por objetivo ("🎯 nombre" y su ×), en el orden de la pestaña
  Objetivos (`objetivosEnOrden`); la de un pendiente va con borde punteado y
  "Pendiente". Debajo, un selector con los que faltan (sin ninguno,
  deshabilitado y con su aviso).
- Tras cada cambio se repinta todo lo que enseña sus objetivos
  (`alCambiarObjetivosDe` → `renderProyectos`), y el listener de objetivos
  repinta el campo si el modal está abierto.

### Pendientes de un objetivo

En la cabecera de la página del objetivo, delante de "+ Añadir proyecto", el
botón **"Pendientes (N)"** (`objetivo-pendientes-btn`, variante
`is-secundario`), solo si hay alguno (y no en Notas ni en móvil). Abre
`objetivo-pend-overlay`: la lista de los pendientes (misma fila que "Añadir
proyecto", `objetivoPickItemEl`). Tocar uno cierra el modal y lo deja en el
cursor, para colocarlo; "Añadir todos", de una vez, cada uno en el primer hueco
libre. Al no quedar ninguno se cierra sola.

`addProyectoAObjetivo` (también el de "+ Añadir proyecto") lo saca siempre
de `pendientes`, y `deleteProyecto` lo borra de los dos sitios.

Código: `renderProyectoObjetivos(item)`, `alCambiarObjetivosDe`,
`objetivoPendientes` / `setObjetivoPendientes`, `objetivoPendientesVivos`,
`openObjetivoPend`, `renderObjetivoPend`.

## Proyectos "En espera" (apartados a mano)

Como el "En espera" de las tareas: un interruptor en los ajustes del proyecto,
justo debajo del Nombre (`proyecto-detail-espera`), y con él puesto, un campo
para el motivo (`proyecto-detail-espera-motivo`). Se guarda en el proyecto
como `enEspera: true` y `esperaMotivo`; al desmarcarlo se borran los dos.

- Un proyecto en espera sale en la pestaña **"En espera"** (eje `"espera"`,
  justo debajo de Empezados y encima de Todos) y, en las vistas **"Por
  estado"** (Todos y las de tipo), en su propio bloque **"En espera"**, delante
  de Completados (`proyectoEstadoBloque`). Desaparece del resto (Empezados y
  las vistas por categoría) y no cuenta en los números de las pestañas (salvo
  en el de la suya) ni en el del rail (`proyectoEnEspera`, `proyectosFiltros`, `renderProyectosIndex`).
- Los números de "Todos" y de las pestañas de tipo cuentan solo lo que está
  por hacer, Empezados y Sin empezar (`porHacer` en `proyectosFiltros`): ni
  los completados ni los apartados. Sus vistas sí los enseñan.
- El contador de **Tengo**, en la barra lateral, va en rojo (`nav-count
  is-rojo`), esté o no elegida la pestaña.
- Arrastrar un proyecto al bloque "En espera" le pone el interruptor (sin
  tocar su estado); sacarlo a otro estado se lo quita, con su motivo
  (`commitOrder`).
- Esa pestaña reúne los apartados de cualquier estado y tipo, agrupados por
  categoría (`proyectosAgrupaPorCategoria`). En su byline va el estado y,
  al final, el progreso ("✅ N/M"); el motivo, con 🕑 delante, va **en una
  línea propia** debajo, en texto fino (`proyecto-motivo`, como el de las
  tareas en espera); la fila va como
  la de Todos (ver "Vistas por categoría y por estado").
- Sus tareas pendientes dejan de salir en las listas, como las de un proyecto
  que no está en curso (`isTaskProyectoParado`). Dentro del proyecto se ven.
- Hubo también un **estado** "En espera" (`status: "espera"`). Se quitó del
  campo Estado: `migrarProyectos` pasa los proyectos que lo tuvieran al
  interruptor (`enEspera: true`) y los deja Empezados.

## Modal "Nuevo proyecto"

Mismos campos y mismo aspecto que los ajustes del proyecto, salvo los que solo
tienen sentido una vez creado (En espera, vista de diagrama, eliminar): Nombre
(`date-input`, a todo el ancho y sin sombra), Categoría y Subcategoría (el
**selector con color**, `colorSelect`; la subcategoría solo sale si la
categoría tiene alguna), Tipo, Estado (`proyecto-new-status`), Plazo
(pastillas), "Añadir a la cola" (`proyecto-new-cola`; apagado, salvo desde el +
de "En la cola"; no sale con el estado En curso o Completado) e "Implica
desorden en casa".
El espaciado entre campos es la misma regla CSS que la de los ajustes.

- El **estado** viene puesto siempre en "Sin empezar", también en Empezados
  (donde, si se deja así, el proyecto no se vería: ver el punto siguiente). Se
  guarda como en los ajustes: sin `status` si es Empezado.
- Si la pestaña de ahora no va a enseñar el proyecto nuevo, se pasa a
  Empezados si nace En curso o Empezado y, si no, a la pestaña de su tipo.

- Se guarda la **hoja** en `category` (la subcategoría si se eligió, si no la
  categoría), como en los ajustes.
- El **plazo** viene puesto con el que se está viendo en Empezados (en el resto
  de pestañas, el de por defecto) y, al crear, Empezados pasa al plazo del
  proyecto nuevo para no perderlo de vista.
- Código compartido con los ajustes: `fillSubcatSelect(select, wrap, padre,
  elegido)` y `pintarPlazoTabs(cont, actual)`. `addProyecto(text, category,
  tipo, { estado, plazo, desorden, cola })`.

## Tareas de proyectos con desorden

El **fondo de destacada** (`is-starred`) es el mismo en todas partes, también
en las filas con procedencia en el byline (En espera, el Listado de un
proyecto): `.has-origin` ya no se lo quita (lo hacía por la pestaña
Destacadas, retirada).

En las listas (Tareas, Compras, Recados… todo lo que pinta `renderList`):

- **Destacado por proyecto (retirado)**: una tarea pendiente de un proyecto
  destacado salía destacada aunque ella no lo estuviera (fondo y una ★ que
  no se quitaba desde la tarea, `is-por-proyecto`, y subía con las
  destacadas; `tareaDestacadaPorProyecto`). Se quitó: una tarea solo está
  destacada por su ★ propia (`tareaDestacada` = `starred`), también en el
  filtro Destacada de las pestañas personalizadas. El destacado del proyecto
  sigue existiendo, pero ya no pasa a sus tareas.
- Si su proyecto lleva **desorden**, la tarea muestra 🔥 a la izquierda de la
  estrella (`task-desorden`).

Cambiar el desorden de un proyecto repinta las listas.

El destacado de un proyecto se cambia con la ☆/★ de su fila (solo en las
pestañas que la enseñan) o, desde cualquier sitio, con el interruptor
**Destacado** de "Ajustes del proyecto", justo encima de "Implica desorden en
casa" (`proyecto-detail-starred`). Los dos escriben el mismo `starred`.

## Barra lateral dentro de un proyecto

Con un proyecto abierto, la barra lateral de Proyectos (`proyectos-nav`, clase
`is-proyecto`) deja de ser la del índice: sin el título "Proyectos" ni el ⚙️
de categorías, y **sin botón de volver** ("‹ Proyectos", "‹ Objetivos" ni
"‹ Objetivo": se quitaron, se navega por la barra de pestañas; en móvil
sigue el de la cabecera). Lo pinta `renderProyectosTabs`. En escritorio el
"‹ Proyectos" de la cabecera de la página (`proyecto-tasks-back`) se oculta,
porque ya está en la barra; en móvil, que no tiene barra, se queda.

Sus pestañas son Plan de proyecto, un divisor (`app-nav-sep`), Tareas,
Búsquedas, Otras aplicaciones y Fotos. Las cuatro últimas llevan contador (`nav-count`,
como las listas del rail): Tareas, solo las **pendientes** del proyecto
(`proyectoTasks`, sin completadas ni descartadas); Búsquedas y Otras aplicaciones, todos sus
enlaces; Fotos, sus fotos de App Fotos. A diferencia del rail, sale también
a 0.
`renderProyectoBusquedas` / `renderProyectoApps` repintan la barra para que su contador siga al
crear o borrar una.

## Pestañas de vista de las Tareas de un proyecto (ocultar/mostrar)

En la pestaña Tareas, un **👁️** en la cabecera (`proyecto-vistas`, delante del
⚙️) abre un menú con Diagrama, Tablero (antes "Listas"; su id sigue siendo `"lista"`) y Listado: cada una se marca o desmarca
para verla o no en `proyecto-tasks-tabs`. La última visible no se puede
ocultar (deshabilitada). Es **de cada proyecto**: `vistasOcultas` (ids
`"grafo"`, `"lista"`, `"listado"`; sin el campo, todas). Un proyecto se abre
por la primera visible, y si se oculta la de delante se pasa a esa. Ocultar
Diagrama **no borra** flechas ni colocación y las tareas siguen bloqueadas; la
"Vista de diagrama" de los ajustes, al apagarla, sí, y entonces Diagrama ni
sale en el menú. Código: `PROYECTO_VISTAS`, `proyectoVistasVisibles`,
`toggleProyectoVista`, `pintarProyectoVistas`.

## Post-it de una tarea Sin empezar que está en la Agenda

En el diagrama de un proyecto, el post-it de una tarea **Sin empezar** que
sale en la Agenda (fecha "En fecha" en esta semana o la próxima, las dos
que enseña, sin completar y con su proyecto en marcha: `tareaDiaEnAgenda`)
lleva en el pie, en la esquina de abajo a la derecha (Sin empezar no lleva
icono de estado), un
calendario en trazo (`postit-agenda`, `planIcono("calendario")`) con el día
en el tooltip ("En la Agenda: Lun, 21 dic 2026"). En el Sistema de diseño:
Post-it "Sin empezar, en la Agenda" de Cards > Tareas > Proyectos > Diagrama.

## Vista "Listado" de la pestaña Tareas de un proyecto

Tercera pestaña de vista (`proyecto-tasks-tabs`), tras **Diagrama** y
**Tablero** (`proyectoTasksTab` `"listado"`, en memoria). Enseña todas las
tareas del proyecto (`proyectoTasks`) con las **filas de las listas de
Tareas** (`createTaskItem` con casilla, procedencia y estrella; sin el
proyecto en el byline, y con el 🤔 solo en las de las cinco listas), en una
columna con el ancho de las filas de las listas (528 px). Las pendientes arriba, y las completadas
aparte, en su `done-section` plegada ("Mostrar completadas (N)",
`proyectoListadoDoneVisible`, en memoria). Sin arrastre ni "Borrar
completadas". Con el diagrama apagado se ocultan solo la pestaña Diagrama:
Tablero y Listado siguen. Código: `renderProyectoListado`, `proyecto-listado`
en `index.html`.

## Nombre del proyecto en su página

El título de la cabecera de la página de un proyecto (`proyecto-tasks-title`)
se edita ahí mismo, como el de una tarea: es un `<h1>` con
`contenteditable="plaintext-only"` (pegar entra como texto) que, al enfocarlo,
toma la pinta de campo de `.detail-title`. Enter confirma, Escape descarta y,
si se deja vacío, vuelve el nombre guardado. Se guarda al salir del campo
(`saveProyectos` + repintar índice y listas, como en los ajustes), y mientras
tiene el foco `renderProyectoTasks` no lo repinta.

Debajo lleva un **byline** (`proyecto-tasks-byline`,
`pintarProyectoTasksByline`): el tipo, el estado y, si está apartado,
"🕑 En espera" (que no es un estado) y, al final, "🎯 " + los objetivos en
cuyo diagrama está (solo si alguno; varios, separados por comas; cada uno
es un enlace, `proyecto-byline-link`, que abre su página con
`openObjetivoPagina`), todo
separado por "·" y con las pintas del
byline del índice (`proyecto-tipo` / `proyecto-estado`). Se repinta con
`renderProyectoTasks`, así que sigue al momento lo que se cambie en los ajustes.

## Pestaña "Plan de proyecto"

Primera pestaña de la barra lateral del proyecto, encima de "Tareas"
(`proyectoPagina` `"plan"`). Los proyectos se abren por esta pestaña, también
al recargar sobre uno; en móvil, que no tiene la barra para cambiar de pestaña,
por Tareas (`proyectoPaginaInicial`). Es un
texto con formato que ocupa toda la página (`proyecto-plan-editor`): negrita,
cursiva, listas con puntos y numeradas, lista de casillas y enlaces.

- **Lista de casillas** (botón ☐— de la barra, como en las Instrucciones):
  aquí se **marcan en el propio texto**, tocando el ☐ a la izquierda del
  paso (los primeros 24 px de la línea; ahí el cursor es la mano y no se
  mueve el cursor de texto). Hecho, pasa a ☑ y el texto se tacha, como una
  tarea completada. Se guarda en el HTML del plan (`li.is-checked`), así que
  viaja con él. Un paso nuevo creado con Enter tras uno hecho nace sin
  marcar. Lo activa la clase `is-casillas-marcables` del editor
  (`conectarCasillasMarcables`, desde `editorTextoLargo`); las Notas de un
  objetivo no tienen el botón.

- **Listas con varios niveles**: dentro de una lista, Tab baja el paso un
  nivel y Mayús+Tab lo sube (también los botones ⇥ / ⇤ de la barra;
  `sangrarLista`, con `execCommand` indent/outdent). No se sangra el primer
  paso de una lista (no tiene de quién colgar) ni se sale de la lista con la
  sangría. Fuera de una lista, Tab hace lo de siempre. Las numeradas cambian
  de numeración por nivel (1. → a. → i.).
- El navegador sangra dejando la sublista suelta dentro de la lista
  (`<ul><li>a</li><ul>…`); `repararListas` la mete en el paso de antes (la
  forma correcta) y junta dos sublistas seguidas del mismo tipo, así que lo
  guardado siempre va bien anidado.

- Se guarda en el proyecto, en `plan` (HTML), y entra y sale por
  `sanitizeInstr`, como las Instrucciones de una rutina. Al escribir se guarda
  pasados 800 ms (cada guardado sube todos los proyectos) y, al salir del
  editor o esconder la app, en el acto. Todo eso vive en `editorTextoLargo`,
  que comparte con las Notas de un objetivo.
- Mientras el editor tiene el foco no se repinta, aunque llegue un cambio de
  la nube (`renderProyectoPlan`): movería el cursor.
- La barra de formato y el editor son los de las Instrucciones, ahora
  reutilizables: `conectarBarraFormato(toolbar, editor, guardar)` y
  `conectarEditorFormato(editor, alEscribir, alSalir)`.
- **Solo escritorio**, como Búsquedas.

## Pestaña "Búsquedas" de un proyecto

Pestaña de la barra lateral del proyecto, debajo de "Tareas"
(`proyectoPagina`: `"plan"` | `"tareas"` | `"busquedas"` | `"apps"`, en memoria; cada
proyecto se abre por el Plan). Guarda conversaciones con un asistente: título, enlace y
aplicación (**ChatGPT** o **Claude**, `APPS_BUSQUEDA`, con su logo en SVG).

- Se guardan en el proyecto, en `busquedas` (`{id, title, url, app}`, como
  `apps`), y se pintan con la misma lista que la pestaña "Otras aplicaciones"
  (`pintarEnlaces`): logo, título, ↗ (pestaña nueva), ✎ y 🗑. El ✎ abre el
  mismo modal que "+ Crear" con sus datos (`openProyectoAppNew(campo, id)`);
  si su aplicación ya no se ofrece (Notion), también sale en el selector.
  Delante del logo, un asa ⠿ (`apps-asa`; con ratón, solo al pasar por la
  fila) **reordena** la lista arrastrando (`conectarOrdenEnlaces`): el orden
  es el del propio array. En las dos pestañas.
- En esa pestaña, la cabecera cambia "+ Nueva tarea" por **"+ Crear"**
  (`proyecto-busqueda-add-btn`) y se ocultan las pestañas Diagrama/Tablero/Listado y los
  botones del lienzo (`renderProyectoTasks`).
- "+ Crear" abre el **mismo modal** que "Otras aplicaciones"
  (`openProyectoAppNew(campo)`, `DESTINOS_ENLACE`): cambia su título y las
  aplicaciones que ofrece. `appEnlace` busca en todos los catálogos.
- **Solo escritorio**: en móvil no hay barra lateral, así que no se llega.

## Pestaña "Otras aplicaciones" de un proyecto

La última de la barra lateral del proyecto, debajo de Búsquedas
(`proyectoPagina` `"apps"`; `proyecto-apps` en `index.html`). Funciona igual
que Búsquedas: misma lista (`pintarEnlaces`), mismo "+ Crear" de la cabecera
(`proyecto-busqueda-add-btn`, que abre el modal con el campo de la pestaña
delante) y su contador. Título, enlace y aplicación: **Figma**, **Google
Drive**, **OneDrive**, **Notas** (la de Apple, `notas`; `safeHref` solo deja
pasar su enlace web de iCloud) (`APPS_ENLACE`, con su logo en SVG) o **ChatGPT** (la
misma entrada de `APPS_BUSQUEDA`, que se añade en `DESTINOS_ENLACE`; los de
aquí van en `apps`, aparte de los de Búsquedas). **Solo escritorio.**

Antes era un **panel lateral** que se abría con un 🔗 en la cabecera del
proyecto (`proyecto-apps-overlay`, `proyecto-apps-btn`); se quitó. Usa el mismo
campo, `apps`, así que los enlaces que ya había salen aquí. **Notion** ya no se
ofrece al crear, pero sus enlaces guardados se pintan con su logo
(`APPS_RETIRADAS`, que también mira `appEnlace`).

Enlaces de un proyecto a otras herramientas (`apps`, `renderProyectoApps`). Es
el **único** sitio de los enlaces de un proyecto: el listado no enseña ninguno
y los formularios de crear y ajustar un proyecto ya no tienen campo Enlace.

Ese campo existía (`url` en el proyecto). `migrarProyectos` pasa lo que quede
a `apps` como enlace de Notion, primero y con el título "Enlace del proyecto"
(id `url-<id del proyecto>`, para que dos dispositivos que migren a la vez
escriban lo mismo; si ya hay uno con esa dirección, no lo repite) y borra
`url`. Corre al arrancar y con cada llegada de la nube, así que también recoge
lo que escriba un dispositivo sin actualizar. Desde ahí es un enlace más: se
abre y se borra como los otros. Cuando no queden dispositivos viejos, se puede
retirar ese bloque y `proyectoUrl`.

## Pestaña "Fotos" de un proyecto

La última de la barra lateral del proyecto, debajo de Otras aplicaciones
(`proyectoPagina` `"fotos"`, `proyecto-fotos` en `index.html`), con su
contador. Enseña las fotos que se asignan al proyecto en **App Fotos** (la
app del Mac, «Mover a» › Proyecto de Recordatorios), en una cuadrícula de
cuadrados (`proyecto-fotos-grid`, `proyecto-foto`; los vídeos con ▶), de
la más antigua a la más reciente. Tocar una la abre en grande
(`foto-overlay`: la miniatura a su tamaño, fecha, "3 de 12", ‹ / › y las
flechas del teclado, Escape o un toque fuera cierran). **Solo lectura**: se
asignan y se quitan en App Fotos. **Solo escritorio**, como Búsquedas.

- **Datos** (los escribe App Fotos, `SubidaFotos.swift`; aquí no se escribe
  nunca): `recordatorios/fotosIndice/<proyecto>/<foto>` = `{f: fecha ISO,
  w, h, v: 1 si es vídeo}` y `recordatorios/fotosProyectos/<proyecto>/<foto>`
  = `{t: JPEG de 400 px por el lado largo, en base64}`. `<foto>` es el
  localIdentifier de Fotos con "/" → "_". No van en la copia de seguridad.
- El índice se escucha entero (listener + IndexedDB `fotosIndice`), para
  los contadores. Cada miniatura se pide **una vez**, al pintarla
  (`fotoMiniatura`: memoria → IndexedDB `fotoMin:<foto>` → `once` de la
  nube), y se guarda en el dispositivo, para gastar poca descarga.
  `podarMiniaturas` borra de IndexedDB las que ya no están en el índice.
- Código: `fotosDeProyecto`, `renderProyectoFotos`, `aplicarFotosIndice`,
  `abrirFoto`, `pintarFoto`, `moverFoto`, `cerrarFoto`.

## Borrados definitivos (que lo borrado no reaparezca)

El SDK web de Firebase encola las escrituras pendientes **solo en memoria**: si
se borra algo sin conexión (o el móvil suspende la app antes de que salga la
escritura) y luego se cierra la pestaña, esa escritura se pierde. La tarea
desaparece en el momento —el respaldo de IndexedDB sí se guardó—, pero en la
siguiente carga la nube la manda de vuelta y reaparece.

Solución: un **registro local de borrados** ("tumbas") en IndexedDB
(`deletedIds`, array de `{id, at}`), que **no** se sincroniza: hay que poder
apuntarlo sin conexión.

- `rememberDeleted(id)` / `rememberDeletedMany(ids)`: apuntan el borrado. Se
  llaman desde `deleteTask`, `clearDoneIn`, `deleteAgenda`, `deletePlanned`,
  `deleteHoy` y `deleteProyecto`. **Mover** una tarea de lista
  (`moveTaskToList`) no apunta nada: conserva el id.
- `applyDeleted(lista)`: quita de una lista recién llegada de la nube lo ya
  borrado aquí. Devuelve la **misma** lista si no sobraba nada, así el listener
  sabe (comparando con `!==`) si tiene que volver a subirla ya limpia.
- Cada listener de `startFirebaseSync` la aplica antes de adoptar los datos, y
  si sobraba algo llama a su `save*()` para que el borrado llegue por fin a la
  nube y al resto de dispositivos.
- Los ids son únicos en toda la app, así que el mismo registro sirve para todas
  las listas. Se podan a los 90 días (`DELETED_TTL_DAYS`) en cada carga.
