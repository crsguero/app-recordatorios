# App Recordatorios

## QA
No usar herramientas de preview (screenshot, snapshot, eval, DOM inspection) para verificar cambios.
La usuaria hace el QA manualmente. Tras implementar, informar de los cambios y esperar.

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

Son tres: **Tareas** (`tasks`), **Compras** (`compras`) y **Recados**
(`recados`), más `sinTipo` (las que viven solo dentro de su proyecto). Todas
comparten el mismo motor: un contexto (`ctxTareas`, `ctxCompras`, `ctxRecados`)
que pasa por `renderList`, su `save*()` y su clave en Firebase/IndexedDB.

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

Tras crearla se cierra el panel y, si se venía de la subpágina de Planificadas,
también esta, para dejar a la vista la lista de Rutinas.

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
existan, y sin instrucciones no se enseña ni la etiqueta. Convertir una rutina
en tarea (`plannedToTask`) las pierde: la tarea no tiene dónde guardarlas.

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
- "Sin empezar" es nuevo. Como cualquier estado que no sea `curso`, sus tareas
  no salen en las listas (`isTaskProyectoParado`).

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
eje `"todos"`, id `"todos"`, en el grupo de los estados) llevan arriba dos
pestañas (`proyectos-vista`, `renderProyectosVista`; `proyectosConVistas()`):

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
  - Arrastrar un proyecto a otro bloque le cambia la categoría (`commitOrder`);
    reordenar dentro del mismo bloque no toca su subcategoría.
  - En el byline, la categoría (que ya dice su bloque) se sustituye por su
    **estado** (`proyecto-estado`, color neutro como el tipo). Si el proyecto
    está en una **subcategoría**, esta sí sale, en el color de su padre.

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
- La chip "N accionables" (`proyecto-ready`) va en el color de la categoría
  del proyecto, en todas las pestañas.

Código: `proyectosFiltros`, `proyectosGrupos` (el orden de las pestañas),
`renderProyectosIndex`.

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
  en los de "Todos" y las de tipo, que sí los cuentan) ni en el del rail (`proyectoEnEspera`, `proyectosFiltros`, `renderProyectosIndex`).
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
tienen sentido una vez creado (estado, vista de diagrama, eliminar): Nombre
(`date-input`, a todo el ancho y sin sombra), Categoría y Subcategoría (el
**selector con color**, `colorSelect`; la subcategoría solo sale si la
categoría tiene alguna), Tipo, Plazo (pastillas) e "Implica desorden en casa".
El espaciado entre campos es la misma regla CSS que la de los ajustes.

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

## Barra lateral dentro de un proyecto

Con un proyecto abierto, la barra lateral de Proyectos (`proyectos-nav`, clase
`is-proyecto`) deja de ser la del índice: sin el título "Proyectos" ni el ⚙️
de categorías, arriba lleva **‹ Proyectos** (vuelve al índice,
`closeProyectoTasks`) y una sola pestaña, **Tareas**, que es la página del
proyecto tal cual. Lo pinta `renderProyectosTabs`. En escritorio el
"‹ Proyectos" de la cabecera de la página (`proyecto-tasks-back`) se oculta,
porque ya está en la barra; en móvil, que no tiene barra, se queda.

## Pestaña "Búsquedas" de un proyecto

Segunda pestaña de la barra lateral del proyecto, debajo de "Tareas"
(`proyectoPagina`: `"tareas"` | `"busquedas"`, en memoria; cada proyecto se
abre por Tareas). Guarda conversaciones con un asistente: título, enlace y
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
  `deleteHoy`, `deleteProyecto` y `plannedToTask`. **Mover** una tarea de lista
  (`moveTaskToList`, `taskToPlanned`) no apunta nada: conserva el id.
- `applyDeleted(lista)`: quita de una lista recién llegada de la nube lo ya
  borrado aquí. Devuelve la **misma** lista si no sobraba nada, así el listener
  sabe (comparando con `!==`) si tiene que volver a subirla ya limpia.
- Cada listener de `startFirebaseSync` la aplica antes de adoptar los datos, y
  si sobraba algo llama a su `save*()` para que el borrado llegue por fin a la
  nube y al resto de dispositivos.
- Los ids son únicos en toda la app, así que el mismo registro sirve para todas
  las listas. Se podan a los 90 días (`DELETED_TTL_DAYS`) en cada carga.
