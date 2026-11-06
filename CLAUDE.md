# App Recordatorios

## QA
No usar herramientas de preview (screenshot, snapshot, eval, DOM inspection) para verificar cambios.
La usuaria hace el QA manualmente. Tras implementar, informar de los cambios y esperar.

## Sección Rutinas (🔁 del rail)

Rutinas ya no es una pestaña de Tareas: es una **sección del rail**, entre
✅ Tareas y 📁 Proyectos, con el 🔁 del ＋. Se ocultan la barra lateral de
Tareas, la barra inferior y el ＋ de móvil (`is-otra-seccion`), y lleva **su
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

## Listas de tareas

Son cinco, en este orden (barra lateral, menú de móvil, ＋ y campo Tipo):
**Tareas** (`tasks`), **Digital** (`digital`), **Desarrollos**
(`desarrollos`), **Compras** (`compras`) y **Recados** (`recados`), más
`sinTipo` (las que viven solo dentro de su proyecto) y el Inbox. Todas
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
`recados-filtro`; `proyectoTabs()` en
`app.js`) que abre un menú con **Todo**, **Sin proyecto** y **Con proyecto**.
Con un filtro puesto, el botón se queda resaltado (`is-filtrando`). Un toque
fuera o Escape cierran el menú (`cerrarFiltros`).

Por dentro va como las pestañas de Destacadas (`tabsEl`/`tabFilter`/`tabMatch`
de `renderList`; aquí `tabsEl` es el menú y hay además `filtroBtn`): filtra
solo las pendientes, y el resumen, el contador del rail y las completadas
siguen contando la lista entera. "Con proyecto" es que `taskProjectOf`
resuelva, así que una tarea cuyo proyecto se borró cuenta como sin proyecto.
La elección vive solo en memoria.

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
ningún atributo, **salvo** dos: `class="instr-check"` en un `<ul>`, que es lo
que marca una lista de casillas, y el `href` de un enlace (de las demás
etiquetas conserva el texto). Pegar entra como texto plano.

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

### Rutinas en la Agenda (semana del calendario)

Cada día de la pestaña **Agenda** muestra, además de lo suyo, las rutinas que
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
"Por estado" y el del campo Estado): **Empezado** (`curso`), **Sin empezar**
(`sinempezar`) y Completado. En las vistas "Por estado", entre Sin empezar y
Completados va además el bloque "En espera", que no es un estado (ver
"Proyectos En espera"). Ninguno tiene pestaña propia
(`tab: false`); los empezados se ven en la pestaña Empezados.

- **Abandonado** y **Aparcado** se quitaron. `migrarProyectos` pasa a
  Completado cualquier proyecto que aún tenga uno de los dos (al arrancar, con
  cada llegada de la nube y al importar una copia): sin eso, un estado que ya
  no existe contaría como Empezado. No se puede dejar "sin estado": sin
  `status`, un proyecto es Empezado.

- "Empezado" se llamaba **"En curso"**. Solo cambió el nombre: el id sigue
  siendo `curso`, que es también el de por defecto (un proyecto sin `status`
  cuenta como empezado), así que los datos no se tocaron. Donde este documento
  o el código dicen "En curso", es este estado.
- **Fecha de completado**: el proyecto guarda `completedAt` (ISO, como las
  tareas) al pasar a Completado, y la pierde al salir de él. Todo cambio de
  estado va por `setProyectoEstado` (ajustes, arrastre entre bloques "Por
  estado" y el modal Nuevo proyecto). Donde un byline enseña el estado (el del
  índice y el de la página del proyecto), sale `proyectoEstadoTexto`:
  "Completado hoy/ayer" o "Completado el 2 oct 2026" (`labelCompletada` con
  la palabra cambiada). Los que se completaron antes, o que pasó a Completado
  `migrarProyectos`, no tienen fecha y dicen solo "Completado".
- "Sin empezar" es nuevo. Como cualquier estado que no sea `curso`, sus tareas
  no salen en las listas (`isTaskProyectoParado`).

## Cards de Proyectos

En **todas** las pestañas de Proyectos (también las cards de los objetivos y
la lista de un objetivo), las filas van **sin sombra**, con un **borde suave**
(#A1A0A0 al 20 %) y, con ratón, al pasar por encima **suben 2px** y toman una
sombra ligera (sin movimiento con `prefers-reduced-motion`). Mientras se
arrastra un proyecto, este conserva su sombra y las de debajo no reaccionan.
Era el estilo de Empezados y Todos (la clase `is-cards-suaves`, retirada): las
reglas cuelgan ahora de `#proyectos-index .proyecto-item` / `.objetivo-item`.

## Pestaña "Objetivos" (Proyectos)

Primera pestaña de Proyectos, sola en su grupo (eje e id `"objetivos"`), con
un divisor debajo que la separa de Empezados (`proyectosGrupos`). Su contador
es el número de objetivos.

- **Objetivos**: un texto, en `objetivos` (`{id, text, seccion}`). Se crean con
  el + de la cabecera (sin sección) o con el + de una sección; tocar uno abre
  **su página** (ver abajo), y su ⚙️ abre el modal (`objetivo-overlay`):
  texto, sección y Eliminar. Cambiarlo de sección lo lleva al final de la
  nueva.
- **Secciones**: `objetivoSecciones` (`{id, name}`, en su orden). "+ Nueva
  sección" al final de la lista y ✎ en la cabecera de cada una
  (`obj-seccion-overlay`: nombre y Eliminar). Eliminar una sección **no**
  borra sus objetivos: pasan a "Sin sección", que solo sale si tiene alguno.
- Cada objetivo lleva a la derecha la chip **"✅ N/M"** (misma pinta que
  "📋 N", `proyecto-en-listas`): de los M proyectos de su diagrama que aún
  existen, N están Completados. Sin proyectos, no sale.
- Los bloques se pliegan como los del índice (`"obj:<id>"` en
  `seccionesPlegadas`). No hay arrastre.
- **Destacar**, como los proyectos: ☆/★ a la derecha del todo de la fila
  (detrás de la chip "✅ N/M"), que guarda `starred: true` en el objetivo
  (`objetivoDestacado`, `toggleObjetivoDestacado`). Solo cambia su pinta: el
  fondo y la estrella de una tarea destacada. **No se mueven**: se quedan en
  su sección y en su sitio (también en "Todos → Por objetivo"), sin bloque
  "Destacados" como el de los proyectos de Empezados.
- Datos: `recordatorios/objetivos` y `recordatorios/objetivoSecciones` +
  IndexedDB, con tumbas al borrar (`rememberDeleted`), y entran en la copia
  de seguridad.

Código: `renderObjetivos` (lo llama `renderProyectosIndex` en esa pestaña),
`objetivoSeccionDe`, `openObjetivoNew/Edit`, `openObjSeccionNew/Edit`.

### Página de un objetivo (su diagrama de proyectos)

Dentro de Proyectos, como la de un proyecto (`objetivo-detail`, nunca a la
vez que `proyectos-detail`; `renderProyectos` decide cuál se ve). La URL es
`#proyectos/objetivo/<id>` (`HASH_OBJETIVO`), así que al recargar se vuelve a
ella. Mientras está abierta, la pestaña del navegador se llama **"Objetivo"**
en vez de "Proyectos", con su propio icono (una O en lugar de la P,
`favicon-objetivo.svg`; `OBJETIVO_TAB` en `applySectionTab`, que
`renderProyectos` vuelve a llamar). La cabecera lleva "+ Añadir proyecto", 💬, 🔤 y ⚙️.

La barra lateral es **la suya**, como la de un proyecto (`is-proyecto`,
`renderProyectosTabs`): arriba "‹ Objetivos" (`closeObjetivoPagina`) y sus
pestañas (`objetivoPagina`, en memoria): **Notas**, un divisor,
**Proyectos**, que es el diagrama tal cual, y **Lista de proyectos** (ver
"Lista de proyectos de un objetivo"). Entre "‹ Objetivos" y las
pestañas va el **nombre del objetivo** (`app-nav-titulo`), y a la derecha de
"‹ Objetivos", en su misma fila (`app-nav-backrow`), el **⚙️ de sus ajustes**
(`app-nav-icon-btn`, como el de categorías del índice). En escritorio el
"‹ Objetivos", el título y el ⚙️ de la cabecera (`objetivo-back`,
`objetivo-detail-title`, `objetivo-settings-btn`) se ocultan, y el resto de
sus botones quedan a la derecha; en
móvil, que no tiene barra, se quedan. En su lugar, en la pestaña Proyectos, la
cabecera lleva el título **"Proyectos"** (`objetivo-pagina-title`, solo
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
  tildes y la lista de los que aún no están, completados al final; se queda
  abierto para añadir varios). Cada uno cae en el primer hueco libre de la
  rejilla (`huecoLibreObjetivo`). **Sin flechas.**
- **Crear uno nuevo**: botón "+ Crear proyecto" de la cabecera, a la derecha
  de "+ Añadir proyecto" (`objetivo-proyecto-new-btn`; no en Notas ni en
  móvil). Abre "Nuevo proyecto" (`openProyectoNew(tipo, cat, { objetivoId,
  nombre })`; `nombre`, opcional, lo rellena). Al crearlo
  entra en el diagrama del objetivo (`addProyectoAObjetivo`, primer hueco
  libre) y se sigue en su página: no se cambia de pestaña
  (`proyectoNewObjetivoId`; `addProyecto` devuelve el id).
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
- El título de la cabecera es "Lista de proyectos". El + de la cabecera (y el
  de los bloques "Por tipo") crea un proyecto que entra en el objetivo
  (`desdeListaObjetivo`), como "+ Crear proyecto" del diagrama.
- Abrir un proyecto desde aquí: su "‹ Objetivo" vuelve a esta pestaña
  (`objetivoVueltaPagina`).
- Arrastrar reordena solo entre los suyos: `commitOrder` los recoloca en los
  huecos que ya ocupaban en `proyectos`, sin mover el resto.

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
- El rectángulo es común: `enableProyectoMarquee(canvas, sel)`, con `sel` =
  `selProyecto` / `selObjetivo` (`get`/`set` del conjunto, `clear`,
  `update`, `toggle` y `movido`).
- El arrastre en grupo, también: `empezarGrupo` (al agarrar), `moverGrupo`
  (rígido, sin salirse por arriba ni por la izquierda) y `soltarGrupo`, que
  apunta textos y comentarios en el dueño del lienzo y los post-it con
  `lz.apuntarPostit`, y guarda una vez. Cada lienzo trae su `sel`,
  `apuntarPostit` y `alMover` (redibujar las flechas, en el de un proyecto).
- El post-it lleva el nombre, la categoría (u hoja) en su color y el estado
  con las pintas del de una tarea (`OBJ_POSTIT_ESTADO`): Empezado y
  **destacado** como "En proceso" 🔄; Empezado sin destacar, en blanco con
  ⏸️ (`cursoSinDestacar`); En espera 🕑, Completado ✅, Sin empezar en blanco.
  La × lo quita del objetivo (el proyecto sigue). Debajo de la ×, un ⚙️
  (`postit-ajustes`) abre "Ajustes del proyecto" (`openProyectoDetail`) sin
  salir del diagrama; sus cambios lo repintan por `renderProyectos`.
- Tocar un post-it abre el proyecto, y el "‹" de ese proyecto (barra y
  cabecera) dice **"‹ Objetivo"** y vuelve aquí (`objetivoVuelta`, que pasa
  `openProyectoTasks(id, vuelta)`). Elegir otra pestaña lo olvida.
- **Comentarios y textos sueltos**: los mismos del diagrama de un proyecto. Ese
  código va ahora por "lienzos" (`lienzoDeProyecto` / `lienzoDeObjetivo`:
  dueño, elemento, guardar, pintar y ajustar), y sus modales escriben en el
  que se está viendo (`lienzoAbierto`). Doble clic en el fondo = comentario.
- **Texto nuevo con el cursor** (solo en el de un objetivo): el 🔤 de la
  cabecera abre el modal sin posición (`openTextoNew(null, null)`) y, al
  aceptar, el texto va pegado al cursor (`texto-fantasma`, en el body, fijo y
  con el zoom del lienzo) hasta que se toca el lienzo: nace ahí, con su
  esquina en la punta del cursor (`puntoEnLienzo`). Un toque fuera del lienzo
  o Escape lo descartan. El toque se coge en captura, así que no llega a lo
  de debajo. Código: `empezarColocarTexto`, `cancelarColocarTexto`,
  `enLienzoColocando`. En el de un proyecto sigue naciendo arriba a la
  izquierda.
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

## Pestaña "En curso" retirada (Proyectos)

El estado "En curso" (`curso`) sigue existiendo, pero ya **no tiene pestaña**
(`tab: false` en `PROYECTO_ESTADOS`): sus proyectos se ven en **Empezados**, su
duplicada, que pasa a ser la primera pestaña y la de por defecto (al arrancar,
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
    está en una **subcategoría**, esta sí sale, en el color de su padre.

### Todos: por tipo, por plazo y por objetivo

Solo en el selector "Agrupar por:" de **Todos** (las de tipo no las tienen):

- **Por tipo**: un bloque por tipo (y "Sin tipo" si queda alguno), con su +
  para crear uno de ese tipo. Arrastrar cambia el tipo. El byline no lleva el
  tipo (ya lo dice el bloque).
- **Por plazo**: un bloque por plazo (`PROYECTO_PLAZOS`). Arrastrar cambia el
  plazo (`commitOrder`, eje `"plazo"`; el de por defecto no se guarda).
- **Por objetivo**: un bloque por objetivo, en el orden de su pestaña
  (`objetivosEnOrden`: sección a sección y luego los sin sección), con los
  proyectos de su diagrama, y "Sin objetivo" al final. Un proyecto en varios
  objetivos sale en cada uno, así que aquí **no se arrastra**
  (`data-sin-arrastre` en `proyectos-list`) y los bloques vacíos no se pintan.

Las tres, como "Por categoría": sin los apartados a mano y con los
completados aparte, en su sección plegable. Todos los bloques del índice se
pliegan (`seccionesPlegadas`, prefijos `"tipo:"`, `"plazo:"` y
`"objetivo:"`).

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
  Eliminar una categoría se lleva sus subcategorías, y los proyectos que
  apuntaran a cualquiera de ellas quedan sin categoría (lo avisa con el
  recuento). Código: `renderProyectoCatsEditor(force)` —`force` es un cambio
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
- La chip **"🎯 N"** (misma pinta que "📋 N", `proyecto-en-listas`) dice en
  cuántos objetivos está el proyecto (ver "Página de un objetivo"); el título
  lista cuáles. Va a la derecha de la "📋 N". En Empezados tiene su propio
  hueco fijo, que solo se reserva si algún objetivo tiene proyectos; en el
  resto, va delante del aviso de estado ("N accionables", etc.), incluso sin
  "📋 N".
- La chip "N accionables" (`proyecto-ready`) va en el color de la categoría
  del proyecto, en todas las pestañas salvo Empezados y **Todos**: ahí ese
  aviso ("N accionables", "En espera" o "Completado") y el progreso
  ("hechas/total") van como texto suelto al final del byline
  (`proyecto-prog`, `progEnByline` en `proyectoItemEl`). En Empezados solo
  sale el progreso: ni "N accionables", ni "En espera", ni "Completado". Las chips "📋 N" y
  "🎯 N" se quedan a la derecha de la fila.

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
  proyecto y el "✅ N/M" de la pestaña Objetivos. El diagrama pinta solo los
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
proyecto", `objetivoPickItemEl`). Tocar uno lo pasa al diagrama, al primer
hueco libre; "Añadir todos", de una vez. Al no quedar ninguno se cierra sola.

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
  categoría (`proyectosAgrupaPorCategoria`). En su byline va el estado y, al
  final, el motivo con 🕑 delante.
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
(pastillas) e "Implica desorden en casa".
El espaciado entre campos es la misma regla CSS que la de los ajustes.

- El **estado** viene puesto siempre en "Sin empezar", también en Empezados
  (donde, si se deja así, el proyecto no se vería: ver el punto siguiente). Se
  guarda como en los ajustes: sin `status` si es Empezado.
- Si la pestaña de ahora no va a enseñar el proyecto nuevo, se pasa a
  Empezados si nace empezado y, si no, a la pestaña de su tipo.

- Se guarda la **hoja** en `category` (la subcategoría si se eligió, si no la
  categoría), como en los ajustes.
- El **plazo** viene puesto con el que se está viendo en Empezados (en el resto
  de pestañas, el de por defecto) y, al crear, Empezados pasa al plazo del
  proyecto nuevo para no perderlo de vista.
- Código compartido con los ajustes: `fillSubcatSelect(select, wrap, padre,
  elegido)` y `pintarPlazoTabs(cont, actual)`. `addProyecto(text, category,
  tipo, { plazo, desorden })`.

## Tareas de proyectos destacados o con desorden

En las listas (Tareas, Compras, Recados… todo lo que pinta `renderList`):

- Una tarea **pendiente** de un proyecto **destacado** sale destacada aunque
  ella no lo esté: fondo y ★, y sube con las destacadas al ordenar
  (`tareaDestacadaPorProyecto`, `tareaDestacada`). Se lee en vivo, no se guarda
  en la tarea: quitar el destacado del proyecto se lo quita a ella. Esa ★ no
  se quita desde la tarea (`is-por-proyecto`, el botón no hace nada).
- **No** la mete en la pestaña Destacadas (`ctxRutinas` sigue filtrando por la
  ★ propia, `starred`), ni cambia nada en Hoy, la Agenda o el tablero del
  proyecto, que no enseñan la estrella (`hideStar`).
- Si su proyecto lleva **desorden**, la tarea muestra 🔥 a la izquierda de la
  estrella (`task-desorden`).

Cambiar el destacado o el desorden de un proyecto repinta las listas.

El destacado de un proyecto se cambia con la ☆/★ de su fila (solo en las
pestañas que la enseñan) o, desde cualquier sitio, con el interruptor
**Destacado** de "Ajustes del proyecto", justo encima de "Implica desorden en
casa" (`proyecto-detail-starred`). Los dos escriben el mismo `starred`.

## Barra lateral dentro de un proyecto

Con un proyecto abierto, la barra lateral de Proyectos (`proyectos-nav`, clase
`is-proyecto`) deja de ser la del índice: sin el título "Proyectos" ni el ⚙️
de categorías, arriba lleva **‹ Proyectos** (vuelve al índice,
`closeProyectoTasks`) y una sola pestaña, **Tareas**, que es la página del
proyecto tal cual. Lo pinta `renderProyectosTabs`. En escritorio el
"‹ Proyectos" de la cabecera de la página (`proyecto-tasks-back`) se oculta,
porque ya está en la barra; en móvil, que no tiene barra, se queda.

Sus pestañas son Plan de proyecto, un divisor (`app-nav-sep`), Tareas y
Búsquedas. Las dos últimas llevan contador (`nav-count`, como las listas del
rail): Tareas, solo las **pendientes** del proyecto (`proyectoTasks`, sin
completadas); Búsquedas, todas las suyas. A diferencia del rail, sale también
a 0.
`renderProyectoBusquedas` repinta la barra para que el de Búsquedas siga al
crear o borrar una.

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
cursiva, listas con puntos y numeradas, y enlaces. Sin lista de casillas.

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

Última pestaña de la barra lateral del proyecto, debajo de "Tareas"
(`proyectoPagina`: `"plan"` | `"tareas"` | `"busquedas"`, en memoria; cada
proyecto se abre por el Plan). Guarda conversaciones con un asistente: título, enlace y
aplicación (**ChatGPT** o **Claude**, `APPS_BUSQUEDA`, con su logo en SVG).

- Se guardan en el proyecto, en `busquedas` (`{id, title, url, app}`, como
  `apps`), y se pintan con la misma lista que "Otras aplicaciones"
  (`pintarEnlaces`): logo, título, ↗ (pestaña nueva) y 🗑.
- En esa pestaña, la cabecera cambia "+ Nueva tarea" por **"+ Crear"**
  (`proyecto-busqueda-add-btn`) y se ocultan las pestañas Diagrama/Listas y los
  botones del lienzo (`renderProyectoTasks`).
- "+ Crear" abre el **mismo modal** que "Otras aplicaciones"
  (`openProyectoAppNew(campo)`, `DESTINOS_ENLACE`): cambia su título y las
  aplicaciones que ofrece. `appEnlace` busca en los dos catálogos.
- **Solo escritorio**: en móvil no hay barra lateral, así que no se llega.

## Panel "Otras aplicaciones" (Proyectos)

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
