(function () {
  "use strict";

  const list = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");
  const doneSection = document.getElementById("done-section");
  const doneList = document.getElementById("done-list");
  const toggleDoneBtn = document.getElementById("toggle-done");
  const clearDoneBtn = document.getElementById("clear-done");
  const summary = document.getElementById("summary");

  // Vista Recados (segunda lista, misma funcionalidad sin planificadas auto)
  const recadosList = document.getElementById("recados-list");
  const recadosEmpty = document.getElementById("recados-empty");
  const recadosDoneSection = document.getElementById("recados-done-section");
  const recadosDoneList = document.getElementById("recados-done-list");
  const recadosToggleDone = document.getElementById("recados-toggle-done");
  const recadosClearDone = document.getElementById("recados-clear-done");
  const recadosSummary = document.getElementById("recados-summary");

  // Vista Compras (cuarta lista, igual que Recados)
  const comprasList = document.getElementById("compras-list");
  const comprasEmpty = document.getElementById("compras-empty");
  const comprasDoneSection = document.getElementById("compras-done-section");
  const comprasDoneList = document.getElementById("compras-done-list");
  const comprasToggleDone = document.getElementById("compras-toggle-done");
  const comprasClearDone = document.getElementById("compras-clear-done");
  const comprasSummary = document.getElementById("compras-summary");

  // Vistas Digital y Desarrollos (listas como Compras, entre Tareas y Compras)
  const digitalList = document.getElementById("digital-list");
  const digitalEmpty = document.getElementById("digital-empty");
  const digitalDoneSection = document.getElementById("digital-done-section");
  const digitalDoneList = document.getElementById("digital-done-list");
  const digitalToggleDone = document.getElementById("digital-toggle-done");
  const digitalClearDone = document.getElementById("digital-clear-done");
  const digitalSummary = document.getElementById("digital-summary");

  const desarrollosList = document.getElementById("desarrollos-list");
  const desarrollosEmpty = document.getElementById("desarrollos-empty");
  const desarrollosDoneSection = document.getElementById(
    "desarrollos-done-section"
  );
  const desarrollosDoneList = document.getElementById("desarrollos-done-list");
  const desarrollosToggleDone = document.getElementById(
    "desarrollos-toggle-done"
  );
  const desarrollosClearDone = document.getElementById("desarrollos-clear-done");
  const desarrollosSummary = document.getElementById("desarrollos-summary");

  // Vista Con Fer: la sexta lista, igual que Compras
  const conferList = document.getElementById("confer-list");
  const conferEmpty = document.getElementById("confer-empty");
  const conferDoneSection = document.getElementById("confer-done-section");
  const conferDoneList = document.getElementById("confer-done-list");
  const conferToggleDone = document.getElementById("confer-toggle-done");
  const conferClearDone = document.getElementById("confer-clear-done");
  const conferSummary = document.getElementById("confer-summary");

  // Vista Inbox: tareas aún sin tipo, para apuntar deprisa y repartir después
  const inboxForm = document.getElementById("inbox-form");
  const inboxInput = document.getElementById("inbox-input");
  const inboxList = document.getElementById("inbox-list");
  const inboxEmpty = document.getElementById("inbox-empty");
  const inboxDoneSection = document.getElementById("inbox-done-section");
  const inboxDoneList = document.getElementById("inbox-done-list");
  const inboxToggleDone = document.getElementById("inbox-toggle-done");
  const inboxClearDone = document.getElementById("inbox-clear-done");
  const inboxSummary = document.getElementById("inbox-summary");

  // Vista Proyectos: no son tareas (no se completan). Título; sus enlaces, en "Otras aplicaciones".
  const proyectosListEl = document.getElementById("proyectos-list");
  const proyectosEmpty = document.getElementById("proyectos-empty");
  const proyectosDoneSection = document.getElementById("proyectos-done-section");
  const proyectosDoneList = document.getElementById("proyectos-done-list");
  const proyectosToggleDone = document.getElementById("proyectos-toggle-done");
  const proyectosClearDone = document.getElementById("proyectos-clear-done");
  const proyectosAddBtn = document.getElementById("proyectos-add-btn");
  // Estados del proyecto: barra lateral (escritorio) y pestañas del índice (móvil)
  const proyectosTabsEl = document.getElementById("proyectos-tabs");
  const proyectosVistaEl = document.getElementById("proyectos-vista");
  const proyectosAgruparEl = document.getElementById("proyectos-agrupar");
  const proyectosAgruparSelect = document.getElementById("proyectos-agrupar-select");
  const objetivosAgruparEl = document.getElementById("objetivos-agrupar");
  const objetivosAgruparSelect = document.getElementById(
    "objetivos-agrupar-select"
  );
  // "Por objetivo", que se quita del selector en la lista de un objetivo
  const agruparOpcionObjetivo = proyectosAgruparSelect.querySelector(
    'option[value="objetivo"]'
  );
  const proyectosTitleEl = document.getElementById("proyectos-title");
  const proyectosNavEl = document.getElementById("proyectos-nav");
  const proyectosNavItemsEl = document.getElementById("proyectos-nav-items");
  // Página de un proyecto (sus tareas), dentro de la misma pestaña
  const proyectosIndexEl = document.getElementById("proyectos-index");
  const proyectosDetailEl = document.getElementById("proyectos-detail");
  const proyectoTasksBack = document.getElementById("proyecto-tasks-back");
  const proyectoSettingsBtn = document.getElementById("proyecto-settings-btn");
  const proyectoTasksTitle = document.getElementById("proyecto-tasks-title");
  const proyectoTasksByline = document.getElementById("proyecto-tasks-byline");
  const proyectoTasksList = document.getElementById("proyecto-tasks-list");
  const proyectoTasksTabs = document.getElementById("proyecto-tasks-tabs");
  const proyectoVistasWrap = document.getElementById("proyecto-vistas");
  const proyectoVistasBtn = document.getElementById("proyecto-vistas-btn");
  const proyectoVistasMenu = document.getElementById("proyecto-vistas-menu");
  const proyectoTaskForm = document.getElementById("proyecto-task-form");
  const proyectoTaskInput = document.getElementById("proyecto-task-input");
  const proyectoTaskListSel = document.getElementById("proyecto-task-list");
  const proyectoTaskOverlay = document.getElementById("proyecto-task-overlay");
  const proyectoTaskAddBtn = document.getElementById("proyecto-task-add-btn");
  const proyectoTaskModalTitle = document.getElementById(
    "proyecto-task-modal-title"
  );
  const proyectoTaskCancel = document.getElementById("proyecto-task-cancel");
  const proyectoTasksCanvas = document.getElementById("proyecto-tasks-canvas");
  // Vista "Listado" de la página del proyecto (`renderProyectoListado`)
  const proyectoListadoEl = document.getElementById("proyecto-listado");
  const proyectoListadoList = document.getElementById("proyecto-listado-list");
  const proyectoListadoEmpty = document.getElementById("proyecto-listado-empty");
  const proyectoListadoDone = document.getElementById("proyecto-listado-done-section");
  const proyectoListadoDoneList = document.getElementById("proyecto-listado-done-list");
  const proyectoListadoToggle = document.getElementById("proyecto-listado-toggle-done");
  let proyectoListadoDoneVisible = false; // en memoria
  let proyectoOpenId = null; // proyecto cuya página de tareas está abierta
  // Página de un objetivo (su diagrama de proyectos), también dentro de
  // Proyectos. Nunca a la vez que la de un proyecto.
  const objetivoDetailEl = document.getElementById("objetivo-detail");
  const objetivoDetailTitle = document.getElementById("objetivo-detail-title");
  const objetivoCanvas = document.getElementById("objetivo-canvas");
  const objetivoPaginaTitle = document.getElementById("objetivo-pagina-title");
  // El marco del lienzo y los controles de su zoom (`aplicarZoomObjetivo`)
  const objetivoMarco = document.getElementById("objetivo-marco");
  const objetivoZoomEl = document.getElementById("objetivo-zoom");
  const objetivoZoomOut = document.getElementById("objetivo-zoom-out");
  const objetivoZoomNivel = document.getElementById("objetivo-zoom-nivel");
  const objetivoZoomIn = document.getElementById("objetivo-zoom-in");
  const objetivoZoomTodo = document.getElementById("objetivo-zoom-todo");
  const ZOOM_MIN = 0.1;
  const ZOOM_PASO = 1.25;
  const objetivoZooms = new Map(); // id del objetivo → zoom, si no es 100 %
  let objetivoOpenId = null; // objetivo cuya página está abierta
  // Objetivo desde cuyo diagrama se abrió el proyecto que se está viendo: al
  // salir del proyecto se vuelve a él, no al índice
  let objetivoVuelta = null;
  let proyectoTasksTab = "grafo"; // "grafo" | "lista" | "listado" (no se persiste)
  // Pestaña de la barra lateral del proyecto abierto: "plan" | "tareas" |
  // "busquedas" | "apps" (no se persiste). Cada proyecto se abre por "plan"; en móvil,
  // que no tiene barra lateral para cambiar de pestaña, por "tareas".
  function proyectoPaginaInicial() {
    return window.matchMedia("(max-width: 767px)").matches ? "tareas" : "plan";
  }
  let proyectoPagina = proyectoPaginaInicial();
  // Lo mismo en la página de un objetivo: "notas" | "proyectos" (su
  // diagrama) | "lista" (sus proyectos, como "Todos") | "tareas" (las de sus
  // proyectos). Se abre por las Notas;
  // en móvil, por los Proyectos.
  function objetivoPaginaInicial() {
    return window.matchMedia("(max-width: 767px)").matches
      ? "proyectos"
      : "notas";
  }
  let objetivoPagina = objetivoPaginaInicial();
  // ¿Se está viendo la "Lista de proyectos" de un objetivo? Se pinta con el
  // índice de Proyectos, como "Todos", pero solo con los suyos
  function enListaObjetivo() {
    return objetivoPagina === "lista" && !!getObjetivoOpen();
  }
  // A qué pestaña del objetivo vuelve el "‹ Objetivo" de un proyecto abierto
  // desde él: "proyectos" (el diagrama) o "lista"
  let objetivoVueltaPagina = "proyectos";
  // Filtro del índice de Proyectos: una sola pestaña, de uno de los dos ejes.
  // Por estado se ven todos los de ese estado (de cualquier tipo) y por tipo
  // todos los de ese tipo (en cualquier estado).
  let proyectosSel = { eje: "estado", id: "empezados" };
  // Pestañas personalizadas de Proyectos ({id, name, filtro?, agrupar?}, eje
  // "personal"; ver "Pestañas personalizadas (Proyectos)"). Hasta que se lean
  // del dispositivo (`…Cargadas`) no se da ninguna por desaparecida.
  let proyectosPersonales = [];
  let proyectosPersonalesCargadas = false;
  // Cómo se agrupan las pestañas de tipo (Quiero, Necesito…): "categoria" o
  // "estado". Una sola elección para todas.
  let proyectosTipoVista = "categoria";
  // Y "Todos", con su selector "Agrupar por:": "categoria", "estado", "tipo",
  // "plazo" u "objetivo". Aparte de la de las de tipo, que no tienen las tres
  // últimas.
  let proyectosTodosAgrupar = "categoria";
  // "Agrupar por:" de Objetivos > Todos (ver `objetivosBloques`)
  let objetivosAgrupar = "categoria";
  // Y la "Lista de proyectos" de un objetivo, con su propio "Agrupar por:" (las
  // de "Todos" menos "objetivo"). Una sola elección para todos los objetivos.
  let objetivoListaAgrupar = "categoria";
  // El plazo elegido en la pestaña que filtra por plazo ("Empezados"). Empieza
  // sin elegir: el de por defecto lo resuelve `plazoVista()`, porque
  // PROYECTO_PLAZO_DEF se declara más abajo que esta variable.
  let proyectosPlazoVista = null;

  // Vista Rutinas: tareas automáticas (planificadas + lactancia)

  // Vista Rutinas (interna: repeticiones): las copias que generan las
  // planificadas, sin las destacadas que acompañan a "Destacadas".
  const repeticionesList = document.getElementById("repeticiones-list");
  const repeticionesEmpty = document.getElementById("repeticiones-empty");
  const repeticionesDoneSection = document.getElementById(
    "repeticiones-done-section"
  );
  const repeticionesDoneList = document.getElementById("repeticiones-done-list");
  const repeticionesToggleDone = document.getElementById(
    "repeticiones-toggle-done"
  );
  const repeticionesClearDone = document.getElementById(
    "repeticiones-clear-done"
  );
  const repeticionesSummary = document.getElementById("repeticiones-summary");

  // Vista "En espera": tareas, compras y recados con una fecha futura. No
  // tiene array propio: lee de las tres listas y las junta en una sola.
  const esperaList = document.getElementById("espera-list");
  const esperaEmpty = document.getElementById("espera-empty");
  const esperaDoneSection = document.getElementById("espera-done-section");
  const esperaDoneList = document.getElementById("espera-done-list");
  const esperaToggleDone = document.getElementById("espera-toggle-done");
  const esperaClearDone = document.getElementById("espera-clear-done");
  const esperaSummary = document.getElementById("espera-summary");

  // Etiqueta de procedencia que acompaña a una tarea en su 2ª línea (el
  // byline): va en singular, porque nombra a esa tarea y no a la lista entera.
  const ORIGEN = {
    tareas: "Tarea",
    digital: "Digital",
    desarrollos: "Desarrollo",
    compras: "Compra",
    recados: "Recado",
    confer: "Con Fer",
    rutinas: "Rutina",
    inbox: "Inbox",
    // Las de otras apps nombran la app, no un tipo de tarea nuestro (igual que
    // el byline de la Previsión semanal). En Cuanto antes no la llevan: allí se
    // reconocen por el color, pero en la Agenda conviven con todo lo demás.
    lactancia: "App lactancia",
    appTareas: "App tareas",
  };

  /* ---------- Contextos de lista (Destacadas / Recados) ----------
     Ambas listas comparten toda la lógica (render, modal, drag, completadas).
     Cada contexto sabe de qué array leer/escribir y en qué DOM pintar. */
  // Filtros de las cinco listas: el embudo enseña una barra con dos
  // selectores, Proyecto y Objetivo (`crearSelectorFiltro`). El de Proyecto
  // se traduce a `tabFilter` ("all" | "sin" | "con" | "proyectos" |
  // "excluye"), que filtra como las tabs de "Destacadas" (`tabMatch`).
  // Cuenta como con proyecto solo si el proyecto aún existe, igual que el
  // byline.
  // Órdenes de las cinco listas (botón Ordenar). "def" es el de siempre; los
  // demás se aplican sobre las pendientes ya filtradas, sin perder ese orden
  // entre empates (sort estable). `chip`: lo que dice su chip.
  const ORDENES_LISTA = [
    { id: "def", label: "Por defecto" },
    {
      id: "piensos",
      label: "Más pensamientos primero",
      chip: "Más 🤔 primero",
      cmp: (a, b) => (b.pensamientos || 0) - (a.pensamientos || 0),
    },
  ];

  // Operadores de los selectores Proyecto / Objetivo de la barra de filtros
  // (el "contiene ▾" de cada uno). Por dentro: "incluye" / "excluye" con la
  // lista de marcados, "sin" (está vacío) y "con" (no está vacío).
  const FILTRO_OPS = [
    { id: "incluye", label: "Contiene" },
    { id: "excluye", label: "No contiene" },
    { id: "sin", label: "Está vacío" },
    { id: "con", label: "No está vacío" },
  ];
  const filtroOpLabel = (id) =>
    (FILTRO_OPS.find((op) => op.id === id) || FILTRO_OPS[0]).label;

  // Saca `tabFilter` (lo que filtra de verdad) del selector Proyecto:
  // "sin" / "con" tal cual; "incluye" = "proyectos" y "excluye" =
  // "excluye", pero solo con alguno marcado (sin ninguno, no filtra).
  function syncFiltroProyecto(ctx) {
    const modo = ctx.proyectoModo;
    const n = ctx.proyectosElegidos.size;
    ctx.tabFilter =
      modo === "con" || modo === "sin"
        ? modo
        : modo === "incluye" && n
        ? "proyectos"
        : modo === "excluye" && n
        ? "excluye"
        : "all";
  }

  // Quita el filtro por proyecto (vuelve a "contiene" sin nada marcado)
  function quitarFiltroProyecto(ctx) {
    ctx.proyectoModo = "incluye";
    ctx.proyectosElegidos.clear();
    ctx.tabFilter = "all";
  }

  // Un selector de la barra de filtros (Proyecto u Objetivo), como el de
  // Notion: la pastilla y, al tocarla, su desplegable con "<Nombre> contiene
  // ▾" (el operador, con su propio menú), "Quitar", un buscador y la lista
  // de opciones con casillas. Lo pinta `pintarSelectorFiltro`.
  // `ops`: los ids de `FILTRO_OPS` que ofrece (por defecto, los cuatro)
  function crearSelectorFiltro(nombre, placeholder, ops) {
    const wrap = document.createElement("div");
    wrap.className = "filtro-sel";
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "filtro-pill";
    pill.setAttribute("aria-haspopup", "true");
    pill.setAttribute("aria-expanded", "false");
    const pillTexto = document.createElement("span");
    pillTexto.className = "filtro-pill-texto";
    pillTexto.textContent = nombre;
    const flecha = document.createElement("span");
    flecha.className = "filtro-pill-flecha";
    flecha.setAttribute("aria-hidden", "true");
    flecha.textContent = "▾";
    pill.append(pillTexto, flecha);
    const pop = document.createElement("div");
    pop.className = "filtro-pop";
    pop.hidden = true;
    const head = document.createElement("div");
    head.className = "filtro-pop-head";
    const etiqueta = document.createElement("span");
    etiqueta.className = "filtro-pop-nombre";
    etiqueta.textContent = nombre;
    const opWrap = document.createElement("div");
    opWrap.className = "filtro-op";
    const opBtn = document.createElement("button");
    opBtn.type = "button";
    opBtn.className = "filtro-op-btn";
    opBtn.setAttribute("aria-haspopup", "true");
    opBtn.setAttribute("aria-expanded", "false");
    const opMenu = document.createElement("div");
    opMenu.className = "filtro-op-menu";
    opMenu.setAttribute("role", "menu");
    opMenu.hidden = true;
    FILTRO_OPS.filter((op) => !ops || ops.includes(op.id)).forEach((op) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filtro-op-opcion";
      b.dataset.op = op.id;
      b.setAttribute("role", "menuitemradio");
      b.textContent = op.label;
      opMenu.appendChild(b);
    });
    opWrap.append(opBtn, opMenu);
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "filtro-pop-quitar";
    quitar.textContent = "Quitar";
    quitar.hidden = true;
    head.append(etiqueta, opWrap, quitar);
    const buscar = document.createElement("input");
    buscar.type = "search";
    buscar.className = "filtro-pop-buscar";
    buscar.placeholder = placeholder;
    buscar.setAttribute("aria-label", placeholder);
    buscar.autocomplete = "off";
    const lista = document.createElement("div");
    lista.className = "filtro-pop-lista";
    lista.setAttribute("role", "listbox");
    lista.setAttribute("aria-multiselectable", "true");
    pop.append(head, buscar, lista);
    wrap.append(pill, pop);
    return { nombre, wrap, pill, pillTexto, pop, opBtn, opMenu, quitar, buscar, lista, query: "" };
  }

  // Pinta un selector: la pastilla (con lo elegido, y resaltada si filtra),
  // el operador, "Quitar" y la lista de opciones (`items`: {id, name, color,
  // n}), filtrada por el buscador. Con "está vacío" / "no está vacío" no
  // hay buscador ni lista.
  function pintarSelectorFiltro(sel, modo, elegidos, items, efectivo) {
    const conLista = modo === "incluye" || modo === "excluye";
    const nombres = items.filter((it) => elegidos.has(it.id)).map((it) => it.name);
    sel.pillTexto.textContent = !efectivo
      ? sel.nombre
      : sel.nombre +
        ": " +
        (conLista
          ? (modo === "excluye" ? "no contiene " : "") + nombres.join(", ")
          : filtroOpLabel(modo).toLowerCase());
    sel.pill.title = sel.pillTexto.textContent;
    sel.pill.classList.toggle("is-filtrando", !!efectivo);
    sel.opBtn.textContent = filtroOpLabel(modo).toLowerCase() + " ▾";
    sel.opMenu.querySelectorAll("[data-op]").forEach((b) =>
      b.setAttribute("aria-checked", b.dataset.op === modo ? "true" : "false")
    );
    sel.quitar.hidden = modo === "incluye" && !elegidos.size;
    sel.buscar.hidden = !conLista;
    const el = sel.lista;
    el.hidden = !conLista;
    if (!conLista) return;
    const scroll = el.scrollTop;
    el.innerHTML = "";
    const q = textoBuscable(sel.query.trim());
    const visibles = q ? items.filter((it) => textoBuscable(it.name).includes(q)) : items;
    if (!visibles.length) {
      const vacio = document.createElement("div");
      vacio.className = "filtro-vacio";
      vacio.textContent = q ? "Sin resultados" : "No hay opciones";
      el.appendChild(vacio);
      return;
    }
    visibles.forEach((it) => {
      const op = document.createElement("button");
      op.type = "button";
      op.className = "filtro-pop-op";
      op.dataset.id = it.id;
      op.setAttribute("role", "option");
      op.setAttribute("aria-selected", elegidos.has(it.id) ? "true" : "false");
      op.title = it.name;
      const casilla = document.createElement("span");
      casilla.className = "filtro-pop-casilla";
      casilla.setAttribute("aria-hidden", "true");
      const chip = document.createElement("span");
      chip.className = "filtro-pop-chip";
      chip.textContent = it.name;
      if (it.color) {
        chip.style.color = it.color.text;
        chip.style.background = it.color.bg;
      }
      op.append(casilla, chip);
      if (it.n) {
        const n = document.createElement("span");
        n.className = "filtro-pop-n";
        n.textContent = it.n;
        op.appendChild(n);
      }
      el.appendChild(op);
    });
    el.scrollTop = scroll;
  }

  // Los dos selectores de una lista. Proyecto: los proyectos con alguna
  // pendiente en ella (más los marcados), por nombre, con el color de su
  // categoría. Objetivo: los objetivos con alguna pendiente (por sus
  // proyectos) más los marcados, en el orden de la pestaña Objetivos.
  function pintarSelectoresFiltro(ctx, pendingAll) {
    const cuentaP = new Map();
    const cuentaO = new Map();
    pendingAll.forEach((t) => {
      const p = taskProjectOf(t);
      if (!p) return;
      cuentaP.set(p.id, (cuentaP.get(p.id) || 0) + 1);
      objetivos.forEach((o) => {
        if (objetivoTieneProyecto(o, p.id)) cuentaO.set(o.id, (cuentaO.get(o.id) || 0) + 1);
      });
    });
    const itemsP = proyectos
      .filter((p) => cuentaP.has(p.id) || ctx.proyectosElegidos.has(p.id))
      .sort((a, b) => (a.text || "").localeCompare(b.text || "", "es"))
      .map((p) => ({
        id: p.id,
        name: p.text || "Sin nombre",
        color: proyectoCatColores(p.category),
        n: cuentaP.get(p.id) || 0,
      }));
    pintarSelectorFiltro(
      ctx.selProyecto,
      ctx.proyectoModo,
      ctx.proyectosElegidos,
      itemsP,
      ctx.tabFilter !== "all"
    );
    const itemsO = objetivosEnOrden()
      .filter((o) => cuentaO.has(o.id) || ctx.objetivosElegidos.has(o.id))
      .map((o) => ({ id: o.id, name: objetivoNombre(o) || "Sin nombre", color: null, n: cuentaO.get(o.id) || 0 }));
    pintarSelectorFiltro(
      ctx.selObjetivo,
      ctx.objetivoModo,
      ctx.objetivosElegidos,
      itemsO,
      !!objetivoFiltroEfectivo(ctx)
    );
  }

  // La lupa de la cabecera de una lista (delante de `antesDe`), su campo de
  // búsqueda y las chips del filtro puesto, debajo del subtítulo (entre
  // ellos, `barraEl`, la barra de filtros, si la lista la tiene). Lo usan
  // las cinco listas (`proyectoTabs`) y el Inbox. Ver `conectarBuscador`.
  function crearBuscadorLista(antesDe, plural, barraEl) {
    // Chips del filtro puesto, debajo del subtítulo de la cabecera: el
    // número de resultados y una chip por filtro, con su × para quitarlo
    const chipsEl = document.createElement("div");
    chipsEl.className = "filtro-chips";
    chipsEl.hidden = true;
    // Buscador: la lupa, a la izquierda del embudo, abre un campo debajo del
    // subtítulo (encima de las chips). Ver `conectarBuscador`.
    const buscarBtn = document.createElement("button");
    buscarBtn.type = "button";
    buscarBtn.className = "header-icon-btn filtro-btn lista-buscar-btn";
    buscarBtn.setAttribute("aria-label", "Buscar " + plural);
    buscarBtn.setAttribute("aria-expanded", "false");
    buscarBtn.title = "Buscar " + plural;
    buscarBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M16 16l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
      "</svg>";
    if (antesDe) antesDe.parentNode.insertBefore(buscarBtn, antesDe);
    const buscarWrap = document.createElement("div");
    buscarWrap.className = "lista-buscar";
    buscarWrap.hidden = true;
    const buscarInput = document.createElement("input");
    buscarInput.type = "search";
    buscarInput.className = "lista-buscar-input";
    buscarInput.placeholder = "Buscar " + plural + "…";
    buscarInput.setAttribute("aria-label", "Buscar " + plural);
    buscarInput.autocomplete = "off";
    buscarWrap.appendChild(buscarInput);
    const header = antesDe.closest(".app-header");
    header.appendChild(buscarWrap);
    if (barraEl) header.appendChild(barraEl);
    header.appendChild(chipsEl);
    return { chipsEl, buscarBtn, buscarWrap, buscarInput };
  }

  function proyectoTabs(filtroId, plural, vacio) {
    const filtro = document.getElementById(filtroId);
    const elegidos = new Set();
    // Objetivos marcados en el selector Objetivo: salen las tareas de los
    // proyectos asignados a alguno de ellos (o a ninguno, con "no
    // contiene"). Va aparte del `tabFilter` y se suma a él.
    const objetivosElegidos = new Set();
    // Barra de filtros: el embudo la enseña u oculta. Lleva los dos
    // selectores, Proyecto y Objetivo.
    const barraEl = document.createElement("div");
    barraEl.className = "filtro-barra";
    barraEl.hidden = true;
    const selProyecto = crearSelectorFiltro("Proyecto", "Seleccionar uno o varios proyectos…");
    const selObjetivo = crearSelectorFiltro("Objetivo", "Seleccionar uno o varios objetivos…");
    barraEl.append(selProyecto.wrap, selObjetivo.wrap);
    const { chipsEl, buscarBtn, buscarWrap, buscarInput } = crearBuscadorLista(
      filtro,
      plural,
      barraEl
    );
    // Ordenar: a la derecha del embudo, con el mismo tipo de menú. Por
    // defecto o "Más pensamientos primero" (`ctx.orden`, en memoria).
    const ordenWrap = document.createElement("div");
    ordenWrap.className = "filtro-proyecto lista-orden";
    const ordenBtn = document.createElement("button");
    ordenBtn.type = "button";
    ordenBtn.className = "header-icon-btn filtro-btn";
    ordenBtn.setAttribute("aria-haspopup", "true");
    ordenBtn.setAttribute("aria-expanded", "false");
    ordenBtn.setAttribute("aria-label", "Ordenar " + plural);
    ordenBtn.title = "Ordenar " + plural;
    ordenBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
      '<path d="M7 4v16M7 20l-3.5-3.5M7 20l3.5-3.5M17 20V4M17 4l-3.5 3.5M17 4l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      "</svg>";
    const ordenMenu = document.createElement("div");
    ordenMenu.className = "filtro-menu";
    ordenMenu.setAttribute("role", "menu");
    ordenMenu.hidden = true;
    ORDENES_LISTA.forEach((op) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filtro-opcion";
      b.dataset.orden = op.id;
      b.setAttribute("role", "menuitemradio");
      b.textContent = op.label;
      ordenMenu.appendChild(b);
    });
    ordenWrap.append(ordenBtn, ordenMenu);
    filtro.parentNode.insertBefore(ordenWrap, filtro.nextSibling);
    // ＋ de la cabecera, a la derecha de todo: atajo del ＋ flotante con el
    // tipo de esta lista ya elegido (el id del filtro es "<tipo>-filtro",
    // que es la clave de esa lista en el ＋)
    const tipoFab = filtroId.replace(/-filtro$/, "");
    const crearBtn = document.createElement("button");
    crearBtn.type = "button";
    crearBtn.className = "header-add-btn lista-crear-btn";
    crearBtn.textContent = "+";
    crearBtn.setAttribute("aria-label", "Crear en esta lista");
    crearBtn.title = "Crear en esta lista";
    crearBtn.addEventListener("click", () => openFabCon(tipoFab));
    filtro.parentNode.appendChild(crearBtn);
    return {
      ordenBtn,
      ordenMenu,
      orden: "def",
      // `tabsEl` es la barra (sin `data-tab`: los selectores van aparte)
      tabsEl: barraEl,
      barraEl,
      filtroBtn: filtro.querySelector(".filtro-btn"),
      selProyecto,
      selObjetivo,
      // Operador del selector Proyecto ("incluye" / "excluye" / "sin" /
      // "con"). `tabFilter` sale de aquí (`syncFiltroProyecto`).
      proyectoModo: "incluye",
      objetivosElegidos,
      // Operador del selector Objetivo (los mismos cuatro)
      objetivoModo: "incluye",
      chipsEl,
      buscarBtn,
      buscarWrap,
      buscarInput,
      busqueda: "",
      plural,
      // Las cinco listas con filtro son las que llevan el 🤔 de pensamientos
      itemOpts: { piensos: true },
      proyectosElegidos: elegidos,
      tabFilter: "all",
      tabMatch: (t, v) => {
        const p = taskProjectOf(t);
        if (v === "proyectos") return !!p && elegidos.has(p.id);
        // "No contiene": las de un proyecto que no es de los marcados (las
        // que no tienen proyecto, no)
        if (v === "excluye") return !!p && !elegidos.has(p.id);
        return (v === "con") === !!p;
      },
      emptyTexts: {
        objetivos: "No hay " + plural + " de los proyectos de estos objetivos.",
        "objetivo-con": "No hay " + plural + " de proyectos con objetivo.",
        "objetivo-sin": "No hay " + plural + " de proyectos sin objetivo.",
        "objetivo-excluye": "No hay " + plural + " fuera de estos objetivos.",
        buscar: "No hay " + plural + " que coincidan con la búsqueda.",
        all: vacio,
        sin: "No hay " + plural + " sin proyecto.",
        con: "No hay " + plural + " de ningún proyecto.",
        proyecto: "No hay " + plural + " de este proyecto.",
        proyectos: "No hay " + plural + " de estos proyectos.",
        excluye: "No hay " + plural + " fuera de estos proyectos.",
      },
    };
  }

  // ¿Es la tarea de un proyecto asignado (diagrama o pendientes) a alguno de
  // estos objetivos?
  function tareaEnObjetivos(t, ids) {
    const p = taskProjectOf(t);
    if (!p) return false;
    return objetivos.some(
      (o) => ids.indexOf(o.id) !== -1 && objetivoTieneProyecto(o, p.id)
    );
  }

  // Objetivo "no está vacío" / "está vacío": la tarea es de un proyecto que
  // está (o no) asignado a algún objetivo. Sin proyecto no entra en
  // ninguna de las dos.
  function tareaObjetivoModo(t, modo) {
    const p = taskProjectOf(t);
    if (!p) return false;
    const con = objetivos.some((o) => objetivoTieneProyecto(o, p.id));
    return modo === "con" ? con : !con;
  }

  // Lo que filtra de verdad el selector Objetivo: "con" / "sin" tal cual;
  // "incluye" / "excluye" solo con algún objetivo marcado; si no, "".
  function objetivoFiltroEfectivo(ctx) {
    const modo = ctx.objetivoModo;
    if (modo === "con" || modo === "sin") return modo;
    if ((modo === "incluye" || modo === "excluye") && ctx.objetivosElegidos.size)
      return modo;
    return "";
  }

  // ¿Pasa la tarea el selector Objetivo? "No contiene" deja las de un
  // proyecto con objetivo, pero ninguno de los marcados (las de un proyecto
  // sin objetivo o sin proyecto, no).
  function tareaPasaObjetivo(ctx, t, efectivo) {
    if (!efectivo) return true;
    if (efectivo === "con" || efectivo === "sin") return tareaObjetivoModo(t, efectivo);
    const ids = [...ctx.objetivosElegidos];
    if (efectivo === "incluye") return tareaEnObjetivos(t, ids);
    return tareaObjetivoModo(t, "con") && !tareaEnObjetivos(t, ids);
  }

  // Quita el filtro por objetivo (vuelve a "contiene" sin nada marcado)
  function quitarFiltroObjetivo(ctx) {
    ctx.objetivoModo = "incluye";
    ctx.objetivosElegidos.clear();
  }

  // Las chips del filtro puesto (en la cabecera de la lista): cuántas
  // pendientes salen de cuántas, la chip de la búsqueda ("🔍 texto") y la
  // del orden, con su × para quitarlas, y con más de un filtro (contando
  // Proyecto y Objetivo, que se ven en sus pastillas), "Limpiar todo". Sin
  // filtro, nada.
  function pintarChipsFiltro(ctx, tabValue, n, total) {
    const el = ctx.chipsEl;
    el.innerHTML = "";
    const busqueda = (ctx.busqueda || "").trim();
    // El orden elegido (si no es el de por defecto) también lleva su chip
    const orden = ORDENES_LISTA.find((op) => op.id === ctx.orden && op.cmp);
    const objEfectivo = objetivoFiltroEfectivo(ctx);
    const filtros = [!!busqueda, !!orden, tabValue !== "all", !!objEfectivo].filter(
      Boolean
    ).length;
    el.hidden = !filtros;
    if (ctx.buscarBtn) ctx.buscarBtn.classList.toggle("is-filtrando", !!busqueda);
    if (el.hidden) return;
    const cuenta = document.createElement("span");
    cuenta.className = "filtro-chips-cuenta";
    cuenta.textContent =
      n + " de " + total + " " + (total === 1 ? ctx.plural.replace(/s$/, "") : ctx.plural);
    el.appendChild(cuenta);
    const chip = (quitar, texto) => {
      const c = document.createElement("span");
      c.className = "filtro-chip";
      const t = document.createElement("span");
      t.className = "filtro-chip-texto";
      t.textContent = texto;
      t.title = texto;
      const x = document.createElement("button");
      x.type = "button";
      x.className = "filtro-chip-quitar";
      x.dataset.quitar = quitar;
      x.setAttribute("aria-label", "Quitar filtro " + texto);
      x.textContent = "×";
      c.append(t, x);
      el.appendChild(c);
    };
    if (busqueda) chip("buscar", "🔍 " + busqueda);
    if (orden) chip("orden", "↓ " + orden.chip);
    if (filtros > 1) {
      const todo = document.createElement("button");
      todo.type = "button";
      todo.className = "filtro-chips-limpiar";
      todo.dataset.quitar = "all";
      todo.textContent = "Limpiar todo";
      el.appendChild(todo);
    }
  }

  // Tareas y Rutinas comparten el mismo array `tasks`; se distinguen por filtro:
  //  - Tareas: solo las manuales (sin sourcePlannedId).
  //  - Rutinas: las automáticas (planificadas) + las externas de lactancia.
  const ctxTareas = {
    noun: "tarea",
    items: () => tasks,
    setItems: (v) => (tasks = v),
    save: () => save(),
    filter: (t) => !t.sourcePlannedId && !isTaskHidden(t),
    listEl: list,
    doneListEl: doneList,
    emptyEl: emptyState,
    doneSectionEl: doneSection,
    toggleBtn: toggleDoneBtn,
    summaryEl: summary,
    doneVisible: false,
    plannedRank: false,
    ...proyectoTabs("tareas-filtro", "tareas", "No hay tareas aquí. ¡Añade una con el +! 🎉"),
  };
  // Hubo una pestaña "Destacadas" (vista `rutinas`, `ctxRutinas`) con las
  // tareas y los recados destacados más las rutinas. Se quitó: las
  // destacadas se ven en su lista y las rutinas, en la sección Rutinas.
  const ctxRepeticiones = {
    noun: "tarea",
    items: () => tasks,
    setItems: (v) => (tasks = v),
    save: () => save(),
    // Igual que en "Destacadas": "Añadir a Hoy" no saca la repetición de aquí
    // (se ve en las dos partes), y las bloqueadas por su proyecto aún no tocan.
    filter: (t) => !isTaskHidden(t) && !!t.sourcePlannedId,
    listEl: repeticionesList,
    doneListEl: repeticionesDoneList,
    emptyEl: repeticionesEmpty,
    doneSectionEl: repeticionesDoneSection,
    toggleBtn: repeticionesToggleDone,
    summaryEl: repeticionesSummary,
    doneVisible: false,
    plannedRank: true,
    externalPending: () => lactPending().concat(atareasPending()),
    externalDone: () => lactDone().concat(atareasDone()),
  };
  const ctxRecados = {
    noun: "recado",
    items: () => recados,
    setItems: (v) => (recados = v),
    save: () => saveRecados(),
    filter: (t) => !isTaskHidden(t),
    listEl: recadosList,
    doneListEl: recadosDoneList,
    emptyEl: recadosEmpty,
    doneSectionEl: recadosDoneSection,
    toggleBtn: recadosToggleDone,
    summaryEl: recadosSummary,
    doneVisible: false,
    plannedRank: false,
    ...proyectoTabs("recados-filtro", "recados", "No hay recados aquí. ¡Añade uno con el +! 🎉"),
  };
  const ctxCompras = {
    noun: "compra",
    items: () => compras,
    setItems: (v) => (compras = v),
    save: () => saveCompras(),
    filter: (t) => !isTaskHidden(t),
    listEl: comprasList,
    doneListEl: comprasDoneList,
    emptyEl: comprasEmpty,
    doneSectionEl: comprasDoneSection,
    toggleBtn: comprasToggleDone,
    summaryEl: comprasSummary,
    doneVisible: false,
    plannedRank: false,
    ...proyectoTabs("compras-filtro", "compras", "No hay compras aquí. ¡Añade una con el +! 🎉"),
  };
  // Digital y Desarrollos: dos listas más, iguales que Compras
  const ctxDigital = {
    noun: "tarea",
    items: () => digital,
    setItems: (v) => (digital = v),
    save: () => saveDigital(),
    filter: (t) => !isTaskHidden(t),
    listEl: digitalList,
    doneListEl: digitalDoneList,
    emptyEl: digitalEmpty,
    doneSectionEl: digitalDoneSection,
    toggleBtn: digitalToggleDone,
    summaryEl: digitalSummary,
    doneVisible: false,
    plannedRank: false,
    ...proyectoTabs("digital-filtro", "tareas", "No hay tareas aquí. ¡Añade una con el +! 🎉"),
  };
  const ctxDesarrollos = {
    noun: "desarrollo",
    items: () => desarrollos,
    setItems: (v) => (desarrollos = v),
    save: () => saveDesarrollos(),
    filter: (t) => !isTaskHidden(t),
    listEl: desarrollosList,
    doneListEl: desarrollosDoneList,
    emptyEl: desarrollosEmpty,
    doneSectionEl: desarrollosDoneSection,
    toggleBtn: desarrollosToggleDone,
    summaryEl: desarrollosSummary,
    doneVisible: false,
    plannedRank: false,
    ...proyectoTabs("desarrollos-filtro", "desarrollos", "No hay desarrollos aquí. ¡Añade uno con el +! 🎉"),
  };
  // Con Fer: las cosas que hacer con Fer, otra lista igual que Compras
  const ctxConFer = {
    noun: "tarea",
    items: () => conFer,
    setItems: (v) => (conFer = v),
    save: () => saveConFer(),
    filter: (t) => !isTaskHidden(t),
    listEl: conferList,
    doneListEl: conferDoneList,
    emptyEl: conferEmpty,
    doneSectionEl: conferDoneSection,
    toggleBtn: conferToggleDone,
    summaryEl: conferSummary,
    doneVisible: false,
    plannedRank: false,
    ...proyectoTabs("confer-filtro", "tareas", "No hay tareas aquí. ¡Añade una con el +! 🎉"),
  };
  // Inbox: tareas sin tipo, a la espera de que se les elija uno (el campo
  // Tipo del panel las mueve a su lista). Se ven todas, tengan la fecha que
  // tengan: ninguna otra vista las enseña, así que esconderlas las perdería.
  const ctxInbox = {
    noun: "tarea",
    items: () => inbox,
    setItems: (v) => (inbox = v),
    save: () => saveInbox(),
    filter: () => true,
    listEl: inboxList,
    doneListEl: inboxDoneList,
    emptyEl: inboxEmpty,
    doneSectionEl: inboxDoneSection,
    toggleBtn: inboxToggleDone,
    summaryEl: inboxSummary,
    doneVisible: false,
    plannedRank: false,
    // Las que traen algo en Notas lo avisan en la fila
    itemOpts: { showNota: true },
    // Buscador, como el de las cinco listas (sin filtros ni orden): la lupa
    // va al final de la cabecera
    ...crearBuscadorLista(
      document.getElementById("inbox-buscar-sitio"),
      "tareas"
    ),
    busqueda: "",
    plural: "tareas",
    emptyTexts: {
      buscar: "No hay tareas que coincidan con la búsqueda.",
      all: "El Inbox está vacío. ¡Apunta algo arriba! 📥",
    },
  };
  // "En espera": lo que espera a que llegue su fecha, venga de donde venga.
  // Las nativas salen de `tasks` y las otras dos listas entran por
  // `extraPending`, como los recados destacados en "Destacadas". Los objetos
  // son los reales, así que se editan y completan desde aquí igual que en su
  // lista, y al cumplirse la fecha desaparecen solas de esta vista.
  const ctxEspera = {
    noun: "tarea",
    items: () => tasks,
    setItems: (v) => (tasks = v),
    save: () => save(),
    // Las de un proyecto parado tampoco asoman por aquí: "ninguna lista"
    filter: (t) => isTaskWaiting(t) && !isTaskProyectoParado(t),
    extraPending: () => {
      const espera = (t) => isTaskWaiting(t) && !isTaskProyectoParado(t);
      return digital
        .filter(espera)
        .concat(desarrollos.filter(espera))
        .concat(recados.filter(espera))
        .concat(compras.filter(espera))
        .concat(conFer.filter(espera));
    },
    // Lista mixta: cada una dice de qué lista viene
    originOf: (t) => origenDeLista(t),
    // Las apartadas a mano llevan su motivo en el byline
    // y, como la fecha, en una línea aparte bajo la procedencia y el proyecto
    itemOpts: { showMotivo: true, splitDateLine: true },
    // Por fecha, la más cercana primero: es el orden en que van a volver. Las
    // apartadas a mano no vuelven solas, así que van al final.
    sortPending: (arr) =>
      arr.slice().sort((a, b) => {
        const va = isTaskWaitingByDate(a) ? a.dateStart || "" : "";
        const vb = isTaskWaitingByDate(b) ? b.dateStart || "" : "";
        if (!va !== !vb) return va ? -1 : 1;
        return va.localeCompare(vb);
      }),
    listEl: esperaList,
    doneListEl: esperaDoneList,
    emptyEl: esperaEmpty,
    doneSectionEl: esperaDoneSection,
    toggleBtn: esperaToggleDone,
    summaryEl: esperaSummary,
    doneVisible: false,
    plannedRank: false,
  };

  // Tareas sin tipo: existen solo dentro de su proyecto. Al no pintarse en
  // ninguna vista, su contexto no tiene DOM; solo sirve para leerlas, guardarlas
  // y moverlas de sitio (el resto de la app las trata como a cualquier tarea).
  const ctxSinTipo = {
    noun: "tarea",
    items: () => sinTipo,
    setItems: (v) => (sinTipo = v),
    save: () => saveSinTipo(),
  };

  // Etiqueta de procedencia de una tarea nuestra según la lista en la que vive
  // (por defecto, Tarea). La usan las vistas que mezclan listas.
  function origenDeLista(t) {
    if (recados.indexOf(t) !== -1) return ORIGEN.recados;
    if (compras.indexOf(t) !== -1) return ORIGEN.compras;
    if (digital.indexOf(t) !== -1) return ORIGEN.digital;
    if (desarrollos.indexOf(t) !== -1) return ORIGEN.desarrollos;
    if (conFer.indexOf(t) !== -1) return ORIGEN.confer;
    return ORIGEN.tareas;
  }

  // Busca una tarea por id en cualquiera de las listas. Las que están en
  // `tasks` van a Tareas o a Rutinas según si son automáticas (planificadas).
  function findTaskEntry(id) {
    let item = tasks.find((t) => t.id === id);
    if (item)
      return {
        item: item,
        ctx: item.sourcePlannedId ? ctxRepeticiones : ctxTareas,
      };
    item = recados.find((t) => t.id === id);
    if (item) return { item: item, ctx: ctxRecados };
    item = compras.find((t) => t.id === id);
    if (item) return { item: item, ctx: ctxCompras };
    item = digital.find((t) => t.id === id);
    if (item) return { item: item, ctx: ctxDigital };
    item = desarrollos.find((t) => t.id === id);
    if (item) return { item: item, ctx: ctxDesarrollos };
    item = conFer.find((t) => t.id === id);
    if (item) return { item: item, ctx: ctxConFer };
    item = sinTipo.find((t) => t.id === id);
    if (item) return { item: item, ctx: ctxSinTipo };
    item = inbox.find((t) => t.id === id);
    if (item) return { item: item, ctx: ctxInbox };
    return null;
  }

  /* ---------- Firebase (mismo proyecto que la app de tareas) ----------
     Las cuentas de acceso son compartidas por ser el mismo proyecto. Los
     datos de esta app viven en la ruta "recordatorios" para no mezclarse
     con los de otras apps. Todas las cuentas con login comparten estos datos. */
  const firebaseConfig = {
    apiKey: "AIzaSyDEBCJbasCSAH_o6L-VR63LLxoL9IM9BWk",
    authDomain: "app-tareas-f38e5.firebaseapp.com",
    databaseURL:
      "https://app-tareas-f38e5-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "app-tareas-f38e5",
    storageBucket: "app-tareas-f38e5.firebasestorage.app",
    messagingSenderId: "991941627960",
    appId: "1:991941627960:web:7a6eeedda963354e3596cd",
  };
  firebase.initializeApp(firebaseConfig);
  const fdb = firebase.database();
  const fauth = firebase.auth();
  const FB_ROOT = "recordatorios"; // ruta raíz de esta app en la base de datos
  const FB_KEY = "tasks"; // recordatorios/tasks = array de tareas
  const FB_KEY_PLANNED = "planned"; // recordatorios/planned = tareas planificadas
  const FB_KEY_RECADOS = "recados"; // recordatorios/recados = segunda lista
  // recordatorios/pendientes = lista retirada; solo se lee para vaciarla
  const FB_KEY_PENDIENTES = "pendientes";
  const FB_KEY_COMPRAS = "compras"; // recordatorios/compras = cuarta lista
  // recordatorios/sinTipo = tareas sin tipo (solo dentro de su proyecto)
  const FB_KEY_SIN_TIPO = "sinTipo";
  const FB_KEY_INBOX = "inbox"; // recordatorios/inbox = tareas aún sin tipo
  const FB_KEY_DIGITAL = "digital"; // recordatorios/digital = lista Digital
  const FB_KEY_DESARROLLOS = "desarrollos"; // recordatorios/desarrollos
  const FB_KEY_CONFER = "conFer"; // recordatorios/conFer
  const FB_KEY_PROYECTOS = "proyectos"; // recordatorios/proyectos = proyectos (título, enlaces en `apps`)
  // recordatorios/proyectoSecciones: las secciones del índice de Proyectos, que
  // sustituyó el tipo del proyecto. Solo se conserva la clave para borrar lo que
  // quedara guardado de entonces.
  const FB_KEY_PRO_SECCIONES = "proyectoSecciones";
  // recordatorios/seccionesCurso = secciones de la pestaña "En curso" de
  // Proyectos. Otra clave que la de arriba: esa la sigue borrando la limpieza.
  const FB_KEY_SECCIONES_CURSO = "seccionesCurso";
  // recordatorios/proyectoCategorias = las categorías de los proyectos
  const FB_KEY_PRO_CATEGORIAS = "proyectoCategorias";
  // recordatorios/catPaleta = los tonos cambiados de la paleta de categorías
  // (se editan en el Sistema de diseño)
  const FB_KEY_CAT_PALETA = "catPaleta";
  const IDB_KEY_CAT_PALETA = "catPaleta";
  // recordatorios/tiempoLibreWidgets = los widgets del panel "Tiempo libre"
  const FB_KEY_TL_WIDGETS = "tiempoLibreWidgets";
  const IDB_KEY_TL_WIDGETS = "tiempoLibreWidgets";
  // recordatorios/tiempoLibreSecciones = las secciones de ese panel
  const FB_KEY_TL_SECCIONES = "tiempoLibreSecciones";
  const IDB_KEY_TL_SECCIONES = "tiempoLibreSecciones";
  // recordatorios/ordenListas = orden de las cinco listas en la navegación
  const FB_KEY_ORDEN_LISTAS = "ordenListas";
  // recordatorios/calendarioIOS = los eventos del calendario del iPhone, que
  // escribe un atajo de iOS (ver "Eventos del calendario de iOS"). Aquí solo se
  // lee: la app no escribe nunca en este nodo.
  const FB_KEY_CAL_IOS = "calendarioIOS";
  const IDB_KEY_CAL_IOS = "calendarioIOS";
  const IDB_KEY_ORDEN_LISTAS = "ordenListas";
  // recordatorios/planHorario = {inicio, fin} del horario de Planificación >
  // Semana cuando solo había uno. Ya no se escribe: se lee para sembrar el
  // primero de los horarios (ver planHorarios).
  const FB_KEY_PLAN_HORARIO = "planHorario";
  const IDB_KEY_PLAN_HORARIO = "planHorario";
  // recordatorios/planHorarios = los horarios (pestañas) de la Semana
  const FB_KEY_PLAN_HORARIOS = "planHorarios";
  const IDB_KEY_PLAN_HORARIOS = "planHorarios";
  // El que se ve, solo en este dispositivo (IndexedDB)
  const IDB_KEY_PLAN_HORARIO_SEL = "planHorarioSel";
  // recordatorios/planBloques = bloques de Planificación > Semana
  const FB_KEY_PLAN_BLOQUES = "planBloques";
  const IDB_KEY_PLAN_BLOQUES = "planBloques";
  // recordatorios/objetivos y recordatorios/objetivoSecciones = la pestaña
  // "Objetivos" de Proyectos (ver "Objetivos")
  const FB_KEY_OBJETIVOS = "objetivos";
  const FB_KEY_OBJ_SECCIONES = "objetivoSecciones";
  const FB_KEY_HOY ="hoy"; // recordatorios/hoy = tareas del día (mañana/tarde)
  // recordatorios/hoyFijadas = tareas de otras apps (lactancia / App tareas)
  // fijadas a "Durante el día". Las nuestras no lo necesitan: llevan `hoyDia`
  // encima. Las externas se reconstruyen en cada render, así que la marca no
  // puede vivir en ellas y la guardamos aquí, sin tocar los datos de esas apps.
  const FB_KEY_HOY_FIJADAS = "hoyFijadas";
  const FB_KEY_AGENDA = "agenda"; // recordatorios/agenda = tareas por día de la semana
  // recordatorios/dayOrder = orden manual de cada día de la semana (1-7),
  // común a la sección "Durante el día" de Hoy y a la pestaña Agenda.
  const FB_KEY_DAY_ORDER = "dayOrder";

  /* ---------- Integración con App lactancia (misma base de datos) ----------
     Mostramos en la lista "Tareas" las tareas de App lactancia (Mamá › Tareas),
     que viven en la raíz "lactancia". No son nuestras: solo las leemos y, al
     completar/borrar, escribimos la tarea concreta que cambia (nunca el nodo
     entero: eso deshacía cambios recientes de la propia App lactancia).
     lactancia ya escucha esos nodos y refleja el cambio solo. Esquema allí:
     { id, texto, hecha, creada, completada?, auto?, fecha?, desde?, banoFecha?, extra? } */
  const LACT_ROOT = "lactancia";
  // La plantilla de "Durante el día" de lactancia se lee (no se escribe) por su
  // toggle "Añadir a Hoy": ver LACT_NODE_PLANTILLA.
  const LACT_NODES = [
    "tareas-mama",
    "tareas-antes-extraccion",
    "tareas-extraccion",
  ];
  let lactRaw = { "tareas-mama": [], "tareas-antes-extraccion": [] }; // copias vivas de la nube
  const lactRemoto = {};   // último snapshot de cada nodo, tal cual llegó
  const lactSynced = {};   // nodo -> true cuando ya ha llegado su primer snapshot
  let lactOutbox = [];     // cambios hechos sin conexión, pendientes de subir
  const IDB_KEY_LACT_OUTBOX = "lactOutbox";
  /* ¿Podemos escribir en un nodo de lactancia fiándonos de lo que tenemos en
     memoria? Solo con el websocket vivo (fbOnline) y el nodo ya recibido. Sin
     eso, el cambio va a `lactOutbox` y se aplica al reconectar sobre datos
     frescos: escribir el array entero desde una copia vieja deshacía lo que
     acabara de hacer la propia App lactancia. */
  function lactFiable(node) { return fbReady && fbOnline && !!lactSynced[node]; }

  /* ---------- Integración con App tareas (misma base de datos) ----------
     App tareas (titulada "Rutinas") es dueña de la raíz: sus tareas están en el
     array raíz `tasks`. Mostramos en Rutinas las de la pestaña Cristina
     (owner === "cristina"; ausente = cristina) y, al completar/borrar, reescribimos
     ese array. App tareas ya lo escucha y refleja el cambio solo. Las tareas no
     tienen id estable: se identifican por su índice en el array vivo `atRaw`. */
  const AT_ROOT = "tasks";
  let atRaw = []; // copia viva del array raíz (ambos owners: cristina y fernando)
  // Plantillas de App tareas (raíz `detail-tasks`: {title, repeat, weekday
  // '0'=Dom…'6'=Sáb, owner, enabled}). Solo lectura: las semanales de Cristina
  // se muestran en la previsión semanal de Planificadas.
  const AT_DETAIL_ROOT = "detail-tasks";
  let atDetailRaw = [];
  let atDetailKeys = []; // su clave en Firebase, posición a posición

  /* ---------- Respaldo local (IndexedDB) ----------
     Usamos IndexedDB en lugar de localStorage porque los archivos abiertos
     con file:// comparten un mismo localStorage pequeño; IndexedDB tiene
     mucho más espacio. Mantenemos la lista en memoria (tasks) para que el
     resto del código siga siendo síncrono. */
  const LEGACY_KEY = "mis-tareas.v1"; // datos antiguos guardados en localStorage
  const DB_NAME = "app-recordatorios";
  const STORE = "kv";
  const IDB_KEY = "tasks";
  const IDB_KEY_PLANNED = "planned";
  const IDB_KEY_RECADOS = "recados";
  const IDB_KEY_PENDIENTES = "pendientes";
  const IDB_KEY_COMPRAS = "compras";
  const IDB_KEY_SIN_TIPO = "sinTipo";
  const IDB_KEY_INBOX = "inbox";
  const IDB_KEY_DIGITAL = "digital";
  const IDB_KEY_DESARROLLOS = "desarrollos";
  const IDB_KEY_CONFER = "conFer";
  const IDB_KEY_PROYECTOS = "proyectos";
  const IDB_KEY_PRO_SECCIONES = "proyectoSecciones";
  const IDB_KEY_SECCIONES_CURSO = "seccionesCurso";
  const IDB_KEY_PRO_CATEGORIAS = "proyectoCategorias";
  const IDB_KEY_OBJETIVOS = "objetivos";
  const IDB_KEY_OBJ_SECCIONES = "objetivoSecciones";
  // Secciones de "En curso" plegadas (ids; "" = Sin sección). Solo de este
  // dispositivo: es cómo se mira, no un dato, y no se sincroniza.
  const IDB_KEY_SECCIONES_PLEGADAS = "seccionesCursoPlegadas";
  // La pestaña elegida en Proyectos: solo de este dispositivo, no se sincroniza
  const IDB_KEY_PROYECTOS_TAB = "proyectosTab";
  // El "Agrupar por:" de la pestaña Tareas de un objetivo, igual: de este
  // dispositivo
  const IDB_KEY_OBJ_TAREAS_AGRUPAR = "objetivoTareasAgrupar";
  // "Agrupar por:" de Objetivos > Todos (solo este dispositivo)
  const IDB_KEY_OBJETIVOS_AGRUPAR = "objetivosAgrupar";
  // Pestaña de Planificación (Semana, Calendario, Listado; solo este
  // dispositivo)
  const IDB_KEY_PLAN_VISTA = "planVista";
  const IDB_KEY_HOY = "hoy";
  const IDB_KEY_HOY_FIJADAS = "hoyFijadas";
  const IDB_KEY_AGENDA = "agenda";
  const IDB_KEY_DAY_ORDER = "dayOrder";
  // Registro local de lo borrado en este dispositivo (ver "Borrados definitivos")
  const IDB_KEY_DELETED = "deletedIds";
  let db = null;
  let fbReady = false; // true cuando Firebase está autenticado y escuchando
  let fbOnline = false; // true mientras el websocket con la nube está vivo
  let appStarted = false; // evita arrancar la app dos veces

  let tasks = [];
  let recados = []; // segunda lista (misma funcionalidad, sin planificadas auto)
  let pendientes = []; // lista retirada: solo de paso hacia `tasks`
  let compras = []; // cuarta lista (igual que recados)
  let digital = []; // lista Digital (igual que compras)
  let desarrollos = []; // lista Desarrollos (igual que compras)
  let conFer = []; // lista Con Fer (igual que compras)
  // Tareas sin tipo: solo viven en su proyecto, fuera de las listas de tareas
  let sinTipo = [];
  // Inbox: tareas apuntadas sin tipo, hasta que se les elija uno
  let inbox = [];
  // Proyectos: {id, text, url, category, tipo, status}. No se completan. El
  // orden del array es el orden del índice. `tipo` es obligatorio desde que
  // sustituyó a las secciones: solo están sin él los de antes, que se reparten
  // a mano desde el bloque "Sin tipo" que sale mientras queden.
  let proyectos = [];
  // Secciones de la antigua pestaña "En curso" de Proyectos: {id, name}, en su
  // orden, y cada proyecto apuntaba a la suya con `seccion`. Ya no hay
  // pantalla que las use: solo se conservan (nube, IndexedDB y copia).
  let seccionesCurso = [];
  let seccionesPlegadas = new Set(); // ver IDB_KEY_SECCIONES_PLEGADAS
  // Widgets de "Tiempo libre": {id, lista}, en el orden en que se ven
  let tiempoLibreWidgets = [];
  let tiempoLibreSecciones = []; // {id, name}, en su orden
  // Chip "‹ Volver a Tiempo libre": la lista que se abrió desde un widget
  // (mientras se siga en ella se ve el chip) y su temporizador
  let tlVolverVista = null;
  let tlVolverTimer = null;
  // Orden de las cinco listas en la barra lateral y el menú de móvil: ids de
  // vista. Vacío = el de siempre (el del HTML).
  let ordenListas = [];
  // Planificación > Semana: sus horarios, cada uno una pestaña con sus
  // propios bloques y sus horas de inicio y fin del día (enteras, 0–24):
  // {id, name, inicio, fin}, en su orden. El primero, el de cuando solo
  // había uno, tiene id fijo (PLAN_HORARIO_PRINCIPAL), para que dos
  // dispositivos que lo siembren a la vez escriban lo mismo.
  var PLAN_HORARIO_DEF = { inicio: 8, fin: 23 };
  var PLAN_HORARIO_PRINCIPAL = "principal";
  var planHorarios = [];
  var planHorarioSel = PLAN_HORARIO_PRINCIPAL; // id del que se ve
  // Y sus bloques: {id, horario (el id del suyo), dias ([1 = lunes … 7 = domingo], uno o varios: sale
  // en todos a la misma hora), desde, hasta (minutos
  // desde las 0:00), tipo ("libre" | "objetivo" | "proyecto"), refId (el
  // objetivo o proyecto), text y category (los de uno libre)}
  var planBloques = [];
  // Pestaña "Objetivos" de Proyectos: objetivos {id, text, seccion} y sus
  // secciones {id, name}. El orden de cada array es el de la pantalla; un
  // objetivo sin `seccion` (o con una que ya no existe) va a "Sin sección".
  let objetivos = [];
  let objetivoSecciones = [];
  // Agenda: tareas fijas por día de la semana {id, text, day: 1-7, done}
  let agenda = [];
  // Orden manual de cada día: { "1": [id, id, …], … 1=Lunes … 7=Domingo }.
  // Mezcla ids de Agenda y de tareas/recados con fecha exacta, de modo que la
  // sección "Durante el día" (Hoy) y el día correspondiente de Agenda comparten
  // el mismo orden. Los ids que no estén aquí van al final (orden por defecto).
  let dayOrder = {};
  const AGENDA_DAYS = [
    { day: 1, name: "Lunes" },
    { day: 2, name: "Martes" },
    { day: 3, name: "Miércoles" },
    { day: 4, name: "Jueves" },
    { day: 5, name: "Viernes" },
    { day: 6, name: "Sábado" },
    { day: 7, name: "Domingo" },
  ];
  // Ids borrados en este dispositivo: [{id, at}] (ver "Borrados definitivos")
  let deletedIds = [];
  let hoy = []; // tareas del día {id, text, section: <id sección>, done}
  // Secciones de Hoy. Las por defecto usan ids "manana"/"tarde" para no perder
  // los datos actuales (las tareas ya guardan esos ids en `section`).
  // Secciones automáticas: se rellenan solas (no se renombran ni se les añaden
  // tareas). Viven en `hoySections` solo para poder colocarlas donde se quiera.
  //  - "Durante el día": Agenda de hoy + tareas/recados con fecha de hoy.
  //  - "Antes de la próxima extracción": las tareas que App lactancia genera al
  //    registrar una extracción (el resto de lactancia sigue en Cuanto antes).
  const HOY_AUTO_ID = "auto-dia";
  const HOY_AUTO_NAME = "Durante el día";
  const HOY_LACT_ID = "auto-extraccion";
  const HOY_LACT_NAME = "Antes de la próxima extracción";
  const HOY_AUTO_IDS = [HOY_AUTO_ID, HOY_LACT_ID];
  // Inicio del registro de "veces completada por semana": lo anterior queda
  // fuera de las estadísticas (es un lunes, así que corta por semana entera).
  const HOY_STATS_START = "2026-08-10";
  const HOY_DEFAULT_SECTIONS = [
    { id: "manana", name: "Mañana" },
    { id: "tarde", name: "Tarde" },
    { id: HOY_AUTO_ID, name: HOY_AUTO_NAME, auto: true },
    { id: HOY_LACT_ID, name: HOY_LACT_NAME, auto: true },
  ];
  const hoyDefaultSections = () =>
    HOY_DEFAULT_SECTIONS.map((s) =>
      s.auto ? { id: s.id, name: s.name, auto: true } : { id: s.id, name: s.name }
    );
  // Las configuraciones guardadas antes no las tienen: se añaden al final.
  function withAutoSection(secs) {
    // Normaliza nombre/marca por si vinieron de una versión anterior, pero
    // conservando lo que sí es del usuario (si está colapsada).
    let out = secs.map((s) => {
      const def = HOY_DEFAULT_SECTIONS.find((d) => d.auto && d.id === s.id);
      if (!def) return s;
      const auto = { id: def.id, name: def.name, auto: true };
      if (s.collapsed) auto.collapsed = true;
      return auto;
    });
    HOY_AUTO_IDS.forEach((id) => {
      if (out.some((s) => s.id === id)) return;
      const def = HOY_DEFAULT_SECTIONS.find((d) => d.id === id);
      out = out.concat([{ id: def.id, name: def.name, auto: true }]);
    });
    return out;
  }
  let hoySections = hoyDefaultSections();
  // Las secciones propias de Hoy (no las automáticas), en su orden: las que
  // se pueden elegir como destino de las repeticiones de una rutina.
  function hoySeccionesPropias() {
    return hoySections.filter((s) => !s.auto);
  }
  function hoySeccionPropia(id) {
    return (id && hoySeccionesPropias().find((s) => s.id === id)) || null;
  }
  // Sección propia de Hoy en la que se pinta una tarea con "Añadir a Hoy"
  // (la copia de una rutina con sección elegida), o null si va a "Durante el
  // día": sin sección, o con una que ya se borró.
  // Si la copia de una rutina no la trae (la creó un dispositivo o una
  // pestaña con una versión anterior de la app, que no la copiaba), se toma
  // en vivo la de su rutina, mientras esta siga con "Añadir a Hoy".
  // Las de App tareas y App lactancia la guardan en su registro de
  // `hoyFijadas` (`s`), porque no admiten campos nuestros. En una nuestra,
  // `hoySeccion` = HOY_AUTO_ID es "Durante el día" elegido a mano en su panel
  // (para que no la recoja la sección de su rutina).
  function hoySeccionDeTarea(t) {
    if (!t) return null;
    if (t._lact || t._at) return hoySeccionPropia(fijadaSeccionOf(t));
    if (!t.hoyDia) return null;
    if (t.hoySeccion) return hoySeccionPropia(t.hoySeccion);
    const p = plannedOf(t);
    return p && p.addToHoy ? hoySeccionPropia(p.hoySeccion) : null;
  }
  // Categorías de las tareas temporales (el color va en el CSS: .cat-<id>)
  const HOY_CATEGORIES = [
    { id: "general", name: "General" },
    { id: "hogar", name: "Hogar" },
    { id: "personal", name: "Personal" },
    { id: "salud", name: "Salud" },
    { id: "profesional", name: "Profesional" },
    { id: "relaciones", name: "Relaciones" },
    { id: "maternidad", name: "Maternidad" },
  ];
  /* ---------- Categorías de los proyectos ----------
     Son solo de los proyectos: las de Hoy, las tareas y las rutinas siguen
     siendo las fijas de `HOY_CATEGORIES`. Se pueden crear, renombrar, recolorear
     y eliminar desde su modal, así que viven como datos (`proyectoCategorias`,
     en `recordatorios/proyectoCategorias` + IndexedDB).

     El color no puede venir del CSS (una categoría nueva no tendría regla), así
     que cada una guarda el id de un color de esta paleta y el render lo aplica
     en línea. Los seis primeros son los tonos que ya usaban las categorías de
     siempre, para que al sembrarlas se vean exactamente igual. Cada color
     lleva tres tonos: `bg` (fondo), `text` (texto) y `mid`, el intermedio
     entre los dos (la media de cada canal). */
  const CAT_PALETA = [
    { id: "gris", name: "Gris", bg: "#e9ebef", mid: "#9aa0a9", text: "#4b5563" },
    { id: "ambar", name: "Ámbar", bg: "#fff8e1", mid: "#d0ad74", text: "#a16207" },
    { id: "violeta", name: "Violeta", bg: "#f3e8ff", mid: "#b985e7", text: "#7e22ce" },
    { id: "verde", name: "Verde", bg: "#eaf7ef", mid: "#80bc96", text: "#15803d" },
    { id: "azul", name: "Azul", bg: "#eaf2ff", mid: "#84a0ec", text: "#1d4ed8" },
    { id: "naranja", name: "Naranja", bg: "#fff0e0", mid: "#e19976", text: "#c2410c" },
    { id: "rosa", name: "Rosa", bg: "#fff1f6", mid: "#df85aa", text: "#be185d" },
    { id: "turquesa", name: "Turquesa", bg: "#ccfbf1", mid: "#6eb9b0", text: "#0f766e" },
    { id: "rojo", name: "Rojo", bg: "#ffe4e6", mid: "#df7b91", text: "#be123c" },
    { id: "lima", name: "Lima", bg: "#ecfccb", mid: "#9dbc6d", text: "#4d7c0f" },
  ];

  // Las de siempre, con el color que ya tenían. Es la semilla: a partir de ahí
  // se editan desde el modal.
  const PRO_CATEGORIAS_DEF = [
    { id: "general", name: "General", color: "gris" },
    { id: "hogar", name: "Hogar", color: "ambar" },
    { id: "personal", name: "Personal", color: "violeta" },
    { id: "salud", name: "Salud", color: "verde" },
    { id: "profesional", name: "Profesional", color: "azul" },
    { id: "relaciones", name: "Relaciones", color: "naranja" },
    { id: "maternidad", name: "Maternidad", color: "rosa" },
  ];
  let proyectoCategorias = PRO_CATEGORIAS_DEF.map((c) => ({ ...c }));

  function catPaleta(id) {
    return CAT_PALETA.find((c) => c.id === id) || null;
  }

  /* Paleta editable: sus tonos se cambian desde el Sistema de diseño
     (Colores > Categorías). Lo cambiado vive en `recordatorios/catPaleta`
     (`{<id de color>: {bg?, mid?, text?}}`, solo lo que difiere de lo de
     siempre) +
     IndexedDB, y `aplicarCatPaleta` lo vuelca en los objetos de `CAT_PALETA`
     (que es lo que leen todos los render) y en las variables `--cat-<id>-*`
     de las categorías fijas (las de `PRO_CATEGORIAS_DEF`, que tiñen Hoy y
     Rutinas). El intermedio (`mid`) se puede fijar a mano; si no, sale de los
     otros dos (`mezclaHex`). */
  const CAT_PALETA_DEF = CAT_PALETA.map((c) => ({ ...c }));
  let catPaletaCambios = {};

  function hexValido(v) {
    return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v)
      ? v.toLowerCase()
      : null;
  }

  // La media de cada canal (redondeando hacia arriba en el .5)
  function mezclaHex(a, b) {
    let out = "#";
    for (let i = 1; i < 7; i += 2) {
      const m = Math.round(
        (parseInt(a.slice(i, i + 2), 16) + parseInt(b.slice(i, i + 2), 16)) / 2
      );
      out += m.toString(16).padStart(2, "0");
    }
    return out;
  }

  function aplicarCatPaleta() {
    const raiz = document.documentElement.style;
    CAT_PALETA.forEach((c, i) => {
      const def = CAT_PALETA_DEF[i];
      const cambio = (catPaletaCambios && catPaletaCambios[c.id]) || {};
      c.bg = hexValido(cambio.bg) || def.bg;
      c.text = hexValido(cambio.text) || def.text;
      c.mid = hexValido(cambio.mid) || mezclaHex(c.bg, c.text);
      const fija = PRO_CATEGORIAS_DEF.find((p) => p.color === c.id);
      if (!fija) return;
      ["bg", "mid", "text"].forEach((k) => {
        const v = "--cat-" + fija.id + "-" + k;
        if (c[k] === def[k]) raiz.removeProperty(v);
        else raiz.setProperty(v, c[k]);
      });
    });
  }

  // La categoría de un proyecto, si sigue existiendo
  function proyectoCatDe(id) {
    return proyectoCategorias.find((c) => c.id === id) || null;
  }

  // Las de primer nivel: solo estas tienen color y son las que agrupan el
  // listado. Una subcategoría lleva en `parent` el id de la suya.
  function proyectoCatsPadre() {
    return proyectoCategorias.filter((c) => !c.parent);
  }

  function proyectoCatsHijas(idPadre) {
    return proyectoCategorias.filter((c) => c.parent === idPadre);
  }

  // La categoría que manda a efectos de color y de bloque: la propia si es de
  // primer nivel, y si no, la de su padre.
  function proyectoCatPadreDe(id) {
    const cat = proyectoCatDe(id);
    if (!cat) return null;
    return cat.parent ? proyectoCatDe(cat.parent) : cat;
  }

  // Sus dos colores (fondo y texto): los del padre, que una subcategoría
  // hereda el color. null si no tiene categoría.
  function proyectoCatColores(id) {
    const padre = proyectoCatPadreDe(id);
    return (padre && catPaleta(padre.color)) || null;
  }

  let hoyDay = null; // día (ISO) al que pertenecen los estados "done" actuales
  let hoyReady = false; // true tras la primera sincronización de hoy
  let doneLogsLimpios = false; // la limpieza de `doneLog` corre una vez por carga
  // La materialización de rutinas ya ha corrido al menos una vez (con los datos
  // de la nube delante). Hasta entonces, el cambio de día no la repite.
  let materializationDone = false;
  let planned = []; // tareas planificadas (solo texto, sin completar)
  let hoyFijadas = []; // claves de tareas externas fijadas a "Durante el día"

  /* ---------- Aviso de errores visible ---------- */
  function showError(msg) {
    const el = document.getElementById("sync-error");
    if (el) {
      el.textContent = "⚠️ " + msg;
      el.hidden = false;
    }
  }
  function clearError() {
    const el = document.getElementById("sync-error");
    if (el) el.hidden = true;
  }
  window.addEventListener("error", (ev) => {
    showError((ev.message || "error desconocido"));
  });
  window.addEventListener("unhandledrejection", (ev) => {
    const r = ev.reason;
    showError("Promesa: " + (r && r.message ? r.message : r));
  });

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  function idbGet(key) {
    return new Promise((resolve) => {
      const req = db.transaction(STORE, "readonly").objectStore(STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(undefined);
    });
  }
  function idbSet(key, value) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  /* ---------- Persistencia ---------- */
  function save() {
    // Respaldo local (IndexedDB): instantáneo y funciona sin conexión.
    if (db) idbSet(IDB_KEY, tasks).catch(() => {});
    // Nube (Firebase): sincroniza entre dispositivos. Sin conexión, Firebase
    // encola la escritura y la envía al recuperarla.
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY)
        .set(tasks && tasks.length ? tasks : null)
        .catch((e) => showError("Al sincronizar: " + (e && e.message ? e.message : e)));
    }
  }

  function saveRecados() {
    if (db) idbSet(IDB_KEY_RECADOS, recados).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_RECADOS)
        .set(recados && recados.length ? recados : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveCompras() {
    if (db) idbSet(IDB_KEY_COMPRAS, compras).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_COMPRAS)
        .set(compras && compras.length ? compras : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  /* ---------- Pendientes: lista retirada ----------
     La pestaña Pendientes ya no existe y sus tareas viven ahora en Tareas. El
     array `pendientes` solo sigue aquí para vaciar lo que quede guardado: el
     respaldo local al arrancar, y el nodo de la nube cada vez que llegue algo
     (un dispositivo sin actualizar todavía puede escribir ahí).

     Mueve lo que haya a `tasks` y borra el rastro. Devuelve si movió algo, para
     que quien llame repinte solo entonces. Conserva los ids, como al mover una
     tarea de lista a mano, así que no hay que apuntar ningún borrado. */
  function migrarPendientes() {
    if (!pendientes.length) return false;
    tasks = tasks.concat(pendientes);
    pendientes = [];
    save(); // sube Tareas ya con las migradas
    if (db) idbSet(IDB_KEY_PENDIENTES, null).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PENDIENTES)
        .set(null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
    return true;
  }

  function saveSinTipo() {
    if (db) idbSet(IDB_KEY_SIN_TIPO, sinTipo).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_SIN_TIPO)
        .set(sinTipo && sinTipo.length ? sinTipo : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveDigital() {
    if (db) idbSet(IDB_KEY_DIGITAL, digital).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_DIGITAL)
        .set(digital && digital.length ? digital : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveDesarrollos() {
    if (db) idbSet(IDB_KEY_DESARROLLOS, desarrollos).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_DESARROLLOS)
        .set(desarrollos && desarrollos.length ? desarrollos : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveConFer() {
    if (db) idbSet(IDB_KEY_CONFER, conFer).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_CONFER)
        .set(conFer && conFer.length ? conFer : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveInbox() {
    if (db) idbSet(IDB_KEY_INBOX, inbox).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_INBOX)
        .set(inbox && inbox.length ? inbox : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveProyectos() {
    if (db) idbSet(IDB_KEY_PROYECTOS, proyectos).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PROYECTOS)
        .set(proyectos && proyectos.length ? proyectos : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveTiempoLibre() {
    if (db) idbSet(IDB_KEY_TL_WIDGETS, tiempoLibreWidgets).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_TL_WIDGETS)
        .set(tiempoLibreWidgets.length ? tiempoLibreWidgets : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveTlSecciones() {
    if (db) idbSet(IDB_KEY_TL_SECCIONES, tiempoLibreSecciones).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_TL_SECCIONES)
        .set(tiempoLibreSecciones.length ? tiempoLibreSecciones : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  // Horario de Planificación > Semana: solo se guarda lo que no es lo de
  // siempre (sin nada, null)
  function planHorarioValido(h) {
    const i = h && Number(h.inicio);
    const f = h && Number(h.fin);
    if (!Number.isInteger(i) || !Number.isInteger(f)) return null;
    if (i < 0 || f > 24 || i >= f) return null;
    return { inicio: i, fin: f };
  }
  // Un horario bien formado (o null): nombre y horas válidas
  function planHorarioNorm(h) {
    if (!h || !h.id) return null;
    const horas = planHorarioValido(h) || PLAN_HORARIO_DEF;
    return {
      id: h.id,
      name: String(h.name || "").trim() || "Horario",
      inicio: horas.inicio,
      fin: horas.fin,
    };
  }
  // El primero, sembrado con las horas del de antes (`legado`) si las había
  function planHorarioPrincipal(legado) {
    const horas = planHorarioValido(legado) || PLAN_HORARIO_DEF;
    return { id: PLAN_HORARIO_PRINCIPAL, name: "Horario", ...horas };
  }
  // El que se ve (el elegido, o el primero si ya no existe)
  function planHorarioActual() {
    return (
      planHorarios.find((h) => h.id === planHorarioSel) ||
      planHorarios[0] ||
      planHorarioPrincipal(null)
    );
  }
  function savePlanHorarios() {
    if (db) idbSet(IDB_KEY_PLAN_HORARIOS, planHorarios).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PLAN_HORARIOS)
        .set(planHorarios.length ? planHorarios : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  // Días de un bloque (1 = lunes … 7), sin repetir y en orden. Los primeros
  // bloques llevaban uno solo, en `dia`: se leen igual.
  function planBloqueDias(b) {
    const lista = Array.isArray(b && b.dias)
      ? b.dias
      : b && b.dias && typeof b.dias === "object"
        ? Object.values(b.dias) // Firebase puede devolverlo como objeto
        : b && b.dia != null
          ? [b.dia]
          : [];
    return [...new Set(lista.map(Number))]
      .filter((d) => Number.isInteger(d) && d >= 1 && d <= 7)
      .sort((x, y) => x - y);
  }
  // Válido, y ya con `dias` (sin el `dia` de antes)
  function planBloqueValido(b) {
    if (
      !b || !b.id ||
      !Number.isFinite(b.desde) || !Number.isFinite(b.hasta) ||
      b.desde >= b.hasta
    )
      return false;
    const dias = planBloqueDias(b);
    if (!dias.length) return false;
    b.dias = dias;
    delete b.dia;
    // Los de cuando solo había un horario, al primero
    if (!b.horario) b.horario = PLAN_HORARIO_PRINCIPAL;
    return true;
  }
  function savePlanBloques() {
    if (db) idbSet(IDB_KEY_PLAN_BLOQUES, planBloques).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PLAN_BLOQUES)
        .set(planBloques.length ? planBloques : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveOrdenListas() {
    if (db) idbSet(IDB_KEY_ORDEN_LISTAS, ordenListas).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_ORDEN_LISTAS)
        .set(ordenListas.length ? ordenListas : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveSeccionesCurso() {
    if (db) idbSet(IDB_KEY_SECCIONES_CURSO, seccionesCurso).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_SECCIONES_CURSO)
        .set(seccionesCurso && seccionesCurso.length ? seccionesCurso : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  // Las cinco listas dependen de los objetivos por su filtro (opciones y,
  // con alguno elegido, lo que enseñan): se repintan cuando cambian
  function repintarListasPorObjetivos() {
    [ctxTareas, ctxDigital, ctxDesarrollos, ctxCompras, ctxRecados, ctxConFer].forEach(
      (ctx) => ctx && ctx.objetivosElegidos && renderList(ctx)
    );
  }

  function saveObjetivos() {
    repintarListasPorObjetivos();
    if (db) idbSet(IDB_KEY_OBJETIVOS, objetivos).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_OBJETIVOS)
        .set(objetivos && objetivos.length ? objetivos : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveObjetivoSecciones() {
    if (db) idbSet(IDB_KEY_OBJ_SECCIONES, objetivoSecciones).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_OBJ_SECCIONES)
        .set(
          objetivoSecciones && objetivoSecciones.length
            ? objetivoSecciones
            : null
        )
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveProyectoCategorias() {
    if (db) idbSet(IDB_KEY_PRO_CATEGORIAS, proyectoCategorias).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PRO_CATEGORIAS)
        .set(
          proyectoCategorias && proyectoCategorias.length
            ? proyectoCategorias
            : null
        )
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveAgenda() {
    if (db) idbSet(IDB_KEY_AGENDA, agenda).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_AGENDA)
        .set(agenda && agenda.length ? agenda : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveDayOrder() {
    const payload = Object.keys(dayOrder).length ? dayOrder : null;
    if (db) idbSet(IDB_KEY_DAY_ORDER, payload).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_DAY_ORDER)
        .set(payload)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  // Normaliza el nodo de orden: Firebase puede devolver los arrays como objetos
  // (y el propio nodo como array, porque las claves son 1-7).
  function parseDayOrder(raw) {
    const out = {};
    if (!raw || typeof raw !== "object") return out;
    Object.keys(raw).forEach((k) => {
      const v = raw[k];
      const arr = Array.isArray(v)
        ? v
        : v && typeof v === "object"
        ? Object.values(v)
        : [];
      const ids = arr.filter((id) => typeof id === "string" && id);
      if (ids.length) out[String(k)] = ids;
    });
    return out;
  }

  /* ---------- Borrados definitivos ----------
     Al borrar algo se guarda su id aquí, en IndexedDB (no en la nube: hay que
     poder apuntarlo sin conexión). Cuando llega una lista de la nube, se quita
     de ella todo lo que este dispositivo ya borró y se vuelve a subir limpia.

     Hace falta porque el SDK web de Firebase encola las escrituras pendientes
     solo en memoria: si se borra una tarea sin conexión (o el móvil suspende la
     app antes de que la escritura salga) y luego se cierra la pestaña, esa
     escritura se pierde. La tarea desaparece en el momento —el respaldo local sí
     se guardó—, pero en la siguiente carga la nube la manda de vuelta y
     reaparece. Con el id apuntado, el borrado se reaplica y esta vez sí sube.

     Solo ids, sin textos: no reviven ni ocupan. Se podan a los 90 días, cuando
     ya no hay ninguna copia sin sincronizar que pueda resucitar nada. */
  const DELETED_TTL_DAYS = 90;

  function saveDeleted() {
    if (db) idbSet(IDB_KEY_DELETED, deletedIds).catch(() => {});
  }

  function pushDeleted(id) {
    if (!id || typeof id !== "string") return false;
    if (deletedIds.some((d) => d && d.id === id)) return false;
    deletedIds.push({ id: id, at: todayISO() });
    return true;
  }

  // Apunta un borrado. Los ids son únicos en toda la app, así que vale para
  // cualquier lista (tareas, recados, rutinas, agenda, proyectos…).
  function rememberDeleted(id) {
    if (pushDeleted(id)) saveDeleted();
  }

  // Varios de golpe (p. ej. "Vaciar completadas"), con un solo guardado.
  function rememberDeletedMany(ids) {
    let nuevos = false;
    ids.forEach((id) => {
      if (pushDeleted(id)) nuevos = true;
    });
    if (nuevos) saveDeleted();
  }

  // Quita de una lista recién llegada de la nube lo que ya se borró aquí.
  // Devuelve la MISMA lista si no sobraba nada (así quien llama sabe, comparando
  // con `!==`, si tiene que volver a subirla).
  function applyDeleted(list) {
    if (!deletedIds.length || !list.length) return list;
    const clean = list.filter(
      (item) => !(item && deletedIds.some((d) => d && d.id === item.id))
    );
    return clean.length === list.length ? list : clean;
  }

  // Poda las tumbas viejas. Devuelve si ha cambiado algo.
  function pruneDeleted() {
    const limite = addDaysISO(todayISO(), -DELETED_TTL_DAYS);
    const kept = deletedIds.filter(
      (d) => d && typeof d.id === "string" && (d.at || "") >= limite
    );
    if (kept.length === deletedIds.length) return false;
    deletedIds = kept;
    return true;
  }

  // ¿Hoy está "vacío"? (sin tareas y con las secciones por defecto). Sirve para
  // no persistir un objeto vacío y para el "first upload".
  function hoyIsEmpty() {
    if (hoy.length > 0) return false;
    if (hoySections.length !== HOY_DEFAULT_SECTIONS.length) return false;
    return hoySections.every(
      (s, i) =>
        s.id === HOY_DEFAULT_SECTIONS[i].id &&
        s.name === HOY_DEFAULT_SECTIONS[i].name &&
        !s.collapsed && // colapsar una sección ya es un ajuste que hay que guardar
        !s.orden // y colocar en ella las rutinas, también
    );
  }

  // Almacena {day, sections, items}: el día resetea los "done" cada jornada.
  function saveHoy() {
    const payload = hoyIsEmpty()
      ? null
      : { day: hoyDay, sections: hoySections, items: hoy };
    if (db) idbSet(IDB_KEY_HOY, payload).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_HOY)
        .set(payload)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  function saveHoyFijadas() {
    if (db) idbSet(IDB_KEY_HOY_FIJADAS, hoyFijadas).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_HOY_FIJADAS)
        .set(hoyFijadas && hoyFijadas.length ? hoyFijadas : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  // Admite el formato antiguo (array o {day,items}) y el nuevo ({day,sections,items}).
  function parseHoy(raw) {
    const asArray = (v) =>
      Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : [];
    if (Array.isArray(raw)) {
      return { items: raw, day: null, sections: hoyDefaultSections() };
    }
    if (raw && typeof raw === "object") {
      const secs = asArray(raw.sections);
      return {
        items: asArray(raw.items),
        day: raw.day || null,
        sections: secs.length ? withAutoSection(secs) : hoyDefaultSections(),
      };
    }
    return { items: [], day: null, sections: hoyDefaultSections() };
  }

  // Resetea al cambiar de día los estados "done" y las secciones colapsadas
  // (idempotente, sincronizado por `hoyDay` para no pisar los checks hechos hoy
  // en otro dispositivo). Devuelve si el día ha cambiado: al cruzar la
  // medianoche siempre hay que repintar, aunque no hubiera nada marcado ni
  // colapsado (cambian las listas del día, la de extracción y los bylines).
  function resetHoyIfNewDay() {
    if (!hoyReady) return false;
    const today = todayISO();
    if (hoyDay === today) return false;
    hoy.forEach((h) => {
      // `lastDoneAt` NO se toca: es el histórico de la última compleción.
      delete h.prevDoneAt;
      h.done = false;
      // Las subtareas son de la tarea, no del día: se conservan y amanecen sin
      // marcar, igual que la propia tarea. (Firebase puede devolver el array
      // como objeto; `Object.values` da las mismas referencias, así que vale
      // para los dos formatos.)
      const subs = Array.isArray(h.subtasks)
        ? h.subtasks
        : h.subtasks && typeof h.subtasks === "object"
        ? Object.values(h.subtasks)
        : [];
      subs.forEach((s) => {
        if (s) s.done = false;
      });
      // La nota y el "posponer" sí son del día que termina.
      delete h.note;
      delete h.postponedOn;
      delete h.postponed; // formato antiguo (booleano)
    });
    // Día nuevo: todas las secciones vuelven a verse desplegadas
    hoySections.forEach((s) => delete s.collapsed);
    hoyDay = today;
    saveHoy();
    return true;
  }

  // Limpieza única del registro guardado: una versión anterior apuntaba dos
  // veces la primera compleción de cada tarea (escribía `lastDoneAt` antes de
  // leer el registro, así que el respaldo de `hoyDoneLog` devolvía la fecha de
  // hoy y el `concat` la repetía). El filtro de `hoyDoneLog` lo tapa al leer,
  // pero el dato viaja por la nube a dispositivos que aún no lo tienen, así
  // que se sanea en origen. Devuelve si ha cambiado algo.
  function limpiarDoneLogs() {
    let cambios = false;
    hoy.forEach((item) => {
      // Sin registro no hay nada que limpiar: escribir aquí inventaría un
      // `doneLog` a partir del respaldo `lastDoneAt` de `hoyDoneLog`.
      if (!item.doneLog) return;
      const original = Array.isArray(item.doneLog)
        ? item.doneLog
        : Object.values(item.doneLog);
      // `hoyDoneLog` conserva el orden y solo quita elementos: si la longitud
      // baja es que había fechas repetidas (o basura).
      const limpio = hoyDoneLog(item);
      if (limpio.length === original.length) return;
      item.doneLog = limpio;
      cambios = true;
    });
    return cambios;
  }

  function savePlanned() {
    if (db) idbSet(IDB_KEY_PLANNED, planned).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PLANNED)
        .set(planned && planned.length ? planned : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  /* ---------- Acciones: planificadas ---------- */
  function addPlanned(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    // `category: ""` de entrada: sin él, la migración a "Personal" adoptaría
    // la rutina recién creada en la siguiente sincronización.
    planned.unshift({
      id: newId(),
      text: trimmed,
      createdAt: todayISO(),
      category: "",
    });
    savePlanned();
    renderPlanned();
  }

  function setPlannedText(id, text) {
    const item = planned.find((p) => p.id === id);
    if (item) {
      item.text = text;
      savePlanned();
    }
  }

  function deletePlanned(id) {
    rememberDeleted(id); // que no vuelva si la nube aún no se enteró
    planned = planned.filter((p) => p.id !== id);
    savePlanned();
    renderPlanned();
  }

  function setPlannedNote(id, note) {
    const item = planned.find((p) => p.id === id);
    if (item) {
      item.note = note;
      savePlanned();
    }
  }

  /* ---------- Ocurrencia a mano ("Crear ocurrencia") ----------
     Una repetición extra de la rutina, pedida desde su panel. Nace como las
     automáticas (texto, nota y destino) pero **fuera del ciclo**:
     - No se apunta en `currentInstanceId`, así que no bloquea ni adelanta la
       ocurrencia automática: la rutina sigue esperando (o creando) la suya.
     - Completarla o eliminarla no mueve `lastClearedAt` (`deleteTask` y la
       materialización solo miran la copia del ciclo), así que el calendario de
       la rutina no se entera.
     - No lleva `occurrenceDate`: no es la ocurrencia de ningún día, y así la
       Agenda no la confunde con la que toca (`plannedCopyFor` va por esa
       fecha) ni tapa su previsualización.
     `manualOccurrence` queda en la tarea para poder reconocerla. */
  function crearOcurrenciaManual() {
    const p = planned.find((x) => x.id === openPlannedId);
    if (!p) return;
    const inst = {
      id: newId(),
      text: p.text,
      done: false,
      starred: false,
      sourcePlannedId: p.id, // es una repetición: color, instrucciones y lista
      manualOccurrence: true, // … pero creada a mano, fuera del ciclo
    };
    if (p.note && p.note.trim()) inst.note = p.note; // instantánea de la nota
    // Mismo destino que las automáticas de esta rutina
    if (p.addToHoy) {
      inst.hoyDia = true;
      if (p.hoySeccion) inst.hoySeccion = p.hoySeccion;
    }
    tasks.unshift(inst);
    save();
    renderAllLists();
    closeDetail();
    // Si veníamos de Planificadas, se pasa a Rutinas, que es donde acaba de
    // aparecer la ocurrencia.
    if (currentView === "planificadas") goToView("repeticiones");
  }

  /* ---------- Materialización de planificadas semanales ----------
     Convierte cada planificada "Semanalmente" en una tarea de Destacadas según
     el día configurado, sin duplicados y con recuperación (catch-up). Ver el
     plan/documentación para las reglas completas. Se ejecuta una vez por carga
     tras sincronizar tasks y planned. */
  // ¿Esta planificada genera tareas? (tiene repetición y los datos que esa
  // repetición necesita). Lo comparten la materialización y la Agenda, que
  // pinta las rutinas de la semana.
  function plannedIsRecurrent(p) {
    if (!p) return false;
    if (p.repeat === "weekly") return !!p.repeatDay;
    if (p.repeat === "monthly") return !!p.repeatDom;
    if (p.repeat === "yearly") return !!(p.repeatMonth && p.repeatDom);
    if (p.repeat === "biennial" || p.repeat === "quarterly")
      return !!p.repeatStart;
    return false;
  }

  function runPlannedMaterialization() {
    const today = todayISO();
    let tasksChanged = false;
    let plannedChanged = false;

    planned.forEach((p) => {
      if (!plannedIsRecurrent(p)) return;

      // Migración: planificadas antiguas sin fecha de creación
      if (!p.createdAt) {
        p.createdAt = today;
        plannedChanged = true;
      }

      // Estado de la instancia actual del ciclo
      if (p.currentInstanceId) {
        const inst = tasks.find((t) => t.id === p.currentInstanceId);
        if (inst && !inst.done) {
          // Backfill: copias creadas antes de existir occurrenceDate. La
          // ocurrencia se recalcula igual que cuando se creó (mismo boundary).
          if (!inst.occurrenceDate) {
            const occ = plannedNextOccurrence(
              p,
              p.lastClearedAt || p.createdAt,
              !!p.lastClearedAt
            );
            if (occ) {
              inst.occurrenceDate = occ;
              tasksChanged = true;
            }
          }
          return; // pendiente → no duplicar
        }
        if (inst && inst.done) {
          p.lastClearedAt = inst.completedAt || today; // completada
        } else if (!inst) {
          if (!p.lastClearedAt) p.lastClearedAt = today; // eliminada
        }
        p.currentInstanceId = null;
        plannedChanged = true;
      }

      // Inactiva → ¿toca crear una nueva copia? Si se saltaron varias
      // ocurrencias (app cerrada), se usa la MÁS ANTIGUA pendiente (firstOcc).
      const boundary = p.lastClearedAt || p.createdAt;
      let nextOcc = plannedNextOccurrence(p, boundary, !!p.lastClearedAt);
      // Las ocurrencias que ya tienen copia (completadas por adelantado desde
      // "Rutinas de mañana", en Hoy) se dan por despejadas: no se repiten.
      while (nextOcc && nextOcc <= today && plannedCopyFor(p, nextOcc)) {
        p.lastClearedAt = nextOcc;
        plannedChanged = true;
        nextOcc = plannedNextOccurrence(p, nextOcc, true);
      }

      if (nextOcc && nextOcc <= today) {
        const inst = {
          id: newId(),
          text: p.text,
          done: false,
          starred: false,
          sourcePlannedId: p.id,
          occurrenceDate: nextOcc, // fecha de la ocurrencia (2ª línea)
        };
        if (p.note && p.note.trim()) inst.note = p.note; // instantánea de la nota
        // Instantánea también del destino: esta copia va a "Durante el día"
        // (Hoy) en vez de a Cuanto antes, o a la sección de Hoy elegida.
        if (p.addToHoy) {
          inst.hoyDia = true;
          if (p.hoySeccion) inst.hoySeccion = p.hoySeccion;
        }
        tasks.unshift(inst);
        p.currentInstanceId = inst.id;
        tasksChanged = true;
        plannedChanged = true;
      }
    });

    if (plannedChanged) savePlanned();
    if (tasksChanged) {
      save();
      renderTasksViews(); // las copias creadas viven en Cuanto antes…
      renderHoyView(); // …o en "Durante el día", si la rutina va a Hoy
      renderAgenda(); // y en su día de la Agenda, ya como tarea de verdad
    }
  }

  /* ---------- Acciones ---------- */
  function addTaskTo(ctx, text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    ctx.items().unshift({
      id: newId(),
      text: trimmed,
      done: false,
      starred: false,
    });
    ctx.save();
    renderList(ctx);
  }

  function toggleTask(id) {
    const e = findTaskEntry(id);
    if (!e) return;
    const task = e.item;
    task.done = !task.done;
    if (task.done) {
      task.completedAt = todayISO();
      task.starred = false; // al completar, deja de estar destacada
    } else {
      delete task.completedAt;
    }
    e.ctx.save();
    renderAllLists();
    avisarSiUltimaTarea(task); // ¿era la última de su proyecto?
  }

  function toggleStar(id) {
    const e = findTaskEntry(id);
    if (!e) return;
    e.item.starred = !e.item.starred;
    e.ctx.save();
    renderAllLists();
  }

  // 🤔 Pensamientos de una tarea: suma (o resta, con `delta` -1, desde el
  // panel) y guarda. Al sumar, el botón de la fila da un saltito y suelta un
  // "+1", como los aplausos de Medium (tras repintar: se busca el nuevo).
  function sumarPensamiento(id, delta) {
    const e = findTaskEntry(id);
    if (!e) return;
    const d = delta || 1;
    cambiarPensamientos(e.item, d);
    e.ctx.save();
    renderAllLists();
    if (openTaskId === id) renderDetailPiensos(e.item);
    if (d > 0) saltoPiensos(id);
  }

  // Suma `d` al dueño (una tarea o un proyecto), sin bajar de 0
  function cambiarPensamientos(dueno, d) {
    const n = Math.max(0, (dueno.pensamientos || 0) + d);
    if (n) dueno.pensamientos = n;
    else delete dueno.pensamientos;
  }

  // El botón "🤔 N" de una fila, de una tarea o de un proyecto
  function crearPiensosBtn(dueno, alTocar) {
    const n = dueno.pensamientos || 0;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "piensos-btn" + (n ? "" : " is-cero");
    btn.dataset.id = dueno.id;
    btn.title = n
      ? n + (n === 1 ? " pensamiento" : " pensamientos") + " · Añadir otro"
      : "Añadir un pensamiento";
    btn.setAttribute("aria-label", btn.title);
    const emoji = document.createElement("span");
    emoji.className = "piensos-emoji";
    emoji.textContent = "🤔";
    btn.appendChild(emoji);
    if (n) {
      const num = document.createElement("span");
      num.className = "piensos-num";
      num.textContent = n;
      btn.appendChild(num);
    }
    btn.addEventListener("click", alTocar);
    return btn;
  }

  function saltoPiensos(id) {
    document
      .querySelectorAll('.piensos-btn[data-id="' + id + '"]')
      .forEach((b) => {
        if (!b.offsetParent) return; // solo los que se ven
        b.classList.add("is-salto");
        const mas = document.createElement("span");
        mas.className = "piensos-mas";
        mas.textContent = "+1";
        mas.setAttribute("aria-hidden", "true");
        b.appendChild(mas);
        setTimeout(() => {
          b.classList.remove("is-salto");
          mas.remove();
        }, 700);
      });
  }

  // Rutina de la que salió esta copia (null si no lo es, o si ya no existe)
  function plannedOf(task) {
    if (!task || !task.sourcePlannedId) return null;
    return planned.find((p) => p.id === task.sourcePlannedId) || null;
  }

  // Color de fondo de una repetición: el de la categoría de su planificada. Se
  // consulta en vivo (no se copia en la tarea), así que cambiar la categoría
  // recolorea también las repeticiones que ya existan. Sin categoría —o si la
  // planificada ya no está— se queda el lila de las repeticiones.
  function plannedCatClass(task) {
    const p = plannedOf(task);
    return p && p.category ? " cat-" + p.category : "";
  }

  function deleteTask(id) {
    const e = findTaskEntry(id);
    if (!e) return;
    const task = e.item;
    // Si es una copia de una planificada, registra el despeje por eliminación
    if (task.sourcePlannedId) {
      const p = plannedOf(task);
      if (p && p.currentInstanceId === id) {
        p.lastClearedAt = todayISO();
        p.currentInstanceId = null;
        savePlanned();
      }
    }
    rememberDeleted(id); // que no vuelva si la nube aún no se enteró
    e.ctx.setItems(e.ctx.items().filter((t) => t.id !== id));
    e.ctx.save();
    renderAllLists();
  }

  // "Borrar completadas" de una lista. Dos guardarraíles, porque el borrado es
  // definitivo (y deja registro local para que la nube no las devuelva):
  //  - no toca las de un proyecto: son su historial, y este botón vive en una
  //    lista. Esas se borran una a una, desde la propia tarea;
  //  - avisa de cuántas se va a llevar antes de hacerlo.
  function clearDoneIn(ctx) {
    // Solo las completadas que pertenecen a esta vista (respeta el filtro, ya
    // que Tareas y Rutinas comparten el array `tasks`).
    const belongs = ctx.filter || (() => true);
    const candidatas = ctx.items().filter((t) => t.done && belongs(t));
    const deProyecto = candidatas.filter((t) => !!taskProjectOf(t));
    const borrables = candidatas.filter((t) => !taskProjectOf(t));
    const nombre = ctx.noun === "tarea" ? "tarea" : ctx.noun;
    const plural = nombre === "compra" ? "compras" : nombre + "s";

    if (!borrables.length) {
      if (deProyecto.length)
        alert(
          "Las " +
            deProyecto.length +
            " completadas que hay son de proyectos, y esas no se borran desde" +
            " aquí: se borran una a una, desde la propia tarea."
        );
      return;
    }

    let aviso =
      borrables.length === 1
        ? "¿Borrar 1 " + nombre + " completada?"
        : "¿Borrar " + borrables.length + " " + plural + " completadas?";
    aviso += " No se puede deshacer.";
    if (deProyecto.length)
      aviso +=
        "\n\nLas " +
        deProyecto.length +
        " de proyectos se quedan: esas se borran una a una.";
    if (!confirm(aviso)) return;

    const quitar = new Set(borrables.map((t) => t.id));
    rememberDeletedMany([...quitar]);
    ctx.setItems(ctx.items().filter((t) => !quitar.has(t.id)));
    ctx.save();
    renderAllLists();
  }

  function setNote(id, note) {
    const e = findTaskEntry(id);
    if (e) {
      e.item.note = note;
      e.ctx.save();
    }
  }

  /* ---------- Tareas de App lactancia (solo en la lista "Tareas") ---------- */
  // Traduce una tarea de lactancia al formato que usa esta app para pintar.
  // Horas de las 5 extracciones (mismo esquema que App lactancia).
  const TE_HORAS = ["3:00", "7:50", "12:40", "17:30", "22:10"];
  // Milisegundos → fecha ISO en hora local. `toISOString()` no vale aquí: da
  // UTC y de madrugada (la extracción 1 es a las 3:00) caería en el día
  // anterior.
  function msToISO(ms) {
    const d = new Date(ms);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }
  // Helpers de fecha equivalentes a los de lactancia (para los bylines).
  function diffDiasLact(isoA, isoB) {
    const a = new Date(isoA + "T00:00:00");
    const b = new Date(isoB + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }
  function diasDesdeBano(fechaBano) {
    const d = diffDiasLact(fechaBano, todayISO());
    if (d <= 0) return "Hoy";
    return d === 1 ? "Hace 1 día" : "Hace " + d + " días";
  }
  function formatDayMesLact(fecha) {
    if (fecha === todayISO()) return "Hoy";
    if (fecha === addDaysISO(todayISO(), -1)) return "Ayer";
    return formatDate(fecha); // "2 oct 2026", como el resto de las tareas
  }
  // Byline como en lactancia: extracción ("Extracción N · hora") y "durante el
  // día" (baño: "Hace N días" pendiente / fecha completada; o fecha simple).
  function lactSubtitle(x, node) {
    if (node === "tareas-antes-extraccion" && x.extra) {
      const hora = TE_HORAS[x.extra - 1];
      return "Extracción " + x.extra + (hora ? " · " + hora : "");
    }
    if (node === "tareas-mama") {
      if (x.banoFecha) {
        return x.hecha ? formatDayMesLact(x.banoFecha) : diasDesdeBano(x.banoFecha);
      }
      if (x.fecha) return formatDayMesLact(x.fecha);
      // Las que crea su app sin fecha encima (p. ej. "Recoger baño") se fechan
      // por cuándo se generaron, que es la única marca de tiempo que traen.
      if (x.auto && x.creada) return formatDayMesLact(msToISO(x.creada));
    }
    return "";
  }
  function lactToItem(x, node) {
    return {
      id: "lact:" + node + ":" + x.id, // id enrutable y único
      text: x.texto,
      done: !!x.hecha,
      completedAt: x.completada
        ? new Date(x.completada).toISOString().slice(0, 10)
        : undefined,
      subtitle: lactSubtitle(x, node), // 2ª línea (byline)
      auto: !!x.auto, // copia diaria de la plantilla, no una tarea suelta
      hoyFlag: !!x.hoy, // "Añadir a Hoy" puesto en la propia tarea (ver lactAutoHoy)
      dia: lactDiaDe(x), // su día ("" si no tiene): ver hoyPinnedTasks
      _lact: { node: node, id: x.id }, // marca de origen + enrutado de escritura
    };
  }
  /* ---------- "Añadir a Hoy" de App lactancia ----------
     Es el equivalente al `addToHoy` de una rutina nuestra, y llega por dos vías
     porque lactancia lo escribe en dos sitios:

     1. En la propia tarea (`x.hoy`). Es lo que hace al registrar un baño:
        "Recoger baño" y "Bañar a Sofía" nacen con el flag puesto y fijo. Es la
        señal directa, así que basta con leerla.
     2. En la PLANTILLA de "Durante el día" (`tareas-extraccion`, `extra === 0`),
        que es donde vive su toggle. Ahí marca el molde, para que cada copia
        diaria nazca en Hoy; pero el copiado de lactancia no arrastra el flag a
        la copia (solo texto y `auto: true`), así que esa vía hay que casarla
        por texto contra la plantilla, y solo sobre las copias automáticas. */
  const LACT_NODE_PLANTILLA = "tareas-extraccion";
  function lactPlantillaHoyTextos() {
    const set = {};
    (lactRaw[LACT_NODE_PLANTILLA] || []).forEach((x) => {
      if (x && x.extra === 0 && x.hoy && x.texto) set[String(x.texto).trim()] = true;
    });
    return set;
  }
  // ¿Esta tarea de lactancia va sola a "Durante el día"?
  function lactAutoHoy(task) {
    if (!task || !task._lact || task._lact.node !== "tareas-mama") return false;
    if (task.hoyFlag) return true; // vía 1: el flag viene en la tarea
    if (!task.auto) return false; // vía 2: solo las copias de la plantilla
    return !!lactPlantillaHoyTextos()[(task.text || "").trim()];
  }

  // Tareas que lactancia genera al registrar una extracción. No salen en Cuanto
  // antes: tienen su propia sección automática en Hoy, completadas incluidas
  // (como el resto de secciones de Hoy, que no las ocultan).
  // Solo las de las extracciones de hoy: lactancia nunca borra las de días
  // anteriores, y `creada` (ms del registro) es su única marca de tiempo.
  const LACT_NODE_EXTRA = "tareas-antes-extraccion";
  function lactAntesExtraccion() {
    return (lactRaw[LACT_NODE_EXTRA] || [])
      .filter((x) => x.creada && msToISO(x.creada) === todayISO())
      .map((x) => lactToItem(x, LACT_NODE_EXTRA));
  }
  // Pendientes de lactancia para Cuanto antes: "durante el día" (tareas-mama),
  // con el mismo criterio de visibilidad que la propia app lactancia.
  function lactPending() {
    const hoy = todayISO();
    return (lactRaw["tareas-mama"] || [])
      .filter((x) => !x.hecha && (!x.desde || x.desde <= hoy))
      .map((x) => lactToItem(x, "tareas-mama"));
  }
  // Completadas de lactancia (para la sección Completadas de Cuanto antes).
  function lactDone() {
    return (lactRaw["tareas-mama"] || [])
      .filter((x) => x.hecha)
      .map((x) => lactToItem(x, "tareas-mama"));
  }
  // Refresca la copia en memoria y repinta (parte optimista, sin tocar la nube).
  function writeLact(node, arr) {
    lactRaw[node] = arr;
    renderRutinas();
    renderHoyView(); // la sección de la extracción también las muestra
  }
  function saveLactOutbox() {
    if (db) idbSet(IDB_KEY_LACT_OUTBOX, lactOutbox).catch(() => {});
  }
  // Resuelve una operación contra el último snapshot recibido y la escribe.
  // Solo se llama con lactFiable(node), así que índices y nube van a la par.
  function aplicarOpLact(o) {
    const base = lactRemoto[o.node] || [];
    if (o.op === "patch") {
      const i = base.findIndex((x) => x && x.id === o.id);
      if (i === -1) return;
      // update() con un campo a null lo borra: así se limpia `completada`.
      fdb
        .ref(LACT_ROOT + "/" + o.node + "/" + i)
        .update(o.patch)
        .catch((e) =>
          showError("Al sincronizar lactancia: " + (e && e.message ? e.message : e))
        );
      lactRemoto[o.node] = base.map((x, j) =>
        j === i ? Object.assign({}, x, o.patch) : x
      );
    } else if (o.op === "remove") {
      if (!base.some((x) => x && x.id === o.id)) return;
      // Borrar desplaza índices, así que aquí sí hay que reescribir el nodo.
      const arr = base.filter((x) => !(x && x.id === o.id));
      fdb
        .ref(LACT_ROOT + "/" + o.node)
        .set(arr.length ? arr : null)
        .catch((e) =>
          showError("Al sincronizar lactancia: " + (e && e.message ? e.message : e))
        );
      lactRemoto[o.node] = arr;
    } else if (o.op === "add") {
      // Añadir al final ("Rutinas de mañana"): en una transacción, para no
      // pisar lo que su app escriba a la vez, y sin repetir el mismo id.
      if (base.some((x) => x && x.id === o.id)) return;
      fdb
        .ref(LACT_ROOT + "/" + o.node)
        .transaction((actual) => {
          const lista = Array.isArray(actual)
            ? actual.filter((x) => x != null)
            : actual
            ? Object.values(actual)
            : [];
          if (lista.some((x) => x && x.id === o.id)) return; // ya está
          lista.push(o.item);
          return lista;
        })
        .catch((e) =>
          showError("Al sincronizar lactancia: " + (e && e.message ? e.message : e))
        );
      lactRemoto[o.node] = base.concat([o.item]);
    }
  }
  function enviarLact(o) {
    if (!fbReady) return;
    if (!lactFiable(o.node)) {
      lactOutbox.push(o);
      saveLactOutbox();
      return;
    }
    aplicarOpLact(o);
  }
  // Al reconectar: sube los cambios pendientes uno a uno sobre datos frescos.
  function flushLactOutbox() {
    if (!lactOutbox.length) return;
    const quedan = [];
    lactOutbox.forEach((o) => {
      if (!lactFiable(o.node)) {
        quedan.push(o);
        return;
      }
      aplicarOpLact(o); // si la tarea ya no existe, se descarta
    });
    lactOutbox = quedan;
    saveLactOutbox();
  }
  // Superpone al snapshot recién llegado los cambios locales aún sin confirmar.
  function aplicarLactOutbox(node, arr) {
    let out = arr;
    lactOutbox.forEach((o) => {
      if (o.node !== node) return;
      if (o.op === "patch") {
        out = out.map((x) =>
          x && x.id === o.id ? Object.assign({}, x, o.patch) : x
        );
      } else if (o.op === "remove") {
        out = out.filter((x) => !(x && x.id === o.id));
      } else if (o.op === "add" && !out.some((x) => x && x.id === o.id)) {
        out = out.concat([o.item]);
      }
    });
    return out;
  }
  function toggleLactDone(ref) {
    const arr = lactRaw[ref.node] || [];
    const it = arr.find((x) => x && x.id === ref.id);
    if (!it) return;
    const hecha = !it.hecha;
    const patch = { hecha: hecha, completada: hecha ? Date.now() : null }; // esquema de lactancia (ms)
    writeLact(
      ref.node,
      arr.map((x) => (x && x.id === ref.id ? Object.assign({}, x, patch) : x))
    );
    enviarLact({ op: "patch", node: ref.node, id: ref.id, patch: patch });
  }
  function deleteLact(ref) {
    writeLact(
      ref.node,
      (lactRaw[ref.node] || []).filter((x) => !(x && x.id === ref.id))
    );
    enviarLact({ op: "remove", node: ref.node, id: ref.id });
  }

  /* ---------- Tareas de App tareas › Cristina (en Rutinas) ---------- */
  // Identidad por índice en el array vivo (App tareas no tiene ids estables).
  function atToItem(t, index) {
    return {
      id: "at:" + index,
      text: t.text,
      done: !!t.done,
      subtitle: atSubtitle(t), // 2ª línea (byline): su fecha en App tareas
      // Nacida de una plantilla repetitiva de App tareas, no escrita a mano:
      // `seriesId` es el id de esa plantilla (ver `agendaAtPreviasFor`).
      auto: !!(t && t.seriesId),
      // `date` es la fecha sin formatear: `subtitle` la pinta como "Hoy" o
      // "Ayer" y cambia sola de un día para otro, así que no sirve de clave.
      // `seriesId`: su plantilla, que es donde vive su "Añadir a Hoy" (atAutoHoy)
      _at: {
        index: index,
        date: (t && t.addedDate) || "",
        seriesId: (t && t.seriesId) || "",
      },
    };
  }
  /* ---------- "Añadir a Hoy" de App tareas ----------
     Su toggle vive en la PLANTILLA (`detail-tasks`, `addToHoy`), no en la
     tarea: App tareas no lo copia a las que crea. Se lee en vivo por el
     `seriesId` de la tarea, así que quitarlo allí la saca de Hoy al momento.
     Una tarea escrita a mano en App tareas (sin plantilla) no lo tiene. */
  function atAutoHoy(task) {
    const sid = task && task._at && task._at.seriesId;
    if (!sid) return false;
    const p = atDetailRaw.find((x) => x && x.id === sid);
    return !!(p && p.addToHoy);
  }
  /* ---------- Categoría Sofía de App tareas → rosa de Maternidad ----------
     Como "Añadir a Hoy", la categoría vive en la PLANTILLA (`category`), y se
     lee en vivo por `seriesId`. Las de la categoría "Sofía" (`sofia`) se
     pintan como las de App lactancia: fondo y procedencia en el rosa de
     Maternidad (`is-at-mama`). Las escritas a mano, sin plantilla, no. */
  const AT_CAT_MATERNIDAD = "sofia";
  function atEsMaternidad(task) {
    const sid = task && task._at && task._at.seriesId;
    if (!sid) return false;
    return atPlantillaEsMaternidad(atDetailRaw.find((x) => x && x.id === sid));
  }
  function atPlantillaEsMaternidad(p) {
    return !!(p && p.category === AT_CAT_MATERNIDAD);
  }
  // ¿Va sola a "Durante el día" porque lo dice su app (lactancia o App tareas)?
  // Salvo que se haya quitado de Hoy desde su panel (`x` en su registro de
  // `hoyFijadas`): eso manda sobre lo que diga su app.
  function externAutoHoy(task) {
    return externAutoHoyApp(task) && !fijadaQuitadaOf(task);
  }
  // Lo que dice su app, sin mirar si se quitó aquí
  function externAutoHoyApp(task) {
    return lactAutoHoy(task) || atAutoHoy(task);
  }
  // Fecha que la tarea tiene puesta en App tareas (`addedDate`, ISO). Se pinta
  // con nuestro formato: hoy / mañana / ayer / 5 sept 2026. Sin fecha, nada.
  function atSubtitle(t) {
    const iso = t && typeof t.addedDate === "string" ? t.addedDate : "";
    if (!iso) return "";
    const rel = formatDateRel(iso);
    return rel.charAt(0).toUpperCase() + rel.slice(1);
  }
  function atIsCristina(t) {
    return t && typeof t === "object" && (t.owner || "cristina") === "cristina";
  }
  // Plantillas semanales de App tareas (raíz `detail-tasks`) que tocan ese día
  // de la semana (1=Lunes … 7=Domingo). App tareas las guarda con `weekday`
  // '0'=Domingo … '6'=Sábado. Solo las de Cristina y las activadas. Es de la
  // Previsión semanal, que es una semana tipo sin fechas; la Agenda, que sí
  // las tiene, usa `atOccursOn` (todas las frecuencias, contra un día real).
  function atWeeklyForDow(dow) {
    return atDetailRaw.filter(
      (t) =>
        atIsCristina(t) &&
        t.enabled !== false &&
        t.repeat === "weekly" &&
        t.weekday !== "" &&
        t.weekday != null &&
        (Number(t.weekday) === 0 ? 7 : Number(t.weekday)) === dow
    );
  }

  function atareasPending() {
    const out = [];
    atRaw.forEach((t, i) => {
      if (atIsCristina(t) && !t.done) out.push(atToItem(t, i));
    });
    return out;
  }
  function atareasDone() {
    const out = [];
    atRaw.forEach((t, i) => {
      if (atIsCristina(t) && t.done) out.push(atToItem(t, i));
    });
    return out;
  }
  // Reescribe el array raíz completo de App tareas (conserva Fernando y todos los campos).
  function writeAt() {
    if (fbReady) {
      fdb
        .ref(AT_ROOT)
        .set(atRaw && atRaw.length ? atRaw : null)
        .catch((e) =>
          showError("Al sincronizar App tareas: " + (e && e.message ? e.message : e))
        );
    }
    renderRutinas();
    renderHoyView(); // una fijada con "Añadir a Hoy" también se pinta ahí
  }
  function toggleAtDone(ref) {
    const t = atRaw[ref.index];
    if (!t) return;
    t.done = !t.done;
    // App tareas no guarda cuándo se completó, así que la fecha la apuntamos
    // aquí: es lo que mantiene la tarea tachada en Hoy hasta el cambio de día.
    setFijadaDone(atToItem(t, ref.index), t.done ? todayISO() : null);
    writeAt();
  }
  function deleteAt(ref) {
    atRaw.splice(ref.index, 1);
    writeAt();
  }

  /* ---------- Generar las tareas del día de App tareas ----------
     App tareas crea sus tareas repetidas solo cuando se abre
     (`syncRecurringTasks`, en su app.js). Esto es una RÉPLICA EXACTA de esa
     función, para que se creen también al abrir Recordatorios, sin pasar por
     App tareas. Si allí se toca, hay que repasarla aquí.
     - Mismo registro: `daily-log` ({id de plantilla: fecha de su última
       ocurrencia}), que miran las dos apps antes de crear nada; así, abra
       una u otra primero, cada ocurrencia nace una sola vez. Para que dos a
       la vez no la creen dos veces, aquí se reclama en una transacción del
       registro y la tarea se añade en otra de `tasks`, que vuelve a mirar.
     - Mismas reglas, también las suyas raras: "hoy" es la fecha UTC (su
       `todayStr`) y el día de la semana, el local; una plantilla sin
       repetición (o "never") cuenta como diaria. Todas las de cualquier
       dueño (Cristina y Fernando), como allí.
     - Misma tarea: los campos de su `saveTasks`. */
  let atLogRaw = {};
  const atGenListo = { tasks: false, detail: false, log: false };
  let atGenDia = null; // día (UTC) ya generado en esta carga
  let atGenEnCurso = false;

  function atHoyUTC() {
    return new Date().toISOString().slice(0, 10);
  }
  // Última vez que tocó ese día de la semana, contando hoy hacia atrás
  // (su `lastWeekdayOccurrence`)
  function atUltimoDiaSemana(hoy, hoyDow, dow) {
    const atras = (parseInt(hoyDow, 10) - parseInt(dow, 10) + 7) % 7;
    const d = new Date(hoy);
    d.setUTCDate(d.getUTCDate() - atras);
    return d.toISOString().slice(0, 10);
  }
  // Su `alternaTaskShouldAppear`: de un grupo que se alterna, sale la que
  // lleva más tiempo sin salir, y ninguna si otra ya ocupó esta ocurrencia.
  function atTocaAlterna(id, enlazadas, log, fecha) {
    const ids = enlazadas.filter((lid) =>
      atDetailRaw.some((p) => p && p.id === lid)
    );
    if (!ids.length) return true;
    if (ids.some((lid) => log[lid] === fecha)) return false;
    const grupo = [id].concat(ids);
    const turno = grupo.reduce((viejo, tid) =>
      (log[tid] || "") < (log[viejo] || "") ? tid : viejo
    );
    return id === turno;
  }
  // Su `initialSubtaskState`: con "Persistir completado", la nueva trae las
  // subtareas marcadas (y sus fechas) de la última completada.
  function atSubtareasIniciales(p) {
    const hechas = Array.isArray(p.persistedSubtasksDone)
      ? p.persistedSubtasksDone
      : [];
    if (!p.persistSubtasks || !hechas.length) {
      return { subtasksDone: [], subtasksDoneDates: null };
    }
    const ids = new Set(
      (Array.isArray(p.subtasks) ? p.subtasks : []).map((s) => s && s.id)
    );
    const done = hechas.filter((id) => ids.has(id));
    const guardadas = p.persistedSubtasksDoneDates || {};
    const fechas = {};
    done.forEach((id) => {
      if (guardadas[id]) fechas[id] = guardadas[id];
    });
    return { subtasksDone: done, subtasksDoneDates: fechas };
  }
  // ¿Ya hay de esa serie una pendiente (no acumula otra) o esta misma
  // ocurrencia completada? Las creadas a mano no cuentan.
  function atSerieOcupada(lista, id, fecha) {
    return lista.some(
      (t) =>
        t &&
        typeof t === "object" &&
        t.seriesId === id &&
        !t.manual &&
        (!t.done || t.addedDate === fecha)
    );
  }
  // Lo que toca crear hoy, con el registro y las tareas que se le pasen
  function atOcurrenciasDeHoy(log, lista) {
    const hoy = atHoyUTC();
    const hoyDow = new Date().getDay().toString();
    const out = [];
    atDetailRaw.forEach((p, i) => {
      if (!p || !p.id) return;
      const id = p.id;
      const repeat = !p.repeat || p.repeat === "never" ? "daily" : p.repeat;
      const weekday = p.weekday == null ? "" : String(p.weekday);
      const inicio = typeof p.date === "string" ? p.date : "";
      if (p.enabled === false) return;
      if (AT_REPEATS.indexOf(repeat) === -1) return;
      if (inicio && inicio > hoy) return;
      if (log[id] === hoy) return;
      let fecha = hoy;
      if (repeat === "weekly") {
        if (!weekday) return;
        const occ = atUltimoDiaSemana(hoy, hoyDow, weekday);
        if (inicio && inicio > occ) return;
        if ((log[id] || "") >= occ) return;
        fecha = occ;
      }
      if (repeat === "monthly" && inicio.slice(8) !== hoy.slice(8)) return;
      if (repeat === "quarterly") {
        if (inicio.slice(8) !== hoy.slice(8)) return;
        if (mesesEntreISO(inicio, hoy) % 3 !== 0) return;
      }
      if (repeat === "yearly" && inicio.slice(5) !== hoy.slice(5)) return;
      if (repeat === "biannually") {
        if (inicio.slice(5) !== hoy.slice(5)) return;
        const años =
          new Date(hoy).getFullYear() - new Date(inicio).getFullYear();
        if (años % 2 !== 0) return;
      }
      if (p.alternaTareas) {
        const enlazadas = Array.isArray(p.linkedTasks) ? p.linkedTasks : [];
        if (!atTocaAlterna(id, enlazadas, log, fecha)) return;
      }
      if (atSerieOcupada(lista, id, fecha)) return;
      const texto = String(p.title || "").trim();
      if (!texto) return;
      const sub = atSubtareasIniciales(p);
      out.push({
        indice: i,
        fecha,
        tarea: {
          text: texto,
          done: false,
          addedDate: fecha,
          repeat,
          weekday: weekday || null,
          seriesId: id,
          subtasksDone: sub.subtasksDone,
          subtasksDoneDates:
            sub.subtasksDoneDates && Object.keys(sub.subtasksDoneDates).length
              ? sub.subtasksDoneDates
              : null,
          owner: p.owner || "cristina",
          manual: false,
        },
      });
      // Para las siguientes de la misma pasada (las que alternan con esta)
      log = Object.assign({}, log, { [id]: fecha });
    });
    return out;
  }

  function maybeGenerarAppTareas() {
    if (!fbReady || atGenEnCurso) return;
    if (!atGenListo.tasks || !atGenListo.detail || !atGenListo.log) return;
    const hoy = atHoyUTC();
    if (atGenDia === hoy) return;
    if (!atOcurrenciasDeHoy(atLogRaw, atRaw).length) {
      atGenDia = hoy;
      return;
    }
    atGenEnCurso = true;
    let reclamadas = [];
    // 1) Reclamarlas en el registro: si App tareas (u otro dispositivo) se
    //    adelanta, la transacción se repite con su registro y ya no salen.
    fdb
      .ref("daily-log")
      .transaction((actual) => {
        const log = actual && typeof actual === "object" ? actual : {};
        reclamadas = atOcurrenciasDeHoy(log, atRaw);
        if (!reclamadas.length) return; // nada que hacer: no escribe
        const nuevo = Object.assign({}, log);
        reclamadas.forEach((o) => {
          nuevo[o.tarea.seriesId] = o.fecha;
        });
        return nuevo;
      })
      .then((res) => {
        if (!res.committed || !reclamadas.length) return;
        const nuevas = reclamadas;
        // 2) Añadirlas al final de `tasks` (App tareas las ordena al pintar),
        //    sin repetir una que ya esté.
        return fdb
          .ref(AT_ROOT)
          .transaction((actual) => {
            const lista = Array.isArray(actual)
              ? actual.slice()
              : actual
              ? Object.values(actual)
              : [];
            nuevas.forEach((o) => {
              if (!atSerieOcupada(lista, o.tarea.seriesId, o.fecha)) {
                lista.push(o.tarea);
              }
            });
            return lista;
          })
          .then(() => {
            // Como App tareas: la ocurrencia nueva nace con las casillas
            // de sus Notas vacías.
            nuevas.forEach((o) => {
              const p = atDetailRaw[o.indice];
              const key = atDetailKeys[o.indice];
              if (
                p &&
                key != null &&
                Array.isArray(p.checklistState) &&
                p.checklistState.length
              ) {
                fdb.ref(AT_DETAIL_ROOT + "/" + key + "/checklistState").set(null);
              }
            });
          });
      })
      .then(() => {
        atGenDia = hoy;
      })
      .catch((e) =>
        showError(
          "Al crear las tareas de App tareas: " + (e && e.message ? e.message : e)
        )
      )
      .then(() => {
        atGenEnCurso = false;
      });
  }
  // Con la app abierta en el móvil, el cambio de día no recarga: se mira al
  // volver a ella (y cada minuto, desde el reloj de `startApp`).
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") maybeGenerarAppTareas();
  });

  /* ---------- Vista de detalle ---------- */
  const overlay = document.getElementById("detail-overlay");
  const detailClose = document.getElementById("detail-close");
  const detailTitle = document.getElementById("detail-title");
  const detailNote = document.getElementById("detail-note");
  const detailCheck = document.getElementById("detail-check");
  const detailDelete = document.getElementById("detail-delete");
  const detailNoteLabel = document.querySelector(".detail-note-label");
  const detailNewOcc = document.getElementById("detail-new-occurrence");
  // Instrucciones: editor (en la rutina) y su gemelo de solo lectura (en la
  // copia que genera)
  const detailInstrWrap = document.getElementById("detail-instr-wrap");
  const detailInstr = document.getElementById("detail-instr");
  const detailInstrToolbar = document.getElementById("detail-instr-toolbar");
  const detailInstrReadWrap = document.getElementById("detail-instr-read-wrap");
  const detailInstrRead = document.getElementById("detail-instr-read");
  const detailTaskFields = document.getElementById("detail-task-fields");
  const detailTypeWrap = document.getElementById("detail-type-wrap");
  const detailType = document.getElementById("detail-type");
  const detailProjectWrap = document.getElementById("detail-project-wrap");
  const detailProject = document.getElementById("detail-project");
  const detailStateWrap = document.getElementById("detail-state-wrap");
  const detailState = document.getElementById("detail-state");
  const detailStateHint = document.getElementById("detail-state-hint");
  const detailCatWrap = document.getElementById("detail-cat-wrap");
  const detailCat = document.getElementById("detail-cat");
  const detailAddHoyWrap = document.getElementById("detail-addhoy-wrap");
  const detailHoySecWrap = document.getElementById("detail-hoysec-wrap");
  const detailHoySec = document.getElementById("detail-hoysec");
  const detailPostponeWrap = document.getElementById("detail-postpone-wrap");
  const detailPostpone = document.getElementById("detail-postpone");
  const detailAddHoy = document.getElementById("detail-addhoy");
  const detailEsperaWrap = document.getElementById("detail-espera-wrap");
  const detailEspera = document.getElementById("detail-espera");
  const detailEsperaMotivoWrap = document.getElementById("detail-espera-motivo-wrap");
  const detailEsperaMotivo = document.getElementById("detail-espera-motivo");
  // Selector de categoría: el mismo juego en Hoy, en las rutinas y en los
  // proyectos (el color de cada una va en el CSS, por su id)
  // Las categorías de Hoy / tareas / rutinas, que son fijas
  function fillCategorySelect(select) {
    if (!select) return;
    const none = document.createElement("option");
    none.value = "";
    none.textContent = "Sin categoría";
    select.appendChild(none);
    HOY_CATEGORIES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      select.appendChild(opt);
    });
  }

  // Las de los proyectos, que se editan: solo las de primer nivel (las
  // subcategorías van en su propio selector, que depende de esta) y cada
  // opción en el color que tenga puesto. Se rellena al abrir el modal, porque
  // la lista cambia.
  function fillProyectoCatSelect(select) {
    if (!select) return;
    select.innerHTML = "";
    const none = document.createElement("option");
    none.value = "";
    none.textContent = "Sin categoría";
    select.appendChild(none);
    proyectoCatsPadre().forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.name;
      const col = catPaleta(cat.color);
      if (col) {
        opt.style.color = col.text;
        opt.dataset.punto = col.text; // el círculo del selector con color
      }
      select.appendChild(opt);
    });
  }

  // El campo cerrado, en el color de lo que tenga elegido
  function pintarSelectElegido(select) {
    if (!select) return;
    const opt = select.options[select.selectedIndex];
    select.style.color = (opt && opt.style.color) || "";
    const refrescar = colorSelects.get(select);
    if (refrescar) refrescar();
  }

  /* ---------- Selector con color ----------
     La lista de un <select> nativo la dibuja el navegador (o el sistema, en el
     móvil) y no admite nada dentro de las opciones. Este la sustituye por una
     propia que lleva delante de cada opción un círculo de color
     (`data-punto` de la opción; sin él, un círculo vacío).
     El <select> se queda, oculto, como fuente de verdad: se sigue rellenando,
     leyendo (`value`) y escuchando (`change`) igual que antes. Tras cambiarle
     las opciones o el valor desde el código hay que llamar a
     `pintarSelectElegido`, que repinta el botón.
     `conf.buscar` (opcional): un texto de ayuda que pone arriba de la lista un
     buscador. Filtra las opciones por su texto, sin mayúsculas ni tildes
     (`textoBuscable`), y se lleva el foco al abrir: flechas y Enter siguen
     sirviendo desde él. */
  const colorSelects = new Map(); // select → función que repinta su botón

  function colorSelect(select, conf) {
    if (!select || colorSelects.has(select)) return;
    const ajustes = conf || {};
    select.hidden = true;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "date-mode color-select";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    // La etiqueta pasa a apuntar al botón (tocarla lo enfoca)
    const base = select.id || "color-select";
    btn.id = base + "-btn";
    const label = select.id
      ? document.querySelector('label[for="' + select.id + '"]')
      : null;
    if (label) {
      label.id = label.id || base + "-label";
      label.htmlFor = btn.id;
      btn.setAttribute("aria-labelledby", label.id + " " + btn.id);
    }
    select.after(btn);

    // Va en el body y con posición fija: dentro del modal, que hace scroll,
    // quedaría recortada.
    const lista = document.createElement("ul");
    lista.className = "color-select-lista";
    lista.id = base + "-lista";
    lista.setAttribute("role", "listbox");
    lista.hidden = true;
    document.body.appendChild(lista);
    btn.setAttribute("aria-controls", lista.id);

    let activo = -1; // la opción resaltada mientras está abierta

    // Buscador: va en la propia lista, arriba (fijo al hacer scroll), y no se
    // repinta nunca, para no perder lo escrito ni el foco
    let filtro = "";
    let buscador = null;
    if (ajustes.buscar) {
      const li = document.createElement("li");
      li.className = "color-select-buscar";
      li.setAttribute("role", "presentation");
      buscador = document.createElement("input");
      buscador.type = "search";
      buscador.className = "color-select-buscador";
      buscador.placeholder = ajustes.buscar;
      buscador.setAttribute("aria-label", ajustes.buscar);
      buscador.setAttribute("aria-controls", lista.id);
      buscador.autocomplete = "off";
      buscador.spellcheck = false;
      li.appendChild(buscador);
      lista.appendChild(li);
    }

    // Posiciones (en `select.options`) de las opciones que deja ver el filtro
    function visibles() {
      const out = [];
      Array.from(select.options).forEach((opt, i) => {
        if (!filtro || textoBuscable(opt.textContent).indexOf(filtro) !== -1)
          out.push(i);
      });
      return out;
    }

    function punto(opt) {
      const p = document.createElement("span");
      p.className = "color-select-punto";
      p.setAttribute("aria-hidden", "true");
      if (opt && opt.dataset.punto) p.style.background = opt.dataset.punto;
      else p.classList.add("is-vacio");
      return p;
    }

    function texto(t) {
      const s = document.createElement("span");
      s.className = "color-select-texto";
      s.textContent = t;
      return s;
    }

    function refrescar() {
      const opt = select.options[select.selectedIndex];
      // El texto, en el color normal: el color ya lo dice el círculo
      btn.replaceChildren(punto(opt), texto(opt ? opt.textContent : ""));
      if (!lista.hidden) pintarLista();
    }

    function pintarLista() {
      // Fuera las opciones de antes; el buscador, si lo hay, se queda
      lista
        .querySelectorAll(".color-select-opcion, .color-select-vacio")
        .forEach((n) => n.remove());
      const vis = visibles();
      if (!vis.length) {
        const li = document.createElement("li");
        li.className = "color-select-vacio";
        li.setAttribute("role", "presentation");
        li.textContent = "Sin resultados";
        lista.appendChild(li);
      }
      vis.forEach((i) => {
        const opt = select.options[i];
        const li = document.createElement("li");
        li.id = lista.id + "-" + i;
        li.className = "color-select-opcion" + (i === activo ? " is-activa" : "");
        li.setAttribute("role", "option");
        li.setAttribute(
          "aria-selected",
          i === select.selectedIndex ? "true" : "false"
        );
        li.dataset.i = i;
        li.append(punto(opt), texto(opt.textContent));
        lista.appendChild(li);
      });
      // Lo anuncia quien tenga el foco: el botón o el buscador
      [btn, buscador].forEach((el) => {
        if (!el) return;
        if (activo >= 0 && vis.indexOf(activo) !== -1)
          el.setAttribute("aria-activedescendant", lista.id + "-" + activo);
        else el.removeAttribute("aria-activedescendant");
      });
    }

    // Debajo del campo; arriba si abajo no cabe y arriba hay más sitio
    function colocar() {
      const r = btn.getBoundingClientRect();
      const abajo = window.innerHeight - r.bottom - 12;
      const arriba = r.top - 12;
      const alto = Math.min(lista.scrollHeight, 300);
      lista.style.left = r.left + "px";
      lista.style.width = r.width + "px";
      if (abajo >= alto || abajo >= arriba) {
        lista.style.top = r.bottom + 4 + "px";
        lista.style.bottom = "";
        lista.style.maxHeight = Math.min(300, abajo) + "px";
      } else {
        lista.style.top = "";
        lista.style.bottom = window.innerHeight - r.top + 4 + "px";
        lista.style.maxHeight = Math.min(300, arriba) + "px";
      }
    }

    function verActiva() {
      const li = document.getElementById(lista.id + "-" + activo);
      if (li) li.scrollIntoView({ block: "nearest" });
    }

    function abrir() {
      if (select.disabled || !select.options.length) return;
      filtro = "";
      if (buscador) buscador.value = "";
      activo = Math.max(0, select.selectedIndex);
      lista.hidden = false;
      pintarLista();
      colocar();
      btn.setAttribute("aria-expanded", "true");
      verActiva();
      if (buscador) buscador.focus({ preventScroll: true });
    }

    function cerrar() {
      if (lista.hidden) return;
      lista.hidden = true;
      activo = -1;
      btn.setAttribute("aria-expanded", "false");
      btn.removeAttribute("aria-activedescendant");
    }

    // Cierra y, si el foco estaba en el buscador, lo devuelve al botón, para
    // seguir con el teclado donde se dejó
    function cerrarYVolver() {
      const enBuscador = buscador && document.activeElement === buscador;
      cerrar();
      if (enBuscador) btn.focus({ preventScroll: true });
    }

    function elegir(i) {
      cerrarYVolver();
      if (i < 0 || i === select.selectedIndex) return;
      select.selectedIndex = i;
      refrescar();
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }

    // Recorre solo las que se ven: `paso` ±1, o "primera"/"ultima"
    function mover(paso) {
      const vis = visibles();
      if (!vis.length) return;
      const pos = vis.indexOf(activo);
      let nueva;
      if (paso === "primera") nueva = 0;
      else if (paso === "ultima") nueva = vis.length - 1;
      else if (pos === -1) nueva = paso > 0 ? 0 : vis.length - 1;
      else nueva = Math.min(vis.length - 1, Math.max(0, pos + paso));
      activo = vis[nueva];
      pintarLista();
      verActiva();
    }

    // Enter con la lista abierta: la resaltada, si el filtro la deja ver
    function elegirActiva() {
      const vis = visibles();
      if (vis.indexOf(activo) !== -1) elegir(activo);
      else if (vis.length === 1) elegir(vis[0]);
    }

    btn.addEventListener("click", () => (lista.hidden ? abrir() : cerrar()));
    // El foco se queda donde está (botón o buscador): así el teclado sigue
    // funcionando. El buscador sí tiene que poder recibirlo.
    lista.addEventListener("pointerdown", (e) => {
      if (e.target !== buscador) e.preventDefault();
    });
    lista.addEventListener("click", (e) => {
      const li = e.target.closest(".color-select-opcion");
      if (li) elegir(Number(li.dataset.i));
    });
    btn.addEventListener("keydown", (e) => {
      const abierta = !lista.hidden;
      switch (e.key) {
        case "ArrowDown":
        case "ArrowUp":
          e.preventDefault();
          if (!abierta) abrir();
          else mover(e.key === "ArrowDown" ? 1 : -1);
          break;
        case "Home":
        case "End":
          if (!abierta) return;
          e.preventDefault();
          mover(e.key === "Home" ? "primera" : "ultima");
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          if (abierta) elegirActiva();
          else abrir();
          break;
        case "Escape":
          // Cierra solo la lista, no el modal
          if (!abierta) return;
          e.preventDefault();
          e.stopPropagation();
          cerrar();
          break;
        case "Tab":
          cerrar();
          break;
      }
    });
    if (buscador) {
      buscador.addEventListener("input", () => {
        filtro = textoBuscable(buscador.value.trim());
        // La resaltada pasa a la primera que quede, si ya no se ve
        const vis = visibles();
        if (vis.indexOf(activo) === -1) activo = vis.length ? vis[0] : -1;
        pintarLista();
        verActiva();
      });
      buscador.addEventListener("keydown", (e) => {
        switch (e.key) {
          case "ArrowDown":
          case "ArrowUp":
            e.preventDefault();
            mover(e.key === "ArrowDown" ? 1 : -1);
            break;
          case "Enter":
            e.preventDefault();
            elegirActiva();
            break;
          case "Escape":
            // Cierra solo la lista, no el modal
            e.preventDefault();
            e.stopPropagation();
            cerrarYVolver();
            break;
          case "Tab":
            cerrar();
            break;
        }
      });
    }
    document.addEventListener("pointerdown", (e) => {
      if (!lista.hidden && !btn.contains(e.target) && !lista.contains(e.target))
        cerrar();
    });
    // Con posición fija, si algo se mueve por debajo se quedaría descolocada.
    // Mientras se escribe en el buscador se recoloca en vez de cerrarse: en el
    // móvil, sacar el teclado redimensiona o desplaza la página.
    const buscando = () => buscador && document.activeElement === buscador;
    window.addEventListener("resize", () => {
      if (lista.hidden) return;
      if (buscando()) colocar();
      else cerrar();
    });
    document.addEventListener(
      "scroll",
      (e) => {
        if (lista.hidden || e.target === lista) return;
        if (buscando()) colocar();
        else cerrar();
      },
      true
    );

    colorSelects.set(select, refrescar);
    refrescar();
  }
  // "Proyecto" del panel de una tarea: con buscador, que son muchos
  colorSelect(detailProject, { buscar: "Buscar proyecto…" });
  fillCategorySelect(detailCat); // categoría de las rutinas
  const detailSubtasks = document.getElementById("detail-subtasks");
  const subtaskForm = document.getElementById("subtask-form");
  const subtaskInput = document.getElementById("subtask-input");
  let openPlannedId = null; // id de la planificada abierta en el modal (solo nota)
  const dateMode = document.getElementById("detail-date-mode");
  const dateFields = document.getElementById("date-fields");
  const dateStart = document.getElementById("date-start");
  const dateEnd = document.getElementById("date-end");
  const dateSep = document.getElementById("date-sep");
  const detailRepeatSection = document.getElementById("detail-repeat-section");
  const repeatMode = document.getElementById("detail-repeat-mode");
  const repeatDayWrap = document.getElementById("repeat-day-wrap");
  const repeatDay = document.getElementById("detail-repeat-day");
  const repeatYearWrap = document.getElementById("repeat-year-wrap");
  const repeatDomWrap = document.getElementById("repeat-dom-wrap");
  const repeatMonth = document.getElementById("detail-repeat-month");
  const repeatDom = document.getElementById("detail-repeat-dom");
  const repeatBiennialWrap = document.getElementById("repeat-biennial-wrap");
  const repeatStart = document.getElementById("detail-repeat-start");
  let openTaskId = null;
  let openLactRef = null; // {node,id} si el modal muestra una tarea de lactancia
  let openAtRef = null; // {index} si el modal muestra una tarea de App tareas
  // La externa abierta, entera: `hoyExternKey` necesita su texto, no solo el ref
  let openExternTask = null;

  function getOpenTask() {
    const e = findTaskEntry(openTaskId);
    return e ? e.item : null;
  }
  function saveOpenTask() {
    const e = findTaskEntry(openTaskId);
    if (e) e.ctx.save();
  }
  function renderOpenTask() {
    const e = findTaskEntry(openTaskId);
    if (e) renderList(e.ctx);
    // Cambiar la fecha mete la tarea en "En espera" o la saca de ahí
    renderList(ctxEspera);
    // La fecha "En fecha" coloca la tarea en un día de la Agenda y, si es hoy,
    // en la sección "Durante el día" de Hoy.
    renderAgenda();
    renderHoyView();
  }

  // Entidad abierta en el modal: tarea (de cualquier lista) o planificada
  function getOpenEntity() {
    if (openTaskId !== null) return getOpenTask();
    if (openPlannedId !== null)
      return planned.find((p) => p.id === openPlannedId) || null;
    return null;
  }
  function saveOpen() {
    if (openTaskId !== null) saveOpenTask();
    else if (openPlannedId !== null) savePlanned();
  }

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  // Día de la semana de una fecha ISO: 1=Lunes … 7=Domingo
  function dowOf(iso) {
    const p = iso.split("-").map(Number);
    const wd = new Date(p[0], p[1] - 1, p[2]).getDay(); // 0=Dom … 6=Sáb
    return wd === 0 ? 7 : wd;
  }
  function addDaysISO(iso, n) {
    const p = iso.split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }
  // Primera fecha con ese día de la semana (1..7), en o después de `iso`
  function firstOccurrenceOnOrAfter(iso, day) {
    const target = Number(day);
    let cur = iso;
    for (let i = 0; i < 7; i++) {
      if (dowOf(cur) === target) return cur;
      cur = addDaysISO(cur, 1);
    }
    return cur;
  }
  // Primera ocurrencia estrictamente posterior a `iso`
  function firstOccurrenceAfter(iso, day) {
    return firstOccurrenceOnOrAfter(addDaysISO(iso, 1), day);
  }

  const MONTH_NAMES = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  ];
  function pad2(n) {
    return String(n).padStart(2, "0");
  }
  function daysInMonth(year, month) {
    return new Date(year, month, 0).getDate(); // month 1-12 → día 0 del siguiente
  }
  // Fecha anual (mes 1-12, día 1-31). Recorta el día al máximo del mes de ese
  // año (así 29-feb en año no bisiesto pasa a 28-feb).
  function yearlyDateISO(year, month, dom) {
    const d = Math.min(dom, daysInMonth(year, month));
    return year + "-" + pad2(month) + "-" + pad2(d);
  }
  function yearlyOccurrenceOnOrAfter(iso, month, dom) {
    const y = Number(iso.split("-")[0]);
    const cand = yearlyDateISO(y, month, dom);
    return cand >= iso ? cand : yearlyDateISO(y + 1, month, dom);
  }
  function yearlyOccurrenceAfter(iso, month, dom) {
    return yearlyOccurrenceOnOrAfter(addDaysISO(iso, 1), month, dom);
  }

  // Ocurrencias mensuales en el día `dom` (1-31), recortado al máximo del mes
  // (día 31 en abril → 30; en febrero → 28/29).
  function monthlyOccurrenceOnOrAfter(iso, dom) {
    const p = iso.split("-").map(Number);
    const cand = yearlyDateISO(p[0], p[1], dom);
    if (cand >= iso) return cand;
    const y = p[1] === 12 ? p[0] + 1 : p[0];
    const m = p[1] === 12 ? 1 : p[1] + 1;
    return yearlyDateISO(y, m, dom);
  }
  function monthlyOccurrenceAfter(iso, dom) {
    return monthlyOccurrenceOnOrAfter(addDaysISO(iso, 1), dom);
  }

  // Ocurrencias cada 2 años a partir de `start` (mismo día/mes, año +2k).
  function biennialOccurrenceOnOrAfter(iso, start) {
    const sp = start.split("-").map(Number);
    const startY = sp[0];
    const m = sp[1];
    const d = sp[2];
    const isoY = Number(iso.split("-")[0]);
    // Empezamos un par de pasos antes del año de `iso` y avanzamos de 2 en 2.
    let k = Math.floor((isoY - startY) / 2) - 1;
    if (k < 0) k = 0;
    for (let i = 0; i < 10000; i++) {
      const cand = yearlyDateISO(startY + 2 * k, m, d);
      if (cand >= iso) return cand;
      k++;
    }
    return yearlyDateISO(startY + 2 * k, m, d);
  }
  function biennialOccurrenceAfter(iso, start) {
    return biennialOccurrenceOnOrAfter(addDaysISO(iso, 1), start);
  }

  // Suma n meses a una fecha ISO, recortando el día al máximo del mes destino.
  function addMonthsISO(iso, n) {
    const p = iso.split("-").map(Number);
    const total = p[1] - 1 + n; // mes base 0 acumulado
    const y = p[0] + Math.floor(total / 12);
    const m = ((total % 12) + 12) % 12 + 1; // 1-12
    const d = Math.min(p[2], daysInMonth(y, m));
    return y + "-" + pad2(m) + "-" + pad2(d);
  }

  // Ocurrencias cada 3 meses a partir de `start`.
  function quarterlyOccurrenceOnOrAfter(iso, start) {
    const sp = start.split("-").map(Number);
    const ip = iso.split("-").map(Number);
    const monthsDiff = (ip[0] - sp[0]) * 12 + (ip[1] - sp[1]);
    let k = Math.floor(monthsDiff / 3) - 1;
    if (k < 0) k = 0;
    for (let i = 0; i < 10000; i++) {
      const cand = addMonthsISO(start, 3 * k);
      if (cand >= iso) return cand;
      k++;
    }
    return addMonthsISO(start, 3 * k);
  }
  function quarterlyOccurrenceAfter(iso, start) {
    return quarterlyOccurrenceOnOrAfter(addDaysISO(iso, 1), start);
  }

  // Siguiente ocurrencia de una planificada según su frecuencia
  function plannedNextOccurrence(p, boundary, after) {
    if (p.repeat === "weekly") {
      return after
        ? firstOccurrenceAfter(boundary, p.repeatDay)
        : firstOccurrenceOnOrAfter(boundary, p.repeatDay);
    }
    if (p.repeat === "monthly") {
      return after
        ? monthlyOccurrenceAfter(boundary, p.repeatDom)
        : monthlyOccurrenceOnOrAfter(boundary, p.repeatDom);
    }
    if (p.repeat === "yearly") {
      return after
        ? yearlyOccurrenceAfter(boundary, p.repeatMonth, p.repeatDom)
        : yearlyOccurrenceOnOrAfter(boundary, p.repeatMonth, p.repeatDom);
    }
    if (p.repeat === "biennial") {
      return after
        ? biennialOccurrenceAfter(boundary, p.repeatStart)
        : biennialOccurrenceOnOrAfter(boundary, p.repeatStart);
    }
    if (p.repeat === "quarterly") {
      return after
        ? quarterlyOccurrenceAfter(boundary, p.repeatStart)
        : quarterlyOccurrenceOnOrAfter(boundary, p.repeatStart);
    }
    return null;
  }

  // Migración puntual: las tareas ya completadas antes de guardar la fecha de
  // completado reciben el 25/07/2026. Idempotente (solo afecta a las que no
  // tienen fecha; las nuevas siempre la guardan). Se puede retirar más adelante.
  const LEGACY_COMPLETED_DATE = "2026-07-25";
  function backfillCompletedDates() {
    let changed = false;
    tasks.forEach((t) => {
      if (t.done && !t.completedAt) {
        t.completedAt = LEGACY_COMPLETED_DATE;
        changed = true;
      }
    });
    return changed;
  }

  // Migración puntual: las rutinas anteriores a las categorías pasan a
  // "Personal". Idempotente: solo afecta a las que no tienen el campo, así que
  // dejar una en "Sin categoría" (que guarda "") no la reasigna.
  function backfillPlannedCategory() {
    let changed = false;
    planned.forEach((p) => {
      if (typeof p.category !== "string") {
        p.category = "personal";
        changed = true;
      }
    });
    return changed;
  }

  /* ---------- Subtareas ---------- */

  // Texto editable de una subtarea: se lee como texto y se edita en el sitio,
  // igual que el título del panel. Guarda al escribir (nunca vacío), Enter
  // termina y, si se deja vacío, al salir recupera el texto guardado. Lo
  // comparten el panel de tareas y el de Hoy; `onSave` guarda en cada uno.
  //
  // `findSub(id)` devuelve la subtarea viva. Hay que volver a buscarla en cada
  // pulsación y no quedarse con la del render: cada dato que llega de la nube
  // rehace los arrays con objetos nuevos (`tasks = remote`, `hoy = …`), y el
  // eco de nuestro propio guardado basta para que la de aquí quede huérfana.
  // Escribiendo sobre ella el cambio no llega a la lista y se pierde al cerrar.
  function subtaskTextEl(sub, findSub, onSave) {
    const subId = sub.id;
    const el = document.createElement("textarea");
    el.className = "subtask-text";
    el.rows = 1;
    el.maxLength = 200;
    el.value = sub.text;
    el.setAttribute("aria-label", "Editar subtarea");
    el.addEventListener("input", () => {
      autoGrow(el);
      const value = el.value.trim();
      if (!value) return; // no guardar vacío
      const actual = findSub(subId);
      if (!actual) return; // ya no existe (borrada en otro dispositivo)
      actual.text = value;
      onSave();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        el.blur();
      }
    });
    el.addEventListener("blur", () => {
      if (el.value.trim()) return;
      const actual = findSub(subId);
      el.value = actual ? actual.text : sub.text;
      autoGrow(el);
    });
    // La altura, ya en el DOM y con el panel visible (si no, scrollHeight es 0)
    requestAnimationFrame(() => autoGrow(el));
    return el;
  }

  // Asa ⠿ para reordenar una subtarea arrastrándola (`enableReorder` con
  // `subtask-asa`; el orden se guarda en `reordenarSubtareas`)
  function subtaskAsaEl() {
    const asa = document.createElement("span");
    asa.className = "subtask-asa day-handle";
    asa.textContent = "⠿";
    asa.setAttribute("aria-hidden", "true");
    asa.title = "Arrastrar para reordenar";
    return asa;
  }

  // Pone `item.subtasks` en el orden de `ids` (el del DOM tras soltar). Las
  // que no estén en `ids` (llegadas de la nube durante el arrastre) van al final.
  function reordenarSubtareas(item, ids) {
    if (!item || !Array.isArray(item.subtasks)) return false;
    const pos = new Map(ids.map((id, i) => [id, i]));
    const antes = item.subtasks.map((x) => x.id).join("|");
    item.subtasks = item.subtasks
      .map((x, i) => ({ x, i }))
      .sort((a, b) => {
        const pa = pos.has(a.x.id) ? pos.get(a.x.id) : ids.length + a.i;
        const pb = pos.has(b.x.id) ? pos.get(b.x.id) : ids.length + b.i;
        return pa - pb;
      })
      .map((o) => o.x);
    return item.subtasks.map((x) => x.id).join("|") !== antes;
  }

  function renderSubtasks(task) {
    detailSubtasks.innerHTML = "";
    const subs = task.subtasks || [];
    subs.forEach((sub) => {
      const li = document.createElement("li");
      li.className = "subtask-item" + (sub.done ? " is-done" : "");
      li.dataset.id = sub.id;

      const check = document.createElement("input");
      check.type = "checkbox";
      check.className = "subtask-check task-check";
      check.checked = sub.done;
      check.setAttribute("aria-label", "Completar subtarea");
      check.addEventListener("change", () => toggleSubtask(sub.id));

      const span = subtaskTextEl(sub, findOpenSubtask, saveOpenTask);

      const del = document.createElement("button");
      del.type = "button";
      del.className = "subtask-del";
      del.textContent = "×";
      del.setAttribute("aria-label", "Eliminar subtarea");
      del.addEventListener("click", () => deleteSubtask(sub.id));

      li.append(subtaskAsaEl(), check, span, del);
      detailSubtasks.appendChild(li);
    });
  }

  function addSubtask(text) {
    const trimmed = text.trim();
    const task = getOpenTask();
    if (!trimmed || !task) return;
    if (!task.subtasks) task.subtasks = [];
    task.subtasks.push({ id: newId(), text: trimmed, done: false });
    saveOpenTask();
    renderSubtasks(task);
  }

  // La subtarea viva de la tarea abierta, buscada en el momento (ver
  // `subtaskTextEl`: las referencias de un render anterior pueden estar muertas)
  function findOpenSubtask(subId) {
    const task = getOpenTask();
    if (!task || !task.subtasks) return null;
    return task.subtasks.find((s) => s.id === subId) || null;
  }

  function toggleSubtask(subId) {
    const sub = findOpenSubtask(subId);
    if (!sub) return;
    sub.done = !sub.done;
    saveOpenTask();
    renderSubtasks(getOpenTask());
  }

  function deleteSubtask(subId) {
    const task = getOpenTask();
    if (!task || !task.subtasks) return;
    task.subtasks = task.subtasks.filter((s) => s.id !== subId);
    saveOpenTask();
    renderSubtasks(task);
  }

  subtaskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addSubtask(subtaskInput.value);
    subtaskInput.value = "";
    subtaskInput.focus();
  });

  /* ---------- Fecha de la tarea ---------- */
  function renderDate(task) {
    const mode = task.dateMode || "none";
    dateMode.value = mode;
    dateStart.value = task.dateStart || "";
    dateEnd.value = task.dateEnd || "";
    // Muestra los campos según el modo:
    //  none    → ninguno
    //  on      → una fecha (el día exacto)
    //  before  → una fecha (límite máximo)
    //  from    → una fecha (a partir de)
    //  between → dos fechas
    dateFields.hidden = mode === "none";
    dateEnd.hidden = mode !== "between";
    dateSep.hidden = mode !== "between";
  }

  dateMode.addEventListener("change", () => {
    const task = getOpenTask();
    if (!task) return;
    task.dateMode = dateMode.value;
    if (task.dateMode === "none") {
      delete task.dateStart;
      delete task.dateEnd;
    } else if (task.dateMode !== "between") {
      delete task.dateEnd;
    }
    saveOpenTask();
    renderDate(task);
    renderOpenTask();
  });

  dateStart.addEventListener("change", () => {
    const task = getOpenTask();
    if (!task) return;
    task.dateStart = dateStart.value || undefined;
    saveOpenTask();
    renderOpenTask();
  });

  dateEnd.addEventListener("change", () => {
    const task = getOpenTask();
    if (!task) return;
    task.dateEnd = dateEnd.value || undefined;
    saveOpenTask();
    renderOpenTask();
  });

  /* ---------- Repetir ---------- */
  // Días que ofrece el selector según el mes (feb→29, meses de 30, resto 31)
  function daysInMonthForSelect(month) {
    const m = Number(month);
    if (m === 2) return 29;
    if (m === 4 || m === 6 || m === 9 || m === 11) return 30;
    return 31;
  }
  function populateDomOptions(month, selected) {
    const max = daysInMonthForSelect(month);
    repeatDom.innerHTML = "";
    for (let d = 1; d <= max; d++) {
      const opt = document.createElement("option");
      opt.value = String(d);
      opt.textContent = String(d);
      repeatDom.appendChild(opt);
    }
    repeatDom.value = String(Math.min(Number(selected) || 1, max));
  }

  function renderRepeat(entity) {
    const mode = entity.repeat || "never";
    repeatMode.value = mode;
    repeatDay.value = entity.repeatDay || "1";
    repeatMonth.value = String(entity.repeatMonth || 1);
    // Mensual: el día no depende de un mes concreto, así que se ofrecen los 31
    // (se recorta al vuelo en los meses cortos). Anual: los del mes elegido.
    populateDomOptions(mode === "monthly" ? 1 : repeatMonth.value, entity.repeatDom || 1);
    repeatStart.value = entity.repeatStart || "";
    repeatDayWrap.hidden = mode !== "weekly"; // día de la semana → solo semanal
    repeatYearWrap.hidden = mode !== "yearly"; // mes → solo anual
    // Día del mes: compartido por anual (con mes) y mensual (solo el día)
    repeatDomWrap.hidden = !(mode === "yearly" || mode === "monthly");
    // Fecha de inicio: compartida por "cada dos años" y "trimestralmente"
    repeatBiennialWrap.hidden = !(mode === "biennial" || mode === "quarterly");
  }

  // Categoría de la rutina abierta. Se guarda siempre como texto ("" = sin
  // categoría) para que la migración distinga "nunca asignada" de "quitada".
  detailCat.addEventListener("change", () => {
    const entity = getOpenEntity();
    if (!entity) return;
    entity.category = detailCat.value;
    saveOpen();
    renderPlanned();
  });

  // "Añadir a Hoy". En una rutina (`addToHoy`) dice dónde nacen sus
  // repeticiones: en la sección "Durante el día" de Hoy en vez de en Cuanto
  // antes. Como el resto de su configuración, solo afecta a las ocurrencias
  // futuras: la copia que ya exista se queda donde nació.
  // En una tarea (`hoyDia`) la fija a ella misma en "Durante el día" hasta que
  // se complete, tenga la fecha que tenga o no tenga ninguna. Sobre la copia de
  // una rutina afecta solo a esa repetición: la siguiente nace de nuevo según
  // el `addToHoy` de la rutina, no según lo que se hiciera con la anterior.
  detailAddHoy.addEventListener("change", () => {
    // Tarea de otra app: la marca no cabe en ella, va a nuestro `hoyFijadas`.
    if (openExternTask) {
      const on = detailAddHoy.checked;
      if (externAutoHoyApp(openExternTask)) {
        // La manda a Hoy su app: apagarlo la quita de Hoy con la marca `x`
        // (y sin fijado ni lo demás de su registro); encenderlo la devuelve.
        if (!on) setHoyFijada(openExternTask, false);
        setFijadaQuitada(openExternTask, !on);
      } else setHoyFijada(openExternTask, on);
      renderDetailPostpone(openExternTask); // deja de estar fijada → sin posponer
      // Sigue en Destacadas y en Rutinas, pero ahí se le pone (o se le quita)
      // el distintivo de Hoy, así que hay que repintarlas también.
      renderRutinas();
      renderHoyView();
      return;
    }
    const entity = getOpenEntity();
    if (!entity) return;
    const esRutina = openPlannedId !== null;
    const campo = esRutina ? "addToHoy" : "hoyDia";
    if (detailAddHoy.checked) entity[campo] = true;
    else delete entity[campo];
    // La sección de Hoy solo tiene sentido con el interruptor puesto
    if (esRutina) {
      if (!detailAddHoy.checked) delete entity.hoySeccion;
      renderDetailHoySec(entity);
    }
    // Al dejar de estar en "Durante el día" el posponer sobra: se quita, para
    // que no reaparezca puesto si se vuelve a fijar más adelante.
    if (!esRutina && !detailAddHoy.checked) {
      delete entity.postponedOn;
      delete entity.hoySeccion; // su sección de Hoy, igual
    }
    if (!esRutina) renderDetailPostpone(entity);
    saveOpen();
    // Una tarea fijada sale de "Cuanto antes" y entra en Hoy, así que hay que
    // repintar todas las listas, no solo la suya.
    if (esRutina) {
      renderPlanned();
      renderHoyView(); // las copias sin sección propia siguen a la rutina
    } else renderAllLists();
  });

  // "Sección de Hoy" de una rutina: solo con "Añadir a Hoy" puesto. Ofrece
  // "Durante el día" (sin `hoySeccion`) y las secciones propias de Hoy, no las
  // automáticas. Una sección guardada que ya no existe sale como "Durante el
  // día", que es donde acaban entonces sus repeticiones. `item` null = no es
  // una rutina: se oculta.
  function renderDetailHoySec(item) {
    if (!detailHoySecWrap) return;
    if (!item || !item.addToHoy) {
      detailHoySecWrap.hidden = true;
      return;
    }
    llenarHoySecSelect();
    detailHoySec.value = hoySeccionPropia(item.hoySeccion) ? item.hoySeccion : "";
    detailHoySecWrap.hidden = false;
  }

  // "Sección de Hoy" de una tarea que está en Hoy por "Añadir a Hoy": la
  // copia de una rutina, una fijada a mano o una de App tareas / App
  // lactancia que su app manda a Hoy (las de "Antes de la próxima
  // extracción" no: ya tienen su sección). Mueve la tarea de sección en Hoy.
  function renderDetailHoySecTarea(task) {
    if (!detailHoySecWrap) return;
    const externa = task._lact || task._at;
    if (!taskEnDuranteElDia(task) || (externa && !hoyExternKey(task))) {
      detailHoySecWrap.hidden = true;
      return;
    }
    llenarHoySecSelect();
    const sec = hoySeccionDeTarea(task);
    detailHoySec.value = sec ? sec.id : "";
    detailHoySecWrap.hidden = false;
  }

  function llenarHoySecSelect() {
    detailHoySec.innerHTML = "";
    const def = document.createElement("option");
    def.value = "";
    def.textContent = HOY_AUTO_NAME;
    detailHoySec.appendChild(def);
    hoySeccionesPropias().forEach((s) => {
      const op = document.createElement("option");
      op.value = s.id;
      op.textContent = s.name;
      detailHoySec.appendChild(op);
    });
  }

  if (detailHoySec)
    detailHoySec.addEventListener("change", () => {
      const v = detailHoySec.value;
      // Tarea de otra app: en nuestro registro de `hoyFijadas`
      if (openExternTask) {
        setFijadaSeccion(openExternTask, v);
        renderHoyView();
        return;
      }
      // Tarea nuestra (no rutina): en la propia tarea
      if (openPlannedId === null) {
        const task = getOpenTask();
        if (!task) return;
        if (v) task.hoySeccion = v;
        else {
          // "Durante el día": si su rutina tiene sección, hay que decirlo
          // (si no, la recogería en vivo); si no, basta con no tener campo.
          const p = plannedOf(task);
          if (p && p.addToHoy && hoySeccionPropia(p.hoySeccion))
            task.hoySeccion = HOY_AUTO_ID;
          else delete task.hoySeccion;
        }
        saveOpenTask();
        renderAllLists();
        return;
      }
      const entity = getOpenEntity();
      if (!entity) return;
      if (detailHoySec.value) entity.hoySeccion = detailHoySec.value;
      else delete entity.hoySeccion;
      saveOpen();
      renderPlanned();
      renderHoyView(); // las copias sin sección propia siguen a la rutina
    });

  // "Posponer a mañana" en una tarea de "Durante el día": sale del progreso de
  // la sección por hoy y vuelve sola mañana (el día guardado caduca por fecha).
  detailPostpone.addEventListener("change", () => {
    const task = openExternTask || getOpenTask();
    if (!task) return;
    setTaskPostponed(task, detailPostpone.checked);
    if (openExternTask) {
      renderHoyView(); // su marca vive en `hoyFijadas`, que ya se ha guardado
      return;
    }
    saveOpenTask();
    renderAllLists();
  });

  // "En espera": la tarea sale de su lista y pasa a la pestaña "En espera"
  // (la recogen `isTaskWaiting` y, con él, el filtro `isTaskHidden` de todas
  // las listas). Al desmarcarlo vuelve a su lista de siempre.
  detailEspera.addEventListener("change", () => {
    const task = getOpenTask();
    if (!task) return;
    // Con proyecto, el Estado de la tarea sigue al interruptor: al ponerlo,
    // "En espera"; al quitarlo, si seguía en "En espera", vuelve a "Sin
    // empezar"
    const conProyecto = !!taskProjectOf(task);
    if (detailEspera.checked) {
      task.enEspera = true;
      if (conProyecto && !task.done) task.projectState = "espera";
    } else {
      delete task.enEspera;
      // El motivo es de esta espera: no debe reaparecer en la siguiente
      delete task.esperaMotivo;
      if (conProyecto && task.projectState === "espera")
        delete task.projectState;
    }
    saveOpenTask();
    renderAllLists();
    renderDetailEspera(detailTypeOf(), task);
    renderDetailState(task);
    if (detailEspera.checked) detailEsperaMotivo.focus();
  });

  // Motivo de la espera: sale en el byline de la tarea en "En espera"
  detailEsperaMotivo.addEventListener("input", () => {
    const task = getOpenTask();
    if (!task) return;
    const motivo = detailEsperaMotivo.value.trim();
    if (motivo) task.esperaMotivo = motivo;
    else delete task.esperaMotivo;
    saveOpenTask();
    renderList(ctxEspera);
  });

  repeatMode.addEventListener("change", () => {
    const entity = getOpenEntity();
    if (!entity) return;
    entity.repeat = repeatMode.value;
    // Limpia la config de las otras frecuencias y fija la de la elegida
    delete entity.repeatDay;
    delete entity.repeatMonth;
    delete entity.repeatDom;
    delete entity.repeatStart;
    if (entity.repeat === "weekly") {
      entity.repeatDay = repeatDay.value || "1";
    } else if (entity.repeat === "monthly") {
      entity.repeatDom = Number(repeatDom.value) || 1;
    } else if (entity.repeat === "yearly") {
      entity.repeatMonth = Number(repeatMonth.value) || 1;
      entity.repeatDom = Number(repeatDom.value) || 1;
    } else if (entity.repeat === "biennial" || entity.repeat === "quarterly") {
      entity.repeatStart = repeatStart.value || todayISO();
    }
    saveOpen();
    renderRepeat(entity);
  });

  repeatDay.addEventListener("change", () => {
    const entity = getOpenEntity();
    if (!entity) return;
    entity.repeatDay = repeatDay.value;
    saveOpen();
  });

  repeatMonth.addEventListener("change", () => {
    const entity = getOpenEntity();
    if (!entity) return;
    entity.repeatMonth = Number(repeatMonth.value) || 1;
    // Reajusta los días al mes (recorta el día si ya no cabe)
    populateDomOptions(repeatMonth.value, entity.repeatDom || repeatDom.value);
    entity.repeatDom = Number(repeatDom.value) || 1;
    saveOpen();
  });

  repeatDom.addEventListener("change", () => {
    const entity = getOpenEntity();
    if (!entity) return;
    entity.repeatDom = Number(repeatDom.value) || 1;
    saveOpen();
  });

  repeatStart.addEventListener("change", () => {
    const entity = getOpenEntity();
    if (!entity) return;
    entity.repeatStart = repeatStart.value || todayISO();
    saveOpen();
  });

  // Abre el modal con SOLO el campo nota, para una tarea planificada
  /* ---------- Instrucciones de una rutina ----------
     Texto con formato (negrita, cursiva y listas) que explica cómo se hace la
     rutina. Se escribe en la rutina y sus repeticiones lo muestran en solo
     lectura. No se copia en la tarea: se lee en vivo de la rutina, así que
     corregirlo arregla también las repeticiones que ya existan.

     Lo que se guarda es HTML, así que entra y sale siempre por el colador de
     `sanitizeInstr`: solo estas etiquetas y, de atributos, únicamente la marca
     de "lista de casillas" y el destino de un enlace. */
  const INSTR_TAGS = [
    "B", "STRONG", "I", "EM", "U", "UL", "OL", "LI", "BR", "P", "DIV", "A",
  ];
  // Una lista de casillas es un <ul> con esta marca. En la rutina solo se
  // dibujan (ahí se definen los pasos); en la repetición son casillas de verdad
  // y lo que se marca se guarda en esa tarea, así que la siguiente nace limpia.
  const INSTR_CHECK_CLASS = "instr-check";

  // Destino de un enlace, solo si se puede abrir sin sustos: web, correo o
  // teléfono. Cualquier otro esquema (`javascript:`, `data:`…) se descarta, y
  // lo que viene sin esquema —"www.algo.com", que es como se pega a diario— se
  // entiende como https. Las rutas relativas no pintan nada aquí.
  function safeHref(raw) {
    const v = (raw || "").trim();
    if (!v) return "";
    if (/^(https?:|mailto:|tel:)/i.test(v)) return v;
    if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return ""; // otro esquema → fuera
    if (v.indexOf("//") === 0) return "https:" + v;
    if (v.charAt(0) === "#" || v.charAt(0) === "/") return "";
    return "https://" + v;
  }

  function sanitizeInstr(html) {
    if (!html || typeof html !== "string") return "";
    const doc = new DOMParser().parseFromString(
      "<body>" + html + "</body>",
      "text/html"
    );
    const out = document.createElement("div");
    // Copia solo texto y etiquetas de la lista. De las demás se queda el
    // contenido (un <span style> pierde el estilo, no las palabras).
    const copiar = (src, dest) => {
      Array.prototype.forEach.call(src.childNodes, (n) => {
        if (n.nodeType === 3) {
          dest.appendChild(document.createTextNode(n.nodeValue));
          return;
        }
        if (n.nodeType !== 1) return;
        if (INSTR_TAGS.indexOf(n.tagName) === -1) {
          copiar(n, dest);
          return;
        }
        // Un enlace sin destino que se pueda abrir con tranquilidad se queda
        // en texto: se copia lo que dice, sin el <a>.
        if (n.tagName === "A") {
          const href = safeHref(n.getAttribute("href"));
          if (!href) {
            copiar(n, dest);
            return;
          }
          const a = document.createElement("a");
          a.setAttribute("href", href);
          dest.appendChild(a);
          copiar(n, a);
          return;
        }
        const el = document.createElement(n.tagName.toLowerCase());
        // Único atributo que sobrevive: la marca de "lista de casillas", que
        // distingue una lista de pasos marcables de una lista con puntos.
        if (n.tagName === "UL" && n.classList.contains(INSTR_CHECK_CLASS))
          el.className = INSTR_CHECK_CLASS;
        // Y la de un paso hecho, en las casillas que se marcan en el propio
        // texto (el Plan de un proyecto): `<li class="is-checked">`
        if (
          n.tagName === "LI" &&
          n.classList.contains("is-checked") &&
          n.parentNode &&
          n.parentNode.tagName === "UL" &&
          n.parentNode.classList.contains(INSTR_CHECK_CLASS)
        )
          el.className = "is-checked";
        dest.appendChild(el);
        copiar(n, el);
      });
    };
    copiar(doc.body, out);
    repararListas(out);
    return out.innerHTML;
  }

  // Una lista solo puede llevar <li> dentro. Al salir de una lista, el editor
  // suele dejar las líneas siguientes colgando del propio <ul>: ahí heredan su
  // sangría y parecen pasos. Esas se sacan fuera, detrás de la lista y en el
  // mismo orden, y la lista que se quede sin pasos desaparece.
  // Una sublista suelta (así sangra el navegador: `<ul><li>a</li><ul>…`) no
  // se saca: pasa a colgar del paso de antes, que es donde va, y si ese paso
  // ya acaba en una sublista del mismo tipo, se juntan.
  function repararListas(root) {
    const listas = root.querySelectorAll("ul, ol");
    Array.prototype.forEach.call(listas, (lista) => {
      if (!root.contains(lista)) return; // vaciada al juntarla con otra
      let ref = lista; // detrás de esto va lo que se saca
      Array.prototype.slice
        .call(lista.childNodes)
        .forEach((n) => {
          if (n.nodeType === 1 && n.tagName === "LI") return; // un paso
          if (n.nodeType === 1 && (n.tagName === "UL" || n.tagName === "OL")) {
            let paso = n.previousElementSibling;
            if (!paso) {
              paso = document.createElement("li");
              lista.insertBefore(paso, n);
            }
            const ultima = paso.lastElementChild;
            if (ultima && ultima.tagName === n.tagName) {
              while (n.firstChild) ultima.appendChild(n.firstChild);
              lista.removeChild(n);
            } else {
              paso.appendChild(n);
            }
            return;
          }
          // Los espacios entre etiquetas no son una línea: se tiran
          if (n.nodeType === 3 && !n.nodeValue.trim()) {
            lista.removeChild(n);
            return;
          }
          let bloque = n;
          if (n.nodeType === 3) {
            bloque = document.createElement("p"); // texto suelto → su línea
            bloque.textContent = n.nodeValue;
          }
          lista.removeChild(n);
          lista.parentNode.insertBefore(bloque, ref.nextSibling);
          ref = bloque;
        });
      if (!lista.querySelector("li")) lista.parentNode.removeChild(lista);
    });
  }
  // ¿Está vacío? Un editor vacío deja restos (<br>, <div></div>) que no son nada
  function instrVacio(html) {
    const limpio = sanitizeInstr(html);
    if (!limpio) return true;
    const d = document.createElement("div");
    d.innerHTML = limpio;
    return d.textContent.trim() === "" && !d.querySelector("li");
  }

  // Pinta el campo según lo que haya abierto: "edit" en la rutina, "read" en su
  // repetición (`task`, la dueña de lo marcado), "notas" en una tarea de App
  // tareas (las Notas de su plantilla, `task` el objeto de `atNotas`) y nada
  // en el resto
  function renderDetailInstr(mode, html, task) {
    const limpio = sanitizeInstr(html);
    if (detailInstrWrap) detailInstrWrap.hidden = mode !== "edit";
    if (detailInstr && mode === "edit") detailInstr.innerHTML = limpio;
    // En solo lectura, sin instrucciones no se enseña ni la etiqueta
    const verRead =
      (mode === "read" || mode === "notas") && !instrVacio(limpio);
    if (detailInstrReadWrap) detailInstrReadWrap.hidden = !verRead;
    if (detailInstrRead) {
      detailInstrRead.innerHTML = verRead ? limpio : "";
      if (verRead) {
        pintarInstrChecks(detailInstrRead, task);
        abrirEnlacesFuera(detailInstrRead);
      }
    }
  }

  // En solo lectura los enlaces se pulsan y abren en una pestaña nueva, para no
  // perder la tarea. `noopener` para que la página de destino no pueda tocar
  // esta. No se guarda en el HTML: se pone al pintar.
  function abrirEnlacesFuera(root) {
    Array.prototype.forEach.call(root.querySelectorAll("a[href]"), (a) => {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

  // Notas de una tarea de App tareas: la descripción (HTML de Quill) de la
  // plantilla que la creó (`seriesId`), leída en vivo como allí. Las suyas a
  // mano no tienen. Quill marca la lista de casillas con `data-checked` y lo
  // marcado lo guarda en la plantilla (`checklistState`, un sí/no por paso en
  // orden), así que se traduce a nuestra lista de casillas y a `instrChecked`.
  // Lo marcado es de la ocurrencia en curso: App tareas lo vacía al crear la
  // siguiente. El objeto que devuelve sabe a qué plantilla volver a escribirlo.
  function atNotas(task) {
    const t = task && task._at ? atRaw[task._at.index] : null;
    const sid = t && t.seriesId;
    const idx = sid ? atDetailRaw.findIndex((p) => p && p.id === sid) : -1;
    const plantilla = idx !== -1 ? atDetailRaw[idx] : null;
    const html = plantilla && plantilla.description;
    if (!html || typeof html !== "string") return { html: "", task: null };
    const estado = Array.isArray(plantilla.checklistState)
      ? plantilla.checklistState
      : [];
    const doc = new DOMParser().parseFromString(html, "text/html");
    const marcados = [];
    let i = 0;
    doc.querySelectorAll("ul[data-checked]").forEach((ul) => {
      ul.classList.add(INSTR_CHECK_CLASS);
      ul.querySelectorAll(":scope > li").forEach(() => {
        const hecho =
          i < estado.length ? !!estado[i] : ul.dataset.checked === "true";
        if (hecho) marcados.push(i);
        i++;
      });
    });
    return {
      html: doc.body.innerHTML,
      task: { instrChecked: marcados, _atPlantilla: idx, _atPasos: i },
    };
  }

  // Devuelve lo marcado a la plantilla de App tareas, en su formato. Solo se
  // escribe ese campo: el resto de la plantilla no es nuestro.
  function guardarAtChecks(task) {
    const plantilla = atDetailRaw[task._atPlantilla];
    const key = atDetailKeys[task._atPlantilla];
    if (!plantilla || key == null) return;
    const marcados = task.instrChecked || [];
    const estado = [];
    for (let i = 0; i < task._atPasos; i++) estado.push(marcados.indexOf(i) !== -1);
    plantilla.checklistState = estado;
    if (fbReady) {
      fdb
        .ref(AT_DETAIL_ROOT + "/" + key + "/checklistState")
        .set(estado)
        .catch((e) =>
          showError("Al sincronizar App tareas: " + (e && e.message ? e.message : e))
        );
    }
  }

  // Cambia los pasos de una lista de casillas por casillas de verdad, con lo
  // que ya estuviera marcado en esta tarea (`instrChecked`, las posiciones de
  // los pasos marcados, contando todos los de las instrucciones en orden).
  function pintarInstrChecks(root, task) {
    const pasos = root.querySelectorAll("ul." + INSTR_CHECK_CLASS + " > li");
    const marcados =
      task && Array.isArray(task.instrChecked) ? task.instrChecked : [];
    Array.prototype.forEach.call(pasos, (li, i) => {
      const box = document.createElement("input");
      box.type = "checkbox";
      box.className = "instr-check-box";
      box.checked = marcados.indexOf(i) !== -1;
      box.setAttribute("aria-label", "Paso " + (i + 1));
      li.insertBefore(box, li.firstChild);
      li.classList.toggle("is-checked", box.checked);
      box.addEventListener("change", () => {
        li.classList.toggle("is-checked", box.checked);
        marcarInstrCheck(task, i, box.checked);
      });
    });
  }

  function marcarInstrCheck(task, i, on) {
    if (!task) return;
    const lista = Array.isArray(task.instrChecked)
      ? task.instrChecked.slice()
      : [];
    const k = lista.indexOf(i);
    if (on && k === -1) lista.push(i);
    else if (!on && k !== -1) lista.splice(k, 1);
    else return;
    lista.sort((a, b) => a - b);
    if (lista.length) task.instrChecked = lista;
    else delete task.instrChecked;
    // Las Notas de App tareas se guardan en su plantilla, no en una tarea nuestra
    if (task._atPlantilla != null) return guardarAtChecks(task);
    const e = findTaskEntry(task.id);
    if (e) e.ctx.save();
  }

  // Lo más cercano al cursor que encaje con el selector (una lista, un enlace…),
  // siempre dentro del editor
  function instrClosest(sel, editor) {
    const s = window.getSelection();
    if (!s || !s.rangeCount || !editor) return null;
    let n = s.getRangeAt(0).startContainer;
    if (n && n.nodeType === 3) n = n.parentNode;
    const el = n && n.closest ? n.closest(sel) : null;
    return el && editor.contains(el) ? el : null;
  }

  // Barra de formato de un editor con formato (las Instrucciones de una rutina
  // y las Notas de un proyecto): aplica el botón y guarda con `guardar`
  function conectarBarraFormato(toolbar, editor, guardar) {
    if (!toolbar || !editor) return;
    // En `mousedown` para no perder la selección del editor al pulsar el botón
    toolbar.addEventListener("mousedown", (e) => {
      const btn = e.target.closest(".detail-instr-btn");
      if (!btn) return;
      e.preventDefault();
      editor.focus();
      // Formato con etiquetas (<b>, <i>), no con `style`: si el navegador usa
      // CSS, el colador se lleva el <span> y con él la negrita.
      try {
        document.execCommand("styleWithCSS", false, false);
      } catch (err) {
        /* algún navegador no lo admite; el valor por defecto ya es este */
      }
      const cmd = btn.dataset.cmd;
      const check = "ul." + INSTR_CHECK_CLASS;
      if (cmd === "link") {
        ponerInstrEnlace(editor);
      } else if (cmd === "indent" || cmd === "outdent") {
        sangrarLista(editor, cmd === "indent");
      } else if (cmd === "checklist") {
        // Una lista de casillas es una lista con puntos marcada. Si ya lo es,
        // el botón la deshace.
        if (instrClosest(check, editor)) {
          document.execCommand("insertUnorderedList", false, null);
        } else {
          if (!instrClosest("ul", editor))
            document.execCommand("insertUnorderedList", false, null);
          const ul = instrClosest("ul", editor);
          if (ul) ul.classList.add(INSTR_CHECK_CLASS);
        }
      } else if (cmd === "insertUnorderedList" && instrClosest(check, editor)) {
        // De casillas a puntos: ya es un <ul>, solo pierde la marca
        instrClosest(check, editor).classList.remove(INSTR_CHECK_CLASS);
      } else {
        // Números (o quitar la lista) sobre casillas: deja de serlo
        const conCheck = instrClosest(check, editor);
        if (conCheck) conCheck.classList.remove(INSTR_CHECK_CLASS);
        document.execCommand(cmd, false, null);
      }
      guardar();
    });
  }

  // El editor en sí: pegar entra como texto plano (el formato se pone con los
  // botones) y se guarda al escribir y al salir (`alSalir`, si es otra cosa)
  function conectarEditorFormato(editor, guardar, alSalir) {
    if (!editor) return;
    editor.addEventListener("paste", (e) => {
      e.preventDefault();
      const texto = (e.clipboardData || window.clipboardData).getData("text");
      document.execCommand("insertText", false, texto);
    });
    editor.addEventListener("input", guardar);
    editor.addEventListener("blur", alSalir || guardar);
  }

  // Casillas que se marcan en el propio editor (`is-casillas-marcables`: el
  // Plan de un proyecto). Lo marcado va en el HTML (`li.is-checked`), así que
  // se guarda con el texto. Se marca tocando el ☐ (el `::before` del paso,
  // a la izquierda del texto). Un paso nuevo (Enter tras uno hecho) copia la
  // clase del de antes: mientras esté vacío, se le quita.
  function conectarCasillasMarcables(editor, guardar) {
    if (!editor || !editor.classList.contains("is-casillas-marcables")) return;
    const pasoEn = (e) => {
      const li = e.target && e.target.closest ? e.target.closest("li") : null;
      if (!li || !editor.contains(li)) return null;
      const ul = li.parentNode;
      if (!ul || ul.tagName !== "UL" || !ul.classList.contains(INSTR_CHECK_CLASS))
        return null;
      // Solo el hueco del ☐ (el principio de la línea), no el texto
      const r = li.getBoundingClientRect();
      if (e.clientX - r.left > 24) return null;
      return li;
    };
    editor.addEventListener("mousedown", (e) => {
      const li = e.target === e.target.closest("li") ? pasoEn(e) : null;
      if (!li) return;
      e.preventDefault(); // que no se mueva el cursor
      li.classList.toggle("is-checked");
      guardar();
    });
    editor.addEventListener("mousemove", (e) => {
      const li = e.target === e.target.closest("li") ? pasoEn(e) : null;
      editor.classList.toggle("is-sobre-casilla", !!li);
    });
    editor.addEventListener("input", () => {
      const li = instrClosest("ul." + INSTR_CHECK_CLASS + " > li.is-checked", editor);
      if (li && !li.textContent.trim()) li.classList.remove("is-checked");
    });
  }

  // Sangría de una lista: el paso del cursor (o los seleccionados) baja un
  // nivel (`dentro`) o sube uno. Bajar pide un paso anterior del que colgar,
  // y subir, estar ya en una sublista: la sangría no saca de la lista. Dice
  // si el cursor estaba en una lista, aunque no se moviera nada.
  function sangrarLista(editor, dentro) {
    const li = instrClosest("li", editor);
    if (!li) return false;
    if (dentro) {
      if (li.previousElementSibling)
        document.execCommand("indent", false, null);
    } else {
      const arriba = li.parentNode && li.parentNode.parentNode;
      if (
        arriba &&
        arriba !== editor &&
        editor.contains(arriba) &&
        arriba.closest("li, ul, ol")
      )
        document.execCommand("outdent", false, null);
    }
    return true;
  }

  conectarBarraFormato(detailInstrToolbar, detailInstr, () => guardarInstr());
  conectarEditorFormato(detailInstr, () => guardarInstr());

  // Botón 🔗: enlaza lo seleccionado (o inserta la dirección como texto, si no
  // hay nada seleccionado). Sobre un enlace, lo quita.
  function ponerInstrEnlace(editor) {
    const sel = window.getSelection();
    const rango =
      sel && sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
    if (instrClosest("a", editor)) {
      document.execCommand("unlink", false, null);
      return;
    }
    const texto = rango ? rango.toString() : "";
    // `prompt` quita el foco del editor, así que luego se devuelve la selección
    const escrito = prompt("Dirección del enlace:", "https://");
    editor.focus();
    if (rango && sel) {
      sel.removeAllRanges();
      sel.addRange(rango);
    }
    if (!escrito) return;
    const href = safeHref(escrito);
    if (!href) {
      showError("Esa dirección no se puede enlazar.");
      return;
    }
    if (texto) {
      document.execCommand("createLink", false, href);
    } else {
      // Sin nada seleccionado, el propio enlace hace de texto
      const esc = (s) =>
        s
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      document.execCommand(
        "insertHTML",
        false,
        '<a href="' + esc(href) + '">' + esc(escrito.trim()) + "</a>"
      );
    }
  }

  // Guarda lo escrito en la rutina abierta. Ojo: no reescribe el editor (eso
  // movería el cursor); el colador se aplica a lo que se guarda.
  function guardarInstr() {
    if (openPlannedId === null || !detailInstr) return;
    const item = planned.find((p) => p.id === openPlannedId);
    if (!item) return;
    const limpio = sanitizeInstr(detailInstr.innerHTML);
    const valor = instrVacio(limpio) ? "" : limpio;
    if ((item.instructions || "") === valor) return;
    if (valor) item.instructions = valor;
    else delete item.instructions;
    savePlanned();
  }

  function openPlannedNote(id) {
    const item = planned.find((p) => p.id === id);
    if (!item) return;
    openTaskId = null;
    openPlannedId = id;
    openLactRef = null;
    openAtRef = null;
    openExternTask = null;
    detailTitle.readOnly = false; // restaura edición del título
    detailNote.hidden = false; // restaura la nota
    if (detailNoteLabel) detailNoteLabel.hidden = false;
    detailCheck.hidden = true; // las planificadas no se completan
    detailTaskFields.hidden = true; // oculta fecha y subtareas (título sí se ve)
    detailDelete.hidden = false; // eliminar desde el modal
    detailTitle.value = item.text;
    detailTitle.classList.remove("is-done");
    renderRepeat(item);
    renderDetailType();
    detailRepeatSection.hidden = false; // "Repetir" solo en planificadas
    detailProjectWrap.hidden = true; // "Proyecto" solo en tareas
    detailCatWrap.hidden = false; // "Categoría" solo en planificadas
    detailCat.value = item.category || "";
    detailAddHoyWrap.hidden = false; // "Añadir a Hoy" solo en planificadas
    detailAddHoy.checked = !!item.addToHoy;
    renderDetailHoySec(item);
    renderDetailPostpone(null); // una rutina no está en "Durante el día"
    renderDetailInstr("edit", item.instructions); // se escriben aquí
    if (detailNewOcc) detailNewOcc.hidden = false; // repetición extra a mano
    detailNote.value = item.note || "";
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    autoGrow(detailTitle);
  }

  // Tarea de App lactancia: modal en modo solo lectura (completar / eliminar).
  function openLactDetail(task) {
    openTaskId = null;
    openPlannedId = null;
    openAtRef = null;
    openLactRef = task._lact;
    openExternTask = task;
    detailCheck.hidden = false;
    detailCheck.checked = task.done;
    detailTitle.value = task.text;
    detailTitle.classList.toggle("is-done", task.done);
    detailTitle.readOnly = true; // el texto se edita en App lactancia
    detailTaskFields.hidden = true; // sin fecha ni subtareas
    detailRepeatSection.hidden = true;
    detailProjectWrap.hidden = true;
    detailStateWrap.hidden = true;
    detailCatWrap.hidden = true;
    // "Añadir a Hoy": también en las de otras apps. Se oculta donde no aplica
    // (las de "antes de la extracción", que ya tienen su sección en Hoy) y
    // donde ya lo manda la plantilla de lactancia, igual que en la copia de una
    // rutina que lleva el ajuste puesto: ahí se decide en la otra app.
    renderDetailInstr("none"); // las instrucciones son de nuestras rutinas
    if (detailNewOcc) detailNewOcc.hidden = true; // no es una rutina nuestra
    // Se ofrece también si la manda a Hoy su app: apagarlo la quita de Hoy
    detailAddHoyWrap.hidden = !hoyExternKey(task);
    renderDetailHoySec(null); // solo en rutinas
    detailAddHoy.checked = isHoyFijada(task) || externAutoHoy(task);
    renderDetailPostpone(task);
    detailEsperaWrap.hidden = true; // no es nuestra: no se puede apartar
    document.getElementById("detail-piensos-wrap").hidden = true;
    detailTypeWrap.hidden = true; // no se puede mover de lista
    detailNote.hidden = true; // sin nota
    if (detailNoteLabel) detailNoteLabel.hidden = true;
    detailDelete.hidden = false;
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    autoGrow(detailTitle);
  }

  // Tarea de App tareas (Cristina): modal en modo solo lectura (completar / eliminar).
  function openAtDetail(task) {
    openTaskId = null;
    openPlannedId = null;
    openLactRef = null;
    openAtRef = task._at;
    openExternTask = task;
    detailCheck.hidden = false;
    detailCheck.checked = task.done;
    detailTitle.value = task.text;
    detailTitle.classList.toggle("is-done", task.done);
    detailTitle.readOnly = true; // el texto se edita en App tareas
    detailTaskFields.hidden = true; // sin fecha ni subtareas
    detailRepeatSection.hidden = true;
    detailProjectWrap.hidden = true;
    detailStateWrap.hidden = true;
    detailCatWrap.hidden = true;
    // "Añadir a Hoy": también en las de otras apps. Se oculta donde no aplica
    // (las de "antes de la extracción", que ya tienen su sección en Hoy).
    // Sus Notas, en solo lectura (se escriben en la plantilla de App tareas)
    const notas = atNotas(task);
    renderDetailInstr("notas", notas.html, notas.task);
    if (detailNewOcc) detailNewOcc.hidden = true; // no es una rutina nuestra
    // Donde ya lo manda su plantilla de App tareas, se oculta: se decide allí.
    // Se ofrece también si la manda a Hoy su app: apagarlo la quita de Hoy
    detailAddHoyWrap.hidden = !hoyExternKey(task);
    renderDetailHoySec(null); // solo en rutinas
    detailAddHoy.checked = isHoyFijada(task) || externAutoHoy(task);
    renderDetailPostpone(task);
    detailEsperaWrap.hidden = true; // no es nuestra: no se puede apartar
    document.getElementById("detail-piensos-wrap").hidden = true;
    detailTypeWrap.hidden = true; // no se puede mover de lista
    detailNote.hidden = true; // sin nota
    if (detailNoteLabel) detailNoteLabel.hidden = true;
    detailDelete.hidden = false;
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    autoGrow(detailTitle);
  }

  function openDetail(id) {
    const e = findTaskEntry(id);
    if (!e) return;
    const task = e.item;
    openPlannedId = null;
    openLactRef = null;
    openAtRef = null;
    openExternTask = null;
    detailCheck.hidden = false;
    detailTitle.readOnly = false; // restaura edición del título
    detailNote.hidden = false; // restaura la nota
    if (detailNoteLabel) detailNoteLabel.hidden = false;
    detailTaskFields.hidden = false; // restaura los campos de tarea
    detailRepeatSection.hidden = true; // "Repetir" y "Categoría" solo en rutinas
    detailProjectWrap.hidden = true;
    detailStateWrap.hidden = true;
    detailCatWrap.hidden = true;
    // "Añadir a Hoy": fija esta tarea en Hoy. En la copia de una rutina que
    // nace en Hoy también se ofrece: apagarlo saca de Hoy solo esa copia (la
    // siguiente vuelve a nacer allí) y se sigue viendo en Rutinas.
    const rutinaDeTask = plannedOf(task);
    // Las instrucciones de la rutina, en solo lectura (se editan en la rutina)
    renderDetailInstr(
      "read",
      rutinaDeTask && rutinaDeTask.instructions,
      task // dueña de lo que se marque en sus casillas
    );
    // "Crear ocurrencia" es de la rutina, no de una de sus repeticiones
    if (detailNewOcc) detailNewOcc.hidden = true;
    // Se ofrece siempre: en una copia de rutina que nace en Hoy, apagarlo la
    // saca de Hoy (solo a ella) y se queda en Rutinas.
    detailAddHoyWrap.hidden = false;
    renderDetailHoySec(null); // solo en rutinas
    detailAddHoy.checked = !!task.hoyDia;
    renderDetailPostpone(task);
    detailDelete.hidden = false;
    openTaskId = id;
    detailTitle.value = task.text;
    detailTitle.classList.toggle("is-done", task.done);
    detailNote.value = task.note || "";
    detailCheck.checked = task.done;
    renderDate(task);
    renderSubtasks(task);
    renderDetailType();
    renderDetailProject(task);
    renderDetailState(task);
    subtaskInput.value = "";
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    // Ajusta la altura del título ya con el modal visible (si no, scrollHeight es 0)
    autoGrow(detailTitle);
  }

  /* ---------- "Tipo": mover la tarea de lista ----------
     Tareas / Compras / Recados (y el Inbox) comparten formato: se mueve el
     objeto de un array a otro. Las rutinas se gestionan aparte: una tarea no
     se convierte en rutina ni al revés, así que el campo no las ofrece y en el
     panel de una rutina no sale. */
  const CTX_BY_TYPE = {
    tareas: () => ctxTareas,
    digital: () => ctxDigital,
    desarrollos: () => ctxDesarrollos,
    recados: () => ctxRecados,
    compras: () => ctxCompras,
    confer: () => ctxConFer,
    sinTipo: () => ctxSinTipo,
    inbox: () => ctxInbox,
  };

  // Tipo actual de lo que hay abierto en el panel (null = no aplica, como en
  // una rutina o en una copia suya)
  function detailTypeOf() {
    if (openTaskId === null) return null;
    const e = findTaskEntry(openTaskId);
    if (!e || e.item.sourcePlannedId) return null; // copia de una rutina
    if (e.ctx === ctxRecados) return "recados";
    if (e.ctx === ctxCompras) return "compras";
    if (e.ctx === ctxTareas) return "tareas";
    if (e.ctx === ctxDigital) return "digital";
    if (e.ctx === ctxDesarrollos) return "desarrollos";
    if (e.ctx === ctxConFer) return "confer";
    if (e.ctx === ctxSinTipo) return "sinTipo";
    if (e.ctx === ctxInbox) return "inbox";
    return null;
  }

  // Muestra el selector con el valor actual (o lo oculta si no aplica).
  // "Sin tipo" solo se ofrece con un proyecto asignado: sin él la tarea no se
  // vería en ninguna parte.
  // "En espera": aparta la tarea a mano, sin depender de ninguna fecha. Solo en
  // las tres listas propias; una copia de rutina vuelve a nacer sola y una
  // tarea "sin tipo" ya tiene el estado "En espera" de su proyecto.
  const TIPOS_CON_ESPERA = [
    "tareas",
    "digital",
    "desarrollos",
    "compras",
    "recados",
    "confer",
  ];

  function renderDetailType() {
    const type = detailTypeOf();
    detailTypeWrap.hidden = !type;
    const task = getOpenTask();
    const optSinTipo = detailType.querySelector('option[value="sinTipo"]');
    if (optSinTipo)
      optSinTipo.hidden = !(task && task.projectId) && type !== "sinTipo";
    if (type) detailType.value = type;
    renderDetailEspera(type, task);
    renderDetailPiensos(task);
  }

  // 🤔 Pensamientos en el panel: solo en las cinco listas (las mismas que
  // "En espera"), con − y + para ajustar
  function renderDetailPiensos(task) {
    const wrap = document.getElementById("detail-piensos-wrap");
    if (!wrap) return;
    wrap.hidden = TIPOS_CON_ESPERA.indexOf(detailTypeOf()) === -1;
    const n = (task && task.pensamientos) || 0;
    document.getElementById("detail-piensos-num").textContent = "🤔 " + n;
    document.getElementById("detail-piensos-menos").disabled = n === 0;
  }
  document.getElementById("detail-piensos-mas").addEventListener("click", () => {
    if (openTaskId !== null) sumarPensamiento(openTaskId, 1);
  });
  document.getElementById("detail-piensos-menos").addEventListener("click", () => {
    if (openTaskId !== null) sumarPensamiento(openTaskId, -1);
  });


  function renderDetailEspera(type, task) {
    detailEsperaWrap.hidden = TIPOS_CON_ESPERA.indexOf(type) === -1;
    detailEspera.checked = !!(task && task.enEspera);
    detailEsperaMotivoWrap.hidden =
      detailEsperaWrap.hidden || !detailEspera.checked;
    // Sin pisar lo que se está escribiendo: se guarda recortado, así que un
    // espacio al final no debe borrarse mientras se teclea
    const motivo = (task && task.esperaMotivo) || "";
    if (detailEsperaMotivo.value.trim() !== motivo)
      detailEsperaMotivo.value = motivo;
  }

  // "Posponer a mañana": solo mientras la tarea esté fijada en "Durante el
  // día". Con `null` (una rutina) queda oculto.
  function renderDetailPostpone(task) {
    detailPostponeWrap.hidden = !taskEnDuranteElDia(task);
    detailPostpone.checked = isTaskPostponed(task);
    // Con una tarea, también su "Sección de Hoy" (con null, el de la rutina
    // lo pinta `renderDetailHoySec`)
    if (task) renderDetailHoySecTarea(task);
  }

  function moveTaskToList(target) {
    const e = findTaskEntry(openTaskId);
    if (!e) return;
    const task = e.item;
    e.ctx.setItems(e.ctx.items().filter((t) => t.id !== task.id));
    e.ctx.save();
    const ctx = CTX_BY_TYPE[target]();
    ctx.items().unshift(task);
    ctx.save();
    renderAllLists();
    renderDetailType();
  }

  /* ---------- "Proyecto": a qué proyecto pertenece la tarea ----------
     Solo para las tareas de Tareas / Compras / Recados. Si el proyecto se
     elimina, la referencia deja de resolver y el byline no muestra nada. */
  function taskProjectOf(task) {
    if (!task || !task.projectId) return null;
    return proyectos.find((x) => x.id === task.projectId) || null;
  }

  // Destacada: solo por su ★ propia. (Hubo un destacado por proyecto: la
  // tarea pendiente de un proyecto destacado salía destacada en su lista. Se
  // quitó.)
  function tareaDestacada(task) {
    return !!(task && task.starred);
  }

  function taskProjectName(task) {
    const p = taskProjectOf(task);
    return p ? p.text : "";
  }

  // Color de la categoría del proyecto. Es dato de la categoría (la paleta),
  // así que se aplica en línea: una categoría nueva no tendría regla CSS.
  function pintarProyectoCat(el, item) {
    const col = item ? proyectoCatColores(item.category) : null;
    if (col) el.style.color = col.text;
  }

  // Rellena el selector (los proyectos cambian) y marca el de la tarea abierta
  function renderDetailProject(task) {
    // Las copias de rutinas se regeneran cada ciclo: no se les asigna proyecto
    const show = !!task && !task.sourcePlannedId && !task._lact && !task._at;
    detailProjectWrap.hidden = !show;
    if (!show) return;
    // Los cerrados (completados) no se ofrecen, salvo que sea el de esta
    // misma tarea (si no, el selector saldría en blanco y perdería el
    // proyecto al tocarlo)
    llenarSelectProyecto(detailProject, task.projectId);
  }

  /* ---------- Estado de una tarea dentro de su proyecto ----------
     Seis estados. "Completada" es el `done` de siempre (el mismo que la
     casilla), "Bloqueada" sale sola de las flechas del grafo, y los demás se
     eligen a mano. Orden de mando: completada > bloqueada > lo elegido.
     "En espera", "Descartada" y "Bloqueada" comparten efecto fuera del
     proyecto: la tarea no se ve en ninguna lista (la diferencia es quién lo
     decide, el diagrama o tú). Se guardan en `projectState`, igual que "En
     proceso". */
  const TASK_STATES = [
    { id: "proceso", name: "En proceso" },
    { id: "sin-empezar", name: "Sin empezar" },
    { id: "espera", name: "En espera" },
    { id: "bloqueada", name: "Bloqueadas" },
    { id: "completada", name: "Completadas" },
    { id: "descartada", name: "Descartadas" },
  ];

  // Los que se eligen a mano y viajan en `projectState`. "Sin empezar" es la
  // ausencia de valor, y "completada"/"bloqueada" no se guardan ahí.
  const PROJECT_STATES_MANUAL = ["proceso", "espera", "descartada"];
  function esEstadoManual(v) {
    return PROJECT_STATES_MANUAL.indexOf(v) !== -1;
  }

  /* ---------- Estado de un proyecto ----------
     Cada proyecto está en uno de estos estados, y el índice los reparte en una
     pestaña por estado. Se guarda en `status`; sin él (lo normal, y todos los
     proyectos de antes) cuenta como "Empezado" (id `curso`, que se llamaba
     "En curso"). */
  // `name` es el estado de UN proyecto (selector de sus ajustes, bylines) y
  // `plural` el de la lista de proyectos que están en él (barra lateral y
  // pestañas del índice).
  const PROYECTO_ESTADOS = [
    // Los empezados en los que se está ahora. Como Empezado a todos los
    // efectos (`proyectoEnMarcha`: sus tareas salen en las listas). Se ven en
    // "Empezados" y en la pestaña "En curso", que va aparte (con la cola, eje
    // "encurso" de `proyectosFiltros`; por eso aquí `tab: false`). Ojo: su id no es "curso",
    // que es el de Empezado.
    {
      id: "encurso",
      name: "En curso",
      plural: "En curso",
      vacio: "No hay proyectos en curso.",
      tab: false,
    },
    // Se llamó "En curso": el id se queda en "curso" para no tocar los datos
    // (es también el de por defecto, el de los proyectos sin `status`).
    {
      id: "curso",
      name: "Empezado",
      plural: "Empezados",
      vacio: "No hay proyectos empezados. ¡Añade uno con el botón + ! 🎉",
      // Sin pestaña propia: sus proyectos se ven en "Empezados", su duplicada
      tab: false,
    },
    // Aún no se ha empezado. Sin pestaña: sus proyectos se ven en las de tipo y
    // en "Todos". Como no está "Empezado", sus tareas no salen en las listas.
    {
      id: "sinempezar",
      name: "Sin empezar",
      plural: "Sin empezar",
      vacio: "No hay proyectos sin empezar.",
      tab: false,
    },
    // Sin pestaña propia (`tab: false`): el estado se sigue asignando y
    // agrupando igual, y sus proyectos se ven en las pestañas de tipo y en
    // "Todos". (Hubo también un estado "En espera": ahora es el interruptor de
    // los ajustes, `enEspera`, ver `migrarProyectos`.)
    {
      id: "completado",
      name: "Completado",
      plural: "Completados",
      vacio: "No hay proyectos completados.",
      tab: false,
    },
  ];

  function proyectoEstado(p) {
    const s = p && p.status;
    return PROYECTO_ESTADOS.some((e) => e.id === s) ? s : "curso";
  }

  // ¿Está en marcha (En curso o Empezado)? Son los que reparten trabajo y los
  // que enseña la pestaña "Empezados"
  const estadoEnMarcha = (id) => id === "curso" || id === "encurso";
  function proyectoEnMarcha(p) {
    return estadoEnMarcha(proyectoEstado(p));
  }

  function proyectoEstadoNombre(id) {
    const e = PROYECTO_ESTADOS.find((x) => x.id === id);
    return e ? e.name : "";
  }

  // Cambia el estado de un proyecto y, con él, su fecha de completado
  // (`completedAt`, como en las tareas): se apunta hoy al pasar a Completado y
  // se borra al salir de él. Sin `status` es Empezado.
  function setProyectoEstado(p, valor) {
    const antes = proyectoEstado(p);
    if (valor && valor !== "curso") p.status = valor;
    else delete p.status;
    // Ya se está con él, o está terminado: deja de esperar su turno en la cola
    if (!proyectoPuedeCola(p)) delete p.cola;
    if (proyectoEstado(p) !== "completado") delete p.completedAt;
    else if (antes !== "completado" || !p.completedAt)
      p.completedAt = todayISO();
  }

  /* ---------- Proyectos "En la cola" ----------
     Los que van después de los que están En curso. Se marcan con el ⏭️ de su
     fila o en sus ajustes, y se ven en la pestaña En curso, en el orden que
     se les dé ahí. Se guarda en el proyecto, `cola`: su puesto (1, 2, 3…; sin
     el campo, no está). Va aparte del orden de `proyectos`, para que ordenar
     la cola no los mueva en el resto de pestañas. */
  function proyectoPuedeCola(p) {
    const e = proyectoEstado(p);
    return e !== "encurso" && e !== "completado";
  }

  function proyectoEnCola(p) {
    return !!(p && p.cola) && proyectoPuedeCola(p);
  }

  // Los de la cola, en su orden (también los apartados "En espera", que no se
  // ven en ella pero conservan su puesto)
  function proyectosCola() {
    return proyectos.filter(proyectoEnCola).sort((a, b) => a.cola - b.cola);
  }

  // Al añadirlo, va el último
  function setProyectoCola(p, si) {
    if (!si) delete p.cola;
    else if (!proyectoEnCola(p) && proyectoPuedeCola(p))
      p.cola =
        proyectosCola().reduce((max, x) => Math.max(max, x.cola), 0) + 1;
  }

  // Deja los que se ven (`vistos`) en ese orden, en los puestos que ya
  // ocupaban: los que no se ven no se mueven del suyo
  function ordenarCola(vistos) {
    const mios = new Set(vistos);
    let i = 0;
    proyectosCola()
      .map((p) => (mios.has(p) ? vistos[i++] : p))
      .forEach((p, n) => {
        p.cola = n + 1;
      });
  }

  function toggleProyectoCola(id) {
    const item = proyectos.find((p) => p.id === id);
    if (!item) return;
    setProyectoCola(item, !proyectoEnCola(item));
    saveProyectos();
    renderProyectosIndex();
  }

  /* ---------- Aviso de la última tarea de un proyecto ----------
     Al completar una tarea de un proyecto que aún no está Completado, si ya
     no le queda ninguna por hacer (todas completadas o descartadas: ni
     bloqueadas, ni sin empezar, ni en proceso, ni en espera), se ofrece
     completar el proyecto, ir a él o descartar el aviso. */
  const ultimaTareaOverlay = document.getElementById("ultima-tarea-overlay");
  const ultimaTareaProyecto = document.getElementById("ultima-tarea-proyecto");
  let ultimaTareaProyectoId = null;

  function avisarSiUltimaTarea(task) {
    if (!task || !task.done || !task.projectId || !ultimaTareaOverlay) return;
    const p = proyectos.find((x) => x.id === task.projectId);
    if (!p || proyectoEstado(p) === "completado") return;
    const quedan = proyectoTasks(p.id).some(
      (e) => !e.task.done && e.task.projectState !== "descartada"
    );
    if (quedan) return;
    ultimaTareaProyectoId = p.id;
    ultimaTareaProyecto.textContent = p.text;
    ultimaTareaOverlay.hidden = false;
    document.getElementById("ultima-tarea-completar").focus();
  }

  function cerrarUltimaTarea() {
    ultimaTareaOverlay.hidden = true;
    ultimaTareaProyectoId = null;
  }

  if (ultimaTareaOverlay) {
    document
      .getElementById("ultima-tarea-completar")
      .addEventListener("click", () => {
        const p = proyectos.find((x) => x.id === ultimaTareaProyectoId);
        cerrarUltimaTarea();
        if (!p) return;
        setProyectoEstado(p, "completado");
        saveProyectos();
        renderProyectos();
        renderAllLists();
      });
    document.getElementById("ultima-tarea-ir").addEventListener("click", () => {
      const id = ultimaTareaProyectoId;
      cerrarUltimaTarea();
      if (!id || !proyectos.some((x) => x.id === id)) return;
      // Con el panel de la tarea abierto, se cierra antes de salir
      if (!overlay.hidden) closeDetail();
      goToProyecto(id);
    });
    document
      .getElementById("ultima-tarea-descartar")
      .addEventListener("click", cerrarUltimaTarea);
    ultimaTareaOverlay.addEventListener("click", (e) => {
      if (e.target === ultimaTareaOverlay) cerrarUltimaTarea();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !ultimaTareaOverlay.hidden) {
        e.stopImmediatePropagation(); // no cierra también el panel de debajo
        cerrarUltimaTarea();
      }
    });
  }

  // El estado tal como se lee en un byline: el completado, con su fecha
  // ("Completado hoy", "Completado el 2 oct 2026"). Los que se completaron
  // antes de que se apuntara no la tienen y dicen solo "Completado".
  function proyectoEstadoTexto(p) {
    const e = proyectoEstado(p);
    if (e === "completado" && p.completedAt)
      return labelCompletada(p.completedAt, "Completado");
    return proyectoEstadoNombre(e);
  }

  /* ---------- Tipo de un proyecto ----------
     De qué va el proyecto: algo que quiero, que necesito, que ya tengo (y hay
     que mantener) u otros. Es obligatorio: solo están sin tipo los proyectos de
     antes de que lo fuera, que se reparten a mano. Se guarda en `tipo`. */
  const PROYECTO_TIPOS = [
    { id: "tengo", name: "Tengo" },
    { id: "necesito", name: "Necesito" },
    { id: "quiero", name: "Quiero" },
    { id: "otros", name: "Otros" },
  ];

  function proyectoTipo(p) {
    const t = p && p.tipo;
    return PROYECTO_TIPOS.some((x) => x.id === t) ? t : "";
  }

  /* ---------- Plazo de un proyecto ----------
     A qué distancia está. Todo proyecto tiene uno: "Corto plazo" es el de por
     defecto y, como el estado "En curso", no se guarda (así los proyectos de
     antes de este campo ya cuentan como de corto plazo, sin migrar nada). */
  const PROYECTO_PLAZOS = [
    { id: "corto", name: "Corto plazo" },
    { id: "largo", name: "Largo plazo" },
    { id: "continuidad", name: "De continuidad" },
  ];
  const PROYECTO_PLAZO_DEF = "corto";

  function proyectoPlazo(p) {
    const v = p && p.plazo;
    return PROYECTO_PLAZOS.some((x) => x.id === v) ? v : PROYECTO_PLAZO_DEF;
  }

  function proyectoPlazoNombre(id) {
    const x = PROYECTO_PLAZOS.find((y) => y.id === id);
    return x ? x.name : "";
  }

  function proyectoTipoNombre(id) {
    const t = PROYECTO_TIPOS.find((x) => x.id === id);
    return t ? t.name : "";
  }

  // Proyectos cerrados: ya no se les asignan tareas nuevas
  function proyectoCerrado(p) {
    const s = proyectoEstado(p);
    return s === "completado";
  }

  // Migraciones de los proyectos. Devuelve true si ha cambiado algo, para que
  // quien la llame lo guarde:
  //  - el archivo desapareció al llegar los estados: lo archivado pasa a
  //    "Completado";
  //  - las secciones las sustituyó el tipo, así que su `sectionId` se suelta
  //    (sigue corriendo en cada carga: así converge aunque otro dispositivo
  //    todavía escriba el campo);
  //  - el tipo "continuidad" se renombró a "otros".
  function migrarProyectos(lista) {
    let cambiado = false;
    (lista || []).forEach((p) => {
      if (!p) return;
      if (p.archived) {
        if (!p.status) p.status = "completado";
        delete p.archived;
        cambiado = true;
      }
      if (p.sectionId !== undefined) {
        delete p.sectionId;
        cambiado = true;
      }
      // "Continuidad" se renombró a "Otros"
      if (p.tipo === "continuidad") {
        p.tipo = "otros";
        cambiado = true;
      }
      // Los estados "Abandonado" y "Aparcado" se quitaron: lo que quedara pasa
      // a "Completado" (sin esto, un estado que ya no existe contaría como
      // "Empezado")
      if (p.status === "abandonado" || p.status === "aparcado") {
        p.status = "completado";
        cambiado = true;
      }
      // El estado "En espera" se quitó: es lo mismo que el interruptor "En
      // espera" de los ajustes, así que pasa a él y el proyecto queda Empezado
      if (p.status === "espera") {
        delete p.status;
        p.enEspera = true;
        cambiado = true;
      }
      // El campo Enlace se quitó: lo que tuviera pasa a "Otras aplicaciones"
      // como enlace de Notion. El id sale del proyecto, así que si dos
      // dispositivos lo migran a la vez escriben la misma entrada.
      if (p.url !== undefined) {
        const url = proyectoUrl(p);
        const apps = proyectoApps(p);
        if (url && !apps.some((a) => a.url === url)) {
          apps.unshift({
            id: "url-" + p.id,
            title: "Enlace del proyecto",
            url: url,
            app: "notion",
          });
          p.apps = apps;
        }
        delete p.url;
        cambiado = true;
      }
    });
    return cambiado;
  }

  // ¿El proyecto usa la vista de diagrama? Es lo normal: solo está apagada si
  // se ha desactivado a mano en sus ajustes. Sin diagrama no hay flechas, y por
  // tanto tampoco tareas bloqueadas.
  function proyectoConDiagrama(proyecto) {
    return !!proyecto && proyecto.diagram !== false;
  }

  /* Las pestañas de vista de las Tareas de un proyecto. Cada proyecto puede
     ocultar las que no use (`vistasOcultas`, sus ids; sin el campo, se ven
     todas), pero siempre queda una. Ocultar Diagrama no borra nada; apagar la
     "Vista de diagrama" de los ajustes, sí, y entonces ni se ofrece. */
  const PROYECTO_VISTAS = [
    { id: "grafo", name: "Diagrama" },
    { id: "lista", name: "Tablero" },
    { id: "listado", name: "Listado" },
  ];

  function proyectoVistasOfrecidas(p) {
    return PROYECTO_VISTAS.map((v) => v.id).filter(
      (id) => id !== "grafo" || proyectoConDiagrama(p)
    );
  }

  function proyectoVistasVisibles(p) {
    const ofrecidas = proyectoVistasOfrecidas(p);
    const ocultas = (p && p.vistasOcultas) || [];
    const visibles = ofrecidas.filter((id) => ocultas.indexOf(id) === -1);
    // Si no quedara ninguna (al apagar el diagrama), la primera
    return visibles.length ? visibles : ofrecidas.slice(0, 1);
  }

  // Oculta o enseña una; la última visible no se puede ocultar
  function toggleProyectoVista(p, id) {
    const visibles = proyectoVistasVisibles(p);
    const estaba = visibles.indexOf(id) !== -1;
    if (estaba && visibles.length === 1) return;
    const quedan = estaba
      ? visibles.filter((x) => x !== id)
      : visibles.concat([id]);
    // Con el diagrama apagado, lo que tuviera la suya se conserva
    const antes = p.vistasOcultas || [];
    const ocultas = PROYECTO_VISTAS.map((v) => v.id).filter((v) =>
      proyectoVistasOfrecidas(p).indexOf(v) === -1
        ? antes.indexOf(v) !== -1
        : quedan.indexOf(v) === -1
    );
    if (ocultas.length) p.vistasOcultas = ocultas;
    else delete p.vistasOcultas;
  }

  // Tareas del proyecto a las que apunta alguna flecha desde otra que sigue
  // pendiente. Una tarea completada ya no bloquea a la que va después: si no,
  // lo bloqueado no se desbloquearía nunca.
  function proyectoBlockedIds(proyecto) {
    if (!proyecto || !proyectoConDiagrama(proyecto)) return new Set();
    const bloquea = (id) => {
      const e = findTaskEntry(id);
      return !!e && e.item.projectId === proyecto.id && !e.item.done;
    };
    return new Set(
      proyectoLinks(proyecto)
        .filter((l) => bloquea(l.from))
        .map((l) => l.to)
    );
  }

  // ¿La tarea está bloqueada por otra de su proyecto? Se usa para esconderla
  // de Tareas, Compras, Recados y Destacadas: todavía no toca hacerla.
  // La comprobación cara solo corre para las tareas que tienen proyecto.
  function isTaskBlocked(task) {
    if (!task || !task.projectId || task.done) return false;
    const proyecto = proyectos.find((p) => p.id === task.projectId);
    if (!proyecto) return false;
    return proyectoBlockedIds(proyecto).has(task.id);
  }

  // ¿Está "En espera" o "Descartada" dentro de su proyecto? Son las versiones a
  // mano de lo mismo: la tarea existe, pero ahora no toca (o ya no va a tocar).
  function isTaskParked(task) {
    if (!task || !task.projectId || task.done) return false;
    return (
      task.projectState === "espera" || task.projectState === "descartada"
    );
  }

  // ¿Su proyecto está parado? Uno que no está "En curso" ni "Empezado" (sin
  // empezar, en espera o completado) no reparte trabajo: sus tareas
  // pendientes no salen en las listas ni en Hoy/Agenda. Las completadas sí
  // siguen a la vista, como con los demás motivos para esconder una tarea: ya
  // se hicieron, y el historial no se toca. Dentro del proyecto se ven todas.
  function isTaskProyectoParado(task) {
    if (!task || !task.projectId || task.done) return false;
    const p = proyectos.find((x) => x.id === task.projectId);
    // Con una referencia colgando (proyecto borrado) no se esconde nada.
    // Apartado a mano ("En espera") tampoco reparte trabajo.
    return !!p && (!proyectoEnMarcha(p) || proyectoEnEspera(p));
  }

  // Proyecto apartado a mano con el interruptor "En espera" de sus ajustes:
  // solo sale en la pestaña "En espera", y hasta que se desmarque. No es el
  // estado "En espera" (`status`), que es otra cosa.
  function proyectoEnEspera(p) {
    return !!(p && p.enEspera);
  }

  // El bloque de un proyecto en las vistas "Por estado": el de su estado o,
  // si está apartado a mano, "En espera"
  function proyectoEstadoBloque(p) {
    return proyectoEnEspera(p) ? "espera" : proyectoEstado(p);
  }

  // Tareas que no salen de su proyecto: bloqueadas por el diagrama, en espera,
  // descartadas, o de un proyecto que no está en curso. Es el filtro que usan
  // todas las listas de tareas.
  function isTaskOnHold(task) {
    return (
      isTaskParked(task) || isTaskBlocked(task) || isTaskProyectoParado(task)
    );
  }

  // ¿Espera a que llegue una fecha?
  //  - "En fecha"    → hasta ese día
  //  - "A partir de" → hasta ese día
  //  - "Entre"       → hasta la fecha de inicio (la de fin solo es el límite)
  // "Antes de" no espera nada: es un plazo, se puede hacer ya.
  function isTaskWaitingByDate(task) {
    if (!task || task.done || task._lact || task._at) return false;
    const mode = task.dateMode;
    if (mode !== "on" && mode !== "from" && mode !== "between") return false;
    return !!task.dateStart && !isReached(task.dateStart);
  }

  // Lo que reúne la pestaña "En espera": lo que aguarda una fecha y lo que se
  // ha apartado a mano con el interruptor "En espera" (`enEspera`). Lo manual
  // no vuelve solo: sigue ahí hasta que se desmarque.
  function isTaskWaiting(task) {
    if (!task || task.done || task._lact || task._at) return false;
    return !!task.enEspera || isTaskWaitingByDate(task);
  }

  // Lo que no sale de las listas normales: en espera de fecha, o retenido por
  // su proyecto (bloqueado, en espera o descartado).
  function isTaskHidden(task) {
    return isTaskWaiting(task) || isTaskOnHold(task);
  }

  function taskStateOf(task, bloqueadas) {
    if (task.done) return "completada";
    if (bloqueadas && bloqueadas.has(task.id)) return "bloqueada";
    if (task.projectState === "espera") return "espera";
    if (task.projectState === "descartada") return "descartada";
    return task.projectState === "proceso" ? "proceso" : "sin-empezar";
  }

  function taskStateName(id) {
    const s = TASK_STATES.find((x) => x.id === id);
    if (!s) return "";
    // En singular para la etiqueta de una tarea
    if (id === "bloqueada") return "Bloqueada";
    if (id === "completada") return "Completada";
    if (id === "descartada") return "Descartada";
    return s.name;
  }

  function renderDetailState(task) {
    const proyecto = taskProjectOf(task);
    detailStateWrap.hidden = !proyecto;
    if (!proyecto) {
      detailState.disabled = false; // sin proyecto no hay bloqueo que arrastrar
      return;
    }
    // Con el interruptor "En espera" puesto, el Estado es "En espera": pone
    // al día las que se apartaron antes de que fueran de la mano
    if (task.enEspera && !task.done && task.projectState !== "espera") {
      task.projectState = "espera";
      if (task.id === openTaskId) saveOpenTask();
    }
    detailState.value = task.done
      ? "completada"
      : esEstadoManual(task.projectState)
      ? task.projectState
      : "sin-empezar";
    const bloqueada =
      !task.done && proyectoBlockedIds(proyecto).has(task.id);
    // Bloqueada: el estado se ve, pero no se toca. Lo manda el grafo, igual
    // que en el board, donde su columna tampoco se arrastra.
    detailState.disabled = bloqueada;
    detailStateHint.hidden = !bloqueada;
  }

  detailState.addEventListener("change", () => {
    const task = getOpenTask();
    if (!task) return;
    const valor = detailState.value;
    if (valor === "completada") {
      if (!task.done) {
        task.done = true;
        task.completedAt = todayISO();
        task.starred = false; // al completar, deja de estar destacada
      }
    } else {
      if (task.done) {
        task.done = false;
        delete task.completedAt;
      }
      if (esEstadoManual(valor)) task.projectState = valor;
      else delete task.projectState;
    }
    // Otro estado que no sea "En espera" quita el interruptor (y su motivo):
    // si no, el Estado volvería solo a "En espera"
    if (valor !== "espera" && task.enEspera) {
      delete task.enEspera;
      delete task.esperaMotivo;
    }
    saveOpenTask();
    detailCheck.checked = task.done; // la casilla del panel, al día
    detailTitle.classList.toggle("is-done", task.done);
    renderDetailEspera(detailTypeOf(), task);
    renderDetailState(task);
    renderAllLists();
    if (valor === "completada") avisarSiUltimaTarea(task);
  });

  // Avisa si el proyecto de la tarea esconde sus tareas de las listas (no
  // está Empezado o está apartado), para que no parezca que se ha perdido
  function avisarSiProyectoParado(task) {
    if (!isTaskProyectoParado(task)) return;
    const p = taskProjectOf(task);
    if (!p) return;
    const espera = proyectoEnEspera(p);
    const estado = proyectoEstadoNombre(proyectoEstado(p)).toLowerCase();
    proyectoParadoId = p.id;
    proyectoParadoEl("title").textContent =
      "Proyecto " + (espera ? "en espera" : estado);
    proyectoParadoEl("texto").textContent =
      "«" + p.text + "» está " + (espera ? "en espera" : estado) +
      ". Mientras siga así, la tarea no saldrá en las listas ni en la Agenda: " +
      "solo en la pestaña Tareas del proyecto.";
    // Apartado pero ya en marcha: basta con quitarle la espera
    proyectoParadoEl("activar").textContent = proyectoEnMarcha(p)
      ? "Quitar de En espera"
      : "Marcar como empezado";
    proyectoParadoEl("dejar").textContent =
      "Dejar " + (espera ? "en espera" : estado);
    proyectoParadoEl("overlay").hidden = false;
    proyectoParadoEl("activar").focus();
  }

  var proyectoParadoId = null; // el proyecto del aviso abierto
  function proyectoParadoEl(id) {
    return document.getElementById("proyecto-parado-" + id);
  }

  function cerrarProyectoParado() {
    proyectoParadoEl("overlay").hidden = true;
    proyectoParadoId = null;
  }

  // Lo pone en marcha: Empezado (si no lo estaba ya) y sin la espera
  proyectoParadoEl("activar").addEventListener("click", () => {
    const p = proyectos.find((x) => x.id === proyectoParadoId);
    cerrarProyectoParado();
    if (!p) return;
    if (!proyectoEnMarcha(p)) setProyectoEstado(p, "curso");
    delete p.enEspera;
    delete p.esperaMotivo;
    saveProyectos();
    renderProyectos();
    renderAllLists(); // sus tareas vuelven a las listas y a la Agenda
  });
  // Dejarlo, un toque fuera o Escape: no cambia nada
  proyectoParadoEl("dejar").addEventListener("click", cerrarProyectoParado);
  proyectoParadoEl("overlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) cerrarProyectoParado();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && proyectoParadoId) {
      e.stopImmediatePropagation(); // no cierra también el panel de debajo
      cerrarProyectoParado();
    }
  });

  // Rellena un selector de proyecto: "Sin proyecto" y los que no están
  // cerrados (más `actual`, aunque lo esté, para no perderlo), cada uno con el
  // círculo del color de su categoría
  function llenarSelectProyecto(select, actual) {
    select.innerHTML = "";
    const none = document.createElement("option");
    none.value = "";
    none.textContent = "Sin proyecto";
    select.appendChild(none);
    proyectos.forEach((p) => {
      const cerrado = proyectoCerrado(p);
      if (cerrado && p.id !== actual) return;
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent =
        p.text +
        (cerrado ? " (" + proyectoEstadoNombre(proyectoEstado(p)) + ")" : "");
      const col = proyectoCatColores(p.category);
      if (col) opt.dataset.punto = col.text;
      select.appendChild(opt);
    });
    select.value = actual && taskProjectOf({ projectId: actual }) ? actual : "";
    pintarSelectElegido(select);
  }

  detailProject.addEventListener("change", () => {
    const task = getOpenTask();
    if (!task) return;
    const antes = task.projectId;
    if (detailProject.value) task.projectId = detailProject.value;
    else delete task.projectId;
    saveOpenTask();
    // Un proyecto que no está Empezado (o está apartado) esconde sus tareas
    // de las listas: se avisa, para que no parezca que la tarea se ha perdido.
    // No en las sin tipo ni en el Inbox, que no dependen de eso para verse.
    const tipo = detailTypeOf();
    if (
      task.projectId &&
      task.projectId !== antes &&
      tipo !== "sinTipo" &&
      tipo !== "inbox"
    )
      avisarSiProyectoParado(task);
    // Una tarea sin tipo solo se ve dentro de su proyecto: si se queda sin él,
    // vuelve a Tareas para no desaparecer de la app.
    if (!task.projectId && detailTypeOf() === "sinTipo") {
      moveTaskToList("tareas");
      alert(
        "La tarea no tenía tipo y ya no está en ningún proyecto: se ha movido a Tareas."
      );
    }
    renderDetailType();
    renderAllLists();
  });

  detailType.addEventListener("change", () => {
    const from = detailTypeOf();
    const target = detailType.value;
    if (!from || from === target) return;
    // Sin tipo, la tarea solo se ve en su proyecto: sin proyecto no vale (el
    // selector ya lo esconde, pero no todos los navegadores lo respetan).
    const abierta = getOpenTask();
    if (target === "sinTipo" && !(abierta && abierta.projectId)) {
      alert(
        "Para dejar una tarea sin tipo hay que asignarle antes un proyecto: si no, no se vería en ninguna parte."
      );
      renderDetailType(); // vuelve al valor que tenía
      return;
    }
    moveTaskToList(target);
  });

  function closeDetail() {
    // Guarda la nota al cerrar
    if (openTaskId !== null) {
      setNote(openTaskId, detailNote.value);
      renderOpenTask();
    } else if (openPlannedId !== null) {
      guardarInstr(); // por si el editor no llegó a perder el foco
      setPlannedNote(openPlannedId, detailNote.value);
      renderPlanned();
    }
    openTaskId = null;
    openPlannedId = null;
    openLactRef = null;
    openAtRef = null;
    openExternTask = null;
    overlay.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  detailClose.addEventListener("click", closeDetail);

  if (detailNewOcc)
    detailNewOcc.addEventListener("click", crearOcurrenciaManual);

  detailDelete.addEventListener("click", () => {
    if (openLactRef) {
      const ref = openLactRef;
      if (!confirm("¿Eliminar esta tarea?")) return;
      openLactRef = null;
      overlay.hidden = true;
      document.body.classList.remove("no-scroll");
      deleteLact(ref);
      return;
    }
    if (openAtRef) {
      const ref = openAtRef;
      if (!confirm("¿Eliminar esta tarea?")) return;
      openAtRef = null;
      overlay.hidden = true;
      document.body.classList.remove("no-scroll");
      deleteAt(ref);
      return;
    }
    if (openTaskId !== null) {
      const task = getOpenTask();
      const label = task ? task.text : "esta tarea";
      if (!confirm('¿Eliminar "' + label + '"?')) return;
      const id = openTaskId;
      openTaskId = null; // evita que closeDetail intente guardar la nota
      overlay.hidden = true;
      document.body.classList.remove("no-scroll");
      deleteTask(id);
    } else if (openPlannedId !== null) {
      const item = planned.find((p) => p.id === openPlannedId);
      const label = item ? item.text : "esta tarea";
      if (!confirm('¿Eliminar "' + label + '"?')) return;
      const id = openPlannedId;
      openPlannedId = null;
      overlay.hidden = true;
      document.body.classList.remove("no-scroll");
      deletePlanned(id);
    }
  });

  overlay.addEventListener("click", (e) => {
    // Cerrar al tocar fuera del panel
    if (e.target === overlay) closeDetail();
  });

  detailNote.addEventListener("input", () => {
    if (openTaskId !== null) setNote(openTaskId, detailNote.value);
    else if (openPlannedId !== null) setPlannedNote(openPlannedId, detailNote.value);
  });

  function autoGrow(el) {
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }

  // Campo Nombre de los modales "Nueva tarea": un textarea que crece con el
  // texto para verlo entero. El nombre sigue siendo de una línea: Enter crea
  // (envía el formulario) y los saltos de línea pegados pasan a espacios.
  function campoNombreMultilinea(el) {
    el.addEventListener("input", () => {
      if (el.value.includes("\n"))
        el.value = el.value.replace(/\s*\n\s*/g, " ");
      autoGrow(el);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault();
      el.form.requestSubmit();
    });
  }

  detailTitle.addEventListener("input", () => {
    autoGrow(detailTitle);
    const value = detailTitle.value.trim();
    if (!value) return; // no guardar vacío
    if (openTaskId !== null) {
      const task = getOpenTask();
      if (task) {
        task.text = value;
        saveOpenTask();
      }
    } else if (openPlannedId !== null) {
      setPlannedText(openPlannedId, value);
    }
  });

  // Enter confirma la edición en lugar de añadir un salto de línea
  detailTitle.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      detailTitle.blur();
    }
  });

  // Si se deja vacío, restaura el texto guardado al salir del campo
  detailTitle.addEventListener("blur", () => {
    if (detailTitle.value.trim()) return;
    if (openTaskId !== null) {
      const task = getOpenTask();
      if (task) {
        detailTitle.value = task.text;
        autoGrow(detailTitle);
      }
    } else if (openPlannedId !== null) {
      const item = planned.find((p) => p.id === openPlannedId);
      if (item) {
        detailTitle.value = item.text;
        autoGrow(detailTitle);
      }
    }
  });

  detailCheck.addEventListener("change", () => {
    if (openLactRef) {
      toggleLactDone(openLactRef);
      detailTitle.classList.toggle("is-done", detailCheck.checked);
      return;
    }
    if (openAtRef) {
      toggleAtDone(openAtRef);
      detailTitle.classList.toggle("is-done", detailCheck.checked);
      return;
    }
    if (openTaskId === null) return;
    toggleTask(openTaskId);
    const task = getOpenTask();
    detailTitle.classList.toggle("is-done", task && task.done);
    if (task) renderDetailState(task); // "Completada" es el mismo `done`
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeDetail();
  });

  /* ---------- Render ---------- */
  /* Los meses se escriben aquí en vez de pedírselos al sistema: cada navegador
     los abrevia a su manera (septiembre sale "sept" en unos y "sep." en otros),
     y el formato tiene que ser el mismo en el móvil y en el escritorio. Tres
     letras y en minúscula: "2 oct 2026". */
  const MESES_CORTOS = [
    "ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic",
  ];

  // Mes de una fecha ISO, en tres letras ("" si la fecha no vale)
  function mesCorto(iso) {
    const m = Number((iso || "").split("-")[1]);
    return MESES_CORTOS[m - 1] || "";
  }

  function formatDate(iso) {
    if (!iso) return "";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    return Number(parts[2]) + " " + mesCorto(iso) + " " + parts[0];
  }

  // "Completada hoy" / "Completada el 2 oct 2026" ("" si no sabemos cuándo).
  // `palabra` cambia el "Completada" (los proyectos dicen "Completado").
  function labelCompletada(iso, palabra) {
    if (!iso) return "";
    const w = palabra || "Completada";
    const rel = formatDateRel(iso);
    // "Completada hoy/ayer" en lugar de "Completada el hoy/ayer"
    return rel === "hoy" || rel === "mañana" || rel === "ayer"
      ? w + " " + rel
      : w + " el " + rel;
  }

  // Cuándo se completó una tarea de otra app. Lactancia lo trae en su dato; App
  // tareas no guarda esa fecha, así que solo la tenemos si está fijada en Hoy,
  // que es cuando la apuntamos nosotros (ver `setFijadaDone`).
  function completadoDeExterna(task) {
    return task.completedAt || fijadaDoneOf(task) || "";
  }

  // Igual que formatDate pero devuelve "hoy" / "mañana" / "ayer" si aplica.
  function formatDateRel(iso) {
    if (!iso) return "";
    const today = todayISO();
    if (iso === today) return "hoy";
    if (iso === addDaysISO(today, 1)) return "mañana";
    if (iso === addDaysISO(today, -1)) return "ayer";
    return formatDate(iso);
  }

  // ¿La fecha (yyyy-mm-dd) ya ha llegado? (hoy es igual o posterior)
  function isReached(iso) {
    if (!iso) return false;
    const parts = iso.split("-");
    if (parts.length !== 3) return false;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today.getTime() >= d.getTime();
  }

  // Asa de arrastre de las listas por día (Agenda y "Durante el día"): la
  // comparten las tareas de Agenda y las de Tareas/Recados con fecha.
  function dayHandleEl() {
    const handle = document.createElement("span");
    handle.className = "day-handle";
    handle.textContent = "⠿";
    handle.setAttribute("aria-label", "Reordenar tarea");
    handle.title = "Arrastra para reordenar";
    return handle;
  }

  // ¿Esta tarea está puesta en "Durante el día" (Hoy)? Las nuestras lo llevan
  // en `hoyDia`; las de otras apps no admiten campos propios y su fijado vive
  // en `hoyFijadas` (o lo dice su plantilla, en lactancia y App tareas). Ver
  // hoyPinnedTasks.
  function isEnHoy(task) {
    if (!task) return false;
    if (task._lact || task._at) return isHoyFijada(task) || externAutoHoy(task);
    return !!task.hoyDia;
  }

  // Construye el <li> de una tarea (se usa en la lista de pendientes y en la
  // de completadas). `origin` (opcional): etiqueta de procedencia, p. ej.
  // "Tarea" o "Recado" (ver ORIGEN), para las destacadas que se agrupan en
  // Cuanto antes.
  // `opts` (opcional): { hideDate, hideStar, hideProject, hideCheck, hideHoy,
  // dragHandle } — en la Agenda la fecha y el destacado sobran, porque la tarea
  // ya está colocada en su día; `hideCheck` quita la casilla (el board de un
  // proyecto, donde el estado lo dice la columna), `hideHoy` quita el
  // distintivo de Hoy (dentro de Hoy sobra) y `dragHandle` añade el asa para
  // reordenarla dentro del día.
  function createTaskItem(task, origin, opts) {
    const o = opts || {};
    // `sinDestacado`: ni estrella ni fondo de destacada (la pestaña Tareas de
    // un objetivo)
    const destacada = !o.sinDestacado && !!task.starred;
    const li = document.createElement("li");
    li.className =
      "task-item" +
      (task.done ? " is-done" : "") +
      (destacada ? " is-starred" : "") +
      // Con procedencia en el byline (solo marca: ya no quita el fondo de
      // destacada)
      (origin ? " has-origin" : "") +
      (task.sourcePlannedId ? " is-planned" : "") +
      plannedCatClass(task) +
      (task._lact ? " is-lact" : "") +
      (task._at ? " is-at" + (atEsMaternidad(task) ? " is-at-mama" : "") : "");
    li.dataset.id = task.id;

    // Etiqueta de la segunda línea y si lleva 🕑 delante ("A partir de …")
    let dateLabel = "";
    let showClock = false;
    if (task._lact || task._at) {
      // Tarea de otra app: su propio byline. Lactancia trae el suyo (p. ej.
      // "Extracción 2 · 12:40") y App tareas, la fecha que tenga asignada allí.
      // Completada, lo sustituye la fecha de completado, como en el resto.
      dateLabel = task.done
        ? labelCompletada(completadoDeExterna(task)) || task.subtitle || ""
        : task.subtitle || "";
    } else if (task.done) {
      dateLabel = labelCompletada(task.completedAt);
    } else if (task.dateMode === "on" && task.dateStart) {
      // Día concreto: se muestra la fecha tal cual (hoy / mañana / 5 sept 2026)
      const rel = formatDateRel(task.dateStart);
      dateLabel = rel.charAt(0).toUpperCase() + rel.slice(1);
    } else if (
      task.dateMode === "from" &&
      task.dateStart &&
      !isReached(task.dateStart)
    ) {
      // "A partir de" solo mientras no se haya cumplido la fecha
      dateLabel = "A partir de " + formatDateRel(task.dateStart);
      showClock = true;
    } else if (task.dateMode === "before" && task.dateStart) {
      dateLabel = "Antes de " + formatDateRel(task.dateStart);
    } else if (task.dateMode === "between") {
      if (task.dateStart && !isReached(task.dateStart)) {
        dateLabel = "A partir de " + formatDateRel(task.dateStart);
        showClock = true;
      } else if (task.dateEnd) {
        dateLabel = "Antes de " + formatDateRel(task.dateEnd);
      }
    } else if (task.occurrenceDate) {
      // Tarea generada por una planificada: solo la fecha de la ocurrencia
      const rel = formatDateRel(task.occurrenceDate);
      dateLabel = rel.charAt(0).toUpperCase() + rel.slice(1);
    }

    // Control de estado: checkbox, salvo donde sobre (board del proyecto)
    let control = null;
    if (!o.hideCheck) {
      control = document.createElement("input");
      control.type = "checkbox";
      control.className = "task-check";
      control.checked = task.done;
      control.setAttribute("aria-label", "Marcar como completada");
      // `onToggle`: qué hacer al marcarla, cuando no es completar la tarea
      // tal cual (las de "Rutinas de mañana", que aún no han nacido)
      control.addEventListener("change", () =>
        o.onToggle
          ? o.onToggle(task)
          : task._lact
          ? toggleLactDone(task._lact)
          : task._at
          ? toggleAtDone(task._at)
          : toggleTask(task.id)
      );
    }

    const main = document.createElement("div");
    main.className = "task-main";
    // `onOpen`: qué abrir al tocarla, cuando no es su propio panel (lo usa la
    // previsualización de una rutina en la Agenda, que abre la rutina porque
    // la tarea todavía no existe).
    main.addEventListener("click", () =>
      o.onOpen
        ? o.onOpen(task)
        : task._lact
        ? openLactDetail(task)
        : task._at
        ? openAtDetail(task)
        : openDetail(task.id)
    );

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    if (task.subtasks && task.subtasks.length) {
      const done = task.subtasks.filter((s) => s.done).length;
      const badge = document.createElement("span");
      badge.className = "subtask-badge";
      badge.setAttribute("aria-label", "Subtareas completadas");
      badge.textContent = "☑ " + done + "/" + task.subtasks.length;
      span.appendChild(badge);
    }

    main.appendChild(span);

    // "Notas" en el byline si tiene algo escrito en Notas (`showNota`, de
    // momento solo el Inbox). Va dentro de `main`, así que tocarlo abre el
    // panel como el resto de la fila.
    const tieneNota = !!(o.showNota && task.note && task.note.trim());

    // 2ª línea: distintivo de Hoy, procedencia (Tareas / Recados), proyecto
    // asignado y fecha; los tres últimos separados por " · ".
    const dateText =
      dateLabel && !o.hideDate ? (showClock ? "🕑 " : "") + dateLabel : "";
    // Dentro de la página del proyecto, su nombre sobra en cada tarea
    const project = o.hideProject ? null : taskProjectOf(task);
    // Una completada ya no está en Hoy (sale al cambiar el día) y su 2ª línea
    // ya dice "Completada hoy": el distintivo ahí solo confundiría.
    const enHoy = !task.done && !o.hideHoy && isEnHoy(task);
    // Motivo de la espera: solo en la pestaña "En espera" (`showMotivo`)
    const motivo = o.showMotivo && task.enEspera ? task.esperaMotivo || "" : "";
    if (enHoy || origin || project || dateText || motivo || tieneNota) {
      const dateLine = document.createElement("span");
      dateLine.className = "task-date";
      // Línea en curso (puede pasar a una segunda, ver `splitDateLine`)
      let line = dateLine;
      let first = true;
      const addSep = () => {
        if (!first) line.appendChild(document.createTextNode(" · "));
        first = false;
      };
      if (enHoy) {
        // Va en pastilla, no como un trozo más de la línea: si no, se
        // confundiría con la fecha "Hoy" de una tarea fechada para hoy.
        // Por eso tampoco cuenta para `first`: lleva su propia separación.
        const hoyEl = document.createElement("span");
        hoyEl.className = "task-hoy";
        hoyEl.textContent = "Hoy";
        hoyEl.title = "Añadida a Hoy";
        dateLine.appendChild(hoyEl);
      }
      if (origin) {
        // La procedencia va en el color de acento, salvo cuando tiene una
        // categoría que decida por ella: las de otras apps van en el color que
        // las identifica (Maternidad en lactancia y en las de la categoría
        // Sofía de App tareas, Hogar en el resto de App tareas), y una
        // copia de rutina toma el de su categoría. Esta última no la guarda la
        // copia, así que hay que mirarla en la planificada; sin rutina (o sin
        // categoría) se queda en el de acento.
        addSep();
        const originEl = document.createElement("span");
        const catOrigen =
          task._lact || (task._at && atEsMaternidad(task))
          ? " cat-maternidad"
          : task._at
          ? " cat-hogar"
          : plannedCatClass(task);
        originEl.className = "task-origin" + catOrigen;
        originEl.textContent = origin;
        dateLine.appendChild(originEl);
      }
      if (project) {
        // Va en el color de su categoría (o en el color suave, si no tiene).
        // Es un enlace al proyecto: el href deja abrirlo en otra pestaña, pero
        // el clic normal va por goToProyecto, que además elige diagrama o lista.
        addSep();
        const projectEl = document.createElement("a");
        projectEl.className = "task-project";
        pintarProyectoCat(projectEl, project);
        projectEl.textContent = project.text;
        projectEl.href = "#proyectos/" + project.id;
        projectEl.draggable = false; // que no se arrastre el enlace en vez de la tarea
        projectEl.addEventListener("click", (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return; // otra pestaña/ventana
          e.preventDefault();
          e.stopPropagation(); // si no, abriría también el panel de la tarea
          goToProyecto(project.id);
        });
        dateLine.appendChild(projectEl);
      }
      // `splitDateLine` ("En espera"): la fecha y el motivo van en una línea
      // propia, la última, en vez de seguir a la procedencia y el proyecto.
      if (o.splitDateLine && (dateText || motivo) && !first) {
        main.appendChild(dateLine);
        line = document.createElement("span");
        line.className = "task-date";
        first = true;
      }
      if (dateText) {
        addSep();
        line.appendChild(document.createTextNode(dateText));
      }
      if (motivo) {
        addSep();
        // Con el 🕑, como las que esperan por fecha ("A partir de …")
        line.appendChild(document.createTextNode("🕑 " + motivo));
      }
      if (tieneNota) {
        // Al final de la línea: un icono de nota en trazo y la palabra
        addSep();
        const notaEl = document.createElement("span");
        notaEl.className = "task-nota";
        notaEl.title = "Tiene notas";
        notaEl.innerHTML =
          '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' +
          '<path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<path d="M15 3v4h4M9 12h7M9 16h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          "</svg>";
        notaEl.appendChild(document.createTextNode("Notas"));
        line.appendChild(notaEl);
      }
      main.appendChild(line);
    }

    // Las tareas automáticas (copias de rutinas y las que vienen de App
    // lactancia o App tareas) no se destacan y no llevan nada a la derecha: se
    // reconocen por su color de fondo y por lo que dice su 2ª línea.
    const esAutomatica = !!(task._lact || task._at || task.sourcePlannedId);
    let trailing;
    let desorden;
    if (!o.hideStar && !esAutomatica) {
      trailing = document.createElement("button");
      trailing.className = "star-btn";
      trailing.type = "button";
      trailing.setAttribute(
        "aria-label",
        task.starred ? "Quitar destacado" : "Destacar tarea"
      );
      trailing.setAttribute("aria-pressed", task.starred ? "true" : "false");
      trailing.textContent = task.starred ? "★" : "☆";
      trailing.addEventListener("click", () => toggleStar(task.id));
      // 🔥 delante de la estrella si su proyecto trae desorden a casa
      const proyecto = taskProjectOf(task);
      if (proyecto && proyecto.desorden) {
        desorden = document.createElement("span");
        desorden.className = "task-desorden";
        desorden.textContent = "🔥";
        desorden.title = "Su proyecto implica desorden en casa";
        desorden.setAttribute("aria-label", desorden.title);
        desorden.setAttribute("role", "img");
      }
    }

    // 🤔 Pensamientos (`piensos`, las cinco listas): cada toque suma uno, como
    // los aplausos de Medium. Solo en las pendientes. A 0 (`is-cero`) solo se
    // ve al pasar el ratón por la fila; sin ratón, no sale (se añade el
    // primero desde el panel).
    let piensosBtn = null;
    if (o.piensos && !task.done && !esAutomatica) {
      piensosBtn = crearPiensosBtn(task, () => sumarPensamiento(task.id));
    }

    // En las listas por día se arrastra desde el asa (como las de Agenda)
    if (o.dragHandle) li.appendChild(dayHandleEl());
    if (control) li.appendChild(control);
    li.appendChild(main);
    if (piensosBtn) li.appendChild(piensosBtn);
    if (desorden) li.appendChild(desorden);
    if (trailing) li.appendChild(trailing);
    return li;
  }

  // "Todos los lunes/martes/…" a partir del día guardado (1=Lunes … 7=Domingo)
  function repeatPhrase(day) {
    const names = {
      1: "lunes",
      2: "martes",
      3: "miércoles",
      4: "jueves",
      5: "viernes",
      6: "sábados",
      7: "domingos",
    };
    const n = names[Number(day)];
    return n ? "Todos los " + n : "";
  }

  function renderPlanned() {
    // La Agenda pinta las rutinas de la semana en curso, así que cualquier
    // cambio en ellas (crear, editar la repetición, borrar) la afecta.
    renderAgenda();
    const container = document.getElementById("planned-list");
    const empty = document.getElementById("planned-empty");
    if (!container) return;
    container.innerHTML = "";
    planned.forEach((item) => {
      const li = document.createElement("li");
      li.className =
        "planned-item" + (item.category ? " cat-" + item.category : "");
      li.dataset.id = item.id;
      // Pulsar la fila abre el modal (título + nota)
      li.addEventListener("click", () => openPlannedNote(item.id));

      const main = document.createElement("div");
      main.className = "planned-main";

      const text = document.createElement("span");
      text.className = "planned-text";
      text.textContent = item.text;
      main.appendChild(text);

      // Segunda línea con la repetición. Si la rutina lleva "Añadir a Hoy",
      // delante va la pastilla "Hoy" de las tareas añadidas a Hoy.
      const repeatLine = plannedRepeatLine(item);
      if (repeatLine || item.addToHoy) {
        const line = document.createElement("span");
        line.className = "task-date";
        if (item.addToHoy) {
          // Con la sección de Hoy en la que nacen sus repeticiones, si eligió
          // una (y sigue existiendo); si no, van a "Durante el día".
          const sec = hoySeccionPropia(item.hoySeccion);
          const hoyEl = document.createElement("span");
          hoyEl.className = "task-hoy";
          hoyEl.textContent = "Hoy · " + (sec ? sec.name : HOY_AUTO_NAME);
          hoyEl.title = "Añadir a Hoy";
          line.appendChild(hoyEl);
        }
        if (repeatLine) line.appendChild(document.createTextNode(repeatLine));
        main.appendChild(line);
      }

      li.append(main);
      // A la derecha del todo, si la rutina trae instrucciones (vacías se
      // guardan borrando el campo, así que basta con que esté). No es un
      // botón: el toque abre la rutina, como el resto de la fila.
      if (item.instructions) {
        const marca = document.createElement("span");
        marca.className = "instr-flag";
        marca.textContent = "📋";
        marca.setAttribute("aria-label", "Con instrucciones");
        marca.setAttribute("title", "Tiene instrucciones");
        li.append(marca);
      }
      container.appendChild(li);
    });
    if (empty) empty.hidden = planned.length !== 0;
    applyPlannedTab();
    updateNavCounts();
  }

  // Texto de la repetición ("Todos los lunes", "Todos los 3 de marzo", …)
  function plannedRepeatLine(item) {
    if (item.repeat === "weekly" && item.repeatDay) {
      return repeatPhrase(item.repeatDay);
    } else if (item.repeat === "monthly" && item.repeatDom) {
      return "Todos los " + item.repeatDom + " de cada mes";
    } else if (item.repeat === "yearly" && item.repeatMonth && item.repeatDom) {
      return (
        "Todos los " +
        item.repeatDom +
        " de " +
        MONTH_NAMES[Number(item.repeatMonth) - 1]
      );
    } else if (item.repeat === "biennial" && item.repeatStart) {
      return "Cada dos años desde el " + formatDate(item.repeatStart);
    } else if (item.repeat === "quarterly" && item.repeatStart) {
      return "Cada tres meses desde el " + formatDate(item.repeatStart);
    }
    return "";
  }

  /* ---------- Previsión semanal de Planificadas ----------
     Tab "Previsión semanal": de lunes a domingo, las planificadas
     "Semanalmente" agrupadas por su día (`repeatDay`). Sin fechas: es una
     semana tipo. Solo lectura. */
  let plannedTab = "lista";
  const WEEKDAY_NAMES = [
    "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo",
  ];

  function applyPlannedTab() {
    const isWeek = plannedTab === "semana";
    const tabs = document.getElementById("planned-tabs");
    if (tabs) {
      tabs.querySelectorAll(".task-tab").forEach((b) => {
        const active = b.dataset.tab === plannedTab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    const form = document.getElementById("planned-form");
    const list = document.getElementById("planned-list");
    const empty = document.getElementById("planned-empty");
    const week = document.getElementById("planned-week");
    if (form) form.hidden = isWeek;
    if (list) list.hidden = isWeek;
    if (empty && isWeek) empty.hidden = true;
    else if (empty) empty.hidden = planned.length !== 0;
    if (week) week.hidden = !isWeek;
    if (isWeek) renderPlannedWeek();
  }

  function renderPlannedWeek() {
    const daysEl = document.getElementById("planned-week");
    if (!daysEl) return;

    daysEl.innerHTML = "";
    for (let i = 0; i < 7; i++) {
      const day = document.createElement("section");
      day.className = "planned-week-day";

      const h = document.createElement("h3");
      h.className = "planned-week-day-title";
      h.textContent = WEEKDAY_NAMES[i];
      day.appendChild(h);

      // Nuestras (repeatDay 1=Lun…7=Dom) y luego las de App tareas
      const own = planned.filter(
        (p) => p.repeat === "weekly" && Number(p.repeatDay) === i + 1
      );
      const ext = atWeeklyForDow(i + 1);
      if (!own.length && !ext.length) {
        const none = document.createElement("p");
        none.className = "planned-week-none";
        none.textContent = "Sin tareas";
        day.appendChild(none);
      } else {
        const ul = document.createElement("ul");
        ul.className = "planned-list";
        const addRow = (label, category, byline, onClick) => {
          const li = document.createElement("li");
          li.className =
            "planned-item" +
            (category ? " cat-" + category : "") +
            (onClick ? "" : " is-external");
          if (onClick) li.addEventListener("click", onClick);
          const main = document.createElement("div");
          main.className = "planned-main";
          const text = document.createElement("span");
          text.className = "planned-text";
          text.textContent = label;
          main.appendChild(text);
          if (byline) {
            const line = document.createElement("span");
            line.className = "task-date";
            line.textContent = byline;
            main.appendChild(line);
          }
          li.appendChild(main);
          ul.appendChild(li);
        };
        own.forEach((item) =>
          addRow(item.text, item.category, "", () => openPlannedNote(item.id))
        );
        // Las de App tareas no se editan aquí: sin click
        ext.forEach((t) => addRow(t.title || "", t.category, "App tareas", null));
        day.appendChild(ul);
      }
      daysEl.appendChild(day);
    }
  }

  // Las pendientes de una lista, en el orden en que las pinta (sin el filtro
  // por proyecto de la cabecera). Lo comparten la lista y sus widgets de
  // "Tiempo libre", para que los dos enseñen lo mismo y en el mismo orden.
  function pendientesDeLista(ctx) {
    const items = ctx.filter ? ctx.items().filter(ctx.filter) : ctx.items();
    // Pendientes: con plannedRank, las copias de planificadas van primero; luego
    // las destacadas (también las que lo están por su proyecto); luego el
    // resto. Orden estable dentro de cada grupo.
    const rankOf = (t) =>
      ctx.plannedRank && t.sourcePlannedId ? 0 : tareaDestacada(t) ? 1 : 2;
    const pendingNativas = items
      .map((task, index) => ({ task, index }))
      .filter((e) => !e.task.done)
      .sort((a, b) => {
        const ra = rankOf(a.task);
        const rb = rankOf(b.task);
        if (ra !== rb) return ra - rb;
        return a.index - b.index;
      })
      .map((e) => e.task);
    // Tareas externas (App lactancia), agrupadas al principio de la lista.
    const extPending = ctx.externalPending ? ctx.externalPending() : [];
    // Items de otra lista que se muestran aquí (recados destacados), al final.
    const extraPending = ctx.extraPending ? ctx.extraPending() : [];
    // Orden propio de la lista, si lo tiene (En espera: por fecha). Si no, el
    // de siempre: externas, nativas y al final las prestadas de otra lista.
    const pendingJuntas = extPending.concat(pendingNativas, extraPending);
    return ctx.sortPending ? ctx.sortPending(pendingJuntas) : pendingJuntas;
  }

  function renderList(ctx) {
    if (!ctx.listEl) return; // contexto sin vista propia (tareas sin tipo)
    const items = ctx.filter ? ctx.items().filter(ctx.filter) : ctx.items();
    const pendingAll = pendientesDeLista(ctx);
    // Completadas de otras apps (App lactancia), que van con las propias
    const extDone = ctx.externalDone ? ctx.externalDone() : [];
    // Tabs: filtran la lista de pendientes. El resumen y las completadas
    // siguen contando la lista entera.
    // Los proyectos elegidos que ya no existen se caen del filtro; sin
    // ninguno, vuelve a "Todo"
    const elegidos = ctx.proyectosElegidos;
    if (elegidos) {
      elegidos.forEach((id) => {
        if (!proyectos.some((p) => p.id === id)) elegidos.delete(id);
      });
      // En las cinco listas, `tabFilter` sale de "Filtrar por proyecto"
      if (ctx.selProyecto) syncFiltroProyecto(ctx);
      else if (ctx.tabFilter === "proyectos" && !elegidos.size) ctx.tabFilter = "all";
    }
    // Lo mismo con los objetivos elegidos que ya no existen
    const objElegidos = ctx.objetivosElegidos;
    if (objElegidos)
      objElegidos.forEach((id) => {
        if (!objetivos.some((o) => o.id === id)) objElegidos.delete(id);
      });
    // "Filtrar por objetivo": lo que filtra de verdad ("" = nada)
    const objEfectivo = objElegidos ? objetivoFiltroEfectivo(ctx) : "";
    const filtraObjetivo = !!objEfectivo;
    const tabValue = ctx.tabFilter || "all";
    const porTab = (arr, v) =>
      ctx.tabMatch && v !== "all" ? arr.filter((t) => ctx.tabMatch(t, v)) : arr;
    // Filtro por objetivo: se suma al de proyecto
    const porObjetivo = (arr) =>
      objEfectivo ? arr.filter((t) => tareaPasaObjetivo(ctx, t, objEfectivo)) : arr;
    // Búsqueda (las cinco listas): por el título y las notas, sin mayúsculas
    // ni tildes. Se suma al filtro por proyecto y, a diferencia de él,
    // filtra también las completadas.
    const q = textoBuscable((ctx.busqueda || "").trim());
    const coincide = (t) =>
      !q || textoBuscable(t.text).includes(q) || textoBuscable(t.note).includes(q);
    let pending = porObjetivo(porTab(pendingAll, tabValue)).filter(coincide);
    // Orden elegido con el botón Ordenar (solo las pendientes)
    const orden = ORDENES_LISTA.find((op) => op.id === ctx.orden);
    if (orden && orden.cmp) pending = pending.slice().sort(orden.cmp);
    // Completadas: por fecha de completado, la más reciente primero.
    const done = items
      .filter((t) => t.done)
      .filter(coincide)
      .concat(extDone)
      .slice()
      .sort((a, b) => {
        const ca = a.completedAt || "";
        const cb = b.completedAt || "";
        if (ca === cb) return 0;
        return ca < cb ? 1 : -1;
      });

    const originOf = (t) => (ctx.originOf ? ctx.originOf(t) : null);

    ctx.listEl.innerHTML = "";
    pending.forEach((task) =>
      ctx.listEl.appendChild(createTaskItem(task, originOf(task), ctx.itemOpts))
    );

    ctx.doneListEl.innerHTML = "";
    done.forEach((task) =>
      ctx.doneListEl.appendChild(createTaskItem(task, originOf(task), ctx.itemOpts))
    );

    ctx.emptyEl.hidden = pending.length !== 0;
    const claveVacio = q
      ? "buscar"
      : tabValue === "proyectos" && elegidos.size === 1
      ? "proyecto"
      : tabValue === "all" && objEfectivo === "incluye"
      ? "objetivos"
      : tabValue === "all" && objEfectivo
      ? "objetivo-" + objEfectivo
      : tabValue;
    if (ctx.emptyTexts && ctx.emptyTexts[claveVacio])
      ctx.emptyEl.textContent = ctx.emptyTexts[claveVacio];

    // Estado y contador de cada tab (sobre las pendientes, sin filtrar). En
    // un filtro con menú, las opciones se marcan con `aria-checked` y el
    // botón se queda resaltado mientras no esté en "Todo".
    if (ctx.tabsEl) {
      // Las cinco listas: sus dos selectores (Proyecto y Objetivo)
      if (ctx.selProyecto) pintarSelectoresFiltro(ctx, pendingAll);
      // Destacadas: sus pestañas de siempre
      ctx.tabsEl.querySelectorAll("[data-tab]").forEach((tab) => {
        const v = tab.dataset.tab;
        const n = porTab(pendingAll, v).length;
        tab.textContent = tab.dataset.label + (n ? " (" + n + ")" : "");
        const active = v === tabValue;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (ctx.filtroBtn)
        ctx.filtroBtn.classList.toggle("is-filtrando", tabValue !== "all" || filtraObjetivo);
      if (ctx.ordenMenu) {
        const actual = orden ? orden.id : "def";
        ctx.ordenMenu.querySelectorAll("[data-orden]").forEach((op) =>
          op.setAttribute(
            "aria-checked",
            op.dataset.orden === actual ? "true" : "false"
          )
        );
        ctx.ordenBtn.classList.toggle("is-filtrando", actual !== "def");
      }
      if (ctx.chipsEl)
        pintarChipsFiltro(ctx, tabValue, pending.length, pendingAll.length);
    } else if (ctx.chipsEl) {
      // El Inbox: solo el buscador
      pintarChipsFiltro(ctx, tabValue, pending.length, pendingAll.length);
    }

    if (done.length === 0) ctx.doneVisible = false;
    ctx.doneSectionEl.hidden = done.length === 0;
    ctx.doneListEl.hidden = !ctx.doneVisible;
    // completad-os/-as
    const fem = ctx.noun === "recado" || ctx.noun === "desarrollo" ? "os" : "as";
    ctx.toggleBtn.textContent =
      (ctx.doneVisible ? "Ocultar completad" : "Mostrar completad") +
      fem +
      " (" + done.length + ")";

    const remaining = pendingAll.length;
    const total = pendingAll.length + done.length;
    const plural = ctx.noun + "s";
    if (total === 0) {
      ctx.summaryEl.textContent = "Sin " + plural + " todavía";
    } else if (remaining === 0) {
      ctx.summaryEl.textContent = "¡Todo completado! 🎉";
    } else {
      ctx.summaryEl.textContent =
        remaining +
        " " +
        (remaining === 1 ? ctx.noun : plural) +
        (remaining === 1 ? " pendiente" : " pendientes");
    }

    updateNavCounts();
    // Cualquier cambio en una lista se ve también en su widget
    renderTiempoLibre();
    renderCompletados(); // y en los recuentos por día
    renderBusqueda(); // los resultados de la búsqueda, al día
    renderPersonal(); // y la pestaña personalizada que se esté viendo
    renderSemana(); // y Esta semana
  }

  /* ---------- Contadores de la navegación ----------
     Número de pendientes de cada lista, junto a su entrada del menú (barra
     lateral en escritorio y menú "Más" en móvil). */
  function navCounts() {
    const pend = (arr) =>
      arr.filter((t) => !t.done && !isTaskHidden(t)).length;
    return {
      tareas: tasks.filter(
        (t) => !t.sourcePlannedId && !t.done && !isTaskHidden(t)
      ).length,
      digital: pend(digital),
      desarrollos: pend(desarrollos),
      compras: pend(compras),
      recados: pend(recados),
      confer: pend(conFer),
      // Todas las pendientes: aquí no se esconde ninguna (ver `ctxInbox`)
      inbox: inbox.filter((t) => !t.done).length,
      // Esta semana: las que enseña su vista
      semana: semanaEntradas().reduce((n, b) => n + b.items.length, 0),
      // Lo mismo que pinta su lista, por el mismo camino: contar por separado
      // con `isTaskWaiting` se dejaba fuera el filtro de proyecto parado y el
      // número salía más alto que las tareas visibles.
      espera:
        tasks.filter(ctxEspera.filter).length +
        ctxEspera.extraPending().length,
      // Rutinas: las mismas pendientes que pinta su lista (repeticiones
      // propias + tareas automáticas de otras apps), por eso reusa su contexto.
      repeticiones:
        tasks.filter((t) => !t.done && ctxRepeticiones.filter(t)).length +
        ctxRepeticiones.externalPending().length,
      // Solo los En curso y Empezados: el resto no es trabajo abierto
      proyectos: proyectos.filter(
        (p) => proyectoEnMarcha(p) && !proyectoEnEspera(p)
      ).length,
      // Las pestañas de la sección Objetivos: lo que enseña cada una
      ...objetivosCounts(),
    };
  }

  // Cuántos objetivos cuenta cada pestaña de Objetivos (Todos, los que no
  // están completados, aunque los enseñe; las otras, los de su estado). Lo
  // usan su barra lateral y su fila de móvil.
  function objetivosCounts() {
    const out = {};
    Object.keys(OBJETIVOS_VISTA_ESTADO).forEach((v) => {
      const e = OBJETIVOS_VISTA_ESTADO[v];
      // En curso / En espera: sus bloques de Planificación, como su pestaña
      const plan = PLAN_VISTA_BLOQUES && PLAN_VISTA_BLOQUES[e];
      out[v] = plan
          ? objetivos.filter(
              (o) => plan.indexOf(planEstadoDe(o, "objetivo")) !== -1
            ).length
          : e
          ? objetivos.filter((o) => objetivoEstado(o) === e).length
          : objetivos.filter((o) => objetivoEstado(o) !== "completado").length;
    });
    return out;
  }

  function updateNavCounts() {
    const counts = navCounts();
    document
      .querySelectorAll(".app-nav-item[data-view], .menu-item[data-view]")
      .forEach((el) => {
        const n = counts[el.dataset.view];
        if (n === undefined) return;
        let badge = el.querySelector(".nav-count");
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "nav-count";
          el.appendChild(badge);
        }
        // Las pestañas de Objetivos lo enseñan también a 0
        const conCero = el.dataset.view in OBJETIVOS_VISTA_ESTADO;
        badge.textContent = n || conCero ? String(n) : "";
        badge.hidden = !n && !conCero;
      });
    pintarNavPersonales(); // las personalizadas, con su número
  }

  function render() {
    renderList(ctxTareas);
    renderList(ctxEspera);
  }
  // Una misma tarea puede verse en dos vistas (una destacada sale en Tareas o
  // Recados y también en Cuanto antes), así que las acciones repintan todas.
  function renderAllLists() {
    renderList(ctxTareas);
    renderList(ctxRepeticiones);
    renderList(ctxRecados);
    renderList(ctxCompras);
    renderList(ctxDigital);
    renderList(ctxDesarrollos);
    renderList(ctxConFer);
    renderList(ctxInbox);
    renderList(ctxEspera);
    // Ambas muestran tareas/recados con fecha: la Agenda los de la semana y
    // Hoy los del día.
    renderAgenda();
    renderHoyView();
    renderProyectos(); // cada proyecto lleva su número de tareas
  }
  // Rutinas: copias de planificadas y tareas automáticas de otras apps
  function renderRutinas() {
    renderList(ctxRepeticiones);
    // La Agenda también pinta las tareas de App lactancia y App tareas, en el
    // día que cada una lleva encima: cualquier cambio en ellas la afecta.
    renderAgenda();
  }
  function renderRepeticiones() {
    renderList(ctxRepeticiones);
  }
  // `tasks` alimenta a Tareas y Rutinas: repinta las dos. Y "En espera", que
  // se nutre de las listas de tareas.
  function renderTasksViews() {
    renderList(ctxTareas);
    renderList(ctxRepeticiones);
    renderList(ctxEspera);
  }
  function renderRecados() {
    renderList(ctxRecados);
    renderList(ctxEspera);
  }
  function renderCompras() {
    renderList(ctxCompras);
    renderList(ctxEspera);
  }
  function renderDigital() {
    renderList(ctxDigital);
    renderList(ctxEspera);
  }
  function renderDesarrollos() {
    renderList(ctxDesarrollos);
    renderList(ctxEspera);
  }
  function renderConFer() {
    renderList(ctxConFer);
    renderList(ctxEspera);
  }
  function renderEspera() {
    renderList(ctxEspera);
  }
  function renderInbox() {
    renderList(ctxInbox);
  }

  /* ---------- "Completados": cuántas se completaron cada día ----------
     Cuenta las tareas completadas de las cinco listas (Tareas, Digital,
     Desarrollos, Compras y Recados) por su `completedAt`. Sin el Inbox, sin
     las copias de rutinas (viven en `tasks` pero no son de la lista Tareas) y
     sin las "sin tipo". Solo salen los días con alguna, del más reciente al
     más antiguo, de 30 en 30 ("Mostrar más días"). */
  const COMP_LISTAS = [
    { id: "tareas", name: "Tareas", items: () => tasks.filter((t) => !t.sourcePlannedId) },
    { id: "digital", name: "Digital", items: () => digital },
    { id: "desarrollos", name: "Desarrollos", items: () => desarrollos },
    { id: "compras", name: "Compras", items: () => compras },
    { id: "recados", name: "Recados", items: () => recados },
    { id: "confer", name: "Con Fer", items: () => conFer },
  ];
  // Semana que se ve: 0 = la de ahora, 1 = la pasada… (en memoria)
  let compSemana = 0;
  const DIAS_SEMANA_CORTOS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

  // { iso: { total, porLista: { id: n }, tareas: [{ t, lista }], proyectos: [p] } }
  // `total` son solo las tareas; los proyectos completados ese día (por su
  // `completedAt`) van aparte, en `proyectos`.
  function completadosPorDia() {
    const out = {};
    const dia = (iso) =>
      (out[iso] = out[iso] || { total: 0, porLista: {}, tareas: [], proyectos: [] });
    COMP_LISTAS.forEach((l) => {
      l.items().forEach((t) => {
        if (!t.done || !t.completedAt) return;
        const d = dia(t.completedAt);
        d.total++;
        d.porLista[l.id] = (d.porLista[l.id] || 0) + 1;
        d.tareas.push({ t, lista: l });
      });
    });
    proyectos.forEach((p) => {
      if (proyectoEstado(p) !== "completado" || !p.completedAt) return;
      dia(p.completedAt).proyectos.push(p);
    });
    return out;
  }

  // "1 proyecto" / "3 proyectos"
  const compProyectosTexto = (n) => n + (n === 1 ? " proyecto" : " proyectos");

  /* Modal con las tareas exactas de un día (botón "Ver" de cada fila). Solo
     lectura: el texto, y debajo su lista y su proyecto. Va por listas, en el
     orden de `COMP_LISTAS`. Se repinta si cambian los datos estando abierto
     (y se cierra si el día se queda sin ninguna). */
  const compDiaOverlay = document.getElementById("comp-dia-overlay");
  let compDiaAbierto = null; // ISO del día que enseña el modal

  function openCompDia(iso) {
    if (!compDiaOverlay) return;
    compDiaAbierto = iso;
    compDiaOverlay.hidden = false;
    renderCompDia();
  }

  function closeCompDia() {
    if (!compDiaOverlay || compDiaOverlay.hidden) return;
    compDiaOverlay.hidden = true;
    compDiaAbierto = null;
  }

  function renderCompDia() {
    if (!compDiaOverlay || compDiaOverlay.hidden || !compDiaAbierto) return;
    const d = completadosPorDia()[compDiaAbierto];
    if (!d) {
      closeCompDia();
      return;
    }
    const titulo = document.getElementById("comp-dia-title");
    titulo.textContent =
      compEtiquetaDia(compDiaAbierto) +
      " · " +
      d.total +
      (d.total === 1 ? " completada" : " completadas") +
      (d.proyectos.length ? " · " + compProyectosTexto(d.proyectos.length) : "");
    const ul = document.getElementById("comp-dia-list");
    ul.innerHTML = "";
    // Primero los proyectos, con 📁 en lugar del ✓
    d.proyectos.forEach((p) => {
      const li = document.createElement("li");
      li.className = "comp-dia-item is-proyecto";
      const ico = document.createElement("span");
      ico.className = "comp-dia-check";
      ico.textContent = "📁";
      ico.setAttribute("aria-hidden", "true");
      const cuerpo = document.createElement("div");
      cuerpo.className = "comp-dia-cuerpo";
      const texto = document.createElement("span");
      texto.className = "comp-dia-texto";
      texto.textContent = p.text || "(sin nombre)";
      const byline = document.createElement("span");
      byline.className = "comp-dia-byline";
      const cat = proyectoCatDe(p.category);
      byline.textContent = "Proyecto" + (cat ? " · " + cat.name : "");
      cuerpo.append(texto, byline);
      li.append(ico, cuerpo);
      ul.appendChild(li);
    });
    d.tareas.forEach(({ t, lista }) => {
      const li = document.createElement("li");
      li.className = "comp-dia-item";
      const ico = document.createElement("span");
      ico.className = "comp-dia-check";
      ico.textContent = "✓";
      ico.setAttribute("aria-hidden", "true");
      const cuerpo = document.createElement("div");
      cuerpo.className = "comp-dia-cuerpo";
      const texto = document.createElement("span");
      texto.className = "comp-dia-texto";
      texto.textContent = t.text || "(sin título)";
      const byline = document.createElement("span");
      byline.className = "comp-dia-byline";
      const p = taskProjectOf(t);
      byline.textContent = lista.name + (p ? " · " + p.text : "");
      cuerpo.append(texto, byline);
      li.append(ico, cuerpo);
      ul.appendChild(li);
    });
  }

  if (compDiaOverlay) {
    compDiaOverlay.addEventListener("click", (e) => {
      if (e.target === compDiaOverlay) closeCompDia();
    });
    const cerrar = document.getElementById("comp-dia-close");
    if (cerrar) cerrar.addEventListener("click", closeCompDia);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !compDiaOverlay.hidden) closeCompDia();
    });
  }

  // "Hoy" / "Ayer" / "Mié, 4 nov 2026"
  function compEtiquetaDia(iso) {
    const rel = formatDateRel(iso);
    if (rel === "hoy") return "Hoy";
    if (rel === "ayer") return "Ayer";
    return compFechaLarga(iso);
  }

  // "Lun, 26 nov 2026"
  function compFechaLarga(iso) {
    const p = iso.split("-").map(Number);
    const dia = DIAS_SEMANA_CORTOS[new Date(p[0], p[1] - 1, p[2]).getDay()];
    return dia.charAt(0).toUpperCase() + dia.slice(1) + ", " + p[2] + " " + mesCorto(iso) + " " + p[0];
  }

  // Lunes de la semana de una fecha ISO
  const lunesDe = (iso) => addDaysISO(iso, 1 - dowOf(iso));

  // "14 – 20 oct 2026" / "26 oct – 1 nov 2026" / "29 dic 2025 – 4 ene 2026"
  function compRangoSemana(lunes) {
    const dom = addDaysISO(lunes, 6);
    const [y1, , d1] = lunes.split("-").map(Number);
    const [y2, , d2] = dom.split("-").map(Number);
    if (y1 !== y2)
      return d1 + " " + mesCorto(lunes) + " " + y1 + " – " + d2 + " " + mesCorto(dom) + " " + y2;
    if (mesCorto(lunes) === mesCorto(dom))
      return d1 + " – " + d2 + " " + mesCorto(dom) + " " + y2;
    return d1 + " " + mesCorto(lunes) + " – " + d2 + " " + mesCorto(dom) + " " + y2;
  }

  // Número de semana del año (ISO 8601: la semana 1 es la del primer jueves)
  function compNumSemana(lunes) {
    const [y, m, d] = addDaysISO(lunes, 3).split("-").map(Number);
    const diaDelAnio = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 86400000);
    return Math.floor(diaDelAnio / 7) + 1;
  }

  function compDiaEl(iso, d, hoy) {
    const li = document.createElement("li");
    li.className =
      "comp-dia" + (iso === hoy ? " is-hoy" : "") + (d ? "" : " is-vacio");

    const info = document.createElement("div");
    info.className = "comp-info";
    const fecha = document.createElement("span");
    fecha.className = "comp-fecha";
    fecha.textContent = compEtiquetaDia(iso);
    info.appendChild(fecha);
    if (d) {
      const desglose = document.createElement("span");
      desglose.className = "comp-desglose";
      desglose.textContent = COMP_LISTAS.filter((l) => d.porLista[l.id])
        .map((l) => l.name + " " + d.porLista[l.id])
        .join(" · ");
      if (desglose.textContent) info.appendChild(desglose);
      // Los proyectos completados ese día, en su propia línea
      if (d.proyectos.length) {
        const pro = document.createElement("span");
        pro.className = "comp-proyectos";
        pro.textContent =
          "📁 " +
          compProyectosTexto(d.proyectos.length) +
          (d.proyectos.length === 1 ? " completado" : " completados");
        info.appendChild(pro);
      }
    }

    const num = document.createElement("span");
    num.className = "comp-num";
    num.textContent = d ? d.total : 0;
    li.append(info, num);

    // Las tareas exactas de ese día, en un modal (sin ninguna, no hay botón,
    // pero se guarda el hueco para que los números sigan alineados)
    const ver = document.createElement("button");
    ver.type = "button";
    ver.className = "comp-ver";
    ver.textContent = "Ver";
    if (d) {
      ver.setAttribute("aria-label", "Ver las completadas de " + compEtiquetaDia(iso));
      ver.addEventListener("click", () => openCompDia(iso));
    } else {
      ver.style.visibility = "hidden";
      ver.tabIndex = -1;
      ver.setAttribute("aria-hidden", "true");
    }
    li.appendChild(ver);
    return li;
  }

  function renderCompletados() {
    const view = document.getElementById("view-completados");
    const lista = document.getElementById("comp-dias");
    // Solo con la vista delante: renderList lo llama a cada cambio
    if (!view || !lista || view.hidden) return;
    renderCompDia(); // el modal, si está abierto, sigue a los datos
    const porDia = completadosPorDia();
    const dias = Object.keys(porDia).sort();
    const hoy = todayISO();
    const lunesHoy = lunesDe(hoy);
    const lunes = addDaysISO(lunesHoy, -7 * compSemana);
    const domingo = addDaysISO(lunes, 6);
    const hayAlguna = dias.length > 0;

    const empty = document.getElementById("comp-empty");
    if (empty) empty.hidden = hayAlguna;
    const pager = document.getElementById("comp-semana");
    if (pager) pager.hidden = !hayAlguna;

    // Paginador: ‹ semana anterior (si hay algo más antiguo) · › siguiente
    // (hasta la de ahora)
    const etiqueta = document.getElementById("comp-semana-label");
    if (etiqueta) etiqueta.textContent = "Semana " + compNumSemana(lunes);
    const rango = document.getElementById("comp-semana-rango");
    if (rango) rango.textContent = compRangoSemana(lunes);
    const prev = document.getElementById("comp-semana-prev");
    const next = document.getElementById("comp-semana-next");
    if (prev) prev.disabled = !hayAlguna || dias[0] >= lunes;
    if (next) next.disabled = compSemana === 0;

    // Resumen: las de la semana que se ve
    const enSemana = dias.filter((d) => d >= lunes && d <= domingo);
    const total = enSemana.reduce((s, d) => s + porDia[d].total, 0);
    const totalPro = enSemana.reduce((s, d) => s + porDia[d].proyectos.length, 0);
    const summary = document.getElementById("comp-summary");
    if (summary)
      summary.textContent = !hayAlguna
        ? ""
        : (total === 1 ? "1 completada" : total + " completadas") +
          (totalPro ? " y " + compProyectosTexto(totalPro) : "") +
          " esta semana";

    // Los siete días (sin los que aún no han llegado), del más reciente al
    // más antiguo; los que no tienen ninguna, con un 0 y apagados
    lista.innerHTML = "";
    if (!hayAlguna) return;
    for (let i = 6; i >= 0; i--) {
      const iso = addDaysISO(lunes, i);
      if (iso > hoy) continue;
      lista.appendChild(compDiaEl(iso, porDia[iso], hoy));
    }
  }

  {
    const prev = document.getElementById("comp-semana-prev");
    const next = document.getElementById("comp-semana-next");
    if (prev)
      prev.addEventListener("click", () => {
        compSemana++;
        renderCompletados();
      });
    if (next)
      next.addEventListener("click", () => {
        if (compSemana > 0) compSemana--;
        renderCompletados();
      });
  }

  /* ---------- "Tiempo libre": panel de widgets ----------
     Cada widget asoma a una lista: sus primeras pendientes (las mismas y en
     el mismo orden que la lista, `pendientesDeLista`), con las filas de
     siempre (`createTaskItem`), así que se completan, se destacan y se abren
     desde aquí. "Ver todas" lleva a la lista. Se añaden con "+ Añadir widget"
     (una lista puede tener varios) y se quitan con su ×. */
  const TL_LISTAS = [
    { id: "inbox", name: "📥 Inbox", label: "Inbox", ctx: () => ctxInbox },
    { id: "tareas", name: "Tareas", ctx: () => ctxTareas },
    { id: "digital", name: "Digital", ctx: () => ctxDigital },
    { id: "desarrollos", name: "Desarrollos", ctx: () => ctxDesarrollos },
    { id: "compras", name: "Compras", ctx: () => ctxCompras },
    { id: "recados", name: "Recados", ctx: () => ctxRecados },
    { id: "confer", name: "Con Fer", ctx: () => ctxConFer },
  ];
  const TL_POR_WIDGET = 5; // tareas que enseña cada widget
  let tlSecRenombrar = null; // sección recién creada: se abre para nombrarla
  let arrastrandoTl = false; // mientras se arrastra un widget no se repinta
  // Modo edición (botón "✏️ Editar" de la cabecera, como el de Hoy): solo en
  // él se añaden, quitan y reordenan widgets y se gestionan las secciones
  let tlEditMode = false;

  const tlListaDe = (id) => TL_LISTAS.find((l) => l.id === id) || null;

  // Los widgets que se pueden pintar (uno de una lista que ya no existe, no)
  function tlWidgetsVivos() {
    return tiempoLibreWidgets.filter((w) => tlListaDe(w.lista));
  }

  function renderTiempoLibre() {
    const view = document.getElementById("view-tiempolibre");
    const grid = document.getElementById("tl-widgets");
    // Solo con la vista delante: renderList lo llama a cada cambio, y al
    // entrar en ella se pinta entera (activateView)
    if (!view || !grid || view.hidden) return;
    if (arrastrandoTl) return; // se pinta al soltar
    // Con el nombre de una sección a medio escribir, no se repinta (se
    // perdería): se pinta al terminar
    if (grid.querySelector(".tl-sec-input")) return;
    const vivos = tlWidgetsVivos();
    renderTlAddMenu();
    pintarTlEditMode();
    document.getElementById("tl-empty").hidden =
      vivos.length > 0 || (tlEditMode && tiempoLibreSecciones.length > 0);
    grid.innerHTML = "";
    // Arriba, los que no están en ninguna sección (o en una que ya no existe)
    const ids = new Set(tiempoLibreSecciones.map((s) => s.id));
    grid.appendChild(
      tlSeccionEl(null, vivos.filter((w) => !w.seccion || !ids.has(w.seccion)))
    );
    tiempoLibreSecciones.forEach((s) => {
      const suyos = vivos.filter((w) => w.seccion === s.id);
      // Fuera de edición, una sección vacía no se enseña
      if (suyos.length || tlEditMode) grid.appendChild(tlSeccionEl(s, suyos));
    });
    if (tlSecRenombrar) {
      const id = tlSecRenombrar;
      tlSecRenombrar = null;
      empezarRenombrarTlSec(id);
    }
  }

  /* Secciones: agrupan widgets, como las de Hoy agrupan tareas. Se crean con
     "+ Nueva sección" (al final del panel), se renombran con ✎, se pliegan
     tocando su cabecera y se borran con 🗑 (sus widgets pasan a "sin
     sección", arriba del todo). Los widgets entran y salen arrastrándolos. */

  function tlSeccionEl(s, widgets) {
    const wrap = document.createElement("section");
    wrap.className = "tl-sec" + (s ? "" : " is-sin");
    wrap.dataset.sec = s ? s.id : "";

    // Cabecera: solo el título; en modo edición, además ✎ y 🗑
    if (s) {
      const head = document.createElement("header");
      head.className = "tl-sec-head";
      const titulo = document.createElement("h2");
      titulo.className = "tl-sec-title";
      titulo.textContent = s.name;
      head.appendChild(titulo);
      if (tlEditMode) {
        const renombrar = document.createElement("button");
        renombrar.type = "button";
        renombrar.className = "tl-sec-btn";
        renombrar.textContent = "✎";
        renombrar.title = "Renombrar sección";
        renombrar.setAttribute("aria-label", "Renombrar la sección " + s.name);
        renombrar.addEventListener("click", () => empezarRenombrarTlSec(s.id));
        // Asa para reordenar las secciones (ver el arrastre de `tl-widgets`)
        const asa = document.createElement("span");
        asa.className = "tl-widget-asa tl-sec-asa";
        asa.textContent = "⠿";
        asa.title = "Arrastrar para reordenar la sección";
        asa.setAttribute("aria-hidden", "true");
        head.prepend(asa);
        const borrar = document.createElement("button");
        borrar.type = "button";
        borrar.className = "tl-sec-btn is-borrar";
        borrar.textContent = "🗑";
        borrar.title = "Eliminar sección";
        borrar.setAttribute("aria-label", "Eliminar la sección " + s.name);
        borrar.addEventListener("click", () => borrarTlSec(s.id));
        head.append(renombrar, borrar);
      }
      wrap.appendChild(head);
    }

    const body = document.createElement("div");
    body.className = "tl-sec-body";
    widgets.forEach((w) => body.appendChild(tlWidgetEl(w)));
    if (s && tlEditMode) {
      const vacia = document.createElement("p");
      vacia.className = "tl-sec-vacia";
      vacia.textContent = "Arrastra aquí un widget por su asa ⠿";
      body.appendChild(vacia);
    }
    wrap.appendChild(body);
    return wrap;
  }

  /* Abrir una lista desde un widget (su nombre o "Ver todas") deja abajo, en
     el centro, un chip para volver a Tiempo libre. Dura TL_VOLVER_MS; se va
     antes si se toca o si se cambia a otra vista (`activateView`). */
  const TL_VOLVER_MS = 8000;

  function irDesdeTiempoLibre(vista) {
    goToView(vista);
    const chip = document.getElementById("tl-volver");
    if (!chip) return;
    tlVolverVista = vista;
    chip.hidden = false;
    centrarTlVolver();
    clearTimeout(tlVolverTimer);
    tlVolverTimer = setTimeout(ocultarTlVolver, TL_VOLVER_MS);
  }

  function ocultarTlVolver() {
    clearTimeout(tlVolverTimer);
    tlVolverTimer = null;
    tlVolverVista = null;
    const chip = document.getElementById("tl-volver");
    if (chip) chip.hidden = true;
  }

  // Centrado sobre el contenido de la pestaña (`.app-main`), no sobre la
  // ventana: en escritorio, el rail y la barra lateral quedan a la izquierda
  function centrarTlVolver() {
    const chip = document.getElementById("tl-volver");
    const main = document.querySelector(".app-main");
    if (!chip || chip.hidden || !main) return;
    const r = main.getBoundingClientRect();
    chip.style.left = r.left + r.width / 2 + "px";
  }

  {
    window.addEventListener("resize", centrarTlVolver);
    const chip = document.getElementById("tl-volver");
    if (chip)
      chip.addEventListener("click", () => {
        ocultarTlVolver();
        goToView("tiempolibre");
      });
  }

  // Modo edición: "✏️ Editar" / "✓ Listo", como el de Hoy. Se sale solo al
  // dejar la pestaña (`activateView`).
  function setTlEditMode(on) {
    tlEditMode = on;
    if (!on) abrirTlAddMenu(false);
    pintarTlEditMode();
    renderTiempoLibre();
  }

  function pintarTlEditMode() {
    const btn = document.getElementById("tl-edit-btn");
    if (btn) {
      btn.textContent = tlEditMode ? "✓ Listo" : "✏️ Editar";
      btn.classList.toggle("is-active", tlEditMode);
      btn.setAttribute("aria-pressed", tlEditMode ? "true" : "false");
    }
    const add = document.getElementById("tl-add");
    if (add) add.hidden = !tlEditMode;
    const addSec = document.getElementById("tl-add-section");
    if (addSec) addSec.hidden = !tlEditMode;
  }

  {
    const btn = document.getElementById("tl-edit-btn");
    if (btn) btn.addEventListener("click", () => setTlEditMode(!tlEditMode));
  }

  function addTlSeccion() {
    const id = newId();
    tiempoLibreSecciones = tiempoLibreSecciones.concat([
      { id, name: "Nueva sección" },
    ]);
    saveTlSecciones();
    tlSecRenombrar = id; // que se abra para escribir su nombre
    renderTiempoLibre();
  }

  // El nombre se escribe en la propia cabecera: Enter o salir del campo lo
  // guardan, Escape lo descarta, y vacío se queda el que tenía
  function empezarRenombrarTlSec(id) {
    const grid = document.getElementById("tl-widgets");
    const s = tiempoLibreSecciones.find((x) => x.id === id);
    const wrap =
      grid && [...grid.querySelectorAll(".tl-sec")].find((el) => el.dataset.sec === id);
    const titulo = wrap && wrap.querySelector(".tl-sec-title");
    if (!s || !titulo) return;
    const input = document.createElement("input");
    input.type = "text";
    input.className = "tl-sec-input";
    input.maxLength = 80;
    input.value = s.name;
    input.setAttribute("aria-label", "Nombre de la sección");
    let hecho = false;
    const terminar = (guardar) => {
      if (hecho) return;
      hecho = true;
      const nombre = input.value.trim();
      input.remove(); // así renderTiempoLibre ya puede pintar
      if (guardar && nombre && nombre !== s.name) {
        tiempoLibreSecciones = tiempoLibreSecciones.map((x) =>
          x.id === id ? { ...x, name: nombre } : x
        );
        saveTlSecciones();
      }
      renderTiempoLibre();
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        terminar(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        terminar(false);
      }
    });
    input.addEventListener("blur", () => terminar(true));
    input.addEventListener("click", (e) => e.stopPropagation());
    titulo.replaceWith(input);
    input.focus();
    input.select();
  }

  function borrarTlSec(id) {
    const s = tiempoLibreSecciones.find((x) => x.id === id);
    if (!s) return;
    const n = tlWidgetsVivos().filter((w) => w.seccion === id).length;
    if (
      n &&
      !confirm(
        '¿Eliminar la sección "' +
          s.name +
          '"? Sus ' +
          (n === 1 ? "widget pasa" : n + " widgets pasan") +
          " a estar fuera de las secciones."
      )
    )
      return;
    rememberDeleted(id);
    tiempoLibreSecciones = tiempoLibreSecciones.filter((x) => x.id !== id);
    if (tiempoLibreWidgets.some((w) => w.seccion === id)) {
      tiempoLibreWidgets = tiempoLibreWidgets.map((w) => {
        if (w.seccion !== id) return w;
        const nuevo = { ...w };
        delete nuevo.seccion;
        return nuevo;
      });
      saveTiempoLibre();
    }
    saveTlSecciones();
    renderTiempoLibre();
  }

  {
    const btn = document.getElementById("tl-add-section");
    if (btn) btn.addEventListener("click", addTlSeccion);
  }

  /* Filtros de un widget (su ⚙️): los mismos de la cabecera de su lista
     (solo el de proyecto: ni ordenar ni buscar), pero guardado en el propio
     widget (`filtro`), así que se queda puesto y se sincroniza. Solo los
     widgets de las cinco listas con filtro (no el Inbox). `filtro` es
     `{ proyecto: "sin"|"con"|"proyectos", proyectos: [ids] }`; con "Todo",
     el widget no lleva `filtro`. */
  const tlTieneAjustes = (ctx) => !!ctx.proyectosElegidos;

  // El filtro de un widget, completo y saneado: los proyectos que ya no
  // existen se caen y, sin ninguno, vuelve a "Todo"
  function tlFiltroDe(w) {
    const f = (w && w.filtro) || {};
    let proyecto = ["sin", "con", "proyectos"].includes(f.proyecto) ? f.proyecto : "all";
    const lista = Array.isArray(f.proyectos)
      ? f.proyectos
      : f.proyectos && typeof f.proyectos === "object"
      ? Object.values(f.proyectos)
      : [];
    const ids = lista.filter((id) => proyectos.some((p) => p.id === id));
    if (proyecto === "proyectos" && !ids.length) proyecto = "all";
    return { proyecto, proyectos: proyecto === "proyectos" ? ids : [] };
  }

  const tlFiltroActivo = (f) => f.proyecto !== "all";

  // Las pendientes de la lista, con el filtro del widget aplicado (como hace
  // `renderList` con el de la cabecera)
  function tlFiltrar(pendientes, f) {
    let arr = pendientes;
    if (f.proyecto !== "all") {
      const ids = new Set(f.proyectos);
      arr = arr.filter((t) => {
        const p = taskProjectOf(t);
        if (f.proyecto === "proyectos") return !!p && ids.has(p.id);
        return (f.proyecto === "con") === !!p;
      });
    }
    return arr;
  }

  // El byline del widget: los filtros puestos, en una línea de solo lectura
  function tlFiltroTexto(f) {
    const partes = [];
    if (f.proyecto === "sin") partes.push("Sin proyecto");
    else if (f.proyecto === "con") partes.push("Con proyecto");
    else if (f.proyecto === "proyectos") {
      const nombres = proyectos
        .filter((p) => f.proyectos.includes(p.id))
        .map((p) => p.text || "Sin nombre")
        .sort((a, b) => a.localeCompare(b, "es"));
      partes.push((nombres.length === 1 ? "Proyecto: " : "Proyectos: ") + nombres.join(", "));
    }
    return partes.join(" · ");
  }

  // "Ver todas" de un widget con filtro abre la lista con ese mismo filtro
  // puesto en su cabecera (en memoria, como si se hubiera elegido allí), y
  // sin búsqueda ni orden, para que salgan las mismas que en el widget
  function tlFiltroALista(ctx, f) {
    ctx.proyectosElegidos.clear();
    quitarFiltroObjetivo(ctx);
    f.proyectos.forEach((id) => ctx.proyectosElegidos.add(id));
    // En la lista, en el selector Proyecto: los proyectos del widget son
    // "contiene"; Sin / Con, "está vacío" / "no está vacío". Con filtro,
    // la barra se enseña para que se vea.
    ctx.proyectoModo = f.proyecto === "sin" || f.proyecto === "con" ? f.proyecto : "incluye";
    syncFiltroProyecto(ctx);
    if (f.proyecto !== "all") mostrarBarraFiltro(ctx, true);
    ctx.orden = "def";
    cerrarBuscador(ctx);
    renderList(ctx);
  }

  /* Modal de ajustes de un widget: se edita un borrador y solo "Guardar" lo
     pasa al widget. Proyecto: Todo / Sin / Con (pastillas) o proyectos
     concretos (casillas, varios a la vez), como el menú de la lista. */
  const tlAjustesOverlay = document.getElementById("tl-ajustes-overlay");
  const tlAjustesForm = document.getElementById("tl-ajustes-form");
  const tlAjustesTitle = document.getElementById("tl-ajustes-title");
  const tlAjustesProyecto = document.getElementById("tl-ajustes-proyecto");
  const tlAjustesProyectos = document.getElementById("tl-ajustes-proyectos");
  let tlAjustesId = null;
  let tlAjustesDraft = null; // { proyecto, proyectos: Set }

  const TL_AJUSTES_PROYECTO = [
    { id: "all", name: "Todo" },
    { id: "sin", name: "Sin proyecto" },
    { id: "con", name: "Con proyecto" },
  ];

  function pastillas(cont, opciones, actual, attr) {
    cont.innerHTML = "";
    opciones.forEach((op) => {
      const on = op.id === actual;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "task-tab" + (on ? " is-active" : "");
      b.dataset[attr] = op.id;
      b.textContent = op.name;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", on ? "true" : "false");
      cont.appendChild(b);
    });
  }

  function renderTlAjustes() {
    const w = tiempoLibreWidgets.find((x) => x.id === tlAjustesId);
    const lista = w && tlListaDe(w.lista);
    if (!lista) return;
    const d = tlAjustesDraft;
    pastillas(tlAjustesProyecto, TL_AJUSTES_PROYECTO, d.proyecto === "proyectos" ? null : d.proyecto, "proyecto");
    // Los proyectos con alguna pendiente en la lista, más los elegidos
    const ids = new Set(d.proyectos);
    pendientesDeLista(lista.ctx()).forEach((t) => {
      const p = taskProjectOf(t);
      if (p) ids.add(p.id);
    });
    const lp = proyectos
      .filter((p) => ids.has(p.id))
      .sort((a, b) => (a.text || "").localeCompare(b.text || "", "es"));
    const scroll = tlAjustesProyectos.scrollTop;
    tlAjustesProyectos.innerHTML = "";
    tlAjustesProyectos.hidden = !lp.length;
    if (lp.length) {
      const titulo = document.createElement("div");
      titulo.className = "filtro-titulo";
      titulo.textContent = "Proyectos concretos";
      tlAjustesProyectos.appendChild(titulo);
    }
    lp.forEach((p) => {
      const op = document.createElement("button");
      op.type = "button";
      op.className = "filtro-opcion";
      op.dataset.p = p.id;
      op.setAttribute("role", "checkbox");
      op.setAttribute("aria-checked", d.proyectos.has(p.id) ? "true" : "false");
      const punto = document.createElement("span");
      punto.className = "filtro-punto";
      const col = proyectoCatColores(p.category);
      if (col) punto.style.background = col.text;
      else punto.classList.add("is-vacio");
      const texto = document.createElement("span");
      texto.className = "filtro-texto";
      texto.textContent = p.text || "Sin nombre";
      op.title = texto.textContent;
      op.append(punto, texto);
      tlAjustesProyectos.appendChild(op);
    });
    tlAjustesProyectos.scrollTop = scroll;
  }

  function openTlAjustes(id) {
    const w = tiempoLibreWidgets.find((x) => x.id === id);
    const lista = w && tlListaDe(w.lista);
    if (!lista) return;
    const f = tlFiltroDe(w);
    tlAjustesId = id;
    tlAjustesDraft = { proyecto: f.proyecto, proyectos: new Set(f.proyectos) };
    tlAjustesTitle.textContent = "Ajustes del widget · " + (lista.label || lista.name);
    renderTlAjustes();
    tlAjustesOverlay.hidden = false;
  }

  function closeTlAjustes() {
    if (tlAjustesOverlay.hidden) return;
    tlAjustesOverlay.hidden = true;
    tlAjustesId = null;
    tlAjustesDraft = null;
  }

  tlAjustesProyecto.addEventListener("click", (e) => {
    const b = e.target.closest("[data-proyecto]");
    if (!b) return;
    tlAjustesDraft.proyecto = b.dataset.proyecto;
    tlAjustesDraft.proyectos.clear();
    renderTlAjustes();
  });
  tlAjustesProyectos.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (!b) return;
    const d = tlAjustesDraft;
    if (d.proyectos.has(b.dataset.p)) d.proyectos.delete(b.dataset.p);
    else d.proyectos.add(b.dataset.p);
    d.proyecto = d.proyectos.size ? "proyectos" : "all";
    renderTlAjustes();
  });
  document.getElementById("tl-ajustes-limpiar").addEventListener("click", () => {
    tlAjustesDraft = { proyecto: "all", proyectos: new Set() };
    renderTlAjustes();
  });
  document.getElementById("tl-ajustes-cancel").addEventListener("click", closeTlAjustes);
  tlAjustesOverlay.addEventListener("click", (e) => {
    if (e.target === tlAjustesOverlay) closeTlAjustes();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !tlAjustesOverlay.hidden) closeTlAjustes();
  });
  tlAjustesForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = tlAjustesId;
    const d = tlAjustesDraft;
    if (!id || !d) return;
    const filtro = {};
    if (d.proyecto === "proyectos" && d.proyectos.size) {
      filtro.proyecto = "proyectos";
      filtro.proyectos = [...d.proyectos];
    } else if (d.proyecto === "sin" || d.proyecto === "con") filtro.proyecto = d.proyecto;
    tiempoLibreWidgets = tiempoLibreWidgets.map((w) => {
      if (w.id !== id) return w;
      const nuevo = { ...w };
      if (Object.keys(filtro).length) nuevo.filtro = filtro;
      else delete nuevo.filtro;
      return nuevo;
    });
    closeTlAjustes();
    saveTiempoLibre();
    renderTiempoLibre();
  });

  function tlWidgetEl(w) {
    const lista = tlListaDe(w.lista);
    const ctx = lista.ctx();
    const conAjustes = tlTieneAjustes(ctx);
    const filtro = conAjustes ? tlFiltroDe(w) : null;
    const filtrado = !!filtro && tlFiltroActivo(filtro);
    const pendientes = filtrado
      ? tlFiltrar(pendientesDeLista(ctx), filtro)
      : pendientesDeLista(ctx);
    const originOf = (t) => (ctx.originOf ? ctx.originOf(t) : null);

    const card = document.createElement("section");
    card.className = "tl-widget";
    if (w.plegado) card.classList.add("is-plegado");
    card.dataset.id = w.id;

    const head = document.createElement("header");
    head.className = "tl-widget-head";
    // Asa para reordenar (ver el arrastre de `tl-widgets`)
    const asa = document.createElement("span");
    asa.className = "tl-widget-asa";
    asa.textContent = "⠿";
    asa.title = "Arrastrar para reordenar";
    asa.setAttribute("aria-hidden", "true");
    // Plegar / desplegar: el triángulo y el hueco libre de la cabecera
    const flecha = document.createElement("button");
    flecha.type = "button";
    flecha.className = "tl-widget-plegar";
    flecha.textContent = "▼";
    flecha.title = w.plegado ? "Desplegar" : "Plegar";
    flecha.setAttribute("aria-expanded", w.plegado ? "false" : "true");
    flecha.setAttribute("aria-label", (w.plegado ? "Desplegar " : "Plegar ") + lista.name);
    flecha.addEventListener("click", () => toggleTlWidgetPlegado(w.id));
    head.addEventListener("click", (e) => {
      if (e.target === head) toggleTlWidgetPlegado(w.id);
    });
    const titulo = document.createElement("button");
    titulo.type = "button";
    titulo.className = "tl-widget-title";
    titulo.textContent = lista.name;
    titulo.title = "Ir a " + (lista.label || lista.name);
    // Como "Ver todas": con filtro, la lista se abre con ese filtro puesto
    titulo.addEventListener("click", () => {
      if (filtrado) tlFiltroALista(ctx, filtro);
      irDesdeTiempoLibre(lista.id);
    });
    const n = document.createElement("span");
    n.className = "tl-widget-count";
    n.textContent = pendientes.length;
    n.title = pendientes.length === 1 ? "1 pendiente" : pendientes.length + " pendientes";
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "tl-widget-quitar";
    quitar.textContent = "×";
    quitar.title = "Quitar widget";
    quitar.setAttribute("aria-label", "Quitar el widget " + lista.name);
    quitar.addEventListener("click", () => quitarTlWidget(w.id));
    // ⚙️ Ajustes (los filtros del widget), solo en modo edición
    const ajustes = document.createElement("button");
    ajustes.type = "button";
    ajustes.className = "tl-widget-ajustes";
    ajustes.textContent = "⚙️";
    ajustes.title = "Ajustes del widget";
    ajustes.setAttribute("aria-label", "Ajustes del widget " + lista.name);
    ajustes.addEventListener("click", () => openTlAjustes(w.id));
    // El asa y la × solo en modo edición
    // El número de pendientes, solo fuera de edición
    if (tlEditMode) head.append(asa, flecha, titulo);
    else head.append(flecha, titulo, n);
    if (conAjustes && tlEditMode) head.appendChild(ajustes);
    if (tlEditMode) head.appendChild(quitar);
    card.appendChild(head);

    // Byline: los filtros puestos, solo para leer (se ve también plegado)
    if (filtrado) {
      const byline = document.createElement("p");
      byline.className = "tl-widget-filtro";
      byline.textContent = tlFiltroTexto(filtro);
      byline.title = byline.textContent;
      card.appendChild(byline);
    }

    const ul = document.createElement("ul");
    ul.className = "task-list tl-widget-list";
    pendientes
      .slice(0, TL_POR_WIDGET)
      .forEach((t) => ul.appendChild(createTaskItem(t, originOf(t), ctx.itemOpts)));

    card.appendChild(ul);

    if (!pendientes.length) {
      const vacio = document.createElement("p");
      vacio.className = "tl-widget-vacio";
      vacio.textContent = filtrado ? "Nada pendiente con estos filtros" : "Nada pendiente 🎉";
      card.appendChild(vacio);
    }

    const ver = document.createElement("button");
    ver.type = "button";
    ver.className = "tl-ver-todas";
    ver.textContent = "Ver todas (" + pendientes.length + ") →";
    ver.addEventListener("click", () => {
      if (filtrado) tlFiltroALista(ctx, filtro);
      irDesdeTiempoLibre(lista.id);
    });
    card.appendChild(ver);
    return card;
  }

  function addTlWidget(listaId) {
    if (!tlListaDe(listaId)) return;
    tiempoLibreWidgets = tiempoLibreWidgets.concat([
      { id: newId(), lista: listaId },
    ]);
    saveTiempoLibre();
    renderTiempoLibre();
  }

  // Plegado: se guarda en el propio widget (`plegado: true`), así que viaja
  // con los demás datos del panel
  function toggleTlWidgetPlegado(id) {
    tiempoLibreWidgets = tiempoLibreWidgets.map((w) => {
      if (w.id !== id) return w;
      const nuevo = { ...w };
      if (w.plegado) delete nuevo.plegado;
      else nuevo.plegado = true;
      return nuevo;
    });
    saveTiempoLibre();
    renderTiempoLibre();
  }

  /* Reordenar y cambiar de sección: se agarra el widget por su asa (⠿). La
     sección de destino es la primera cuyo final quede por debajo del puntero
     (o la última); dentro de ella, el widget va delante del primero cuyo
     centro quede por debajo. Al soltar se guardan el orden y las
     secciones. Mientras tanto no se repinta. Solo en modo edición, que es
     cuando el widget lleva su asa.
     Las secciones se reordenan igual, por el asa ⠿ de su cabecera: cada
     una conserva su contenido mientras tanto (como en Hoy), y la arrastrada
     va delante de la primera cuyo centro quede por debajo del puntero. La
     de "sin sección" se queda siempre arriba. */
  {
    const grid = document.getElementById("tl-widgets");
    let card = null;
    let secArr = null; // sección que se está arrastrando
    let movido = false;

    function soltarSeccion() {
      secArr.classList.remove("is-arrastrando");
      grid.classList.remove("is-ordenando-secs");
      secArr = null;
      arrastrandoTl = false;
      if (movido) {
        const orden = [...grid.querySelectorAll(".tl-sec:not(.is-sin)")].map(
          (el) => el.dataset.sec
        );
        const pos = (x) => {
          const i = orden.indexOf(x.id);
          return i === -1 ? Infinity : i; // las no pintadas (vacías), al final
        };
        tiempoLibreSecciones = tiempoLibreSecciones
          .map((x, i) => ({ x, i }))
          .sort((a, b) => pos(a.x) - pos(b.x) || a.i - b.i)
          .map(({ x }) => x);
        saveTlSecciones();
      }
      renderTiempoLibre();
    }

    function soltarTl() {
      if (secArr) return soltarSeccion();
      if (!card) return;
      card.classList.remove("is-arrastrando");
      grid.classList.remove("is-ordenando");
      card = null;
      arrastrandoTl = false;
      if (!movido) return;
      // El orden y la sección de cada uno, tal como han quedado en pantalla
      const orden = [];
      const seccionDe = new Map();
      grid.querySelectorAll(".tl-sec").forEach((sec) => {
        sec.querySelectorAll(".tl-sec-body > .tl-widget").forEach((el) => {
          orden.push(el.dataset.id);
          seccionDe.set(el.dataset.id, sec.dataset.sec);
        });
      });
      const pos = (w) => {
        const i = orden.indexOf(w.id);
        return i === -1 ? Infinity : i; // los no pintados, al final
      };
      tiempoLibreWidgets = tiempoLibreWidgets
        .map((w, i) => ({ w, i }))
        .sort((a, b) => pos(a.w) - pos(b.w) || a.i - b.i)
        .map(({ w }) => {
          if (!seccionDe.has(w.id)) return w;
          const sec = seccionDe.get(w.id);
          if ((w.seccion || "") === sec) return w;
          const nuevo = { ...w };
          if (sec) nuevo.seccion = sec;
          else delete nuevo.seccion;
          return nuevo;
        });
      saveTiempoLibre();
      renderTiempoLibre();
    }

    if (grid) {
      grid.addEventListener("pointerdown", (e) => {
        if (e.button && e.button !== 0) return;
        if (!tlEditMode) return;
        const asaSec = e.target.closest(".tl-sec-asa");
        if (asaSec) {
          secArr = asaSec.closest(".tl-sec");
          if (!secArr) return;
          e.preventDefault();
          movido = false;
          arrastrandoTl = true;
          secArr.classList.add("is-arrastrando");
          grid.classList.add("is-ordenando-secs");
          try {
            asaSec.setPointerCapture(e.pointerId);
          } catch (err) {
            /* no es crítico */
          }
          return;
        }
        const asa = e.target.closest(".tl-widget-asa");
        if (!asa) return;
        card = asa.closest(".tl-widget");
        if (!card) return;
        e.preventDefault();
        movido = false;
        arrastrandoTl = true;
        card.classList.add("is-arrastrando");
        grid.classList.add("is-ordenando");
        try {
          asa.setPointerCapture(e.pointerId);
        } catch (err) {
          /* no es crítico */
        }
      });

      grid.addEventListener("pointermove", (e) => {
        if (secArr) {
          e.preventDefault();
          const otra = [...grid.querySelectorAll(".tl-sec:not(.is-sin)")].find(
            (el) => {
              if (el === secArr) return false;
              const r = el.getBoundingClientRect();
              return e.clientY < r.top + r.height / 2;
            }
          );
          if (otra) {
            if (secArr.nextElementSibling !== otra) {
              grid.insertBefore(secArr, otra);
              movido = true;
            }
          } else if (grid.lastElementChild !== secArr) {
            grid.appendChild(secArr);
            movido = true;
          }
          return;
        }
        if (!card) return;
        e.preventDefault();
        const secs = [...grid.querySelectorAll(".tl-sec")];
        if (!secs.length) return;
        const sec =
          secs.find((el) => e.clientY < el.getBoundingClientRect().bottom) ||
          secs[secs.length - 1];
        const body = sec.querySelector(".tl-sec-body");
        const otra = [...body.querySelectorAll(":scope > .tl-widget")].find(
          (el) => {
            if (el === card) return false;
            const r = el.getBoundingClientRect();
            return e.clientY < r.top + r.height / 2;
          }
        );
        if (otra) {
          if (card.nextElementSibling !== otra) {
            body.insertBefore(card, otra);
            movido = true;
          }
        } else {
          const cards = body.querySelectorAll(":scope > .tl-widget");
          if (cards[cards.length - 1] !== card) {
            // Al final de los widgets (el aviso de vacía va detrás)
            body.insertBefore(card, body.querySelector(".tl-sec-vacia"));
            movido = true;
          }
        }
      });

      grid.addEventListener("pointerup", soltarTl);
      grid.addEventListener("pointercancel", soltarTl);
    }
  }

  function quitarTlWidget(id) {
    rememberDeleted(id); // que no vuelva si la nube aún no se enteró
    tiempoLibreWidgets = tiempoLibreWidgets.filter((w) => w.id !== id);
    saveTiempoLibre();
    renderTiempoLibre();
  }

  // "+ Añadir widget": un menú con las listas que aún no tienen el suyo
  // Ofrece siempre todas las listas: una puede tener varios widgets
  function renderTlAddMenu() {
    const btn = document.getElementById("tl-add-btn");
    const menu = document.getElementById("tl-add-menu");
    if (!btn || !menu) return;
    menu.innerHTML = "";
    TL_LISTAS.forEach((l) => {
      const op = document.createElement("button");
      op.type = "button";
      op.className = "filtro-opcion";
      op.setAttribute("role", "menuitem");
      op.textContent = l.name;
      op.addEventListener("click", () => {
        abrirTlAddMenu(false);
        addTlWidget(l.id);
      });
      menu.appendChild(op);
    });
  }

  function abrirTlAddMenu(abrir) {
    const btn = document.getElementById("tl-add-btn");
    const menu = document.getElementById("tl-add-menu");
    if (!btn || !menu) return;
    menu.hidden = !abrir;
    btn.setAttribute("aria-expanded", abrir ? "true" : "false");
  }

  {
    const btn = document.getElementById("tl-add-btn");
    if (btn)
      btn.addEventListener("click", () => {
        const menu = document.getElementById("tl-add-menu");
        abrirTlAddMenu(menu.hidden);
      });
    // Un toque fuera o Escape lo cierran
    document.addEventListener("pointerdown", (e) => {
      const wrap = document.getElementById("tl-add");
      if (wrap && !wrap.contains(e.target)) abrirTlAddMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") abrirTlAddMenu(false);
    });
  }

  /* ---------- Eventos ---------- */
  // Tabs de filtro: "Destacadas" por procedencia; Tareas / Compras / Recados
  // por proyecto (botón con menú: elegir una opción cierra el menú)
  [
    ctxTareas,
    ctxDigital,
    ctxDesarrollos,
    ctxCompras,
    ctxRecados,
    ctxConFer,
    ctxInbox, // solo el buscador
  ].forEach((ctx) => {
    if (!ctx.tabsEl && !ctx.buscarBtn) return;
    // Destacadas: sus pestañas (las cinco listas usan los selectores, que
    // se conectan abajo con `conectarSelectorFiltro`)
    if (ctx.tabsEl && !ctx.selProyecto)
      ctx.tabsEl.addEventListener("click", (e) => {
        const tab = e.target.closest("[data-tab]");
        if (!tab) return;
        ctx.tabFilter = tab.dataset.tab;
        renderList(ctx);
      });
    // La × de una chip quita ese filtro (búsqueda u orden); "Limpiar todo"
    // quita además Proyecto y Objetivo
    if (ctx.chipsEl)
      ctx.chipsEl.addEventListener("click", (e) => {
        const b = e.target.closest("[data-quitar]");
        if (!b) return;
        const v = b.dataset.quitar;
        if (v === "buscar" || v === "all") cerrarBuscador(ctx);
        if (v === "orden" || v === "all") ctx.orden = "def";
        if (v === "all") {
          quitarFiltroProyecto(ctx);
          quitarFiltroObjetivo(ctx);
        }
        renderList(ctx);
      });
    // Ordenar: el botón abre su menú; elegir una opción la aplica y lo cierra
    if (ctx.ordenBtn) {
      ctx.ordenBtn.addEventListener("click", () =>
        abrirOrden(ctx, ctx.ordenMenu.hidden)
      );
      ctx.ordenMenu.addEventListener("click", (e) => {
        const op = e.target.closest("[data-orden]");
        if (!op) return;
        ctx.orden = op.dataset.orden;
        abrirOrden(ctx, false);
        renderList(ctx);
      });
    }
    // Buscador: la lupa abre el campo (y lo enfoca) o, abierto, lo cierra y
    // borra la búsqueda. Escape en el campo, lo mismo.
    if (ctx.buscarBtn) {
      ctx.buscarBtn.addEventListener("click", () => {
        if (ctx.buscarWrap.hidden) {
          ctx.buscarWrap.hidden = false;
          ctx.buscarBtn.setAttribute("aria-expanded", "true");
          ctx.buscarInput.focus();
        } else {
          cerrarBuscador(ctx);
          renderList(ctx);
        }
      });
      ctx.buscarInput.addEventListener("input", () => {
        ctx.busqueda = ctx.buscarInput.value;
        renderList(ctx);
      });
      ctx.buscarInput.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        e.stopPropagation();
        cerrarBuscador(ctx);
        renderList(ctx);
      });
    }
    if (!ctx.filtroBtn || !ctx.selProyecto) return;
    // El embudo enseña u oculta la barra con los dos selectores
    ctx.filtroBtn.setAttribute("aria-expanded", "false");
    ctx.filtroBtn.addEventListener("click", () =>
      mostrarBarraFiltro(ctx, ctx.barraEl.hidden)
    );
    const repintar = () => {
      syncFiltroProyecto(ctx);
      renderList(ctx);
    };
    conectarSelectorFiltro(ctx.selProyecto, {
      setModo: (m) => (ctx.proyectoModo = m),
      elegidos: ctx.proyectosElegidos,
      quitar: () => quitarFiltroProyecto(ctx),
      repintar,
    });
    conectarSelectorFiltro(ctx.selObjetivo, {
      setModo: (m) => (ctx.objetivoModo = m),
      elegidos: ctx.objetivosElegidos,
      quitar: () => quitarFiltroObjetivo(ctx),
      repintar,
    });
  });

  // Enseña u oculta la barra de filtros de una lista (al ocultarla se
  // cierran sus desplegables; los filtros puestos siguen puestos)
  function mostrarBarraFiltro(ctx, mostrar) {
    ctx.barraEl.hidden = !mostrar;
    ctx.filtroBtn.setAttribute("aria-expanded", mostrar ? "true" : "false");
    if (!mostrar) {
      abrirSelectorFiltro(ctx.selProyecto, false);
      abrirSelectorFiltro(ctx.selObjetivo, false);
    }
  }

  // Abre o cierra el desplegable de un selector (y su menú de operador).
  // Abierto, solo uno a la vez en toda la app; al abrir se vacía su
  // buscador y se enfoca.
  let selectorFiltroAbierto = null;
  function abrirSelectorFiltro(sel, abrir) {
    if (abrir && selectorFiltroAbierto && selectorFiltroAbierto !== sel)
      abrirSelectorFiltro(selectorFiltroAbierto, false);
    sel.pop.hidden = !abrir;
    sel.pill.setAttribute("aria-expanded", abrir ? "true" : "false");
    sel.pill.classList.toggle("is-abierto", abrir);
    abrirOpFiltro(sel, false);
    if (abrir) {
      selectorFiltroAbierto = sel;
      sel.query = "";
      sel.buscar.value = "";
    } else if (selectorFiltroAbierto === sel) selectorFiltroAbierto = null;
  }

  function abrirOpFiltro(sel, abrir) {
    sel.opMenu.hidden = !abrir;
    sel.opBtn.setAttribute("aria-expanded", abrir ? "true" : "false");
  }

  // Los eventos de un selector: la pastilla abre su desplegable; el
  // operador, su menú (elegir uno lo cierra); "Quitar" vuelve a "contiene"
  // sin nada; el buscador filtra la lista y cada opción se marca o desmarca
  // (varias a la vez). Nada de esto cierra el desplegable.
  // `f`: `setModo(m)`, `elegidos` (Set), `quitar()` y
  // `repintar()` (aplica el filtro y vuelve a pintar). Lo usan las cinco
  // listas y la pestaña Tareas de un objetivo.
  function conectarSelectorFiltro(sel, f) {
    sel.pill.addEventListener("click", () => {
      const abrir = sel.pop.hidden;
      abrirSelectorFiltro(sel, abrir);
      if (abrir) {
        f.repintar();
        if (!sel.buscar.hidden) sel.buscar.focus();
      }
    });
    sel.opBtn.addEventListener("click", () => abrirOpFiltro(sel, sel.opMenu.hidden));
    sel.opMenu.addEventListener("click", (e) => {
      const b = e.target.closest("[data-op]");
      if (!b) return;
      f.setModo(b.dataset.op);
      abrirOpFiltro(sel, false);
      f.repintar();
      if (!sel.buscar.hidden) sel.buscar.focus();
    });
    sel.quitar.addEventListener("click", () => {
      f.quitar();
      f.repintar();
    });
    sel.buscar.addEventListener("input", () => {
      sel.query = sel.buscar.value;
      f.repintar();
    });
    sel.lista.addEventListener("click", (e) => {
      const op = e.target.closest("[data-id]");
      if (!op) return;
      const id = op.dataset.id;
      if (f.elegidos.has(id)) f.elegidos.delete(id);
      else f.elegidos.add(id);
      f.repintar();
    });
  }


  // Borra la búsqueda de una lista y esconde su campo (no repinta)
  function cerrarBuscador(ctx) {
    if (!ctx.buscarWrap) return;
    ctx.busqueda = "";
    ctx.buscarInput.value = "";
    ctx.buscarWrap.hidden = true;
    ctx.buscarBtn.setAttribute("aria-expanded", "false");
  }

  function abrirOrden(ctx, abrir) {
    ctx.ordenMenu.hidden = !abrir;
    ctx.ordenBtn.setAttribute("aria-expanded", abrir ? "true" : "false");
  }

  // Un toque fuera o Escape cierran el menú de Ordenar y el desplegable
  // abierto de un selector de filtro (Escape, primero su menú de operador)
  function cerrarFiltros(e) {
    if (e.type === "keydown" && e.key !== "Escape") return;
    [
      ctxTareas,
      ctxDigital,
      ctxDesarrollos,
      ctxCompras,
      ctxRecados,
      ctxConFer,
    ].forEach((ctx) => {
      if (
        ctx.ordenMenu &&
        !ctx.ordenMenu.hidden &&
        !(e.type === "pointerdown" && ctx.ordenMenu.parentNode.contains(e.target))
      )
        abrirOrden(ctx, false);
    });
    const sel = selectorFiltroAbierto;
    if (!sel) return;
    if (e.type === "pointerdown") {
      if (!sel.wrap.contains(e.target)) abrirSelectorFiltro(sel, false);
      else if (!sel.opMenu.hidden && !sel.opMenu.parentNode.contains(e.target))
        abrirOpFiltro(sel, false);
      return;
    }
    if (!sel.opMenu.hidden) abrirOpFiltro(sel, false);
    else {
      abrirSelectorFiltro(sel, false);
      sel.pill.focus();
    }
  }
  document.addEventListener("pointerdown", cerrarFiltros);
  document.addEventListener("keydown", cerrarFiltros);

  // Las cinco listas no tienen formulario: sus tareas se crean desde el ＋.
  // Digital y Desarrollos: completadas y "Borrar completadas"
  [
    [ctxDigital, digitalClearDone],
    [ctxDesarrollos, desarrollosClearDone],
    [ctxConFer, conferClearDone],
  ].forEach(([ctx, clearEl]) => {
    ctx.toggleBtn.addEventListener("click", () => {
      ctx.doneVisible = !ctx.doneVisible;
      renderList(ctx);
    });
    clearEl.addEventListener("click", () => clearDoneIn(ctx));
  });

  inboxForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addTaskTo(ctxInbox, inboxInput.value);
    inboxInput.value = "";
    inboxInput.focus();
  });
  inboxToggleDone.addEventListener("click", () => {
    ctxInbox.doneVisible = !ctxInbox.doneVisible;
    renderList(ctxInbox);
  });
  inboxClearDone.addEventListener("click", () => clearDoneIn(ctxInbox));

  toggleDoneBtn.addEventListener("click", () => {
    ctxTareas.doneVisible = !ctxTareas.doneVisible;
    renderList(ctxTareas);
  });
  recadosToggleDone.addEventListener("click", () => {
    ctxRecados.doneVisible = !ctxRecados.doneVisible;
    renderList(ctxRecados);
  });
  comprasToggleDone.addEventListener("click", () => {
    ctxCompras.doneVisible = !ctxCompras.doneVisible;
    renderList(ctxCompras);
  });
  repeticionesToggleDone.addEventListener("click", () => {
    ctxRepeticiones.doneVisible = !ctxRepeticiones.doneVisible;
    renderList(ctxRepeticiones);
  });
  // "En espera" nunca tiene completadas (al completarse dejan de esperar), pero
  // el bloque existe y se comporta como el de las demás listas.
  esperaToggleDone.addEventListener("click", () => {
    ctxEspera.doneVisible = !ctxEspera.doneVisible;
    renderList(ctxEspera);
  });
  esperaClearDone.addEventListener("click", () => clearDoneIn(ctxEspera));

  clearDoneBtn.addEventListener("click", () => clearDoneIn(ctxTareas));
  recadosClearDone.addEventListener("click", () => clearDoneIn(ctxRecados));
  comprasClearDone.addEventListener("click", () => clearDoneIn(ctxCompras));
  repeticionesClearDone.addEventListener("click", () =>
    clearDoneIn(ctxRepeticiones)
  );

  /* ---------- Sección Rutinas: Rutinas y Planificadas ----------
     Dos pestañas: en escritorio, en su barra lateral (`rutinas-nav`, que va
     sola por `.app-nav-item`); en móvil, en la fila que lleva cada vista
     arriba, con la suya ya marcada en el HTML. */
  // Pestañas de móvil de la sección Objetivos
  document.querySelectorAll("[data-objetivos-view]").forEach((b) =>
    b.addEventListener("click", () => goToView(b.dataset.objetivosView))
  );
  document.querySelectorAll("[data-rutinas-view]").forEach((b) =>
    b.addEventListener("click", () => goToView(b.dataset.rutinasView))
  );

  /* ---------- Reordenar con drag & drop (ratón y táctil) ---------- */
  const LONG_PRESS_MS = 300; // mantener pulsado para empezar a arrastrar
  const MOVE_CANCEL_PX = 8; // si se mueve antes de tiempo, es scroll/tap
  let reorderDragging = false; // hay un arrastre activo (bloquea scroll táctil)

  // Habilita el reordenado por arrastre en una lista. Reutilizable:
  //  container → el <ul>
  //  itemClass → clase de cada elemento (debe tener dataset.id)
  //  getItems  → devuelve el array real a reordenar
  //  saveFn    → persiste tras reordenar
  // handleClass (opcional): si se pasa, el arrastre solo empieza desde ese "asa".
  // onCommit (opcional): recibe los ids en el orden del DOM y se encarga de
  // persistir. Para listas mixtas, que no salen de un único array (getItems y
  // saveFn se ignoran en ese caso).
  function enableReorder(
    container,
    itemClass,
    getItems,
    saveFn,
    handleClass,
    onCommit
  ) {
    let pressTimer = null;
    let dragEl = null;
    let dragging = false;
    let moved = false; // el arrastre ha cambiado el orden (si no, no se guarda)
    let startX = 0;
    let startY = 0;

    function cancelPress() {
      clearTimeout(pressTimer);
      pressTimer = null;
    }

    function getDragAfterElement(y) {
      const items = [
        ...container.querySelectorAll("." + itemClass + ":not(.dragging)"),
      ];
      let closest = { offset: Number.NEGATIVE_INFINITY, element: null };
      items.forEach((child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
          closest = { offset: offset, element: child };
        }
      });
      return closest.element;
    }

    function startDrag(pointerId) {
      if (!dragEl) return;
      dragging = true;
      moved = false;
      reorderDragging = true;
      dragEl.classList.add("dragging");
      try {
        if (pointerId != null) dragEl.setPointerCapture(pointerId);
      } catch (e) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
    }

    function commitOrder() {
      const allIds = [...container.querySelectorAll("." + itemClass)].map(
        (li) => li.dataset.id
      );
      if (onCommit) {
        onCommit(allIds);
        return;
      }
      // Reordena el array real según el orden del DOM (solo elementos visibles),
      // dejando en su sitio los que no estén en el DOM (por filtro).
      const items = getItems();
      const byId = {};
      items.forEach((t) => (byId[t.id] = t));
      const domIds = allIds.filter((id) => byId[id]); // ignora tareas externas (no están en el array real)
      const domSet = new Set(domIds);
      const slots = [];
      items.forEach((t, i) => {
        if (domSet.has(t.id)) slots.push(i);
      });
      domIds.forEach((id, k) => {
        items[slots[k]] = byId[id];
      });
      saveFn();
    }

    function consumeClick(e) {
      e.stopPropagation();
      e.preventDefault();
    }

    function endDrag() {
      cancelPress();
      if (dragging) {
        dragging = false;
        reorderDragging = false;
        if (dragEl) dragEl.classList.remove("dragging");
        if (moved) commitOrder(); // un toque en el asa no reescribe nada
        // Anula el "click" que el navegador dispara tras soltar (abriría el
        // detalle). Se auto-elimina al primer click o tras un breve margen.
        container.addEventListener("click", consumeClick, {
          capture: true,
          once: true,
        });
        setTimeout(() => {
          container.removeEventListener("click", consumeClick, true);
        }, 350);
      }
      dragEl = null;
    }

    container.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return; // solo botón principal
      // Con asa, solo se arrastra desde ella (evita chocar con el arrastre anidado)
      if (handleClass && !e.target.closest("." + handleClass)) return;
      const li = e.target.closest("." + itemClass);
      if (!li) return;
      // Las tareas externas (App lactancia / App tareas) no están en ningún
      // array nuestro, así que no se pueden colocar donde el orden ES el del
      // array. Donde el orden es una lista de ids aparte (`onCommit`: el día de
      // Hoy y de Agenda, que guardan en `dayOrder`) sí se mezclan con el resto.
      if (
        !onCommit &&
        li.dataset.id &&
        (li.dataset.id.indexOf("lact:") === 0 || li.dataset.id.indexOf("at:") === 0)
      )
        return;
      dragEl = li;
      startX = e.clientX;
      startY = e.clientY;
      cancelPress();
      if (handleClass) {
        // Desde un asa el arrastre empieza al momento: el asa ya distingue el
        // gesto del scroll o del toque en la tarea. Esperar al long-press lo
        // cancelaba, porque al agarrar el asa ya se mueve el dedo.
        e.preventDefault();
        startDrag(e.pointerId);
      } else {
        pressTimer = setTimeout(() => startDrag(e.pointerId), LONG_PRESS_MS);
      }
    });

    container.addEventListener("pointermove", (e) => {
      if (!dragEl) return;
      if (!dragging) {
        // Movimiento antes del long-press → es scroll o tap, no arrastre
        if (
          Math.abs(e.clientY - startY) > MOVE_CANCEL_PX ||
          Math.abs(e.clientX - startX) > MOVE_CANCEL_PX
        ) {
          cancelPress();
        }
        return;
      }
      e.preventDefault();
      const after = getDragAfterElement(e.clientY);
      if (after == null) {
        if (container.lastElementChild !== dragEl) {
          container.appendChild(dragEl);
          moved = true;
        }
      } else if (after !== dragEl && dragEl.nextElementSibling !== after) {
        container.insertBefore(dragEl, after);
        moved = true;
      }
    });

    container.addEventListener("pointerup", endDrag);
    container.addEventListener("pointercancel", endDrag);
  }

  enableReorder(list, "task-item", () => tasks, save);
  // Subtareas del panel de una tarea: se reordenan por su asa ⠿
  enableReorder(detailSubtasks, "subtask-item", null, null, "subtask-asa", (ids) => {
    const task = getOpenTask();
    if (reordenarSubtareas(task, ids)) saveOpenTask();
    if (task) renderSubtasks(task);
  });
  enableReorder(repeticionesList, "task-item", () => tasks, save);
  enableReorder(recadosList, "task-item", () => recados, saveRecados);
  enableReorder(comprasList, "task-item", () => compras, saveCompras);
  enableReorder(inboxList, "task-item", () => inbox, saveInbox);
  enableReorder(digitalList, "task-item", () => digital, saveDigital);
  enableReorder(
    desarrollosList,
    "task-item",
    () => desarrollos,
    saveDesarrollos
  );
  enableReorder(conferList, "task-item", () => conFer, saveConFer);
  enableReorder(
    document.getElementById("planned-list"),
    "planned-item",
    () => planned,
    savePlanned
  );

  // Impide el scroll de la página mientras se arrastra con el dedo
  document.addEventListener(
    "touchmove",
    (e) => {
      if (reorderDragging) e.preventDefault();
    },
    { passive: false }
  );

  /* ---------- Pestañas personalizadas (Tareas) ----------
     Debajo de Completados, tras un divisor: cada una tiene un nombre y unos
     filtros que se aplican a todas las tareas pendientes de la app (las
     completadas nunca salen). Se crean y editan en un modal
     (`personal-overlay`). Datos: `pestanasPersonales` ({id, name, filtro}),
     en recordatorios/pestanasPersonales + IndexedDB, con tumbas al borrar.
     La vista es `personal` (`#personal/<id>`, `personalId`). */
  const FB_KEY_PERSONALES = "pestanasPersonales";
  const IDB_KEY_PERSONALES = "pestanasPersonales";
  let pestanasPersonales = [];
  let personalId = null; // la que se está viendo
  let personalesSync = false; // ya llegó la nube (una que no esté, ya no existe)

  // Las listas de las que puede tirar una pestaña (Tareas y Rutinas comparten
  // `tasks`: se separan por `sourcePlannedId`)
  const PERSONAL_LISTAS = [
    { id: "inbox", name: "📥 Inbox", items: () => inbox, origen: () => ORIGEN.inbox },
    { id: "tareas", name: "Tareas", items: () => tasks.filter((t) => !t.sourcePlannedId), origen: () => ORIGEN.tareas },
    { id: "rutinas", name: "Rutinas", items: () => tasks.filter((t) => !!t.sourcePlannedId), origen: () => ORIGEN.rutinas },
    { id: "digital", name: "Digital", items: () => digital, origen: () => ORIGEN.digital },
    { id: "desarrollos", name: "Desarrollos", items: () => desarrollos, origen: () => ORIGEN.desarrollos },
    { id: "compras", name: "Compras", items: () => compras, origen: () => ORIGEN.compras },
    { id: "recados", name: "Recados", items: () => recados, origen: () => ORIGEN.recados },
    { id: "confer", name: "Con Fer", items: () => conFer, origen: () => ORIGEN.confer },
    { id: "sinTipo", name: "Sin tipo (solo en su proyecto)", items: () => sinTipo, origen: () => "Sin tipo" },
  ];
  const PERSONAL_PROYECTO_OPS = [
    { id: "all", name: "Cualquiera" },
    { id: "incluye", name: "Contiene" },
    { id: "excluye", name: "No contiene" },
    { id: "sin", name: "Sin proyecto" },
    { id: "con", name: "Con proyecto" },
  ];
  const PERSONAL_OBJETIVO_OPS = [
    { id: "all", name: "Cualquiera" },
    { id: "incluye", name: "Contiene" },
    { id: "excluye", name: "No contiene" },
    { id: "sin", name: "Sin objetivo" },
    { id: "con", name: "Con objetivo" },
  ];
  const PERSONAL_DESTACADA_OPS = [
    { id: "all", name: "Da igual" },
    { id: "si", name: "Solo destacadas" },
    { id: "no", name: "Sin destacar" },
  ];
  // Planificación: "Esta semana" deja solo las tareas cuyo proyecto, o
  // alguno de sus objetivos, tiene un periodo en Planificación que toca la
  // semana de ahora, sea Protagonista o Mantenimiento (`planEstadoDe`).
  const PERSONAL_PLAN_OPS = [
    { id: "all", name: "Da igual" },
    { id: "semana", name: "Esta semana" },
  ];
  function tareaPlanEstaSemana(t) {
    return proyectoPlanEstaSemana(taskProjectOf(t));
  }
  function proyectoPlanEstaSemana(p) {
    if (!p) return false;
    const enSemana = (o, tipo) => {
      const e = planEstadoDe(o, tipo);
      return e === "protagonista" || e === "mantenimiento";
    };
    if (enSemana(p, "proyecto")) return true;
    return objetivos.some(
      (o) => objetivoTieneProyecto(o, p.id) && enSemana(o, "objetivo")
    );
  }
  const PERSONAL_ESPERA_OPS = [
    { id: "ocultar", name: "Ocultarlas" },
    { id: "incluir", name: "Incluirlas" },
    { id: "solo", name: "Solo en espera" },
  ];

  // El filtro de una pestaña, completo (lo que falte, a su valor por defecto)
  function personalFiltroDe(pt) {
    const f = (pt && pt.filtro) || {};
    const arr = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
    return {
      listas: arr(f.listas),
      proyecto: f.proyecto || "all",
      proyectos: arr(f.proyectos),
      objetivo: f.objetivo || "all",
      objetivos: arr(f.objetivos),
      destacada: f.destacada || "all",
      plan: f.plan === "semana" ? "semana" : "all",
      espera: f.espera || "ocultar",
      texto: f.texto || "",
    };
  }

  // Las tareas pendientes que enseña una pestaña, con su procedencia
  function personalTareas(pt) {
    const f = personalFiltroDe(pt);
    const listas = f.listas.length
      ? PERSONAL_LISTAS.filter((l) => f.listas.indexOf(l.id) !== -1)
      : PERSONAL_LISTAS;
    const proyIds = new Set(f.proyectos);
    const objIds = f.objetivos;
    const palabras = textoBuscable(f.texto).split(/\s+/).filter(Boolean);
    const pasa = (t) => {
      if (t.done) return false;
      const espera = isTaskHidden(t);
      if (f.espera === "ocultar" && espera) return false;
      if (f.espera === "solo" && !espera) return false;
      const p = taskProjectOf(t);
      if (f.proyecto === "sin" && p) return false;
      if (f.proyecto === "con" && !p) return false;
      if (f.proyecto === "incluye" && proyIds.size && !(p && proyIds.has(p.id))) return false;
      if (f.proyecto === "excluye" && proyIds.size && !(p && !proyIds.has(p.id))) return false;
      if (f.objetivo === "sin" && !tareaObjetivoModo(t, "sin")) return false;
      if (f.objetivo === "con" && !tareaObjetivoModo(t, "con")) return false;
      if (f.objetivo === "incluye" && objIds.length && !tareaEnObjetivos(t, objIds)) return false;
      if (
        f.objetivo === "excluye" &&
        objIds.length &&
        !(tareaObjetivoModo(t, "con") && !tareaEnObjetivos(t, objIds))
      )
        return false;
      if (f.destacada === "si" && !tareaDestacada(t)) return false;
      if (f.destacada === "no" && tareaDestacada(t)) return false;
      if (f.plan === "semana" && !tareaPlanEstaSemana(t)) return false;
      if (palabras.length) {
        const txt = textoBuscable(t.text || "");
        if (!palabras.every((w) => txt.indexOf(w) !== -1)) return false;
      }
      return true;
    };
    const out = [];
    listas.forEach((l) =>
      l.items().forEach((t) => {
        if (pasa(t)) out.push({ t, origen: l.origen(t), lista: l.id });
      })
    );
    return out;
  }

  // Resumen de solo lectura de los filtros, debajo del título de la vista
  function personalFiltroTexto(pt) {
    const f = personalFiltroDe(pt);
    const partes = [];
    if (f.listas.length)
      partes.push(
        PERSONAL_LISTAS.filter((l) => f.listas.indexOf(l.id) !== -1)
          .map((l) => l.name.replace(/^📥 /, ""))
          .join(", ")
      );
    const nombresP = () =>
      f.proyectos
        .map((id) => proyectos.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) => p.text || "Sin nombre")
        .join(", ");
    const nombresO = () =>
      f.objetivos
        .map((id) => objetivos.find((o) => o.id === id))
        .filter(Boolean)
        .map((o) => objetivoNombre(o) || "Sin nombre")
        .join(", ");
    if (f.proyecto === "sin") partes.push("Sin proyecto");
    else if (f.proyecto === "con") partes.push("Con proyecto");
    else if (f.proyecto === "incluye" && nombresP()) partes.push("📁 " + nombresP());
    else if (f.proyecto === "excluye" && nombresP()) partes.push("📁 no: " + nombresP());
    if (f.objetivo === "sin") partes.push("Sin objetivo");
    else if (f.objetivo === "con") partes.push("Con objetivo");
    else if (f.objetivo === "incluye" && nombresO()) partes.push("🎯 " + nombresO());
    else if (f.objetivo === "excluye" && nombresO()) partes.push("🎯 no: " + nombresO());
    if (f.destacada === "si") partes.push("★ Destacadas");
    else if (f.destacada === "no") partes.push("Sin destacar");
    if (f.plan === "semana") partes.push("🗓️ Planificadas esta semana");
    if (f.espera === "incluir") partes.push("Con las de en espera");
    else if (f.espera === "solo") partes.push("Solo en espera");
    if (f.texto.trim()) partes.push("🔍 " + f.texto.trim());
    return partes.join(" · ");
  }

  function savePersonales() {
    if (db) idbSet(IDB_KEY_PERSONALES, pestanasPersonales).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PERSONALES)
        .set(pestanasPersonales.length ? pestanasPersonales : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  // Las entradas de la barra lateral y del menú Tareas de móvil, con su
  // número de pendientes (también a 0) y la que se ve, resaltada
  function pintarNavPersonales() {
    const nav = document.getElementById("nav-personales");
    const menu = document.getElementById("menu-personales");
    const activa = (id) => currentView === "personal" && personalId === id;
    if (nav) {
      nav.innerHTML = "";
      pestanasPersonales.forEach((pt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "app-nav-item" + (activa(pt.id) ? " is-active" : "");
        b.dataset.personal = pt.id;
        const txt = document.createElement("span");
        txt.className = "nav-personal-texto";
        txt.textContent = pt.name || "Sin nombre";
        b.title = txt.textContent;
        const n = document.createElement("span");
        n.className = "nav-count";
        n.textContent = String(personalTareas(pt).length);
        b.append(txt, n);
        nav.appendChild(b);
      });
    }
    if (menu) {
      menu.innerHTML = "";
      pestanasPersonales.forEach((pt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "menu-item";
        b.dataset.action = "personal";
        b.dataset.personal = pt.id;
        const ico = document.createElement("span");
        ico.className = "menu-item-ico";
        ico.textContent = "🔖";
        const n = document.createElement("span");
        n.className = "nav-count";
        n.textContent = String(personalTareas(pt).length);
        b.append(ico, " " + (pt.name || "Sin nombre"), n);
        menu.appendChild(b);
      });
    }
  }

  // Abre una pestaña (con su id en la URL, para volver a ella al recargar)
  function irAPersonal(id) {
    const target = "#personal/" + id;
    if (location.hash !== target) location.hash = target;
    activateView("personal", id);
  }

  const personalTitle = document.getElementById("personal-title");
  const personalSummary = document.getElementById("personal-summary");
  const personalFiltros = document.getElementById("personal-filtros");
  const personalList = document.getElementById("personal-list");
  const personalEmpty = document.getElementById("personal-empty");

  /* Filtro por tipo del listado, fuera del modal: el embudo de la cabecera
     (`personal-filtro-btn`) enseña u oculta una barra con un selector,
     **Tipo**, como los de las listas (`crearSelectorFiltro`; solo
     "contiene" / "no contiene"): las listas de `PERSONAL_LISTAS` con alguna
     tarea en lo que enseña la pestaña, más las marcadas, con su número. Se
     suma a los filtros de la pestaña y no se guarda: vive en memoria y se
     vacía al cambiar de pestaña. El número de la barra lateral no lo mira. */
  const personalFiltroBtn = document.getElementById("personal-filtro-btn");
  const personalTipo = {
    modo: "incluye",
    elegidos: new Set(),
    ptId: null, // la pestaña a la que pertenece lo elegido
    barra: document.createElement("div"),
    sel: crearSelectorFiltro("Tipo", "Seleccionar uno o varios…", ["incluye", "excluye"]),
  };
  personalTipo.barra.className = "filtro-barra";
  personalTipo.barra.hidden = true;
  personalTipo.barra.appendChild(personalTipo.sel.wrap);
  if (personalFiltroBtn) {
    personalFiltroBtn.closest(".app-header").appendChild(personalTipo.barra);
    personalFiltroBtn.addEventListener("click", () => {
      const mostrar = personalTipo.barra.hidden;
      personalTipo.barra.hidden = !mostrar;
      personalFiltroBtn.setAttribute("aria-expanded", mostrar ? "true" : "false");
      if (!mostrar) abrirSelectorFiltro(personalTipo.sel, false);
    });
  }
  conectarSelectorFiltro(personalTipo.sel, {
    setModo: (m) => (personalTipo.modo = m),
    elegidos: personalTipo.elegidos,
    quitar: () => {
      personalTipo.modo = "incluye";
      personalTipo.elegidos.clear();
    },
    repintar: () => renderPersonal(),
  });

  function renderPersonal() {
    if (currentView !== "personal" || !personalList) return;
    const pt = pestanasPersonales.find((x) => x.id === personalId);
    if (!pt) {
      // Borrada (aquí o en otro dispositivo): a Tareas. Antes de que llegue
      // la nube puede ser solo que aún no se ha cargado.
      if (personalesSync) goToView("tareas");
      else {
        personalTitle.textContent = "Pestaña";
        personalSummary.textContent = "";
        personalFiltros.hidden = true;
        personalList.innerHTML = "";
        personalEmpty.hidden = true;
      }
      return;
    }
    personalTitle.textContent = pt.name || "Sin nombre";
    const todas = personalTareas(pt);
    // El filtro por tipo es de cada pestaña: otra pestaña empieza sin él
    if (personalTipo.ptId !== pt.id) {
      personalTipo.ptId = pt.id;
      personalTipo.modo = "incluye";
      personalTipo.elegidos.clear();
      personalTipo.sel.query = "";
      personalTipo.sel.buscar.value = "";
      abrirSelectorFiltro(personalTipo.sel, false);
    }
    const cuenta = new Map();
    todas.forEach((e) => cuenta.set(e.lista, (cuenta.get(e.lista) || 0) + 1));
    const tipoModo = personalTipo.elegidos.size ? personalTipo.modo : "";
    const items = !tipoModo
      ? todas
      : todas.filter(
          (e) => personalTipo.elegidos.has(e.lista) === (tipoModo === "incluye")
        );
    if (personalFiltroBtn) personalFiltroBtn.classList.toggle("is-filtrando", !!tipoModo);
    pintarSelectorFiltro(
      personalTipo.sel,
      personalTipo.modo,
      personalTipo.elegidos,
      PERSONAL_LISTAS.filter(
        (l) => cuenta.get(l.id) || personalTipo.elegidos.has(l.id)
      ).map((l) => ({
        id: l.id,
        name: l.id === "sinTipo" ? "Sin tipo" : l.name.replace(/^📥 /, ""),
        n: cuenta.get(l.id) || 0,
      })),
      !!tipoModo
    );
    const nTxt = (n) => (n === 1 ? "1 tarea pendiente" : n + " tareas pendientes");
    personalSummary.textContent = tipoModo
      ? items.length + " de " + nTxt(todas.length)
      : nTxt(items.length);
    // Sin resumen de los filtros en la cabecera (`personalFiltroTexto` se
    // queda, sin uso)
    personalFiltros.textContent = "";
    personalFiltros.hidden = true;
    personalList.innerHTML = "";
    items.forEach((e) => personalList.appendChild(createTaskItem(e.t, e.origen, {})));
    personalEmpty.hidden = items.length > 0;
  }

  /* ---------- Pestaña "Esta semana" (Tareas) ----------
     Las tareas pendientes de los proyectos planificados en la semana de
     ahora: con un periodo propio en Planificación que la toca, o en un
     objetivo que lo tiene. Lo apagado a mano esta semana (🌑 del tooltip del
     calendario) no cuenta, y un proyecto apagado queda fuera aunque su
     objetivo no lo esté. Como en las Tareas de un objetivo, sin las
     descartadas, las bloqueadas ni las que esperan. */
  function semanaLunesHoy() {
    const hoy = todayISO();
    return addDaysISO(hoy, 1 - dowOf(hoy));
  }

  // Cómo está un objetivo o proyecto esta semana: si algún tramo la toca
  // (`toca`), si alguno de esos está encendido (`activo`) y si alguno
  // encendido es Protagonista (`prota`)
  function semanaPlanDe(o, tipo) {
    const lunes = semanaLunesHoy();
    const domingo = addDaysISO(lunes, 6);
    const deEsta = planesDe(o).filter((p) => {
      const a = p.desde <= p.hasta ? p.desde : p.hasta;
      const b = p.desde <= p.hasta ? p.hasta : p.desde;
      return a <= domingo && b >= lunes;
    });
    const encendidos = deEsta.filter(
      (p) => !planApagadoEn(p, lunes) && !planEsperaEn(p, lunes)
    );
    return {
      toca: deEsta.length > 0,
      activo: encendidos.length > 0,
      prota: encendidos.some((p) => planRol(tipo, p) === "protagonista"),
    };
  }

  // Un bloque por proyecto con pendientes: primero los Protagonistas (por
  // él o por su objetivo), luego el resto, cada grupo en el orden de los
  // proyectos
  function semanaEntradas() {
    const out = [];
    proyectos.forEach((p) => {
      const propio = semanaPlanDe(p, "proyecto");
      if (propio.toca && !propio.activo) return; // apagado esta semana
      const objs = objetivos
        .filter((o) => objetivoTieneProyecto(o, p.id))
        .map((o) => semanaPlanDe(o, "objetivo"))
        .filter((x) => x.activo);
      if (!propio.activo && !objs.length) return;
      const bloqueadas = proyectoBlockedIds(p);
      const items = proyectoTasks(p.id).filter((e) => {
        const t = e.task;
        return (
          !t.done &&
          t.projectState !== "descartada" &&
          !bloqueadas.has(t.id) &&
          !objetivoTareaEnEspera(t)
        );
      });
      if (!items.length) return;
      out.push({
        proyecto: p,
        prota: propio.prota || objs.some((x) => x.prota),
        items,
      });
    });
    return out.filter((b) => b.prota).concat(out.filter((b) => !b.prota));
  }

  function renderSemana() {
    if (currentView !== "semana") return;
    const list = document.getElementById("semana-list");
    const empty = document.getElementById("semana-empty");
    const summary = document.getElementById("semana-summary");
    if (!list) return;
    const bloques = semanaEntradas();
    const total = bloques.reduce((n, b) => n + b.items.length, 0);
    const lunes = semanaLunesHoy();
    if (summary)
      summary.textContent =
        (total === 1 ? "1 tarea pendiente" : total + " tareas pendientes") +
        " · S" +
        compNumSemana(lunes) +
        " · " +
        compRangoSemana(lunes);
    list.innerHTML = "";
    bloques.forEach(({ proyecto, items }) => {
      const clave = "semana:" + proyecto.id;
      const plegada = seccionesPlegadas.has(clave);
      const wrap = document.createElement("section");
      wrap.className = "proyecto-sec" + (plegada ? " is-plegada" : "");
      const head = document.createElement("div");
      head.className = "proyecto-sec-head is-cat is-plegable";
      head.setAttribute("role", "button");
      head.tabIndex = 0;
      head.setAttribute("aria-expanded", plegada ? "false" : "true");
      const flecha = document.createElement("span");
      flecha.className = "proyecto-sec-chevron";
      flecha.textContent = "▼";
      flecha.setAttribute("aria-hidden", "true");
      // El nombre del proyecto, en una chip del color de su categoría
      const title = document.createElement("h2");
      title.className = "proyecto-sec-title proyecto-sec-chip";
      title.textContent = proyecto.text || "Sin nombre";
      const col = proyectoCatColores(proyecto.category);
      if (col) {
        title.style.color = col.text;
        title.style.background = col.bg;
      } else title.classList.add("is-seccion");
      const n = document.createElement("span");
      n.className = "proyecto-sec-count";
      n.textContent = items.length;
      const abrir = document.createElement("button");
      abrir.type = "button";
      abrir.className = "proyecto-sec-add";
      abrir.textContent = "↗";
      abrir.title = "Abrir el proyecto";
      abrir.setAttribute("aria-label", "Abrir el proyecto " + (proyecto.text || ""));
      abrir.addEventListener("click", (e) => {
        e.stopPropagation();
        openProyectoTasks(proyecto.id);
      });
      abrir.addEventListener("keydown", (e) => e.stopPropagation());
      head.append(flecha, title, n, abrir);
      const alternar = () => {
        if (seccionesPlegadas.has(clave)) seccionesPlegadas.delete(clave);
        else seccionesPlegadas.add(clave);
        if (db)
          idbSet(IDB_KEY_SECCIONES_PLEGADAS, [...seccionesPlegadas]).catch(
            () => {}
          );
        renderSemana();
      };
      head.addEventListener("click", alternar);
      head.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          alternar();
        }
      });
      const ul = document.createElement("ul");
      ul.className = "task-list";
      // El proyecto ya lo dice el bloque
      items.forEach((e) =>
        ul.appendChild(createTaskItem(e.task, e.origin, { hideProject: true }))
      );
      wrap.append(head, ul);
      list.appendChild(wrap);
    });
    if (empty) empty.hidden = bloques.length > 0;
  }

  /* Modal: crear o editar una pestaña. Se edita un borrador y solo
     "Crear" / "Guardar" lo guarda. */
  const personalOverlay = document.getElementById("personal-overlay");
  const personalForm = document.getElementById("personal-form");
  const personalOverlayTitle = document.getElementById("personal-overlay-title");
  const personalNameInput = document.getElementById("personal-name");
  const personalTextoInput = document.getElementById("personal-texto");
  const personalListasEl = document.getElementById("personal-listas");
  const personalProyectoEl = document.getElementById("personal-proyecto");
  const personalProyectosWrap = document.getElementById("personal-proyectos-wrap");
  const personalProyectosBuscar = document.getElementById("personal-proyectos-buscar");
  const personalProyectosEl = document.getElementById("personal-proyectos");
  const personalObjetivoEl = document.getElementById("personal-objetivo");
  const personalObjetivosWrap = document.getElementById("personal-objetivos-wrap");
  const personalObjetivosBuscar = document.getElementById("personal-objetivos-buscar");
  const personalObjetivosEl = document.getElementById("personal-objetivos");
  const personalDestacadaEl = document.getElementById("personal-destacada");
  const personalEsperaEl = document.getElementById("personal-espera");
  const personalPlanEl = document.getElementById("personal-plan");
  const personalDeleteBtn = document.getElementById("personal-delete");
  const personalSubmitBtn = document.getElementById("personal-submit");
  let personalEditId = null; // null = nueva
  let personalDraft = null; // el filtro, con Sets en listas/proyectos/objetivos

  // Una lista de casillas (`filtro-opcion` con role checkbox) con un punto
  // de color opcional
  function pintarCasillas(cont, items, elegidos, attr) {
    const scroll = cont.scrollTop;
    cont.innerHTML = "";
    if (!items.length) {
      const v = document.createElement("div");
      v.className = "filtro-vacio";
      v.textContent = "Sin resultados";
      cont.appendChild(v);
      return;
    }
    items.forEach((it) => {
      const op = document.createElement("button");
      op.type = "button";
      op.className = "filtro-opcion";
      op.dataset[attr] = it.id;
      op.setAttribute("role", "checkbox");
      op.setAttribute("aria-checked", elegidos.has(it.id) ? "true" : "false");
      if (it.color !== undefined) {
        const punto = document.createElement("span");
        punto.className = "filtro-punto";
        if (it.color) punto.style.background = it.color.text;
        else punto.classList.add("is-vacio");
        op.appendChild(punto);
      }
      const texto = document.createElement("span");
      texto.className = "filtro-texto";
      texto.textContent = it.name;
      op.title = it.name;
      op.appendChild(texto);
      cont.appendChild(op);
    });
    cont.scrollTop = scroll;
  }

  function renderPersonalModal() {
    const d = personalDraft;
    if (!d) return;
    pintarCasillas(
      personalListasEl,
      PERSONAL_LISTAS.map((l) => ({ id: l.id, name: l.name })),
      d.listas,
      "lista"
    );
    pastillas(personalProyectoEl, PERSONAL_PROYECTO_OPS, d.proyecto, "proyecto");
    pastillas(personalObjetivoEl, PERSONAL_OBJETIVO_OPS, d.objetivo, "objetivo");
    pastillas(personalDestacadaEl, PERSONAL_DESTACADA_OPS, d.destacada, "destacada");
    pastillas(personalPlanEl, PERSONAL_PLAN_OPS, d.plan, "plan");
    pastillas(personalEsperaEl, PERSONAL_ESPERA_OPS, d.espera, "espera");
    // Proyectos concretos: los no completados más los marcados, por nombre
    const conP = d.proyecto === "incluye" || d.proyecto === "excluye";
    personalProyectosWrap.hidden = !conP;
    if (conP) {
      const q = textoBuscable(personalProyectosBuscar.value.trim());
      const lp = proyectos
        .filter((p) => proyectoEstado(p) !== "completado" || d.proyectos.has(p.id))
        .filter((p) => !q || textoBuscable(p.text || "").indexOf(q) !== -1)
        .sort((a, b) => (a.text || "").localeCompare(b.text || "", "es"))
        .map((p) => ({
          id: p.id,
          name: p.text || "Sin nombre",
          color: proyectoCatColores(p.category) || null,
        }));
      pintarCasillas(personalProyectosEl, lp, d.proyectos, "p");
    }
    // Objetivos concretos: los no completados más los marcados, en su orden
    const conO = d.objetivo === "incluye" || d.objetivo === "excluye";
    personalObjetivosWrap.hidden = !conO;
    if (conO) {
      const q = textoBuscable(personalObjetivosBuscar.value.trim());
      const lo = objetivosEnOrden()
        .filter((o) => objetivoEstado(o) !== "completado" || d.objetivos.has(o.id))
        .map((o) => ({ id: o.id, name: objetivoNombre(o) || "Sin nombre" }))
        .filter((o) => !q || textoBuscable(o.name).indexOf(q) !== -1);
      pintarCasillas(personalObjetivosEl, lo, d.objetivos, "o");
    }
  }

  function openPersonal(id) {
    const pt = id ? pestanasPersonales.find((x) => x.id === id) : null;
    const f = personalFiltroDe(pt);
    personalEditId = pt ? pt.id : null;
    personalDraft = {
      listas: new Set(f.listas),
      proyecto: f.proyecto,
      proyectos: new Set(f.proyectos),
      objetivo: f.objetivo,
      objetivos: new Set(f.objetivos),
      destacada: f.destacada,
      plan: f.plan,
      espera: f.espera,
    };
    personalOverlayTitle.textContent = pt ? "Editar pestaña" : "Nueva pestaña";
    personalSubmitBtn.textContent = pt ? "Guardar" : "Crear";
    personalDeleteBtn.hidden = !pt;
    personalNameInput.value = pt ? pt.name || "" : "";
    personalTextoInput.value = f.texto;
    personalProyectosBuscar.value = "";
    personalObjetivosBuscar.value = "";
    renderPersonalModal();
    personalOverlay.hidden = false;
    personalNameInput.focus();
  }

  function closePersonal() {
    if (personalOverlay.hidden) return;
    personalOverlay.hidden = true;
    personalEditId = null;
    personalDraft = null;
  }

  [
    [personalProyectoEl, "proyecto"],
    [personalObjetivoEl, "objetivo"],
    [personalDestacadaEl, "destacada"],
    [personalEsperaEl, "espera"],
    [personalPlanEl, "plan"],
  ].forEach(([el, campo]) =>
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-" + campo + "]");
      if (!b || !personalDraft) return;
      personalDraft[campo] = b.dataset[campo];
      renderPersonalModal();
    })
  );
  [
    [personalListasEl, "lista", "listas"],
    [personalProyectosEl, "p", "proyectos"],
    [personalObjetivosEl, "o", "objetivos"],
  ].forEach(([el, attr, campo]) =>
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-" + attr + "]");
      if (!b || !personalDraft) return;
      const set = personalDraft[campo];
      const id = b.dataset[attr];
      if (set.has(id)) set.delete(id);
      else set.add(id);
      renderPersonalModal();
    })
  );
  personalProyectosBuscar.addEventListener("input", renderPersonalModal);
  personalObjetivosBuscar.addEventListener("input", renderPersonalModal);
  document.getElementById("personal-cancel").addEventListener("click", closePersonal);
  personalOverlay.addEventListener("click", (e) => {
    if (e.target === personalOverlay) closePersonal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !personalOverlay.hidden) closePersonal();
  });
  personalDeleteBtn.addEventListener("click", () => {
    const id = personalEditId;
    const pt = pestanasPersonales.find((x) => x.id === id);
    if (!pt) return;
    if (!confirm("¿Eliminar la pestaña «" + (pt.name || "Sin nombre") + "»? Las tareas no se tocan."))
      return;
    closePersonal();
    pestanasPersonales = pestanasPersonales.filter((x) => x.id !== id);
    rememberDeleted(id);
    savePersonales();
    pintarNavPersonales();
    if (currentView === "personal" && personalId === id) goToView("tareas");
  });
  personalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = personalDraft;
    if (!d) return;
    const name = personalNameInput.value.trim();
    if (!name) {
      personalNameInput.focus();
      return;
    }
    // Solo se guarda lo que filtra (sin campos vacíos: Firebase se los come)
    const filtro = {};
    const listas = PERSONAL_LISTAS.map((l) => l.id).filter((id) => d.listas.has(id));
    if (listas.length && listas.length < PERSONAL_LISTAS.length) filtro.listas = listas;
    if (d.proyecto !== "all") {
      filtro.proyecto = d.proyecto;
      if ((d.proyecto === "incluye" || d.proyecto === "excluye") && d.proyectos.size)
        filtro.proyectos = [...d.proyectos];
    }
    if (d.objetivo !== "all") {
      filtro.objetivo = d.objetivo;
      if ((d.objetivo === "incluye" || d.objetivo === "excluye") && d.objetivos.size)
        filtro.objetivos = [...d.objetivos];
    }
    if (d.destacada !== "all") filtro.destacada = d.destacada;
    if (d.plan !== "all") filtro.plan = d.plan;
    if (d.espera !== "ocultar") filtro.espera = d.espera;
    const texto = personalTextoInput.value.trim();
    if (texto) filtro.texto = texto;
    let id = personalEditId;
    if (id) {
      pestanasPersonales = pestanasPersonales.map((x) => {
        if (x.id !== id) return x;
        const nuevo = { ...x, name };
        if (Object.keys(filtro).length) nuevo.filtro = filtro;
        else delete nuevo.filtro;
        return nuevo;
      });
    } else {
      id = newId();
      const nueva = { id, name };
      if (Object.keys(filtro).length) nueva.filtro = filtro;
      pestanasPersonales = pestanasPersonales.concat([nueva]);
    }
    closePersonal();
    savePersonales();
    pintarNavPersonales();
    irAPersonal(id);
  });

  document.getElementById("nav-personal-add").addEventListener("click", () => openPersonal(null));
  document.getElementById("nav-personales").addEventListener("click", (e) => {
    const b = e.target.closest("[data-personal]");
    if (b) irAPersonal(b.dataset.personal);
  });
  document.getElementById("personal-edit-btn").addEventListener("click", () => {
    if (personalId) openPersonal(personalId);
  });

  /* ---------- Pestañas personalizadas (Proyectos) ----------
     Como las de Tareas, pero de proyectos: al final de la barra lateral de
     Proyectos (en móvil, de la fila de pestañas), cada una con un nombre y
     unos filtros. Es una pestaña más del índice (`proyectosSel` en el eje
     "personal"), con la pinta de "Todos" y su propio "Agrupar por:", que se
     guarda en ella. Se crean y editan en un modal (`pro-personal-overlay`).
     Datos: `proyectosPersonales` ({id, name, filtro?, agrupar?}), en
     recordatorios/proyectosPersonales + IndexedDB, con tumbas al borrar. */
  const FB_KEY_PRO_PERSONALES = "proyectosPersonales";
  const IDB_KEY_PRO_PERSONALES = "proyectosPersonales";
  const PRO_PERSONAL_SIN_CAT = "_sin"; // "Sin categoría" en el filtro
  const PRO_PERSONAL_DESTACADO_OPS = [
    { id: "all", name: "Da igual" },
    { id: "si", name: "Solo destacados" },
    { id: "no", name: "Sin destacar" },
  ];
  const PRO_PERSONAL_DESORDEN_OPS = [
    { id: "all", name: "Da igual" },
    { id: "si", name: "Con desorden" },
    { id: "no", name: "Sin desorden" },
  ];
  const PRO_PERSONAL_ESPERA_OPS = [
    { id: "ocultar", name: "Ocultarlos" },
    { id: "incluir", name: "Incluirlos" },
    { id: "solo", name: "Solo en espera" },
  ];

  // La pestaña personalizada que se está viendo en Proyectos (o null)
  function proPersonalActual() {
    return proyectosSel.eje === "personal"
      ? proyectosPersonales.find((x) => x.id === proyectosSel.id) || null
      : null;
  }

  // El filtro de una pestaña, completo. Las categorías y los objetivos que ya
  // no existen se caen.
  function proPersonalFiltroDe(pt) {
    const f = (pt && pt.filtro) || {};
    const arr = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
    return {
      categorias: arr(f.categorias).filter(
        (id) => id === PRO_PERSONAL_SIN_CAT || proyectoCatDe(id)
      ),
      tipos: arr(f.tipos),
      estados: arr(f.estados),
      plazos: arr(f.plazos),
      objetivo: f.objetivo || "all",
      objetivos: arr(f.objetivos).filter((id) =>
        objetivos.some((o) => o.id === id)
      ),
      plan: f.plan === "semana" ? "semana" : "all",
      destacado: f.destacado || "all",
      desorden: f.desorden || "all",
      espera: f.espera || "ocultar",
      texto: f.texto || "",
    };
  }

  // Los proyectos que enseña una pestaña, completados incluidos
  function proPersonalProyectos(pt) {
    const f = proPersonalFiltroDe(pt);
    const palabras = textoBuscable(f.texto).split(/\s+/).filter(Boolean);
    const en = (lista, v) => !lista.length || lista.indexOf(v) !== -1;
    return proyectos.filter((p) => {
      const espera = proyectoEnEspera(p);
      if (f.espera === "ocultar" && espera) return false;
      if (f.espera === "solo" && !espera) return false;
      // Una categoría marcada incluye sus subcategorías
      if (f.categorias.length) {
        const cat = proyectoCategoria(p);
        const vale = cat
          ? f.categorias.indexOf(cat) !== -1 ||
            f.categorias.indexOf(proyectoCatGrupo(p)) !== -1
          : f.categorias.indexOf(PRO_PERSONAL_SIN_CAT) !== -1;
        if (!vale) return false;
      }
      if (!en(f.tipos, proyectoTipo(p))) return false;
      if (!en(f.estados, proyectoEstado(p))) return false;
      if (!en(f.plazos, proyectoPlazo(p))) return false;
      if (f.objetivo !== "all") {
        const suyos = objetivos.filter((o) => objetivoTieneProyecto(o, p.id));
        if (f.objetivo === "sin" && suyos.length) return false;
        if (f.objetivo === "con" && !suyos.length) return false;
        // Sin ninguno marcado, "Contiene" y "No contiene" no filtran
        if (f.objetivos.length) {
          const alguno = suyos.some((o) => f.objetivos.indexOf(o.id) !== -1);
          if (f.objetivo === "incluye" && !alguno) return false;
          // Como en las tareas: con objetivo, pero ninguno de los marcados
          if (f.objetivo === "excluye" && (!suyos.length || alguno)) return false;
        }
      }
      if (f.plan === "semana" && !proyectoPlanEstaSemana(p)) return false;
      if (f.destacado === "si" && !proyectoDestacado(p)) return false;
      if (f.destacado === "no" && proyectoDestacado(p)) return false;
      if (f.desorden === "si" && !p.desorden) return false;
      if (f.desorden === "no" && p.desorden) return false;
      if (palabras.length) {
        const txt = textoBuscable(p.text || "");
        if (!palabras.every((w) => txt.indexOf(w) !== -1)) return false;
      }
      return true;
    });
  }

  // ¿Pide solo los completados? Entonces no se apartan al final: son la lista
  function proPersonalSoloCompletados(pt) {
    const e = proPersonalFiltroDe(pt).estados;
    return e.length === 1 && e[0] === "completado";
  }

  // Su número en la barra: sin los completados, salvo que solo pida esos
  function proPersonalCuenta(pt) {
    const todos = proPersonalProyectos(pt);
    return proPersonalSoloCompletados(pt)
      ? todos.length
      : todos.filter((p) => proyectoEstado(p) !== "completado").length;
  }

  function saveProyectosPersonales() {
    if (db)
      idbSet(IDB_KEY_PRO_PERSONALES, proyectosPersonales).catch(() => {});
    if (fbReady) {
      fdb
        .ref(FB_ROOT + "/" + FB_KEY_PRO_PERSONALES)
        .set(proyectosPersonales.length ? proyectosPersonales : null)
        .catch((e) =>
          showError("Al sincronizar: " + (e && e.message ? e.message : e))
        );
    }
  }

  // "Agrupar por:" de la que se ve: se guarda en ella (por categoría, el de
  // por defecto, sin el campo)
  function setProPersonalAgrupar(valor) {
    const pt = proPersonalActual();
    if (!pt) return;
    if (valor === "categoria") delete pt.agrupar;
    else pt.agrupar = valor;
    saveProyectosPersonales();
  }

  // Con qué viene puesto un proyecto nuevo creado desde una de estas
  // pestañas: lo que el filtro fija a un solo valor
  function proPersonalPrefill() {
    const pt = proPersonalActual();
    if (!pt) return {};
    const f = proPersonalFiltroDe(pt);
    const solo = (l) => (l.length === 1 ? l[0] : "");
    const cat = proyectoCatDe(solo(f.categorias));
    const padre = cat && proyectoCatPadreDe(cat.id);
    return {
      tipo: solo(f.tipos),
      cat: padre ? padre.id : "",
      subcat: cat && cat.parent ? cat.id : "",
      plazo: solo(f.plazos),
      desorden: f.desorden === "si",
    };
  }

  /* Modal: crear o editar una. Se edita un borrador y solo "Crear" /
     "Guardar" lo guarda. */
  const proPersonal = {
    overlay: document.getElementById("pro-personal-overlay"),
    form: document.getElementById("pro-personal-form"),
    title: document.getElementById("pro-personal-overlay-title"),
    name: document.getElementById("pro-personal-name"),
    categorias: document.getElementById("pro-personal-categorias"),
    tipos: document.getElementById("pro-personal-tipos"),
    estados: document.getElementById("pro-personal-estados"),
    plazos: document.getElementById("pro-personal-plazos"),
    objetivo: document.getElementById("pro-personal-objetivo"),
    objetivosWrap: document.getElementById("pro-personal-objetivos-wrap"),
    objetivosBuscar: document.getElementById("pro-personal-objetivos-buscar"),
    objetivos: document.getElementById("pro-personal-objetivos"),
    plan: document.getElementById("pro-personal-plan"),
    destacado: document.getElementById("pro-personal-destacado"),
    desorden: document.getElementById("pro-personal-desorden"),
    espera: document.getElementById("pro-personal-espera"),
    texto: document.getElementById("pro-personal-texto"),
    borrar: document.getElementById("pro-personal-delete"),
    submit: document.getElementById("pro-personal-submit"),
    editId: null, // null = nueva
    draft: null, // el filtro, con Sets donde se marcan varios
  };

  // Pastillas de las que se pueden marcar varias (o ninguna)
  function pastillasVarias(cont, opciones, elegidos) {
    cont.innerHTML = "";
    opciones.forEach((op) => {
      const on = elegidos.has(op.id);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "task-tab" + (on ? " is-active" : "");
      b.dataset.valor = op.id;
      b.textContent = op.name;
      b.setAttribute("role", "checkbox");
      b.setAttribute("aria-checked", on ? "true" : "false");
      cont.appendChild(b);
    });
  }

  function renderProPersonalModal() {
    const m = proPersonal;
    const d = m.draft;
    if (!d) return;
    // Cada categoría y, detrás, sus subcategorías ("Hogar › Terraza")
    const cats = [];
    proyectoCatsPadre().forEach((c) => {
      const color = proyectoCatColores(c.id) || null;
      cats.push({ id: c.id, name: c.name, color });
      proyectoCatsHijas(c.id).forEach((h) =>
        cats.push({ id: h.id, name: c.name + " › " + h.name, color })
      );
    });
    cats.push({ id: PRO_PERSONAL_SIN_CAT, name: "Sin categoría", color: null });
    pintarCasillas(m.categorias, cats, d.categorias, "valor");
    pastillasVarias(m.tipos, PROYECTO_TIPOS, d.tipos);
    pastillasVarias(m.estados, PROYECTO_ESTADOS, d.estados);
    pastillasVarias(m.plazos, PROYECTO_PLAZOS, d.plazos);
    pastillas(m.objetivo, PERSONAL_OBJETIVO_OPS, d.objetivo, "valor");
    pastillas(m.plan, PERSONAL_PLAN_OPS, d.plan, "valor");
    pastillas(m.destacado, PRO_PERSONAL_DESTACADO_OPS, d.destacado, "valor");
    pastillas(m.desorden, PRO_PERSONAL_DESORDEN_OPS, d.desorden, "valor");
    pastillas(m.espera, PRO_PERSONAL_ESPERA_OPS, d.espera, "valor");
    // Objetivos concretos: los no completados más los marcados, en su orden
    const conO = d.objetivo === "incluye" || d.objetivo === "excluye";
    m.objetivosWrap.hidden = !conO;
    if (conO) {
      const q = textoBuscable(m.objetivosBuscar.value.trim());
      pintarCasillas(
        m.objetivos,
        objetivosEnOrden()
          .filter(
            (o) => objetivoEstado(o) !== "completado" || d.objetivos.has(o.id)
          )
          .map((o) => ({ id: o.id, name: objetivoNombre(o) || "Sin nombre" }))
          .filter((o) => !q || textoBuscable(o.name).indexOf(q) !== -1),
        d.objetivos,
        "valor"
      );
    }
  }

  const PRO_PERSONAL_VARIOS = ["categorias", "tipos", "estados", "plazos", "objetivos"];
  const PRO_PERSONAL_UNO = ["objetivo", "plan", "destacado", "desorden", "espera"];

  function openProPersonal(id) {
    const m = proPersonal;
    const pt = id ? proyectosPersonales.find((x) => x.id === id) : null;
    const f = proPersonalFiltroDe(pt);
    m.editId = pt ? pt.id : null;
    m.draft = {};
    PRO_PERSONAL_VARIOS.forEach((c) => (m.draft[c] = new Set(f[c])));
    PRO_PERSONAL_UNO.forEach((c) => (m.draft[c] = f[c]));
    m.title.textContent = pt ? "Editar pestaña" : "Nueva pestaña";
    m.submit.textContent = pt ? "Guardar" : "Crear";
    m.borrar.hidden = !pt;
    m.name.value = pt ? pt.name || "" : "";
    m.texto.value = f.texto;
    m.objetivosBuscar.value = "";
    renderProPersonalModal();
    m.overlay.hidden = false;
    m.name.focus();
  }

  function closeProPersonal() {
    proPersonal.overlay.hidden = true;
    proPersonal.editId = null;
    proPersonal.draft = null;
  }

  PRO_PERSONAL_VARIOS.concat(PRO_PERSONAL_UNO).forEach((campo) =>
    proPersonal[campo].addEventListener("click", (e) => {
      const b = e.target.closest("[data-valor]");
      const d = proPersonal.draft;
      if (!b || !d) return;
      const v = b.dataset.valor;
      if (!(d[campo] instanceof Set)) d[campo] = v;
      else if (!d[campo].delete(v)) d[campo].add(v);
      renderProPersonalModal();
    })
  );
  proPersonal.objetivosBuscar.addEventListener("input", renderProPersonalModal);
  document
    .getElementById("pro-personal-cancel")
    .addEventListener("click", closeProPersonal);
  proPersonal.overlay.addEventListener("click", (e) => {
    if (e.target === proPersonal.overlay) closeProPersonal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proPersonal.overlay.hidden) closeProPersonal();
  });
  proPersonal.borrar.addEventListener("click", () => {
    const id = proPersonal.editId;
    const pt = proyectosPersonales.find((x) => x.id === id);
    if (!pt) return;
    if (
      !confirm(
        "¿Eliminar la pestaña «" +
          (pt.name || "Sin nombre") +
          "»? Los proyectos no se tocan."
      )
    )
      return;
    closeProPersonal();
    proyectosPersonales = proyectosPersonales.filter((x) => x.id !== id);
    rememberDeleted(id);
    saveProyectosPersonales();
    renderProyectosIndex(); // si se estaba viendo, pasa a Empezados
  });
  proPersonal.form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = proPersonal.draft;
    if (!d) return;
    const name = proPersonal.name.value.trim();
    if (!name) {
      proPersonal.name.focus();
      return;
    }
    // Solo se guarda lo que filtra (sin campos vacíos: Firebase se los come)
    const filtro = {};
    ["categorias", "tipos", "estados", "plazos"].forEach((c) => {
      if (d[c].size) filtro[c] = [...d[c]];
    });
    if (d.objetivo !== "all") {
      filtro.objetivo = d.objetivo;
      if (
        (d.objetivo === "incluye" || d.objetivo === "excluye") &&
        d.objetivos.size
      )
        filtro.objetivos = [...d.objetivos];
    }
    ["plan", "destacado", "desorden"].forEach((c) => {
      if (d[c] !== "all") filtro[c] = d[c];
    });
    if (d.espera !== "ocultar") filtro.espera = d.espera;
    const texto = proPersonal.texto.value.trim();
    if (texto) filtro.texto = texto;
    const conFiltro = (pt) => {
      if (Object.keys(filtro).length) pt.filtro = filtro;
      else delete pt.filtro;
      return pt;
    };
    let id = proPersonal.editId;
    if (id)
      proyectosPersonales = proyectosPersonales.map((x) =>
        x.id === id ? conFiltro({ ...x, name }) : x
      );
    else {
      id = newId();
      proyectosPersonales = proyectosPersonales.concat([conFiltro({ id, name })]);
    }
    closeProPersonal();
    saveProyectosPersonales();
    proyectosSel = { eje: "personal", id: id };
    renderProyectosIndex();
  });
  document
    .getElementById("pro-personal-edit-btn")
    .addEventListener("click", () => {
      const pt = proPersonalActual();
      if (pt) openProPersonal(pt.id);
    });

  /* ---------- Navegación principal ---------- */
  // Cada vista tiene su propio hash en la URL (#hoy, #tareas, …), para poder
  // enlazar/guardar un acceso directo que abra siempre esa pestaña.
  const VIEWS = [
    "hoy",
    "semana", // Esta semana: tareas de lo planificado esta semana
    "espera",
    // "agenda" (Agenda) es ahora una pestaña de Planificación: #agenda va allí
    // "tiempolibre" (Tiempo libre) se retiró: #tiempolibre cae en Tareas
    "inbox",
    "tareas",
    "digital",
    "desarrollos",
    "compras",
    "recados",
    "confer",
    "completados", // Completados: cuántas se completaron cada día
    "personal", // una pestaña personalizada (#personal/<id>)
    "repeticiones",
    "planificadas",
    "proyectos",
    // Sección Objetivos: sus tres pestañas pintan en view-proyectos
    "objetivos",
    "objetivos-curso",
    "objetivos-espera",
    "objetivos-sin", // Objetivos > Sin planificar
    "planificacion", // Planificación: calendario de objetivos y proyectos
    "busqueda", // Búsqueda: en los títulos de objetivos, proyectos y tareas
    "gtd",
  ];

  /* ---------- Secciones (rail, primer nivel) ----------
     Cada vista pertenece a una sección. La barra lateral, la barra inferior y
     el botón ＋ son navegación de "Tareas": en otras secciones se ocultan. */
  // La sección Rutinas tiene dos vistas: Rutinas (`repeticiones`) y Planificadas
  const VIEW_SECTION = {
    repeticiones: "rutinas",
    planificadas: "rutinas",
    proyectos: "proyectos",
    objetivos: "objetivos",
    "objetivos-curso": "objetivos",
    "objetivos-espera": "objetivos",
    "objetivos-sin": "objetivos",
    planificacion: "planificacion",
    busqueda: "busqueda",
    gtd: "gtd",
  }; // el resto: tareas
  // ¿Esa vista (por defecto, la de ahora) es de la sección Objetivos?
  const enSeccionObjetivos = (v) =>
    sectionOfView(v === undefined ? currentView : v) === "objetivos";
  // Las pestañas de la sección Objetivos y el estado por el que filtra cada
  // una (Todos, ninguno)
  const OBJETIVOS_VISTA_ESTADO = {
    objetivos: "",
    "objetivos-curso": "curso",
    "objetivos-espera": "espera",
    // No es un estado del objetivo: el bloque "Sin planificar" de
    // Planificación (`PLAN_VISTA_BLOQUES`)
    "objetivos-sin": "sin",
  };
  const SECTION_HOME = {
    tareas: "tareas",
    rutinas: "repeticiones",
    proyectos: "proyectos",
    objetivos: "objetivos", // Todos, la primera de su barra
    planificacion: "planificacion",
    busqueda: "busqueda",
    gtd: "gtd",
  };
  const sectionOfView = (v) => VIEW_SECTION[v] || "tareas";
  // Última vista visitada en cada sección, para volver donde se estaba
  const lastViewBySection = {
    tareas: "tareas",
    rutinas: "repeticiones",
    proyectos: "proyectos",
    objetivos: "objetivos",
    planificacion: "planificacion",
    busqueda: "busqueda",
    gtd: "gtd",
  };
  const appRail = document.getElementById("app-rail");
  // Título e icono de la pestaña del navegador en cada sección, para que los
  // atajos de la pantalla de inicio (#tareas, #proyectos…) se distingan
  const SECTION_TAB = {
    tareas: { title: "Tareas", icon: "favicon.svg" },
    rutinas: { title: "Rutinas", icon: "favicon-rutinas.svg" },
    proyectos: { title: "Proyectos", icon: "favicon-proyectos.svg" },
    objetivos: { title: "Objetivos", icon: "favicon-objetivo.svg" },
    planificacion: {
      title: "Planificación",
      icon: "favicon-planificacion.svg",
    },
    busqueda: { title: "Búsqueda", icon: "favicon-busqueda.svg" },
    gtd: { title: "GTD", icon: "gtd/favicon.svg" },
  };
  const OBJETIVO_TAB = { title: "Objetivo", icon: "favicon-objetivo.svg" };
  function applySectionTab(section) {
    // Con la página de un objetivo abierta, la pestaña dice "Objetivo" (y su
    // icono lleva una O en vez de la P de Proyectos)
    const tab =
      (section === "proyectos" || section === "objetivos") && objetivoOpenId
        ? OBJETIVO_TAB
        : SECTION_TAB[section] || SECTION_TAB.tareas;
    document.title = tab.title;
    ["tab-icon", "tab-touch-icon"].forEach((id) => {
      const link = document.getElementById(id);
      if (link && link.getAttribute("href") !== tab.icon)
        link.setAttribute("href", tab.icon);
    });
  }

  let currentView = "tareas";

  // `proyectoId` (opcional) solo cuenta en la vista Proyectos: entra directa a
  // ese proyecto, que es como se vuelve al mismo sitio al recargar la página.
  function activateView(view, proyectoId) {
    // Planificación era una pestaña de Objetivos ("#objetivos-plan"): pasa
    // a su sección
    if (view === "objetivos-plan") {
      view = "planificacion";
      proyectoId = "";
      try {
        history.replaceState(null, "", "#planificacion");
      } catch (e) {
        /* sin history: la URL vieja se queda, y lleva al mismo sitio */
      }
    }
    // La Agenda era una vista de Tareas ("#agenda"): es la pestaña Agenda de
    // Planificación
    if (view === "agenda") {
      view = "planificacion";
      proyectoId = "";
      planVista = "agenda";
      idbSet(IDB_KEY_PLAN_VISTA, planVista).catch(() => {});
      try {
        history.replaceState(null, "", "#planificacion");
      } catch (e) {
        /* sin history: la URL vieja se queda, y lleva al mismo sitio */
      }
    }
    if (VIEWS.indexOf(view) === -1) view = "tareas"; // por defecto
    // Pestaña personalizada: la del hash o, sin id (volviendo por el rail),
    // la última que se vio
    if (view === "personal") {
      const id = proyectoId || personalId;
      if (!id) view = "tareas";
      else personalId = id;
    }
    // Un objetivo ya no se abre en Proyectos, sino en su sección: los enlaces
    // viejos ("#proyectos/objetivo/<id>") pasan allí
    if (
      view === "proyectos" &&
      proyectoId &&
      proyectoId.indexOf(HASH_OBJETIVO) === 0
    ) {
      view = "objetivos";
      try {
        history.replaceState(null, "", "#objetivos/" + proyectoId);
      } catch (e) {
        /* sin history: la URL vieja se queda, y lleva al mismo sitio */
      }
    }
    // El chip de volver a Tiempo libre solo acompaña a la lista que se abrió
    if (tlVolverVista && view !== tlVolverVista) ocultarTlVolver();
    // Al dejar Tiempo libre se sale de su modo edición
    if (tlEditMode && view !== "tiempolibre") {
      tlEditMode = false;
      abrirTlAddMenu(false);
      pintarTlEditMode();
    }
    const vistaAntes = currentView;
    apuntarProPestana(); // dónde se queda la pestaña de la sección, si la hay
    currentView = view;
    // Sección del rail a la que pertenece la vista
    const section = sectionOfView(view);
    lastViewBySection[section] = view;
    applySectionTab(section);
    const root = document.getElementById("app-root");
    if (root) {
      root.classList.toggle("is-otra-seccion", section !== "tareas");
      root.classList.toggle("is-seccion-gtd", section === "gtd");
      // La barra lateral de Proyectos solo se ve en su sección
      root.classList.toggle("is-seccion-proyectos", section === "proyectos");
      root.classList.toggle("is-seccion-rutinas", section === "rutinas"); // ídem
      root.classList.toggle("is-seccion-objetivos", section === "objetivos");
      // Dentro de un objetivo (o de uno de sus proyectos) la sección Objetivos
      // usa la barra de Proyectos; lo decide `renderProyectos`
      if (section !== "objetivos") root.classList.remove("is-objetivos-dentro");
    }
    if (appRail)
      appRail.querySelectorAll(".rail-item").forEach((b) => {
        const active = b.dataset.section === section;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-current", active ? "page" : "false");
      });
    document
      .querySelectorAll(".app-nav-item")
      .forEach((n) => n.classList.toggle("is-active", n.dataset.view === view));
    pintarNavPersonales(); // las personalizadas no van por data-view
    syncMobileTabs();
    // La sección Objetivos no tiene vista propia: pinta en la de Proyectos
    const vistaEl = enSeccionObjetivos(view) ? "proyectos" : view;
    VIEWS.forEach((v) => {
      const el = document.getElementById("view-" + v);
      if (el) el.hidden = v !== vistaEl;
    });
    // Estas ocupan todo el ancho; el resto de vistas van en columna estrecha
    const main = document.querySelector(".app-main");
    if (main)
      main.classList.toggle(
        "is-wide",
        vistaEl === "proyectos" ||
          vistaEl === "planificacion" || // (la Agenda, una columna por día)
          view === "gtd"
      );
    if (view !== "planificacion" && agendaRutinasDe) closeAgendaRutinas();
    if (view !== "planificacion" && agendaAsignarDe) closeAgendaAsignar();
    if (view === "hoy") renderHoy();
    else if (view === "tareas") render();
    else if (view === "espera") renderEspera();
    else if (view === "repeticiones") renderRepeticiones();
    else if (view === "planificadas") renderPlanned();
    else if (view === "recados") renderRecados();
    else if (view === "compras") renderCompras();
    else if (view === "digital") renderDigital();
    else if (view === "desarrollos") renderDesarrollos();
    else if (view === "confer") renderConFer();
    else if (view === "inbox") renderInbox();
    else if (view === "tiempolibre") renderTiempoLibre();
    else if (view === "semana") renderSemana();
    else if (view === "busqueda") {
      renderBusqueda();
      // Se entra listo para escribir (lo buscado antes se queda)
      if (busquedaInput) {
        busquedaInput.focus();
        busquedaInput.select();
      }
    } else if (view === "personal") {
      renderPersonal();
    } else if (view === "completados") {
      compSemana = 0; // se entra siempre por la semana de ahora
      renderCompletados();
    } else if (view === "gtd") {
      // GTD no se carga al arrancar: solo la primera vez que se entra
      const frame = document.getElementById("gtd-frame");
      if (frame && !frame.getAttribute("src"))
        frame.setAttribute("src", frame.dataset.src);
    } else if (view === "planificacion") {
      planListadoSemana = 0; // el Listado se abre siempre por la de ahora
      agendaIrAHoy = true; // la Agenda, con el día de hoy a la vista
      renderPlanObjetivos();
    } else if (view === "proyectos" || enSeccionObjetivos(view)) {
      // Sin id en el hash se entra por el índice; con él, al proyecto, o al
      // objetivo si es "objetivo/<id>"
      const objId =
        proyectoId && proyectoId.indexOf(HASH_OBJETIVO) === 0
          ? proyectoId.slice(HASH_OBJETIVO.length)
          : "";
      objetivoOpenId = objId || null;
      proyectoOpenId = objId ? null : proyectoId || null;
      // La sección Objetivos es siempre la pestaña Objetivos; al volver a
      // Proyectos, esta recupera la suya (que Objetivos no guarda)
      if (objId || enSeccionObjetivos(view))
        proyectosSel = { eje: "objetivos", id: "objetivos" };
      else if (enSeccionObjetivos(vistaAntes))
        restaurarProyectosTab(proyectosTabGuardada);
      entrarEnProPestana(
        proyectoOpenId,
        objetivoOpenId,
        sectionOfView(vistaAntes) !== section
      );
      clearProyectoSel();
      renderProyectos();
    }
  }

  // El hash es "#vista" o, dentro de un proyecto, "#proyectos/<id>" (y, en
  // un objetivo, "#proyectos/objetivo/<id>"). En la sección Objetivos, lo
  // mismo con "#objetivos" delante, para no saltar a Proyectos.
  const HASH_OBJETIVO = "objetivo/";
  const hashProyectos = () =>
    "#" + (enSeccionObjetivos() ? currentView : "proyectos");
  // Sale de un proyecto u objetivo en la URL: vuelve a la de su índice
  function volverHashProyectos() {
    const base = hashProyectos();
    if (location.hash.indexOf(base + "/") === 0) location.hash = base;
  }
  function routeFromHash() {
    const raw = (location.hash || "").replace(/^#/, "");
    const corte = raw.indexOf("/");
    if (corte === -1) return { view: raw, id: "" };
    return { view: raw.slice(0, corte), id: raw.slice(corte + 1) };
  }

  // "#menu" no es una vista: abre el menú de Tareas (el de la barra de móvil)
  // sobre la lista de Tareas. Es lo que apunta el atajo de la pantalla de
  // inicio del iPhone.
  const HASH_MENU = "menu";

  function applyHash() {
    const r = routeFromHash();
    if (r.view === HASH_MENU) {
      activateView("tareas");
      openBarMenu(tareasMenu);
      // La URL se queda en la vista de debajo, no en "#menu": así, la próxima
      // vez que se toque el atajo, el hash vuelve a cambiar (y el menú vuelve a
      // abrirse) en lugar de encontrarse el mismo "#menu" y no disparar nada.
      try {
        history.replaceState(null, "", "#tareas");
      } catch (e) {
        /* sin history utilizable: el hash se queda en "#menu", no es grave */
      }
      return;
    }
    activateView(r.view, r.id);
  }

  // Abre una vista: deja el hash como estado y la activa ya (sin esperar al
  // evento hashchange, que es asíncrono).
  function goToView(view) {
    const target = "#" + view;
    if (location.hash !== target) location.hash = target;
    activateView(view);
  }

  document.querySelectorAll(".app-nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const view = item.dataset.view;
      if (!view) return; // p. ej. el botón de Ajustes (no es una vista)
      goToView(view);
    });
  });

  /* ---------- Orden de las cinco listas (Tareas, Digital, Desarrollos,
     Compras, Recados) ----------
     Se cambia arrastrando la pestaña en la barra lateral, sin asa: con el
     botón pulsado, al moverse unos píxeles empieza el arrastre (un clic
     quieto sigue abriendo la lista). El orden (`ordenListas`) se aplica
     también al menú Tareas de móvil. */
  let arrastrandoLista = false;

  function aplicarOrdenListas() {
    const pos = (el) => {
      const i = ordenListas.indexOf(el.dataset.view);
      return i === -1 ? Infinity : i; // las que no estén, al final
    };
    ["nav-listas", "menu-listas"].forEach((id) => {
      const c = document.getElementById(id);
      if (!c || (arrastrandoLista && id === "nav-listas")) return;
      [...c.children]
        .map((el, i) => ({ el, i }))
        .sort((a, b) => pos(a.el) - pos(b.el) || a.i - b.i)
        .forEach((e) => c.appendChild(e.el));
    });
  }

  {
    const cont = document.getElementById("nav-listas");
    const UMBRAL_PX = 5; // lo que hay que mover para que sea arrastre
    let item = null;
    let startY = 0;
    let movido = false;

    const tragarClic = (e) => {
      e.stopPropagation();
      e.preventDefault();
    };

    function soltar() {
      if (!item) return;
      const fue = arrastrandoLista;
      item.classList.remove("is-arrastrando");
      cont.classList.remove("is-ordenando");
      item = null;
      arrastrandoLista = false;
      if (!fue) return; // un clic normal: lo abre su listener
      // Tras soltar, el navegador dispara un clic que abriría la lista
      cont.addEventListener("click", tragarClic, { capture: true, once: true });
      setTimeout(() => cont.removeEventListener("click", tragarClic, true), 350);
      if (!movido) return;
      ordenListas = [...cont.children].map((el) => el.dataset.view);
      saveOrdenListas();
      aplicarOrdenListas(); // el menú de móvil, al día
    }

    if (cont) {
      cont.addEventListener("pointerdown", (e) => {
        if (e.button && e.button !== 0) return;
        const el = e.target.closest(".app-nav-item[data-view]");
        if (!el) return;
        item = el;
        startY = e.clientY;
        movido = false;
      });

      cont.addEventListener("pointermove", (e) => {
        if (!item) return;
        if (!arrastrandoLista) {
          // Se soltó fuera antes de empezar: ya no hay nada agarrado
          if (e.buttons === 0) {
            item = null;
            return;
          }
          if (Math.abs(e.clientY - startY) < UMBRAL_PX) return;
          arrastrandoLista = true;
          item.classList.add("is-arrastrando");
          cont.classList.add("is-ordenando");
          try {
            item.setPointerCapture(e.pointerId);
          } catch (err) {
            /* no es crítico */
          }
        }
        e.preventDefault();
        // Delante de la primera cuyo centro quede por debajo del puntero
        const otra = [...cont.children].find((el) => {
          if (el === item) return false;
          const r = el.getBoundingClientRect();
          return e.clientY < r.top + r.height / 2;
        });
        if (otra) {
          if (item.nextElementSibling !== otra) {
            cont.insertBefore(item, otra);
            movido = true;
          }
        } else if (cont.lastElementChild !== item) {
          cont.appendChild(item);
          movido = true;
        }
      });

      cont.addEventListener("pointerup", soltar);
      cont.addEventListener("pointercancel", soltar);
    }
  }

  // Rail: cambia de sección y entra por donde se dejó (o por su vista inicial)
  if (appRail) {
    appRail.addEventListener("click", (e) => {
      const btn = e.target.closest(".rail-item");
      if (!btn) return;
      const section = btn.dataset.section;
      if (section === sectionOfView(currentView)) return;
      closeMoreMenu();
      goToView(lastViewBySection[section] || SECTION_HOME[section]);
    });
  }

  window.addEventListener("hashchange", applyHash);

  /* ---------- Navegación móvil: barra inferior + menú "Más" + botón ＋ ----------
     La barra tiene Hoy / Agenda y dos botones que abren un menú a pantalla
     completa en vez de llevar a una vista: "Tareas", con todas las listas, y
     "Más", con lo que no es una lista (hoy, solo Ajustes). Ojo con los nombres:
     "Rutinas" es la vista `repeticiones`. */
  const mobileTabbar = document.getElementById("mobile-tabbar");
  const moreMenu = document.getElementById("more-menu");
  const tareasMenu = document.getElementById("tareas-menu");
  const barMenus = [moreMenu, tareasMenu].filter(Boolean);
  // Vistas que cuelgan del botón "Tareas": con cualquiera de ellas abierta, el
  // resaltado de la barra va ahí, porque ninguna tiene botón propio.
  const TAREAS_MENU_VIEWS = [
    "semana",
    "espera",
    "inbox",
    "tareas",
    "digital",
    "desarrollos",
    "compras",
    "recados",
    "confer",
    "completados",
    "personal",
  ];

  const menuAbierto = () => barMenus.find((m) => !m.hidden) || null;

  // Resalta la pestaña activa: la del menú abierto, si hay alguno; si no, la de
  // la vista actual (sea un botón de vista o el menú del que cuelga).
  function syncMobileTabs() {
    if (!mobileTabbar) return;
    const abierto = menuAbierto();
    mobileTabbar.querySelectorAll(".mtab").forEach((b) => {
      const menuId = b.dataset.menu;
      let active;
      if (abierto) active = !!menuId && abierto.id === menuId;
      else if (menuId)
        active =
          menuId === "tareas-menu" &&
          TAREAS_MENU_VIEWS.indexOf(currentView) !== -1;
      // "Agenda" lleva a Planificación (por su pestaña Agenda)
      else
        active =
          b.dataset.view === currentView ||
          (b.dataset.view === "agenda" && currentView === "planificacion");
      b.classList.toggle("is-active", active);
    });
  }

  // Solo puede haber un menú abierto: abrir uno cierra el otro.
  function openBarMenu(menu) {
    if (!menu) return;
    barMenus.forEach((m) => (m.hidden = m !== menu));
    syncMobileTabs();
  }
  function closeMoreMenu() {
    if (!menuAbierto()) return;
    barMenus.forEach((m) => (m.hidden = true));
    syncMobileTabs();
  }

  if (mobileTabbar) {
    mobileTabbar.addEventListener("click", (e) => {
      const btn = e.target.closest(".mtab");
      if (!btn) return;
      const menuId = btn.dataset.menu;
      if (menuId) {
        const menu = document.getElementById(menuId);
        // El mismo botón cierra el menú que acaba de abrir
        if (menu && menu.hidden) openBarMenu(menu);
        else closeMoreMenu();
        return;
      }
      closeMoreMenu();
      goToView(btn.dataset.view);
    });
  }

  barMenus.forEach((menu) => {
    menu.addEventListener("click", (e) => {
      if (e.target.closest("[data-menu-close]")) {
        closeMoreMenu();
        return;
      }
      const item = e.target.closest(".menu-item");
      if (!item) return;
      closeMoreMenu();
      if (item.dataset.action === "settings") {
        openSettings();
        return;
      }
      if (item.dataset.action === "personal") {
        irAPersonal(item.dataset.personal);
        return;
      }
      if (item.dataset.action === "personal-new") {
        openPersonal(null);
        return;
      }
      goToView(item.dataset.view);
    });
  });

  /* ---------- Botón ＋: creación en dos pasos ----------
     Paso 1: qué crear. Paso 2: sus datos (nombre, destacada, fecha, según el
     tipo). Crea en el sitio, sin salir de la vista actual. Las rutinas no
     tienen fecha ni destacado: su repetición se configura al abrirlas. */
  const fabBtn = document.getElementById("fab-btn");
  const fabOverlay = document.getElementById("fab-overlay");
  const fabTitle = document.getElementById("fab-title");
  const fabStepType = document.getElementById("fab-step-type");
  const fabBack = document.getElementById("fab-back");
  const fabForm = document.getElementById("fab-form");
  const fabText = document.getElementById("fab-text");
  const fabTaskFields = document.getElementById("fab-task-fields");
  const fabDateMode = document.getElementById("fab-date-mode");
  const fabDateFields = document.getElementById("fab-date-fields");
  const fabDateStart = document.getElementById("fab-date-start");
  const fabDateEnd = document.getElementById("fab-date-end");
  const fabDateSep = document.getElementById("fab-date-sep");
  const fabStar = document.getElementById("fab-star");
  const fabAddHoy = document.getElementById("fab-addhoy");
  const fabHint = document.getElementById("fab-hint");
  const fabProjectWrap = document.getElementById("fab-project-wrap");
  const fabProject = document.getElementById("fab-project");
  colorSelect(fabProject, { buscar: "Buscar proyecto…" });

  // Los proyectos no se crean desde aquí: tienen su propio "+" en su pestaña.
  const FAB_TITLES = {
    inbox: "Al Inbox",
    tareas: "Nueva tarea",
    digital: "Nueva tarea digital",
    desarrollos: "Nuevo desarrollo",
    compras: "Nueva compra",
    recados: "Nuevo recado",
    confer: "Nueva tarea con Fer",
    rutinas: "Nueva rutina",
  };
  // Lo que no es una tarea se crea solo con el nombre; el resto se configura
  // después, al abrirlo.
  const FAB_HINTS = {
    rutinas: "La repetición se configura al abrir la rutina.",
    // El Inbox es para apuntar deprisa: el tipo y lo demás, al repartirla
    inbox: "El tipo se elige después, al abrir la tarea.",
  };
  let fabTypeValue = "tareas"; // elegido en el paso 1
  // Día de la Agenda desde el que se abre (ISO), o null: la tarea viene con su
  // fecha puesta, y no se ofrecen Inbox ni Rutina, que no llevan fecha
  let fabDia = null;

  // Campos visibles según el tipo y el modo de fecha elegidos
  function renderFabFields() {
    const hint = FAB_HINTS[fabTypeValue] || "";
    fabTaskFields.hidden = !!hint; // destacada y fecha: solo en tareas
    // Proyecto: en todo menos las rutinas (también en el Inbox)
    fabProjectWrap.hidden = fabTypeValue === "rutinas";
    fabHint.hidden = !hint;
    if (hint) fabHint.textContent = hint;
    const mode = fabDateMode.value;
    fabDateFields.hidden = mode === "none";
    fabDateEnd.hidden = mode !== "between";
    fabDateSep.hidden = mode !== "between";
  }

  // Paso 1: elegir tipo
  function fabShowTypeStep() {
    fabTitle.textContent = fabDia
      ? "¿Qué quieres crear para el " +
        AGENDA_DAYS.find((d) => d.day === dowOf(fabDia)).name.toLowerCase() +
        "?"
      : "¿Qué quieres crear?";
    fabStepType.querySelectorAll(".fab-choice").forEach((b) => {
      b.hidden = !!fabDia && !!FAB_HINTS[b.dataset.create];
    });
    fabStepType.hidden = false;
    fabForm.hidden = true;
  }

  // Paso 2: datos del tipo elegido
  function fabShowFormStep(type) {
    fabTypeValue = type;
    fabTitle.textContent = FAB_TITLES[type] || "Crear";
    fabForm.reset();
    fabDateMode.value = fabDia ? "on" : "none";
    if (fabDia) fabDateStart.value = fabDia;
    llenarSelectProyecto(fabProject, ""); // los proyectos cambian
    renderFabFields();
    fabStepType.hidden = true;
    fabForm.hidden = false;
    autoGrow(fabText); // vuelve a una línea tras el reset
    fabText.focus();
  }

  function openFab() {
    fabDia = null;
    fabShowTypeStep();
    fabOverlay.hidden = false;
  }
  // "Nueva tarea" de un día de la Agenda: el mismo modal, con esa fecha
  function openFabEnDia(iso) {
    fabDia = iso;
    fabShowTypeStep();
    fabOverlay.hidden = false;
  }
  // El ＋ de la cabecera de una lista: el mismo modal, ya en el paso 2 con
  // el tipo de esa lista (el ‹ sigue llevando a elegir otro tipo)
  function openFabCon(type) {
    fabDia = null;
    fabOverlay.hidden = false;
    fabShowFormStep(type);
  }
  function closeFab() {
    fabOverlay.hidden = true;
  }

  if (fabBtn) {
    fabBtn.addEventListener("click", openFab);
    fabBack.addEventListener("click", fabShowTypeStep);
    campoNombreMultilinea(fabText);
    fabDateMode.addEventListener("change", renderFabFields);
    fabStepType.addEventListener("click", (e) => {
      const choice = e.target.closest(".fab-choice");
      if (choice) fabShowFormStep(choice.dataset.create);
    });
    fabOverlay.addEventListener("click", (e) => {
      if (e.target === fabOverlay) closeFab();
    });

    fabForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = fabText.value.trim();
      if (!text) {
        fabText.focus();
        return;
      }
      if (fabTypeValue === "rutinas") {
        planned.unshift({
          id: newId(),
          text: text,
          createdAt: todayISO(),
          category: "",
        });
        savePlanned();
        renderPlanned();
      } else {
        const task = {
          id: newId(),
          text: text,
          done: false,
          starred: fabStar.checked,
        };
        // "Añadir a Hoy": la fija en "Durante el día" hasta completarla, igual
        // que el interruptor del panel lateral.
        if (fabAddHoy.checked) task.hoyDia = true;
        const mode = fabDateMode.value;
        if (mode !== "none" && fabDateStart.value) {
          task.dateMode = mode;
          task.dateStart = fabDateStart.value;
          if (mode === "between" && fabDateEnd.value)
            task.dateEnd = fabDateEnd.value;
        }
        if (fabProject.value) task.projectId = fabProject.value;
        const ctx = CTX_BY_TYPE[fabTypeValue]();
        ctx.items().unshift(task);
        ctx.save();
        renderAllLists();
        if (task.projectId) renderProyectos();
        // Mismo aviso que el campo Proyecto del panel (no en el Inbox, que
        // enseña todas sus tareas)
        if (task.projectId && fabTypeValue !== "inbox") {
          closeFab();
          avisarSiProyectoParado(task);
        }
      }
      closeFab();
      closeMoreMenu();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (fabOverlay && !fabOverlay.hidden) closeFab();
    else closeMoreMenu();
  });

  /* ---------- Ajustes ---------- */
  const settingsBtn = document.getElementById("settings-btn");
  const settingsOverlay = document.getElementById("settings-overlay");
  const settingsClose = document.getElementById("settings-close");
  const settingsTitle = document.getElementById("settings-title");
  const exportBtn = document.getElementById("export-btn");
  const importBtn = document.getElementById("import-btn");
  const importFile = document.getElementById("import-file");

  const plannedForm = document.getElementById("planned-form");
  const plannedInput = document.getElementById("planned-input");

  function openSettings() {
    settingsOverlay.hidden = false;
    document.body.classList.add("no-scroll");
  }
  function closeSettings() {
    settingsOverlay.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  // Planificadas: tabs Lista / Previsión semanal y navegación de semanas
  document.getElementById("planned-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".task-tab");
    if (!btn || btn.dataset.tab === plannedTab) return;
    plannedTab = btn.dataset.tab;
    applyPlannedTab();
  });

  plannedForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addPlanned(plannedInput.value);
    plannedInput.value = "";
    plannedInput.focus();
  });

  settingsBtn.addEventListener("click", openSettings);
  settingsClose.addEventListener("click", closeSettings);
  settingsOverlay.addEventListener("click", (e) => {
    if (e.target === settingsOverlay) closeSettings();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !settingsOverlay.hidden) closeSettings();
  });

  // Navegación entre pestañas del modal
  const settingsTabs = document.querySelectorAll(".settings-tab");
  const settingsSections = {
    datos: "tab-datos",
    sesion: "tab-sesion",
  };
  settingsTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.tab;
      settingsTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      Object.keys(settingsSections).forEach((key) => {
        const el = document.getElementById(settingsSections[key]);
        if (el) el.hidden = key !== name;
      });
      settingsTitle.textContent = tab.textContent.trim();
    });
  });

  // Exportar: descarga un JSON con todas las tareas
  // Exportar: descarga un JSON con las tres listas y las planificadas
  exportBtn.addEventListener("click", () => {
    const payload = {
      tasks,
      recados,
      compras,
      digital,
      desarrollos,
      conFer,
      sinTipo,
      inbox,
      proyectos,
      seccionesCurso,
      objetivos,
      objetivoSecciones,
      planned,
    };
    const data = JSON.stringify(payload, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "recordatorios-" + todayISO() + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // Importar: reemplaza las listas presentes en el archivo
  importBtn.addEventListener("click", () => importFile.click());
  importFile.addEventListener("change", () => {
    const file = importFile.files && importFile.files[0];
    if (!file) return;
    const reader = new FileReader();
    const ensureId = (t) =>
      Object.assign({}, t, { id: t && t.id ? t.id : newId() });
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        // Formato nuevo: objeto con listas. Formato antiguo: array = solo tareas.
        let inTasks = null;
        let inRecados = null;
        let inPendientes = null;
        let inCompras = null;
        let inSinTipo = null;
        let inInbox = null;
        let inDigital = null;
        let inDesarrollos = null;
        let inConFer = null;
        let inProyectos = null;
        let inSecciones = null;
        let inObjetivos = null;
        let inObjSecciones = null;
        let inPlanned = null;
        if (Array.isArray(parsed)) {
          inTasks = parsed;
        } else if (parsed && typeof parsed === "object") {
          inTasks = Array.isArray(parsed.tasks) ? parsed.tasks : null;
          inRecados = Array.isArray(parsed.recados) ? parsed.recados : null;
          inPendientes = Array.isArray(parsed.pendientes)
            ? parsed.pendientes
            : null;
          inCompras = Array.isArray(parsed.compras) ? parsed.compras : null;
          inSinTipo = Array.isArray(parsed.sinTipo) ? parsed.sinTipo : null;
          inInbox = Array.isArray(parsed.inbox) ? parsed.inbox : null;
          inDigital = Array.isArray(parsed.digital) ? parsed.digital : null;
          inDesarrollos = Array.isArray(parsed.desarrollos)
            ? parsed.desarrollos
            : null;
          inConFer = Array.isArray(parsed.conFer) ? parsed.conFer : null;
          inProyectos = Array.isArray(parsed.proyectos)
            ? parsed.proyectos
            : null;
          inSecciones = Array.isArray(parsed.seccionesCurso)
            ? parsed.seccionesCurso
            : null;
          inObjetivos = Array.isArray(parsed.objetivos)
            ? parsed.objetivos
            : null;
          inObjSecciones = Array.isArray(parsed.objetivoSecciones)
            ? parsed.objetivoSecciones
            : null;
          inPlanned = Array.isArray(parsed.planned) ? parsed.planned : null;
        } else {
          throw new Error("El archivo no tiene un formato válido.");
        }
        if (
          !confirm(
            "Esto reemplazará las listas incluidas en el archivo (tareas, compras, recados y rutinas). ¿Continuar?"
          )
        ) {
          importFile.value = "";
          return;
        }
        if (inTasks || inPendientes) {
          // Las copias de antes de quitar Pendientes traen esa lista: se une a
          // Tareas, que es a donde se movió todo al retirar la pestaña.
          tasks = (inTasks || tasks)
            .map(ensureId)
            .concat((inPendientes || []).map(ensureId));
          save();
          renderTasksViews();
        }
        if (inRecados) {
          recados = inRecados.map(ensureId);
          saveRecados();
          renderRecados();
        }
        if (inCompras) {
          compras = inCompras.map(ensureId);
          saveCompras();
          renderCompras();
        }
        if (inSinTipo) {
          sinTipo = inSinTipo.map(ensureId);
          saveSinTipo();
        }
        if (inInbox) {
          inbox = inInbox.map(ensureId);
          saveInbox();
          renderInbox();
        }
        if (inDigital) {
          digital = inDigital.map(ensureId);
          saveDigital();
          renderDigital();
        }
        if (inDesarrollos) {
          desarrollos = inDesarrollos.map(ensureId);
          saveDesarrollos();
          renderDesarrollos();
        }
        if (inConFer) {
          conFer = inConFer.map(ensureId);
          saveConFer();
          renderConFer();
        }
        if (inProyectos) {
          proyectos = inProyectos.map(ensureId);
          migrarProyectos(proyectos); // copias de antes de los estados y los tipos
          saveProyectos();
          renderProyectos();
        }
        if (inSecciones) {
          seccionesCurso = inSecciones.filter((x) => x && x.id);
          saveSeccionesCurso();
          renderProyectosIndex();
        }
        if (inObjSecciones) {
          objetivoSecciones = inObjSecciones.filter((x) => x && x.id);
          saveObjetivoSecciones();
        }
        if (inObjetivos) {
          objetivos = inObjetivos.filter((x) => x && x.id);
          saveObjetivos();
        }
        if (inObjetivos || inObjSecciones) renderProyectos();
        if (inPlanned) {
          planned = inPlanned.map(ensureId);
          savePlanned();
          renderPlanned();
        }
        closeSettings();
      } catch (err) {
        showError("Al importar: " + (err && err.message ? err.message : err));
      }
      importFile.value = "";
    };
    reader.onerror = () => showError("No se pudo leer el archivo.");
    reader.readAsText(file);
  });

  /* ---------- Vista de Hoy (secciones dinámicas, edición en la propia vista) ---------- */
  const hoyAddSectionBtn = document.getElementById("hoy-add-section");
  const hoyViewSectionsEl = document.getElementById("hoy-view-sections");

  // Clase de color según la categoría (solo si la tarea es temporal)
  function hoyCatClass(item) {
    return item.temporal && item.category ? " cat-" + item.category : "";
  }

  /* ---------- Modo edición ---------- */
  // No se persiste: al recargar, la vista vuelve al modo normal.
  let hoyEditMode = false;

  // Recuerda/restaura el foco al repintar (al añadir una tarea se reconstruyen
  // los campos y se perdería).
  function hoyCaptureFocus() {
    const a = document.activeElement;
    if (!a || !hoyViewSectionsEl.contains(a)) return null;
    const caret = typeof a.selectionStart === "number" ? a.selectionStart : null;
    if (a.classList.contains("hoy-section-name"))
      return { type: "name", section: a.dataset.section, caret: caret };
    if (a.classList.contains("hoy-add-input"))
      return { type: "add", section: a.dataset.section, caret: caret };
    return null;
  }

  function hoyRestoreFocus(key) {
    if (!key) return;
    const sel =
      key.type === "name"
        ? '.hoy-section-name[data-section="' + key.section + '"]'
        : '.hoy-add-input[data-section="' + key.section + '"]';
    const el = hoyViewSectionsEl.querySelector(sel);
    if (!el) return;
    el.focus();
    if (key.caret != null) {
      try {
        el.setSelectionRange(key.caret, key.caret);
      } catch (e) {
        /* algunos inputs no lo soportan */
      }
    }
  }

  // Cabecera de sección (modo edición): asa + nombre editable + eliminar
  function hoySectionHead(sec, addInput) {
    const head = document.createElement("div");
    head.className = "hoy-section-head";

    const handle = document.createElement("span");
    handle.className = "hoy-section-handle";
    handle.textContent = "⠿";
    handle.setAttribute("aria-label", "Reordenar sección");
    handle.title = "Arrastra para reordenar";

    const name = document.createElement("input");
    name.type = "text";
    name.className = "hoy-section-name";
    name.dataset.section = sec.id;
    name.value = sec.name;
    name.maxLength = 60;
    name.setAttribute("aria-label", "Nombre de la sección");
    // Al escribir solo se toca la memoria (repintar aquí perdería el foco);
    // se persiste al salir del campo.
    name.addEventListener("input", () => {
      const v = name.value.trim();
      if (!v) return;
      sec.name = v;
      if (addInput) addInput.placeholder = "Añadir a " + v + "…";
    });
    name.addEventListener("blur", () => {
      const v = name.value.trim();
      if (v) {
        sec.name = v;
        saveHoy();
        renderPlanned(); // la pastilla de sus rutinas lleva el nombre
      } else {
        name.value = sec.name;
      }
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "hoy-section-del";
    del.textContent = "🗑";
    del.setAttribute("aria-label", "Eliminar sección");
    del.addEventListener("click", () => deleteSection(sec.id));

    head.append(handle, name, del);
    return head;
  }

  // Cabecera de la sección automática: en edición lleva asa (para colocarla
  // donde se quiera) pero no se renombra ni se elimina.
  function hoyAutoHead(sec) {
    if (!hoyEditMode) {
      const title = document.createElement("h2");
      title.className = "hoy-view-title";
      title.textContent = sec.name;
      return title;
    }
    const head = document.createElement("div");
    head.className = "hoy-section-head";

    const handle = document.createElement("span");
    handle.className = "hoy-section-handle";
    handle.textContent = "⠿";
    handle.setAttribute("aria-label", "Reordenar sección");
    handle.title = "Arrastra para reordenar";

    const name = document.createElement("span");
    name.className = "hoy-section-name is-auto";
    name.textContent = sec.name;

    head.append(handle, name);
    return head;
  }

  // Formulario para añadir tareas a una sección (solo en modo edición)
  function hoyAddForm(sec) {
    const form = document.createElement("form");
    form.className = "new-task hoy-add-form";
    form.autocomplete = "off";

    const addInput = document.createElement("input");
    addInput.type = "text";
    addInput.className = "task-input hoy-add-input";
    addInput.dataset.section = sec.id;
    addInput.maxLength = 500;
    addInput.placeholder = "Añadir a " + sec.name + "…";
    addInput.setAttribute("aria-label", "Nueva tarea");

    const addBtn = document.createElement("button");
    addBtn.type = "submit";
    addBtn.className = "add-btn";
    addBtn.textContent = "+";
    addBtn.setAttribute("aria-label", "Añadir");

    form.append(addInput, addBtn);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = addInput.value;
      addInput.value = "";
      addHoy(sec.id, value);
      // El repintado recrea el campo: hay que volver a enfocar el nuevo
      const fresh = hoyViewSectionsEl.querySelector(
        '.hoy-add-input[data-section="' + sec.id + '"]'
      );
      if (fresh) fresh.focus();
    });
    return form;
  }

  // Byline "Hace N días" a partir de la última fecha de completado.
  function hoyLastDoneLabel(iso) {
    if (!iso) return "Sin completar todavía";
    const d = diffDiasLact(iso, todayISO());
    if (d <= 0) return "Hoy";
    return d === 1 ? "Hace 1 día" : "Hace " + d + " días";
  }

  // Registro de compleciones (fechas ISO, una por cada vez que se ha marcado).
  // Las tareas anteriores al registro solo guardaban la última compleción: esa
  // fecha se toma como la única entrada conocida.
  function hoyDoneLog(item) {
    const raw = item.doneLog;
    const arr = Array.isArray(raw)
      ? raw
      : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
    // Una fecha como mucho por día: completar dos veces el mismo día no es
    // posible (el reseteo diario desmarca una vez, y marcar/desmarcar/marcar
    // apila y desapila). Las repetidas son restos de un error anterior.
    const vistas = {};
    const log = arr.filter((d) => {
      if (typeof d !== "string" || !d || vistas[d]) return false;
      vistas[d] = true;
      return true;
    });
    if (!log.length && item.lastDoneAt) return [item.lastDoneAt];
    return log;
  }

  // Compleciones agrupadas por semana (de lunes a domingo), de la más reciente
  // a la más antigua. Solo salen las semanas con datos y desde HOY_STATS_START.
  function hoyDoneByWeek(item) {
    const counts = {};
    hoyDoneLog(item).forEach((iso) => {
      if (iso < HOY_STATS_START) return; // anterior al inicio del registro
      const monday = addDaysISO(iso, -(dowOf(iso) - 1));
      counts[monday] = (counts[monday] || 0) + 1;
    });
    return Object.keys(counts)
      .sort()
      .reverse()
      .map((monday) => ({ monday: monday, count: counts[monday] }));
  }

  // "4 – 10 ago" (o "28 jul – 3 ago"), con el año si no es el actual
  function hoyWeekLabel(monday) {
    const sunday = addDaysISO(monday, 6);
    const p = monday.split("-").map(Number);
    const q = sunday.split("-").map(Number);
    // Dentro del mismo mes, el de la izquierda sobra: "4 – 10 ago"
    const start = p[1] === q[1] ? String(p[2]) : agendaShortDate(monday);
    const end = agendaShortDate(sunday);
    const year = q[0] !== new Date().getFullYear() ? " " + q[0] : "";
    return start + " – " + end + year;
  }

  // <li> de una tarea de Hoy. En modo normal lleva checkbox; en modo edición,
  // el asa de arrastre, y al tocarla se abren sus ajustes en el panel lateral.
  // "Posponer a mañana" guarda el DÍA en que se pospuso, no un simple sí/no:
  // así caduca sola al cambiar la fecha y no depende de que el reseteo diario
  // llegue a borrarla. Ese reseteo lo puede ejecutar cualquier dispositivo, y
  // si el que lo hace corre una versión de la app que no conoce este campo, lo
  // dejaría puesto para siempre (deja `hoyDay` en hoy y ya nadie vuelve a
  // resetear). El booleano antiguo se ignora a propósito: caduca al instante.
  function isHoyPostponed(item) {
    return !!item && item.postponedOn === todayISO();
  }

  /* ---------- "Posponer a mañana" en "Durante el día" ----------
     Mismo concepto que en las tareas propias de Hoy, pero sobre las filas
     fijadas con "Añadir a Hoy". El día se guarda encima de la tarea
     (`postponedOn`) salvo en las de otras apps, que se reconstruyen en cada
     render: esas lo llevan en su registro de `hoyFijadas`. En los dos casos
     caduca solo por fecha, sin depender de ningún reseteo. */
  function isTaskPostponed(task) {
    if (!task) return false;
    if (task._lact || task._at) return fijadaPostponedOf(task) === todayISO();
    return isHoyPostponed(task);
  }

  // ¿Está esta tarea en "Durante el día" por tener el fijado puesto? Es la
  // condición para ofrecer "Posponer a mañana": si se quita "Añadir a Hoy", el
  // interruptor desaparece. "En espera" también la saca de Hoy.
  function taskEnDuranteElDia(task) {
    if (!task) return false;
    if (task._lact || task._at) return isHoyFijada(task) || externAutoHoy(task);
    return !!task.hoyDia && !isTaskWaiting(task);
  }

  // Guarda el posponer donde corresponda. No persiste: lo hace quien llama,
  // que es el que sabe de qué lista es la tarea.
  function setTaskPostponed(task, on) {
    const iso = on ? todayISO() : null;
    if (task._lact || task._at) {
      setFijadaPostponed(task, iso); // este sí guarda: es nuestro nodo
      return;
    }
    if (iso) task.postponedOn = iso;
    else delete task.postponedOn;
  }

  function hoyViewItem(item) {
    const li = document.createElement("li");
    li.className =
      "hoy-view-item" +
      // En edición no se distingue lo completado de lo pendiente
      (item.done && !hoyEditMode ? " is-done" : "") +
      (isHoyPostponed(item) && !hoyEditMode ? " is-postponed" : "") +
      (hoyEditMode ? " is-editing" : "") +
      hoyCatClass(item);
    li.dataset.id = item.id;

    let lead;
    if (hoyEditMode) {
      lead = document.createElement("span");
      lead.className = "hoy-item-handle";
      lead.textContent = "⠿";
      lead.setAttribute("aria-label", "Reordenar tarea");
      lead.title = "Arrastra para reordenar";
    } else {
      lead = document.createElement("input");
      lead.type = "checkbox";
      lead.className = "task-check";
      lead.checked = !!item.done;
      lead.setAttribute("aria-label", "Marcar como completada");
      lead.addEventListener("change", () => toggleHoy(item.id));
    }

    const main = document.createElement("div");
    main.className = "hoy-view-main";

    const text = document.createElement("span");
    text.className = "hoy-view-text";
    text.textContent = item.text;
    // Chip "☑ hechas/total" de sus subtareas, como en las listas
    // (`createTaskItem`). En edición no: ahí no se enseña el progreso del día.
    const subs = item.subtasks || [];
    if (subs.length && !hoyEditMode) {
      const badge = document.createElement("span");
      badge.className = "subtask-badge";
      badge.setAttribute("aria-label", "Subtareas completadas");
      badge.textContent =
        "☑ " + subs.filter((s) => s.done).length + "/" + subs.length;
      text.appendChild(badge);
    }
    main.appendChild(text);

    // 2ª línea opcional: "Hace N días" desde la última compleción (en edición
    // no se muestra: ahí no se distingue lo completado de lo pendiente)
    if (item.showLastDone && !hoyEditMode) {
      const last = document.createElement("span");
      last.className = "hoy-view-date";
      last.textContent = hoyLastDoneLabel(item.lastDoneAt);
      // Icono de información: abre el resumen de veces completada por semana
      const info = document.createElement("button");
      info.type = "button";
      info.className = "hoy-info-btn";
      info.textContent = "ⓘ";
      info.setAttribute("aria-label", "Ver veces completada por semana");
      info.title = "Veces completada por semana";
      info.addEventListener("click", (e) => {
        e.stopPropagation();
        openHoyStats(item.id);
      });
      last.appendChild(info);
      main.appendChild(last);
    }

    li.append(lead, main);

    // En los dos modos se abre el panel al tocar la tarea: en edición son sus
    // ajustes; en normal, las subtareas y la nota del día.
    main.addEventListener("click", () => openHoyDetail(item.id));
    if (hoyEditMode) {
      const more = document.createElement("span");
      more.className = "hoy-item-more";
      more.textContent = "›";
      more.setAttribute("aria-hidden", "true");
      li.appendChild(more);
    }
    return li;
  }

  // Vista "Hoy": una sección por cada `hoySections`. Las completadas NO se
  // ocultan. En modo edición aparecen las cabeceras de sección editables y el
  // formulario de creación.
  // Formulario en línea de "Durante el día", igual que el de cada día de Agenda.
  // Crea una tarea normal de Tareas con "Añadir a Hoy" ya puesto (`hoyDia`), así
  // que aparece aquí y en su lista, y se configura después desde su panel.
  function hoyDiaAddForm() {
    const form = document.createElement("form");
    form.className = "new-task agenda-add-form hoy-dia-add-form";
    form.autocomplete = "off";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "task-input hoy-dia-add-input";
    input.maxLength = 500;
    input.placeholder = "Añadir tarea…";
    input.setAttribute("aria-label", "Nueva tarea para hoy");
    const btn = document.createElement("button");
    btn.type = "submit";
    btn.className = "add-btn";
    btn.textContent = "+";
    btn.setAttribute("aria-label", "Añadir");
    form.append(input, btn);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      tasks.unshift({
        id: newId(),
        text: text,
        done: false,
        starred: false,
        hoyDia: true,
      });
      save();
      renderAllLists();
      // El repintado recrea el DOM: se devuelve el foco para seguir añadiendo.
      const fresh = hoyViewSectionsEl.querySelector(".hoy-dia-add-input");
      if (fresh) fresh.focus();
    });
    return form;
  }

  // ¿Sección terminada? Una vacía no cuenta: no hay nada que celebrar. Lo usan
  // el contador y la cabecera, para que la marca sea la misma en los dos.
  function hoySectionComplete(done, total) {
    return total > 0 && done >= total;
  }

  // Clase de la cabecera de una sección de Hoy. Terminada, `is-complete` pinta
  // el contador en pastilla verde y apaga el título (ver CSS).
  function hoyHeadClass(sec, done, total) {
    return (
      "hoy-view-head" +
      (sec.collapsed ? " is-collapsed" : "") +
      (hoySectionComplete(done, total) ? " is-complete" : "")
    );
  }

  // Contador "hechas/total" de la cabecera de una sección de Hoy.
  function hoyCountEl(done, total) {
    const count = document.createElement("span");
    count.className =
      "hoy-view-count" + (hoySectionComplete(done, total) ? " is-complete" : "");
    count.textContent = done + "/" + total;
    return count;
  }

  function renderHoyView() {
    if (!hoyViewSectionsEl) return;
    const focusKey = hoyEditMode ? hoyCaptureFocus() : null;
    hoyViewSectionsEl.innerHTML = "";
    hoySections.forEach((sec) => {
      const wrap = document.createElement("section");
      wrap.className = "hoy-view-section" + (hoyEditMode ? " is-editing" : "");
      wrap.dataset.id = sec.id;

      // Secciones automáticas: se rellenan solas. No se editan, pero sí se
      // pueden colocar donde se quiera.
      if (sec.auto) {
        // "Durante el día": Agenda de hoy + tareas/recados con fecha exacta de
        // hoy + las de "Añadir a Hoy", en el orden manual compartido con la
        // pestaña Agenda.
        // "Antes de la próxima extracción": las tareas de App lactancia.
        const isDia = sec.id === HOY_AUTO_ID;
        const dow = dowOf(todayISO());
        // Las de "Añadir a Hoy" entran como una entrada más del día: se
        // ordenan y se arrastran igual que el resto.
        // Las pospuestas a mañana se van a "Rutinas de mañana" (fuera del
        // modo edición): aquí ya no se ven.
        const entries = isDia
          ? dayEntries(dow, todayISO(), hoyPinnedEntries()).filter(
              (e) => hoyEditMode || e.agenda || !isTaskPostponed(e.task)
            )
          : lactAntesExtraccion();
        // Las pospuestas no entran en el progreso de la sección (igual que en
        // las secciones propias).
        const cuentan = entries.filter(
          (e) => e.agenda || !isTaskPostponed(e.task)
        );
        const total = cuentan.length;
        // Vacía no se muestra, salvo "Durante el día": lleva el formulario para
        // añadir, que tiene que seguir a mano aunque aún no haya nada.
        if (!hoyEditMode && total === 0 && !isDia) return;

        if (hoyEditMode) {
          wrap.appendChild(hoyAutoHead(sec));
          const hint = document.createElement("p");
          hint.className = "hoy-view-empty";
          hint.textContent = isDia
            ? "Automática: Agenda de hoy, tareas y recados con fecha de hoy y los de “Añadir a Hoy”."
            : "Automática: las tareas de App lactancia de las extracciones de hoy.";
          wrap.appendChild(hint);
        } else {
          // Cabecera con progreso y colapsable (igual que las manuales)
          const doneCount = cuentan.filter((e) =>
            isDia ? dayEntryDone(e) : !!e.done
          ).length;
          const head = document.createElement("div");
          head.className = hoyHeadClass(sec, doneCount, total);
          const title = document.createElement("h2");
          title.className = "hoy-view-title";
          title.textContent = sec.name;
          const count = hoyCountEl(doneCount, total);
          const chevron = document.createElement("span");
          chevron.className = "hoy-view-chevron";
          chevron.textContent = sec.collapsed ? "▸" : "▾";
          head.append(title, count, chevron);
          head.addEventListener("click", () => toggleSectionCollapse(sec.id));
          wrap.appendChild(head);

          if (!sec.collapsed) {
            const ul = document.createElement("ul");
            ul.className = "task-list";
            wrap.appendChild(ul);
            if (isDia) {
              // Reordenar desde el asa; el orden se comparte con Agenda
              renderDayList(ul, dow, entries, "hoy");
              wrap.appendChild(hoyDiaAddForm());
            } else {
              // Las de lactancia mantienen el orden que les da su app
              entries.forEach((t) =>
                ul.appendChild(
                  createTaskItem(t, null, {
                    hideStar: true,
                    sinDestacado: true,
                    hideHoy: true,
                  })
                )
              );
            }
          }
        }
        hoyViewSectionsEl.appendChild(wrap);
        return;
      }

      // Las pospuestas a mañana se van a "Rutinas de mañana" (fuera del modo
      // edición, que es de ajustes, no del día): aquí ya no se ven.
      const secItems = hoy.filter(
        (it) =>
          it.section === sec.id && (hoyEditMode || !isHoyPostponed(it))
      );
      // Las repeticiones de rutinas que nacen en esta sección (su rutina la
      // eligió en "Sección de Hoy"). Son tareas, no ítems de Hoy: se pintan
      // como en "Durante el día", delante de las propias, y cuentan en el
      // progreso como ellas.
      const secRutinas = hoyPinnedTasks().filter(
        (t) =>
          hoySeccionDeTarea(t) === sec && (hoyEditMode || !isTaskPostponed(t))
      );
      // Sin tareas, fuera del modo edición no se enseña (en él sí: hay que
      // poder añadir y soltar tareas en ella)
      if (!hoyEditMode && secItems.length === 0 && secRutinas.length === 0)
        return;
      // Las pospuestas a mañana no entran en el progreso: ni en el total ni en
      // las hechas. Se siguen viendo en la lista, apagadas.
      const secCuentan = secItems.filter((it) => !isHoyPostponed(it));
      const rutCuentan = secRutinas.filter((t) => !isTaskPostponed(t));
      const doneCount =
        secCuentan.filter((it) => it.done).length +
        rutCuentan.filter((t) => t.done).length;
      const totalCount = secCuentan.length + rutCuentan.length;

      // En visualización, la sección puede estar colapsada (estado persistente)
      const showBody = hoyEditMode || !sec.collapsed;

      if (hoyEditMode) {
        const form = hoyAddForm(sec);
        wrap.appendChild(hoySectionHead(sec, form.querySelector("input")));
        wrap.appendChild(form);
      } else {
        const head = document.createElement("div");
        head.className = hoyHeadClass(sec, doneCount, totalCount);
        const chevron = document.createElement("span");
        chevron.className = "hoy-view-chevron";
        chevron.textContent = sec.collapsed ? "▸" : "▾";
        const title = document.createElement("h2");
        title.className = "hoy-view-title";
        title.textContent = sec.name;
        const count = hoyCountEl(doneCount, totalCount);
        head.append(title, count, chevron);
        head.addEventListener("click", () => toggleSectionCollapse(sec.id));
        wrap.appendChild(head);
      }

      if (showBody) {
        const ul = document.createElement("ul");
        // `hoy-items-list` + su sección: es donde se sueltan las tareas al
        // arrastrarlas en modo edición, también desde otra sección
        // (`enableHoyItemsDrag`, que solo mueve los ítems propios).
        ul.className = "task-list hoy-items-list";
        ul.dataset.section = sec.id;
        // Ítems propios y rutinas en una sola lista, mezclados según
        // `hoySeccionMezcla` (ver allí). Cada fila lleva `hoy-mix-item`;
        // `idAClave` traduce el id de la fila a su clave de `sec.orden`.
        const idAClave = {};
        hoySeccionMezcla(sec, secItems, secRutinas).forEach((e) => {
          let li;
          if (e.item) {
            li = hoyViewItem(e.item);
            idAClave[e.item.id] = e.item.id;
          } else {
            const t = e.task;
            li = createTaskItem(t, hoyPinnedOrigin(t), {
              hideStar: true,
              sinDestacado: true,
              hideHoy: true,
              // Se arrastran solo fuera del modo edición (allí se mueven los
              // propios, entre secciones)
              dragHandle: !hoyEditMode,
            });
            if (isTaskPostponed(t)) li.classList.add("is-postponed");
            idAClave[li.dataset.id] = hoyOrdenClave(t);
          }
          li.classList.add("hoy-mix-item");
          ul.appendChild(li);
        });
        wrap.appendChild(ul);
        // Fuera del modo edición, las rutinas se colocan arrastrando desde su
        // asa: entre sí y entre medias de los propios, que no se mueven (no
        // tienen asa aquí). Se guarda el orden de la lista en la sección.
        if (!hoyEditMode && secRutinas.length)
          enableReorder(ul, "hoy-mix-item", null, null, "day-handle", (ids) => {
            const s2 = hoySections.find((x) => x.id === sec.id);
            if (!s2) return;
            s2.orden = ids.map((id) => idAClave[id]).filter(Boolean);
            saveHoy();
          });

        if (secItems.length === 0 && secRutinas.length === 0) {
          const empty = document.createElement("p");
          empty.className = "hoy-view-empty";
          empty.textContent = "Nada por ahora.";
          wrap.appendChild(empty);
        }

      }
      hoyViewSectionsEl.appendChild(wrap);
    });
    // "Rutinas de mañana": siempre la última, fuera de `hoySections`
    const manana = hoyRutinasMananaEl();
    if (manana) hoyViewSectionsEl.appendChild(manana);
    if (hoyAddSectionBtn) hoyAddSectionBtn.hidden = !hoyEditMode;
    hoyRestoreFocus(focusKey);
  }

  function renderHoy() {
    renderHoyView();
  }

  /* ---------- "Rutinas de mañana" (última sección de Hoy) ----------
     Anticipo de lo que nacerá mañana: nuestras rutinas (`plannedOccursOn`),
     las copias diarias de la plantilla "Durante el día" de App lactancia (y
     sus tareas que llevan mañana encima) y las de App tareas (`atOccursOn`,
     como la previsión de la Agenda, y sus tareas con `addedDate` mañana).
     Se pueden completar ya: entonces se crea HOY la tarea de mañana, ya
     completada, para que mañana su app (o la materialización) vea que esa
     ocurrencia existe y no la vuelva a crear:
      - Rutina: copia con `occurrenceDate` mañana y `anticipada: true`.
        `runPlannedMaterialization` se salta las ocurrencias que ya tienen
        copia.
      - Lactancia: copia `auto` con `fecha` mañana (su `aplicarPlantillaDia`
        no repite un texto que ya tenga copia automática del día).
      - App tareas: tarea con `addedDate` mañana y su `seriesId`
        (`atSerieOcupada` la da por creada). Se apunta además como quitada de
        Hoy (`x` en `hoyFijadas`), para que mañana no salga tachada en
        "Durante el día" por su plantilla.
     Desmarcar una anticipada la borra: mañana vuelve a nacer como siempre.
     No vive en `hoySections`: va siempre al final y no se reordena. Plegado
     en `seccionesPlegadas` (solo este dispositivo). */
  const HOY_MANANA_NAME = "Rutinas de mañana";
  const HOY_MANANA_PLEGADO = "hoy:rutinas-manana";
  // Orden manual (arrastrando el asa): va en `dayOrder`, con esta clave en
  // vez de un día de la semana, así que se sincroniza como el de la Agenda.
  // Guarda claves estables de cada fila (`mananaClave`), no ids: una fila
  // conserva la suya al completarse, aunque pase de anuncio a tarea real.
  const HOY_MANANA_ORDEN = "manana";
  let mananaClavesPintadas = []; // las de la lista que se ve, en su orden

  function mananaClave(e, man) {
    if (e.tipo === "pospHoy") return "ph:" + e.item.id;
    if (e.tipo === "posp") return "pt:" + hoyOrdenClave(e.t);
    if (e.tipo === "rutina") return "r:" + e.p.id;
    if (e.tipo === "lactPlantilla") return "lp:" + e.texto;
    if (e.tipo === "lact") {
      return e.x.auto && e.x.fecha === man
        ? "lp:" + String(e.x.texto || "").trim()
        : "l:" + e.x.id;
    }
    if (e.tipo === "atPlantilla")
      return e.pl.id ? "a:" + e.pl.id : "at:" + (e.pl.title || "").trim();
    return e.t.seriesId && !e.t.manual
      ? "a:" + e.t.seriesId
      : "at:" + String(e.t.text || "").trim();
  }

  // Guarda el orden de la lista (`claves`, las que se ven) delante de las
  // que no se ven hoy (de rutinas de otros días), sin perder estas.
  function guardarOrdenManana(claves) {
    const antes = dayOrder[HOY_MANANA_ORDEN] || [];
    const vistas = new Set(claves);
    const nuevo = claves.concat(antes.filter((k) => !vistas.has(k)));
    if (nuevo.join("\n") === antes.join("\n")) return;
    if (nuevo.length) dayOrder[HOY_MANANA_ORDEN] = nuevo;
    else delete dayOrder[HOY_MANANA_ORDEN];
    saveDayOrder();
  }

  function rutinasMananaEntries() {
    const man = addDaysISO(todayISO(), 1);
    const out = [];
    // Lo pospuesto hoy a mañana ("Posponer a mañana"): los ítems propios de
    // Hoy y las tareas que están en Hoy por "Añadir a Hoy". Primero, por si
    // no tienen sitio en el orden guardado.
    if (!hoyEditMode) {
      hoy.forEach((it) => {
        if (isHoyPostponed(it)) out.push({ tipo: "pospHoy", item: it });
      });
    }
    const pospTareas = hoyEditMode
      ? []
      : hoyPinnedTasks().filter((t) => isTaskPostponed(t));
    pospTareas.forEach((t) => out.push({ tipo: "posp", t: t }));
    // Una copia de rutina pospuesta sigue pendiente, así que mañana su rutina
    // no crea otra: no se anuncia aparte. Lo mismo con una de App tareas (no
    // acumula si queda una pendiente de su serie).
    const pospIds = new Set(pospTareas.map((t) => t.id));
    const pospSeries = new Set(
      pospTareas
        .filter((t) => t._at && t._at.seriesId && !t.done)
        .map((t) => t._at.seriesId)
    );
    planned.forEach((p) => {
      if (!plannedOccursOn(p, man)) return;
      const copia = plannedCopyFor(p, man);
      if (copia) out.push({ tipo: "rutina", p: p, copia: copia });
      else if (p.currentInstanceId && pospIds.has(p.currentInstanceId)) return;
      else if (!plannedOccurrenceCleared(p, man))
        out.push({ tipo: "rutina", p: p, copia: null });
    });
    const yaLact = {};
    (lactRaw["tareas-mama"] || []).forEach((x) => {
      if (!x || lactDiaDe(x) !== man) return;
      if (x.auto && x.fecha === man) yaLact[String(x.texto || "").trim()] = true;
      out.push({ tipo: "lact", x: x });
    });
    (lactRaw[LACT_NODE_PLANTILLA] || []).forEach((x) => {
      if (!x || x.extra !== 0) return;
      const texto = String(x.texto || "").trim();
      if (!texto || yaLact[texto]) return;
      yaLact[texto] = true;
      out.push({ tipo: "lactPlantilla", texto: texto });
    });
    atRaw.forEach((t, i) => {
      if (!atIsCristina(t) || t.addedDate !== man) return;
      out.push({ tipo: "at", t: t, i: i });
    });
    agendaAtPreviasFor(man).forEach((pl) => {
      if (pl.id && pospSeries.has(pl.id)) return;
      out.push({ tipo: "atPlantilla", pl: pl });
    });
    return out;
  }

  // La tarea que pinta la fila (real o de mentira, para las que no existen)
  function rutinaMananaTask(e, man) {
    if (e.tipo === "posp") return e.t;
    if (e.tipo === "pospHoy") {
      // Un ítem propio de Hoy no es una tarea: se pinta con una de mentira
      return {
        id: "manana:hoy:" + e.item.id,
        text: e.item.text,
        done: !!e.item.done,
      };
    }
    if (e.tipo === "rutina") {
      return e.copia
        ? e.copia
        : {
            id: "manana:rutina:" + e.p.id,
            text: e.p.text,
            done: false,
            sourcePlannedId: e.p.id, // el color de su categoría
            occurrenceDate: man,
          };
    }
    if (e.tipo === "lact") return lactToItem(e.x, "tareas-mama");
    if (e.tipo === "lactPlantilla") {
      return {
        id: "manana:lact:" + e.texto,
        text: e.texto,
        done: false,
        _lact: { node: "tareas-mama", id: "" },
      };
    }
    if (e.tipo === "at") return atToItem(e.t, e.i);
    return {
      id: "manana:at:" + (e.pl.id || e.pl.title),
      text: (e.pl.title || "").trim(),
      done: false,
      _at: { index: -1, date: man, seriesId: e.pl.id || "" },
    };
  }

  function toggleRutinaManana(e) {
    const man = addDaysISO(todayISO(), 1);
    // Fija el orden que se ve antes de cambiar nada: así la fila no se mueve
    // al completarla, aunque nunca se hubiera arrastrado.
    guardarOrdenManana(mananaClavesPintadas);
    // Las pospuestas: marcarla la completa, pero sigue pospuesta, así que se
    // queda aquí, tachada (y no vuelve a su sección de hoy).
    if (e.tipo === "pospHoy") {
      toggleHoy(e.item.id, true);
      return;
    }
    if (e.tipo === "posp") {
      const t = e.t;
      if (t._lact) toggleLactDone(t._lact);
      else if (t._at) toggleAtDone(t._at);
      else toggleTask(t.id);
      return;
    }
    if (e.tipo === "rutina") {
      const c = e.copia;
      if (!c) {
        const p = e.p;
        const inst = {
          id: newId(),
          text: p.text,
          done: true,
          completedAt: todayISO(),
          starred: false,
          sourcePlannedId: p.id,
          occurrenceDate: man,
          anticipada: true,
        };
        if (p.note && p.note.trim()) inst.note = p.note;
        tasks.unshift(inst);
        save();
        renderAllLists();
      } else if (c.anticipada && c.done) {
        rememberDeleted(c.id);
        tasks = tasks.filter((t) => t.id !== c.id);
        save();
        renderAllLists();
      } else toggleTask(c.id);
      return;
    }
    if (e.tipo === "lactPlantilla") {
      const ahora = Date.now();
      const item = {
        id: ahora.toString(36) + Math.random().toString(36).slice(2, 7),
        texto: e.texto,
        hecha: true,
        creada: ahora,
        completada: ahora,
        fecha: man,
        auto: true,
      };
      writeLact("tareas-mama", (lactRaw["tareas-mama"] || []).concat([item]));
      enviarLact({ op: "add", node: "tareas-mama", id: item.id, item: item });
      return;
    }
    if (e.tipo === "lact") {
      const ref = { node: "tareas-mama", id: e.x.id };
      // La copia de su plantilla que creamos aquí: se borra, y mañana su app
      // la vuelve a crear. El resto (p. ej. "Bañar a Sofía"), se marca.
      if (e.x.hecha && e.x.auto && e.x.fecha === man) deleteLact(ref);
      else toggleLactDone(ref);
      return;
    }
    if (e.tipo === "atPlantilla") {
      const pl = e.pl;
      const weekday = pl.weekday == null ? "" : String(pl.weekday);
      const sub = atSubtareasIniciales(pl);
      const t = {
        text: String(pl.title || "").trim(),
        done: true,
        addedDate: man,
        repeat: pl.repeat,
        weekday: weekday || null,
        seriesId: pl.id,
        subtasksDone: sub.subtasksDone,
        subtasksDoneDates:
          sub.subtasksDoneDates && Object.keys(sub.subtasksDoneDates).length
            ? sub.subtasksDoneDates
            : null,
        owner: pl.owner || "cristina",
        manual: false,
      };
      atRaw.push(t);
      setFijadaQuitada(atToItem(t, atRaw.length - 1), true);
      writeAt();
      return;
    }
    if (e.tipo === "at") {
      const t = e.t;
      const item = atToItem(t, e.i);
      if (t.done && t.seriesId && !t.manual) {
        // Anticipada: se borra, y mañana su app la vuelve a crear
        setFijadaQuitada(item, false);
        deleteAt({ index: e.i });
      } else {
        t.done = !t.done;
        setFijadaQuitada(item, t.done);
        writeAt();
      }
    }
  }

  function hoyRutinasMananaEl() {
    const man = addDaysISO(todayISO(), 1);
    // En el orden guardado (`dayOrder.manana`); las que no están en él, al
    // final, en el de siempre.
    const orden = dayOrder[HOY_MANANA_ORDEN] || [];
    const pos = {};
    orden.forEach((k, i) => (pos[k] = i));
    const entries = rutinasMananaEntries()
      .map((e, i) => {
        e.task = rutinaMananaTask(e, man);
        e.clave = mananaClave(e, man);
        e.i = i;
        return e;
      })
      .sort((a, b) => {
        const pa = pos[a.clave] === undefined ? Infinity : pos[a.clave];
        const pb = pos[b.clave] === undefined ? Infinity : pos[b.clave];
        return pa === pb ? a.i - b.i : pa - pb;
      });
    mananaClavesPintadas = entries.map((e) => e.clave);
    const total = entries.length;
    if (!hoyEditMode && total === 0) return null;
    const wrap = document.createElement("section");
    wrap.className =
      "hoy-view-section hoy-manana" + (hoyEditMode ? " is-editing" : "");
    if (hoyEditMode) {
      const head = document.createElement("div");
      head.className = "hoy-section-head";
      const name = document.createElement("span");
      name.className = "hoy-section-name is-auto";
      name.textContent = HOY_MANANA_NAME;
      head.appendChild(name);
      const hint = document.createElement("p");
      hint.className = "hoy-view-empty";
      hint.textContent =
        "Automática: lo pospuesto a mañana y las rutinas, y las de App lactancia y App tareas, que nacerán mañana. Va siempre al final.";
      wrap.append(head, hint);
      return wrap;
    }
    const plegada = seccionesPlegadas.has(HOY_MANANA_PLEGADO);
    const done = entries.filter((e) => e.task.done).length;
    const head = document.createElement("div");
    head.className = hoyHeadClass({ collapsed: plegada }, done, total);
    const title = document.createElement("h2");
    title.className = "hoy-view-title";
    title.textContent = HOY_MANANA_NAME;
    const chevron = document.createElement("span");
    chevron.className = "hoy-view-chevron";
    chevron.textContent = plegada ? "▸" : "▾";
    head.append(title, hoyCountEl(done, total), chevron);
    head.addEventListener("click", () => {
      if (seccionesPlegadas.has(HOY_MANANA_PLEGADO))
        seccionesPlegadas.delete(HOY_MANANA_PLEGADO);
      else seccionesPlegadas.add(HOY_MANANA_PLEGADO);
      if (db)
        idbSet(IDB_KEY_SECCIONES_PLEGADAS, [...seccionesPlegadas]).catch(
          () => {}
        );
      renderHoyView();
    });
    wrap.appendChild(head);
    if (plegada) return wrap;
    const ul = document.createElement("ul");
    ul.className = "task-list";
    const idAClave = {}; // id de la fila → su clave del orden
    entries.forEach((e) => {
      const origin =
        e.tipo === "pospHoy"
          ? "Hoy"
          : e.tipo === "posp"
          ? hoyPinnedOrigin(e.t)
          : e.tipo === "rutina"
          ? ORIGEN.rutinas
          : e.tipo === "lact" || e.tipo === "lactPlantilla"
          ? ORIGEN.lactancia
          : ORIGEN.appTareas;
      const li = createTaskItem(e.task, origin, {
        hideStar: true,
        sinDestacado: true,
        hideHoy: true,
        hideDate: true, // todas son de mañana: lo dice la sección
        dragHandle: true, // se reordenan arrastrando el asa
        onToggle: () => toggleRutinaManana(e),
        onOpen: () => {
          // Las pospuestas abren su panel, donde se puede quitar el posponer
          if (e.tipo === "pospHoy") openHoyDetail(e.item.id);
          else if (e.tipo === "posp") {
            if (e.t._lact) openLactDetail(e.t);
            else if (e.t._at) openAtDetail(e.t);
            else openDetail(e.t.id);
          } else if (e.tipo === "rutina") {
            if (e.copia) openDetail(e.copia.id);
            else openPlannedNote(e.p.id);
          } else if (e.tipo === "lact") openLactDetail(e.task);
          else if (e.tipo === "at") openAtDetail(e.task);
          // Las que aún no existen en su app no se abren
        },
      });
      li.classList.add("is-manana");
      // Un ítem propio de Hoy lleva el color de su categoría, como allí
      if (e.tipo === "pospHoy") {
        const cat = hoyCatClass(e.item).trim();
        if (cat) li.classList.add(cat);
      }
      if (e.tipo === "lactPlantilla" || e.tipo === "atPlantilla")
        li.classList.add("is-external");
      idAClave[li.dataset.id] = e.clave;
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
    enableReorder(ul, "is-manana", null, null, "day-handle", (ids) => {
      guardarOrdenManana(ids.map((id) => idAClave[id]).filter(Boolean));
      renderHoyView();
    });
    return wrap;
  }

  // Clave estable de una tarea en el orden de una sección de Hoy. Las de App
  // tareas no tienen id propio (el de pantalla es su posición), así que las
  // de otras apps van por la clave de `hoyFijadas`.
  function hoyOrdenClave(t) {
    return t._lact || t._at ? hoyExternKey(t) : t.id;
  }

  /* Orden de una sección propia de Hoy, con sus ítems y las rutinas (y las de
     App tareas / App lactancia) que van a ella. `sec.orden` guarda las claves
     en el orden en que se dejaron al arrastrar una rutina. Los ítems propios
     siguen SIEMPRE su orden de `hoy` (el del modo edición): de `sec.orden`
     solo se saca, para cada rutina, detrás de qué ítem propio quedó (el
     último propio que aún esté en la sección antes de ella). Así, reordenar
     los propios en modo edición arrastra con ellos a las rutinas que tienen
     detrás. Las rutinas que no están en `sec.orden` (nuevas) van arriba del
     todo; las de delante de cualquier propio, después de esas. */
  function hoySeccionMezcla(sec, secItems, secRutinas) {
    const orden = Array.isArray(sec.orden)
      ? sec.orden
      : sec.orden && typeof sec.orden === "object"
      ? Object.values(sec.orden)
      : [];
    const propios = new Set(secItems.map((it) => it.id));
    const porClave = {};
    secRutinas.forEach((t) => (porClave[hoyOrdenClave(t)] = t));
    const detrasDe = {}; // id del propio (o "" = arriba) → rutinas detrás
    const colocadas = new Set();
    let ultimo = "";
    orden.forEach((k) => {
      if (propios.has(k)) ultimo = k;
      else if (porClave[k] && !colocadas.has(k)) {
        (detrasDe[ultimo] = detrasDe[ultimo] || []).push(porClave[k]);
        colocadas.add(k);
      }
    });
    const out = [];
    secRutinas.forEach((t) => {
      if (!colocadas.has(hoyOrdenClave(t))) out.push({ task: t });
    });
    (detrasDe[""] || []).forEach((t) => out.push({ task: t }));
    secItems.forEach((it) => {
      out.push({ item: it });
      (detrasDe[it.id] || []).forEach((t) => out.push({ task: t }));
    });
    return out;
  }

  function toggleSectionCollapse(id) {
    const sec = hoySections.find((s) => s.id === id);
    if (!sec) return;
    sec.collapsed = !sec.collapsed;
    saveHoy(); // el estado colapsado persiste (y se sincroniza)
    renderHoyView();
  }

  function addHoy(section, text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    hoy.push({
      id: newId(),
      text: trimmed,
      section: section,
      done: false,
      temporal: false,
      showLastDone: false,
    });
    saveHoy();
    renderHoy();
  }

  function deleteHoy(id) {
    rememberDeleted(id); // que no vuelva si la nube aún no se enteró
    hoy = hoy.filter((h) => h.id !== id);
    saveHoy();
    renderHoy();
  }

  // `mantenerPospuesta`: desde "Rutinas de mañana", donde completarla no la
  // saca de allí (sigue pospuesta, y tachada)
  function toggleHoy(id, mantenerPospuesta) {
    const item = hoy.find((h) => h.id === id);
    if (!item) return;
    item.done = !item.done;
    // Completarla deja sin sentido el "hoy no toca"
    if (item.done && !mantenerPospuesta) {
      delete item.postponedOn;
      delete item.postponed; // formato antiguo (booleano)
    }
    // Última fecha de completado (se guarda siempre, se muestre o no). Al
    // desmarcar se recupera la anterior, para deshacer un check por error.
    if (item.done) {
      // El registro se lee ANTES de pisar `lastDoneAt`: si no, el respaldo de
      // `hoyDoneLog` devolvería la fecha de hoy y se apuntaría dos veces.
      const previo = hoyDoneLog(item);
      if (item.lastDoneAt) item.prevDoneAt = item.lastDoneAt;
      else delete item.prevDoneAt;
      item.lastDoneAt = todayISO();
      // Registro completo, para el resumen por semanas
      item.doneLog = previo.concat([item.lastDoneAt]);
    } else {
      if (item.prevDoneAt) item.lastDoneAt = item.prevDoneAt;
      else delete item.lastDoneAt;
      delete item.prevDoneAt;
      const log = hoyDoneLog(item);
      log.pop(); // deshace el último check, igual que con `lastDoneAt`
      if (log.length) item.doneLog = log;
      else delete item.doneLog;
    }
    saveHoy();
    renderHoy();
  }

  /* ---------- Secciones de Hoy (crear / renombrar / eliminar) ---------- */
  function addSection() {
    hoySections.push({ id: newId(), name: "Nueva sección" });
    saveHoy();
    renderHoy();
  }

  function deleteSection(id) {
    const sec = hoySections.find((s) => s.id === id);
    const n = hoy.filter((h) => h.section === id).length;
    const label = sec ? sec.name : "";
    const msg = n
      ? 'Eliminar la sección "' + label + '" y sus ' + n + " tarea(s)?"
      : 'Eliminar la sección "' + label + '"?';
    if (!confirm(msg)) return;
    hoySections = hoySections.filter((s) => s.id !== id);
    hoy = hoy.filter((h) => h.section !== id);
    saveHoy();
    renderHoy();
    renderPlanned(); // sus rutinas pasan a "Durante el día"
  }

  /* ---------- Modo edición y ajustes de una tarea de Hoy ---------- */
  const hoyEditBtn = document.getElementById("hoy-edit-btn");
  const hoyDetailOverlay = document.getElementById("hoy-detail-overlay");
  const hoyDetailClose = document.getElementById("hoy-detail-close");
  const hoyDetailTitle = document.getElementById("hoy-detail-title");
  const hoyDetailTemporal = document.getElementById("hoy-detail-temporal");
  const hoyDetailCatWrap = document.getElementById("hoy-detail-cat-wrap");
  const hoyDetailCat = document.getElementById("hoy-detail-cat");
  const hoyDetailLastDone = document.getElementById("hoy-detail-lastdone");
  const hoyDetailDelete = document.getElementById("hoy-detail-delete");
  const hoyDetailConfig = document.getElementById("hoy-detail-config");
  const hoyDetailPostponeWrap = document.getElementById(
    "hoy-detail-postpone-wrap"
  );
  const hoyDetailPostpone = document.getElementById("hoy-detail-postpone");
  const hoyDetailSubtasks = document.getElementById("hoy-detail-subtasks");
  const hoySubtaskForm = document.getElementById("hoy-subtask-form");
  const hoySubtaskInput = document.getElementById("hoy-subtask-input");
  const hoyDetailNote = document.getElementById("hoy-detail-note");
  let hoyDetailId = null; // tarea abierta en el panel lateral

  // Opciones del selector de categoría (fijas)
  (function fillHoyCategories() {
    const none = document.createElement("option");
    none.value = "";
    none.textContent = "Sin categoría";
    hoyDetailCat.appendChild(none);
    HOY_CATEGORIES.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      hoyDetailCat.appendChild(opt);
    });
  })();

  function getHoyDetailItem() {
    return hoyDetailId ? hoy.find((h) => h.id === hoyDetailId) : null;
  }

  function setHoyEditMode(on) {
    hoyEditMode = on;
    hoyEditBtn.textContent = on ? "✓ Listo" : "✏️ Editar";
    hoyEditBtn.classList.toggle("is-active", on);
    hoyEditBtn.setAttribute("aria-pressed", on ? "true" : "false");
    if (!on) closeHoyDetail();
    renderHoyView();
  }

  /* Subtareas y nota de una tarea de Hoy. Son del DÍA, no de la tarea: se
     vacían en `resetHoyIfNewDay`, así que la lista amanece limpia. Van aparte
     de las de una tarea normal (`renderSubtasks`) porque el dato vive en otro
     array y se guarda con `saveHoy`. */
  function renderHoySubtasks(item) {
    hoyDetailSubtasks.innerHTML = "";
    (item.subtasks || []).forEach((sub) => {
      const li = document.createElement("li");
      li.className = "subtask-item" + (sub.done ? " is-done" : "");
      li.dataset.id = sub.id;

      const check = document.createElement("input");
      check.type = "checkbox";
      check.className = "subtask-check task-check";
      check.checked = !!sub.done;
      check.setAttribute("aria-label", "Completar subtarea");
      check.addEventListener("change", () => toggleHoySubtask(sub.id));

      const span = subtaskTextEl(sub, findHoySubtask, saveHoy);

      const del = document.createElement("button");
      del.type = "button";
      del.className = "subtask-del";
      del.textContent = "×";
      del.setAttribute("aria-label", "Eliminar subtarea");
      del.addEventListener("click", () => deleteHoySubtask(sub.id));

      li.append(subtaskAsaEl(), check, span, del);
      hoyDetailSubtasks.appendChild(li);
    });
  }

  // Subtareas del panel de una tarea de Hoy: se reordenan por su asa ⠿
  enableReorder(hoyDetailSubtasks, "subtask-item", null, null, "subtask-asa", (ids) => {
    const item = getHoyDetailItem();
    if (reordenarSubtareas(item, ids)) saveHoy();
    if (item) renderHoySubtasks(item);
  });

  function addHoySubtask(text) {
    const trimmed = text.trim();
    const item = getHoyDetailItem();
    if (!trimmed || !item) return;
    if (!item.subtasks) item.subtasks = [];
    item.subtasks.push({ id: newId(), text: trimmed, done: false });
    saveHoy();
    renderHoySubtasks(item);
  }

  // La subtarea viva de la tarea de Hoy abierta (ver `findOpenSubtask`)
  function findHoySubtask(subId) {
    const item = getHoyDetailItem();
    if (!item || !item.subtasks) return null;
    return item.subtasks.find((x) => x.id === subId) || null;
  }

  function toggleHoySubtask(subId) {
    const sub = findHoySubtask(subId);
    if (!sub) return;
    sub.done = !sub.done;
    saveHoy();
    renderHoySubtasks(getHoyDetailItem());
  }

  function deleteHoySubtask(subId) {
    const item = getHoyDetailItem();
    if (!item || !item.subtasks) return;
    item.subtasks = item.subtasks.filter((x) => x.id !== subId);
    if (!item.subtasks.length) delete item.subtasks;
    saveHoy();
    renderHoySubtasks(item);
  }

  hoySubtaskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addHoySubtask(hoySubtaskInput.value);
    hoySubtaskInput.value = "";
    hoySubtaskInput.focus();
  });

  // Posponer: la tarea sale del progreso de su sección por hoy y vuelve sola
  // mañana. No toca `lastDoneAt` ni `doneLog`: posponer no es completar.
  hoyDetailPostpone.addEventListener("change", () => {
    const item = getHoyDetailItem();
    if (!item) return;
    if (!hoyDetailPostpone.checked) {
      delete item.postponedOn;
      delete item.postponed; // formato antiguo (booleano)
    } else {
      item.postponedOn = todayISO();
      delete item.postponed;
      // Si estaba marcada, posponerla la desmarca. `toggleHoy` es quien sabe
      // deshacer un check (devuelve `lastDoneAt` y quita la fecha del
      // registro), y ya guarda y repinta.
      if (item.done) {
        toggleHoy(item.id);
        return;
      }
    }
    saveHoy();
    renderHoy();
  });

  hoyDetailNote.addEventListener("input", () => {
    const item = getHoyDetailItem();
    if (!item) return;
    const v = hoyDetailNote.value;
    if (v.trim()) item.note = v;
    else delete item.note;
    saveHoy();
  });

  function openHoyDetail(id) {
    const item = hoy.find((h) => h.id === id);
    if (!item) return;
    hoyDetailId = id;
    hoyDetailTitle.value = item.text;
    hoyDetailTemporal.checked = !!item.temporal;
    hoyDetailCat.value = item.category || "";
    hoyDetailCatWrap.hidden = !item.temporal;
    hoyDetailLastDone.checked = !!item.showLastDone;
    // Fuera del modo edición el panel es el del día: subtareas y nota, sin los
    // ajustes de la tarea ni el borrado.
    hoyDetailConfig.hidden = !hoyEditMode;
    hoyDetailDelete.hidden = !hoyEditMode;
    // "Posponer a mañana" es del día, como las subtareas y la nota: solo tiene
    // sentido en el panel normal, no entre los ajustes de la tarea.
    hoyDetailPostponeWrap.hidden = hoyEditMode;
    hoyDetailPostpone.checked = isHoyPostponed(item);
    hoyDetailNote.value = item.note || "";
    hoySubtaskInput.value = "";
    renderHoySubtasks(item);
    hoyDetailOverlay.hidden = false;
    document.body.classList.add("no-scroll");
    // Con el panel ya visible (si no, scrollHeight es 0)
    autoGrow(hoyDetailTitle);
  }

  function closeHoyDetail() {
    if (hoyDetailOverlay.hidden) return;
    hoyDetailOverlay.hidden = true;
    hoyDetailId = null;
    document.body.classList.remove("no-scroll");
  }

  hoyEditBtn.addEventListener("click", () => setHoyEditMode(!hoyEditMode));
  hoyDetailClose.addEventListener("click", closeHoyDetail);
  hoyDetailOverlay.addEventListener("click", (e) => {
    if (e.target === hoyDetailOverlay) closeHoyDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !hoyDetailOverlay.hidden) closeHoyDetail();
  });

  // Texto: mientras se escribe solo memoria + la línea de la lista (repintar
  // entero perdería el foco); se persiste al salir del campo.
  hoyDetailTitle.addEventListener("input", () => {
    autoGrow(hoyDetailTitle);
    const item = getHoyDetailItem();
    const v = hoyDetailTitle.value.trim();
    if (!item || !v) return;
    item.text = v;
    const el = hoyViewSectionsEl.querySelector(
      '.hoy-view-item[data-id="' + item.id + '"] .hoy-view-text'
    );
    if (el) el.textContent = v;
  });
  hoyDetailTitle.addEventListener("blur", () => {
    const item = getHoyDetailItem();
    if (!item) return;
    const v = hoyDetailTitle.value.trim();
    if (v) {
      item.text = v;
      saveHoy();
    } else {
      hoyDetailTitle.value = item.text;
    }
  });

  hoyDetailTemporal.addEventListener("change", () => {
    const item = getHoyDetailItem();
    if (!item) return;
    item.temporal = hoyDetailTemporal.checked;
    hoyDetailCatWrap.hidden = !item.temporal;
    saveHoy();
    renderHoyView();
  });

  hoyDetailCat.addEventListener("change", () => {
    const item = getHoyDetailItem();
    if (!item) return;
    if (hoyDetailCat.value) item.category = hoyDetailCat.value;
    else delete item.category;
    saveHoy();
    renderHoyView();
  });

  hoyDetailLastDone.addEventListener("change", () => {
    const item = getHoyDetailItem();
    if (!item) return;
    item.showLastDone = hoyDetailLastDone.checked;
    saveHoy();
    renderHoyView();
  });

  hoyDetailDelete.addEventListener("click", () => {
    const item = getHoyDetailItem();
    if (!item) return;
    const id = item.id;
    closeHoyDetail();
    deleteHoy(id);
  });

  /* ---------- Veces completada por semana (icono ⓘ del byline) ---------- */
  const hoyStatsOverlay = document.getElementById("hoy-stats-overlay");
  const hoyStatsClose = document.getElementById("hoy-stats-close");
  const hoyStatsTitle = document.getElementById("hoy-stats-title");
  const hoyStatsList = document.getElementById("hoy-stats-list");
  const hoyStatsEmpty = document.getElementById("hoy-stats-empty");
  const hoyStatsStepList = document.getElementById("hoy-stats-step-list");
  const hoyStatsStepWeek = document.getElementById("hoy-stats-step-week");
  const hoyStatsWeekLabel = document.getElementById("hoy-stats-week-label");
  const hoyStatsDays = document.getElementById("hoy-stats-days");

  let hoyStatsId = null; // tarea abierta en el resumen
  let hoyStatsMonday = null; // semana abierta en el paso 2 (null = paso 1)

  function hoyStatsItem() {
    return hoyStatsId ? hoy.find((h) => h.id === hoyStatsId) || null : null;
  }

  // Corrige el registro: marca o desmarca una compleción en una fecha suelta.
  function setHoyDoneOn(item, iso, on) {
    const log = hoyDoneLog(item);
    const i = log.indexOf(iso);
    if (on && i === -1) log.push(iso);
    else if (!on && i !== -1) log.splice(i, 1);
    else return; // ya estaba como toca
    log.sort();
    if (log.length) item.doneLog = log;
    else delete item.doneLog;
    // `lastDoneAt` es la última compleción conocida: se recalcula desde el
    // registro, o el byline "Hace N días" se quedaría descolgado de lo editado.
    if (log.length) item.lastDoneAt = log[log.length - 1];
    else delete item.lastDoneAt;
    saveHoy();
    renderHoy(); // ese byline se pinta en la lista
  }

  // Paso 1: las semanas con compleciones, más la actual aunque esté a cero
  // (si no, no habría forma de corregirla).
  function renderHoyStatsList(item) {
    hoyStatsList.innerHTML = "";
    const weeks = hoyDoneByWeek(item);
    const thisMonday = addDaysISO(todayISO(), -(dowOf(todayISO()) - 1));
    if (!weeks.some((w) => w.monday === thisMonday))
      weeks.unshift({ monday: thisMonday, count: 0 });
    hoyStatsEmpty.hidden = weeks.some((w) => w.count > 0);
    weeks.forEach((w) => {
      const li = document.createElement("li");
      li.className =
        "hoy-stats-row is-clickable" +
        (w.monday === thisMonday ? " is-current" : "");
      const label = document.createElement("span");
      label.className = "hoy-stats-week";
      label.textContent = hoyWeekLabel(w.monday);
      if (w.monday === thisMonday) {
        const badge = document.createElement("span");
        badge.className = "hoy-stats-badge";
        badge.textContent = "Esta semana";
        label.appendChild(badge);
      }
      const count = document.createElement("span");
      count.className = "hoy-stats-count";
      count.textContent = w.count === 1 ? "1 vez" : w.count + " veces";
      const chevron = document.createElement("span");
      chevron.className = "hoy-stats-chevron";
      chevron.textContent = "›";
      chevron.setAttribute("aria-hidden", "true");
      li.append(label, count, chevron);
      li.addEventListener("click", () => showHoyStatsWeek(w.monday));
      hoyStatsList.appendChild(li);
    });
  }

  // Paso 2: los siete días de esa semana, uno por fila.
  function renderHoyStatsWeek(item, monday) {
    hoyStatsWeekLabel.textContent = hoyWeekLabel(monday);
    hoyStatsDays.innerHTML = "";
    const log = hoyDoneLog(item);
    const today = todayISO();
    AGENDA_DAYS.forEach((d, i) => {
      const iso = addDaysISO(monday, i);
      // Solo se edita el pasado: hoy se marca con la casilla de la lista, el
      // futuro no ha ocurrido y antes del inicio del registro no hay datos.
      const editable = iso < today && iso >= HOY_STATS_START;
      const li = document.createElement("li");
      li.className = "hoy-stats-row" + (editable ? "" : " is-locked");
      const check = document.createElement("input");
      check.type = "checkbox";
      check.className = "task-check";
      check.checked = log.indexOf(iso) !== -1;
      check.disabled = !editable;
      check.setAttribute("aria-label", "Completada el " + iso);
      check.addEventListener("change", () => {
        const actual = hoyStatsItem();
        if (actual) setHoyDoneOn(actual, iso, check.checked);
      });
      const label = document.createElement("span");
      label.className = "hoy-stats-week";
      label.textContent = d.name + " " + agendaShortDate(iso);
      if (!editable) {
        li.title =
          iso < HOY_STATS_START
            ? "Anterior al inicio del registro"
            : iso === today
            ? "Hoy se marca desde la lista"
            : "Todavía no ha llegado";
      }
      li.append(check, label);
      hoyStatsDays.appendChild(li);
    });
  }

  function showHoyStatsWeek(monday) {
    const item = hoyStatsItem();
    if (!item) return;
    hoyStatsMonday = monday;
    renderHoyStatsWeek(item, monday);
    hoyStatsStepList.hidden = true;
    hoyStatsStepWeek.hidden = false;
  }

  function showHoyStatsList() {
    const item = hoyStatsItem();
    if (!item) {
      closeHoyStats();
      return;
    }
    hoyStatsMonday = null;
    renderHoyStatsList(item); // se recalcula: puede venir de editar días
    hoyStatsStepWeek.hidden = true;
    hoyStatsStepList.hidden = false;
  }

  function openHoyStats(id) {
    const item = hoy.find((h) => h.id === id);
    if (!item) return;
    hoyStatsId = id;
    hoyStatsTitle.textContent = item.text;
    showHoyStatsList();
    hoyStatsOverlay.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeHoyStats() {
    if (hoyStatsOverlay.hidden) return;
    hoyStatsOverlay.hidden = true;
    hoyStatsId = null;
    hoyStatsMonday = null;
    document.body.classList.remove("no-scroll");
  }

  // El botón de la cabecera retrocede un paso: de los días, a las semanas.
  hoyStatsClose.addEventListener("click", () => {
    if (hoyStatsMonday) showHoyStatsList();
    else closeHoyStats();
  });
  hoyStatsOverlay.addEventListener("click", (e) => {
    if (e.target === hoyStatsOverlay) closeHoyStats();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || hoyStatsOverlay.hidden) return;
    if (hoyStatsMonday) showHoyStatsList();
    else closeHoyStats();
  });

  hoyAddSectionBtn.addEventListener("click", addSection);

  // Reordenar las secciones desde su asa (solo existe en modo edición). El
  // contenedor es estable → se engancha una vez.
  enableReorder(
    hoyViewSectionsEl,
    "hoy-view-section",
    () => hoySections,
    saveHoy,
    "hoy-section-handle"
  );

  // Arrastrar las tareas de las secciones propias de Hoy (modo edición, desde
  // su asa ⠿): reordena dentro de la sección y también las lleva a otra. El
  // destino es la primera sección propia cuyo final quede por debajo del
  // puntero (la última, si el puntero está más abajo de todas), y dentro,
  // delante de la primera tarea cuyo centro quede por debajo. Al soltar, cada
  // tarea toma la sección de la lista en la que ha quedado y el array `hoy`
  // sigue el orden de la pantalla. Se engancha una vez al contenedor, que es
  // estable; las automáticas y las repeticiones de rutinas no entran.
  function enableHoyItemsDrag(root) {
    let dragEl = null;
    let moved = false;

    function listas() {
      return [...root.querySelectorAll("ul.hoy-items-list")];
    }

    function listaDestino(y) {
      const ls = listas();
      for (const ul of ls) {
        const wrap = ul.closest(".hoy-view-section") || ul;
        if (wrap.getBoundingClientRect().bottom > y) return ul;
      }
      return ls[ls.length - 1] || null;
    }

    function despuesDe(ul, y) {
      let closest = { offset: Number.NEGATIVE_INFINITY, element: null };
      ul.querySelectorAll(".hoy-view-item:not(.dragging)").forEach((child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset)
          closest = { offset: offset, element: child };
      });
      return closest.element;
    }

    function commit() {
      const secDe = {};
      const domIds = [];
      listas().forEach((ul) =>
        ul.querySelectorAll(".hoy-view-item").forEach((li) => {
          secDe[li.dataset.id] = ul.dataset.section;
          domIds.push(li.dataset.id);
        })
      );
      const byId = {};
      hoy.forEach((h) => (byId[h.id] = h));
      const ids = domIds.filter((id) => byId[id]);
      const enDom = new Set(ids);
      const slots = [];
      hoy.forEach((h, i) => {
        if (enDom.has(h.id)) slots.push(i);
      });
      ids.forEach((id, k) => {
        const item = byId[id];
        item.section = secDe[id];
        hoy[slots[k]] = item;
      });
      saveHoy();
    }

    function consumeClick(e) {
      e.stopPropagation();
      e.preventDefault();
    }

    function terminar() {
      if (!dragEl) return;
      dragEl.classList.remove("dragging");
      dragEl = null;
      reorderDragging = false;
      if (moved) {
        commit();
        renderHoyView(); // contadores y "Nada por ahora." de cada sección
      }
      root.addEventListener("click", consumeClick, { capture: true, once: true });
      setTimeout(() => root.removeEventListener("click", consumeClick, true), 350);
    }

    root.addEventListener("pointerdown", (e) => {
      if (!hoyEditMode) return;
      if (e.button && e.button !== 0) return;
      if (!e.target.closest(".hoy-item-handle")) return;
      const li = e.target.closest(".hoy-view-item");
      if (!li || !li.closest("ul.hoy-items-list")) return;
      e.preventDefault();
      dragEl = li;
      moved = false;
      reorderDragging = true;
      li.classList.add("dragging");
      try {
        li.setPointerCapture(e.pointerId);
      } catch (err) {
        /* no es crítico */
      }
    });

    root.addEventListener("pointermove", (e) => {
      if (!dragEl) return;
      e.preventDefault();
      const ul = listaDestino(e.clientY);
      if (!ul) return;
      const after = despuesDe(ul, e.clientY);
      if (after == null) {
        if (ul.lastElementChild !== dragEl) {
          ul.appendChild(dragEl);
          moved = true;
        }
      } else if (after !== dragEl && dragEl.nextElementSibling !== after) {
        ul.insertBefore(dragEl, after);
        moved = true;
      }
    });

    root.addEventListener("pointerup", terminar);
    root.addEventListener("pointercancel", terminar);
  }
  enableHoyItemsDrag(hoyViewSectionsEl);

  /* ---------- Agenda (una sección por día de la semana en curso) ---------- */
  const agendaSectionsEl = document.getElementById("agenda-sections");

  // Lunes de la semana actual: la Agenda siempre muestra la semana en curso.
  function agendaWeekStart() {
    const today = todayISO();
    return addDaysISO(today, -(dowOf(today) - 1));
  }

  // Tareas de Tareas/Recados con fecha exacta ("En fecha") en ese día
  function agendaDatedFor(iso) {
    const out = [];
    // Un proyecto que no está en curso no coloca nada en el calendario
    const ponerla = (t) => t.dateMode === "on" && t.dateStart === iso &&
      !isTaskProyectoParado(t);
    tasks.forEach((t) => {
      if (!t.sourcePlannedId && ponerla(t))
        out.push({ task: t, origin: ORIGEN.tareas });
    });
    recados.forEach((t) => {
      if (ponerla(t)) out.push({ task: t, origin: ORIGEN.recados });
    });
    compras.forEach((t) => {
      if (ponerla(t)) out.push({ task: t, origin: ORIGEN.compras });
    });
    digital.forEach((t) => {
      if (ponerla(t)) out.push({ task: t, origin: ORIGEN.digital });
    });
    desarrollos.forEach((t) => {
      if (ponerla(t)) out.push({ task: t, origin: ORIGEN.desarrollos });
    });
    conFer.forEach((t) => {
      if (ponerla(t)) out.push({ task: t, origin: ORIGEN.confer });
    });
    return out;
  }

  /* ---------- Tareas de otras apps en la Agenda ----------
     Cada app dice a su manera a qué día pertenece una tarea:
      - App tareas: `addedDate`, la fecha con la que nace la tarea (la pone su
        propia repetición, o el día en que se creó a mano).
      - App lactancia: `desde` cuando la tarea está diferida a un día futuro
        ("Bañar a Sofía" nace para dos días después de recoger el baño) y, si no
        lo tiene, `fecha`, que es lo que llevan las copias diarias de su
        plantilla de "durante el día".
     Lo que no tiene ninguna de las dos —una tarea suelta de lactancia, que
     simplemente está pendiente— no pertenece a ningún día y no sale aquí:
     sigue en Cuanto antes y en Rutinas, como hasta ahora. Tampoco se inventan
     ocurrencias futuras a partir de las plantillas de esas apps: cada una crea
     sus tareas cuando toca, y la Previsión semanal ya enseña las suyas.
     Se muestran completadas incluidas, como el resto de la Agenda. */

  // Día al que pertenece una tarea de lactancia ("" si no tiene ninguno)
  function lactDiaDe(x) {
    if (x && typeof x.desde === "string" && x.desde) return x.desde;
    if (x && typeof x.fecha === "string" && x.fecha) return x.fecha;
    return "";
  }

  function agendaExternasFor(iso) {
    const out = [];
    (lactRaw["tareas-mama"] || []).forEach((x) => {
      if (!x || lactDiaDe(x) !== iso) return;
      const item = lactToItem(x, "tareas-mama");
      out.push({
        id: item.id,
        task: item,
        origin: ORIGEN.lactancia,
        // Su 2ª línea suele ser la fecha, que ya dice la cabecera del día; la
        // de las tareas del baño ("Hace N días") sí informa, y se conserva.
        keepByline: !!x.banoFecha,
      });
    });
    atRaw.forEach((t, i) => {
      if (!atIsCristina(t) || !t || t.addedDate !== iso) return;
      const item = atToItem(t, i);
      out.push({ id: item.id, task: item, origin: ORIGEN.appTareas });
    });
    return out;
  }

  /* ---------- Rutinas de la semana en curso (solo en la Agenda) ----------
     Cada día de la Agenda muestra también las rutinas (Planificadas con
     "Repetir") que tocan ESE día de la semana del calendario:
      - Si la copia ya existe —la materialización la crea el día que toca—, se
        pinta la tarea real: se completa y se reordena como cualquier otra.
      - Si aún no existe (los días que todavía no han llegado), se pinta una
        previsualización: sin casilla, porque no se puede completar lo que no ha
        nacido, y al tocarla se abre la rutina. Así se ve la semana entera por
        delante, aunque en Rutinas solo salgan la de hoy y las pendientes.
     Al cambiar de día la Agenda se repinta sola (ver el `setInterval` de
     `startApp`), así que el lunes a las 00:00 entra la semana nueva: se van las
     ocurrencias de la semana anterior y aparecen las de esta.
     Esto es solo de la Agenda: "Durante el día" (Hoy) sigue mostrando lo de
     siempre, así que estas entradas NO van en `dayEntries`, sino en su `extra`
     desde `renderAgenda`. */

  // ¿La rutina tiene una ocurrencia ese día? Se compara con la primera
  // ocurrencia en o después de esa fecha: si es la fecha misma, toca ese día.
  function plannedOccursOn(p, iso) {
    if (!plannedIsRecurrent(p)) return false;
    return plannedNextOccurrence(p, iso, false) === iso;
  }

  // ¿Esa ocurrencia quedó atrás sin dejar tarea? Pasa con las eliminadas (el
  // despeje se apunta en `lastClearedAt`) y con las fechas anteriores a la
  // propia rutina. No se previsualizan: el ciclo va ya por la siguiente.
  function plannedOccurrenceCleared(p, iso) {
    if (p.lastClearedAt) return iso <= p.lastClearedAt;
    return !!p.createdAt && iso < p.createdAt;
  }

  // Copia ya creada de esa rutina para esa ocurrencia (o undefined)
  function plannedCopyFor(p, iso) {
    return tasks.find(
      (t) => t.sourcePlannedId === p.id && t.occurrenceDate === iso
    );
  }

  // Rutinas que tocan ese día, repartidas en las que ya tienen tarea real
  // (`copias`, entradas de día como las demás) y las que aún no (`previas`).
  function agendaRutinasFor(iso) {
    const copias = [];
    const previas = [];
    planned.forEach((p) => {
      if (!plannedOccursOn(p, iso)) return;
      const copia = plannedCopyFor(p, iso);
      // La copia se muestra aunque esté completada: ese día se hizo.
      if (copia) {
        copias.push({ id: copia.id, task: copia, origin: ORIGEN.rutinas });
      } else if (!plannedOccurrenceCleared(p, iso)) {
        previas.push(p);
      }
    });
    return { copias: copias, previas: previas };
  }

  // Fila de una tarea que todavía no existe: apagada y sin casilla, con el asa
  // y la casilla en hueco —alinean la fila con las demás del día y el círculo
  // punteado dice que aún no ha nacido—.
  function agendaPreviaEl(previa, origin, onOpen) {
    const li = createTaskItem(previa, origin, {
      hideCheck: true, // no se completa lo que aún no ha nacido
      hideDate: true, // la fecha ya la lleva la cabecera del día
      hideStar: true,
      onOpen: onOpen,
    });
    li.classList.add("is-previa");
    const asa = document.createElement("span");
    asa.className = "day-handle is-hueco"; // el glifo da el ancho; va invisible
    asa.textContent = "⠿";
    asa.setAttribute("aria-hidden", "true");
    const casilla = document.createElement("span");
    casilla.className = "task-check-hueco";
    casilla.setAttribute("aria-hidden", "true");
    li.prepend(asa, casilla);
    return li;
  }

  // Rutina prevista: con el color de la categoría de su rutina. Al tocarla se
  // abre la rutina, porque la tarea todavía no existe.
  function agendaRutinaPreviaEl(p, iso) {
    return agendaPreviaEl(
      {
        id: "rutina:" + p.id + ":" + iso,
        text: p.text,
        done: false,
        sourcePlannedId: p.id, // de aquí saca el color de su categoría
        occurrenceDate: iso,
      },
      ORIGEN.rutinas,
      () => openPlannedNote(p.id)
    );
  }

  /* ---------- Tareas que App tareas creará más adelante ----------
     Sus plantillas (`detail-tasks`) se ven en los días de la Agenda que aún no
     han llegado, igual que nuestras rutinas. Solo a futuro: hoy y los días
     pasados enseñan lo que existe de verdad, para que una tarea que se creó y
     se borró no vuelva aquí como si estuviera por venir.
     De App lactancia no se previsualiza nada: sus tareas no repiten por día de
     la semana, nacen de lo que se va registrando.

     OJO: `atOccursOn` es una RÉPLICA de las reglas de App tareas. Vive en la
     otra app y puede cambiar sin que esta se entere; si allí se tocan las
     repeticiones, hay que repasarla. */

  const AT_REPEATS = [
    "daily",
    "weekly",
    "monthly",
    "quarterly",
    "yearly",
    "biannually",
  ];

  // Meses completos entre dos fechas ISO, por año y mes (como App tareas)
  function mesesEntreISO(isoA, isoB) {
    const a = isoA.split("-").map(Number);
    const b = isoB.split("-").map(Number);
    return (b[0] - a[0]) * 12 + (b[1] - a[1]);
  }

  // ¿Esta plantilla de App tareas tiene una ocurrencia ese día? Dos avisos:
  //  - Su `date` es la FECHA DE INICIO. Antes de ella no hay ocurrencias, y
  //    mensual/trimestral/anual/bienal la necesitan, porque el día (o el día y
  //    el mes) de la repetición salen de ella. Sin fecha, no repiten.
  //  - App tareas no recorta el día al máximo del mes: una mensual del 31 no
  //    tiene ocurrencia en los meses de 30. Aquí igual, para no anunciar lo que
  //    su app no va a crear.
  function atOccursOn(t, iso) {
    if (!t || !atIsCristina(t) || t.enabled === false) return false;
    if (AT_REPEATS.indexOf(t.repeat) === -1) return false;
    // Las que alternan con otras dependen del historial de App tareas (a cuál
    // le tocó la vez anterior), que no tenemos: nunca se anuncian.
    if (t.alternaTareas) return false;
    const inicio = typeof t.date === "string" ? t.date : "";
    if (inicio && inicio > iso) return false;
    if (t.repeat === "daily") return true;
    if (t.repeat === "weekly") {
      // '0'=Domingo … '6'=Sábado en App tareas; 1=Lunes … 7=Domingo aquí
      if (t.weekday === "" || t.weekday == null) return false;
      return (Number(t.weekday) === 0 ? 7 : Number(t.weekday)) === dowOf(iso);
    }
    if (!inicio) return false; // el resto no sabe qué día le toca
    if (t.repeat === "monthly") return inicio.slice(8) === iso.slice(8);
    if (t.repeat === "quarterly") {
      if (inicio.slice(8) !== iso.slice(8)) return false;
      return mesesEntreISO(inicio, iso) % 3 === 0;
    }
    if (t.repeat === "yearly") return inicio.slice(5) === iso.slice(5);
    if (t.repeat === "biannually") {
      if (inicio.slice(5) !== iso.slice(5)) return false;
      const años = Number(iso.slice(0, 4)) - Number(inicio.slice(0, 4));
      return años % 2 === 0;
    }
    return false;
  }

  function agendaAtPreviasFor(iso) {
    if (iso <= todayISO()) return []; // solo los días que están por venir
    // Las que App tareas ya creó para ese día: su plantilla no se repite aquí.
    // La marca fiable es `seriesId` (el id de la plantilla); el texto vale de
    // apoyo para las creadas antes de que App tareas lo guardara.
    const creadas = atRaw.filter(
      (t) => t && atIsCristina(t) && t.addedDate === iso
    );
    return atDetailRaw.filter((plantilla) => {
      if (!atOccursOn(plantilla, iso)) return false;
      const titulo = (plantilla.title || "").trim();
      if (!titulo) return false;
      return !creadas.some(
        (t) =>
          (plantilla.id && t.seriesId === plantilla.id) ||
          (t.text || "").trim() === titulo
      );
    });
  }

  // Se pinta con el amarillo de App tareas y no se abre: esas tareas se editan
  // allí, igual que en la Previsión semanal.
  function agendaAtPreviaEl(plantilla, iso) {
    const li = agendaPreviaEl(
      {
        id: "at-plantilla:" + (plantilla.id || plantilla.title) + ":" + iso,
        text: (plantilla.title || "").trim(),
        done: false,
      },
      ORIGEN.appTareas,
      () => {} // no se abre desde aquí
    );
    li.classList.add("is-at", "is-external");
    if (atPlantillaEsMaternidad(plantilla)) li.classList.add("is-at-mama");
    return li;
  }

  /* ---------- Lista combinada de un día (Agenda + tareas con fecha) ----------
     La misma lista se pinta en la pestaña Agenda (un día por sección) y en la
     sección automática "Durante el día" de Hoy (el día de hoy). El orden manual
     vive en `dayOrder[dow]` (ids mezclados), así que arrastrar en cualquiera de
     las dos pestañas mueve la tarea también en la otra. */

  // Entradas de ese día ya ordenadas: {id, agenda} o {id, task, origin}.
  // Lo que no esté en `dayOrder` va al final, en el orden por defecto.
  // `extra` (opcional): entradas que llegan por otra vía —las fijadas con
  // "Añadir a Hoy", que salen sin depender de la fecha—. Se mezclan con el
  // resto antes de ordenar, así que comparten orden manual y arrastre. Una
  // fijada que además tenga la fecha del día ya viene arriba: no se repite.
  function dayEntries(dow, iso, extra) {
    const entries = agenda
      .filter((a) => a.day === dow)
      .map((a) => ({ id: a.id, agenda: a }));
    agendaDatedFor(iso).forEach((e) =>
      entries.push({ id: e.task.id, task: e.task, origin: e.origin })
    );
    (extra || []).forEach((e) => {
      if (!entries.some((x) => x.id === e.id)) entries.push(e);
    });
    const order = dayOrder[String(dow)] || [];
    const pos = {};
    order.forEach((id, i) => (pos[id] = i));
    return entries
      .map((e, i) => ({ e: e, i: i }))
      .sort((a, b) => {
        const pa = pos[a.e.id] === undefined ? Infinity : pos[a.e.id];
        const pb = pos[b.e.id] === undefined ? Infinity : pos[b.e.id];
        return pa === pb ? a.i - b.i : pa - pb;
      })
      .map((x) => x.e);
  }

  function dayEntryDone(e) {
    return e.agenda ? !!e.agenda.done : !!e.task.done;
  }

  // Tareas con "Añadir a Hoy" (`hoyDia`): las copias de rutinas que nacen ahí
  // y las que se fijan a mano desde su formulario. Van arriba de "Durante el
  // día" y no se reordenan, y salen tengan la fecha que tengan o ninguna. Las
  // completadas solo se ven el día en que se marcaron, para que la lista
  // amanezca limpia.
  function hoyPinnedTasks() {
    const out = [];
    [tasks, digital, desarrollos, recados, compras, conFer].forEach((lista) => {
      lista.forEach((t) => {
        // En espera (por fecha o a mano) manda sobre el fijado: la tarea no
        // asoma por Hoy hasta que salga de "En espera". Lo mismo si su proyecto
        // no está en curso.
        if (isTaskWaiting(t) || isTaskProyectoParado(t)) return;
        if (t.hoyDia && (!t.done || t.completedAt === todayISO())) out.push(t);
      });
    });
    // Las de otras apps, con el mismo criterio: pendientes, y las completadas
    // hoy se quedan tachadas hasta que cambie el día. Lactancia trae su propia
    // fecha de completado; la de App tareas la apuntamos nosotros al marcarla.
    // Van en el orden de su app, SIN separar hechas de pendientes: en dos
    // grupos, completar una la movería de grupo y saltaría de sitio en la lista.
    const lactOrden = {};
    (lactRaw["tareas-mama"] || []).forEach((x, i) => (lactOrden[x.id] = i));
    // Las de un día que aún no ha llegado (completadas por adelantado desde
    // "Rutinas de mañana") no salen: son de mañana.
    const hoyISO = todayISO();
    lactPending()
      .concat(lactDone().filter((t) => t.completedAt === hoyISO))
      .filter((t) => !(t.dia && t.dia > hoyISO))
      .filter((t) => isHoyFijada(t) || externAutoHoy(t))
      .sort((a, b) => lactOrden[a._lact.id] - lactOrden[b._lact.id])
      .forEach((t) => out.push(t));
    atareasPending()
      .concat(atareasDone().filter((t) => fijadaDoneOf(t) === hoyISO))
      .filter((t) => !(t._at.date && t._at.date > hoyISO))
      .filter((t) => isHoyFijada(t) || externAutoHoy(t))
      .sort((a, b) => a._at.index - b._at.index)
      .forEach((t) => out.push(t));
    return out;
  }

  // Procedencia de una tarea fijada, para su 2ª línea. Las de otras apps son las
  // únicas sin etiqueta: ya se anuncian con su indicador (🍼 / 🏠), su color de
  // fondo y su propio byline.
  function hoyPinnedOrigin(t) {
    // Las de lactancia que crea su app sola (copias de su plantilla, las del
    // baño) son rutinas suyas, y así se anuncian. Una suelta, escrita a mano
    // allí, no lo es.
    if (t._lact) return t.auto ? ORIGEN.rutinas : null;
    // Lo mismo en App tareas: las que nacen de una plantilla suya son rutinas.
    if (t._at) return t.auto ? ORIGEN.rutinas : null;
    if (t.sourcePlannedId) return ORIGEN.rutinas;
    return origenDeLista(t);
  }

  /* ---------- "Añadir a Hoy" en tareas de otras apps ----------
     Las de lactancia y App tareas no son objetos nuestros: se reconstruyen en
     cada render a partir del nodo de la otra app, así que no se les puede
     colgar un `hoyDia` como a las nuestras. El fijado vive en `hoyFijadas`,
     en nuestro propio nodo: no escribimos nada en los datos de esas apps. */

  // Clave con la que se recuerda una tarea externa. Ojo: no vale su `id` de
  // pantalla. El de App tareas es la posición en el array (`at:3`), porque esa
  // app no da ids; en cuanto añade, borra o reordena algo, esa posición pasa a
  // ser de otra tarea y el fijado señalaría a la equivocada. Su texto es lo que
  // la identifica de verdad, y si lo cambian allí el fijado se pierde sin más
  // (fallo seguro: nunca acaba fijada otra tarea). Lactancia sí tiene id propio.
  // Las de "antes de la extracción" quedan fuera: ya tienen su sección en Hoy.
  function hoyExternKey(task) {
    if (!task) return null;
    if (task._lact) {
      if (task._lact.node === LACT_NODE_EXTRA) return null;
      return "lact:" + task._lact.node + ":" + task._lact.id;
    }
    if (task._at) {
      const texto = (task.text || "").trim();
      if (!texto) return null;
      // Con el texto solo no basta: una rutina de App tareas son varias tareas
      // con el MISMO texto y distinta fecha, así que una clave por texto las
      // fijaba todas a la vez (y sacaba a Hoy las repeticiones ya completadas).
      // Con la fecha delante, la clave señala una ocurrencia concreta. El
      // prefijo es "atd:" y no "at:" para que distinguir el formato viejo del
      // nuevo sea mirar el prefijo, sin depender de cómo venga la fecha.
      return "atd:" + (task._at.date || "") + ":" + texto;
    }
    return null;
  }

  /* Cada registro de `hoyFijadas` es la clave sola ("lact:…", "at:…") o bien
     {k, d}: la clave más el día en que se completó. La fecha solo hace falta
     para App tareas, que no guarda cuándo se completa algo; sin ella no habría
     forma de saber si la marcamos hoy y de dejarla tachada en "Durante el día"
     hasta que cambie el día. Lactancia sí trae la suya. Se admite la forma
     antigua (solo texto) para no migrar nada. */
  function fijadaKey(x) {
    if (typeof x === "string") return x || null;
    return x && typeof x === "object" && x.k ? x.k : null;
  }
  function fijadaDoneAt(x) {
    return x && typeof x === "object" && x.d ? x.d : null;
  }
  // `p`: el día en que se pospuso a mañana (ver `isTaskPostponed`)
  function fijadaPostponedAt(x) {
    return x && typeof x === "object" && x.p ? x.p : null;
  }
  // `a`: el registro existe SOLO para guardar estado (el día en que se pospuso,
  // por ejemplo) de una tarea que va a Hoy porque lo dice su propia app, no
  // porque la fijáramos aquí. No cuenta como fijado.
  // `s`: la sección propia de Hoy elegida en su panel (sin ella, "Durante el
  // día"; ver `hoySeccionDeTarea`)
  function fijadaSeccionAt(x) {
    return x && typeof x === "object" && x.s ? x.s : null;
  }
  // `x`: quitada de Hoy desde su panel, aunque su app la mande allí
  function fijadaQuitadaAt(x) {
    return !!(x && typeof x === "object" && x.x);
  }
  function fijadaIsAuto(x) {
    return !!(x && typeof x === "object" && x.a);
  }
  // Normaliza el registro que llega de la nube o de IndexedDB y tira las
  // claves de App tareas del formato viejo ("at:<texto>", sin fecha): fijaban
  // todas las ocurrencias de una rutina a la vez. Lo que se hubiera fijado así
  // hay que volver a marcarlo, que es una casilla.
  function normalizeFijadas(arr) {
    return (Array.isArray(arr) ? arr : []).filter((x) => {
      const k = fijadaKey(x);
      if (!k) return false;
      return k.indexOf("at:") !== 0; // "at:" = formato viejo; "atd:"/"lact:" no
    });
  }

  function fijadaIndex(key) {
    for (let i = 0; i < hoyFijadas.length; i++) {
      if (fijadaKey(hoyFijadas[i]) === key) return i;
    }
    return -1;
  }

  function isHoyFijada(task) {
    const key = hoyExternKey(task);
    if (!key) return false;
    const i = fijadaIndex(key);
    return i !== -1 && !fijadaIsAuto(hoyFijadas[i]);
  }

  function setHoyFijada(task, on) {
    const key = hoyExternKey(task);
    if (!key) return;
    const i = fijadaIndex(key);
    if (on && i === -1) hoyFijadas.push(key);
    else if (on && fijadaIsAuto(hoyFijadas[i])) {
      // Había registro, pero solo de estado: pasa a ser un fijado de verdad
      const reg = Object.assign({}, hoyFijadas[i]);
      delete reg.a;
      hoyFijadas[i] = reg;
    } else if (!on && i !== -1) hoyFijadas.splice(i, 1);
    else return; // ya estaba como toca
    saveHoyFijadas();
  }

  // Reescribe un registro cambiando solo los campos que se le pasan y
  // conservando el resto: `d` (completada) y `p` (pospuesta) son
  // independientes. Sin ninguno de los dos se guarda la clave sola, que es la
  // forma corta de siempre.
  // Devuelve cómo queda un registro al cambiarle solo los campos indicados,
  // conservando el resto. `null` significa que el registro ya no hace falta.
  // Si no había registro se crea uno de solo estado (`a`): la tarea va a Hoy
  // porque lo dice su app, y fijarla no es cosa nuestra.
  function fijadaConCampos(actual, key, campos) {
    const d = "d" in campos ? campos.d : fijadaDoneAt(actual);
    const p = "p" in campos ? campos.p : fijadaPostponedAt(actual);
    const sec = "s" in campos ? campos.s : fijadaSeccionAt(actual);
    const quitada = "x" in campos ? campos.x : fijadaQuitadaAt(actual);
    const auto = actual ? fijadaIsAuto(actual) : true;
    if (!d && !p && !sec && !quitada) return auto ? null : key;
    const reg = { k: key };
    if (auto) reg.a = 1;
    if (d) reg.d = d;
    if (p) reg.p = p;
    if (sec) reg.s = sec;
    if (quitada) reg.x = 1;
    return reg;
  }

  function setFijadaCampos(key, campos) {
    const i = fijadaIndex(key);
    const reg = fijadaConCampos(i === -1 ? null : hoyFijadas[i], key, campos);
    if (i === -1) {
      if (!reg) return; // nada que guardar
      hoyFijadas.push(reg);
    } else if (!reg) hoyFijadas.splice(i, 1);
    else hoyFijadas[i] = reg;
    saveHoyFijadas();
  }

  // Apunta (o borra) el día en que se completó una fijada de App tareas, para
  // que se quede tachada en Hoy hasta que cambie el día.
  function setFijadaDone(task, iso) {
    const key = hoyExternKey(task);
    if (key) setFijadaCampos(key, { d: iso || null });
  }
  // El día en que se completó, si lo tenemos apuntado
  function fijadaDoneOf(task) {
    const key = hoyExternKey(task);
    if (!key) return null;
    const i = fijadaIndex(key);
    return i === -1 ? null : fijadaDoneAt(hoyFijadas[i]);
  }

  // Lo mismo para "Posponer a mañana" de una fijada de otra app.
  function setFijadaPostponed(task, iso) {
    const key = hoyExternKey(task);
    if (key) setFijadaCampos(key, { p: iso || null });
  }
  // Quitada de Hoy (o devuelta) una de otra app que su app manda a Hoy
  function setFijadaQuitada(task, on) {
    const key = hoyExternKey(task);
    if (key) setFijadaCampos(key, { x: on ? 1 : null });
  }
  function fijadaQuitadaOf(task) {
    const key = hoyExternKey(task);
    if (!key) return false;
    const i = fijadaIndex(key);
    return i !== -1 && fijadaQuitadaAt(hoyFijadas[i]);
  }

  // Sección de Hoy de una de otra app (o null: "Durante el día")
  function setFijadaSeccion(task, id) {
    const key = hoyExternKey(task);
    if (key) setFijadaCampos(key, { s: id || null });
  }
  function fijadaSeccionOf(task) {
    const key = hoyExternKey(task);
    if (!key) return null;
    const i = fijadaIndex(key);
    return i === -1 ? null : fijadaSeccionAt(hoyFijadas[i]);
  }

  function fijadaPostponedOf(task) {
    const key = hoyExternKey(task);
    if (!key) return null;
    const i = fijadaIndex(key);
    return i === -1 ? null : fijadaPostponedAt(hoyFijadas[i]);
  }

  /* Mantiene el apunte de "completada" de las fijadas de App tareas al día:
     `d` puesto equivale a "está completada", y su valor es el día en que la
     vimos así por primera vez. Hace falta porque esa app no guarda cuándo se
     completa nada y se puede marcar (o desmarcar) desde ella, sin pasar por
     `toggleAtDone`. Sin esto, una fijada que ya estaba hecha al fijarla no
     tenía fecha y desaparecía de Hoy en vez de quedarse tachada. */
  function reconcileFijadasDone() {
    let cambios = false;
    atareasDone().forEach((t) => {
      const key = hoyExternKey(t);
      const i = key ? fijadaIndex(key) : -1;
      if (i === -1) {
        // Va a Hoy por su plantilla y no tenía registro: se crea uno de solo
        // estado (`a`). Solo si es la de hoy: no sabemos cuándo se completaron
        // las de días anteriores, y apuntarles hoy las sacaría todas a Hoy.
        if (key && atAutoHoy(t) && t._at.date === todayISO()) {
          hoyFijadas.push(fijadaConCampos(null, key, { d: todayISO() }));
          cambios = true;
        }
        return;
      }
      if (fijadaDoneAt(hoyFijadas[i])) return;
      // Completada: se apunta hoy, sin tocar lo demás (p. ej. el posponer)
      hoyFijadas[i] = fijadaConCampos(hoyFijadas[i], key, { d: todayISO() });
      cambios = true;
    });
    atareasPending().forEach((t) => {
      const key = hoyExternKey(t);
      const i = key ? fijadaIndex(key) : -1;
      if (i === -1 || !fijadaDoneAt(hoyFijadas[i])) return;
      // Vuelve a estar pendiente: se borra el apunte de completada
      const reg = fijadaConCampos(hoyFijadas[i], key, { d: null });
      if (reg) hoyFijadas[i] = reg;
      else hoyFijadas.splice(i, 1);
      cambios = true;
    });
    if (cambios) saveHoyFijadas();
    return cambios;
  }

  // Las fijadas con el formato de entrada de día, para mezclarlas con el resto
  // de "Durante el día". `pinned` las distingue al pintarlas: a diferencia de
  // las demás, su fecha (si tiene) no es la del día, así que se sigue viendo.
  function hoyPinnedEntries() {
    // Las que van a una sección propia de Hoy no entran en "Durante el día"
    return hoyPinnedTasks()
      .filter((t) => !hoySeccionDeTarea(t))
      .map((t) => ({
      id: t.id,
      task: t,
      origin: hoyPinnedOrigin(t),
      pinned: true,
    }));
  }

  // En Hoy conviven las tres procedencias, así que cada tarea lleva la suya en
  // la 2ª línea. En la Agenda la procedencia "Agenda" sería redundante.
  function dayEntryEl(e, from) {
    const li = e.agenda
      ? agendaItem(e.agenda, from === "hoy" ? "Agenda" : null)
      : createTaskItem(e.task, e.origin, {
          // La fecha sobra cuando es la que coloca la tarea en este día; en
          // una fijada no lo es, así que ahí sí se muestra. `keepByline`: la
          // 2ª línea de una tarea de otra app que no es su fecha (ver
          // `agendaExternasFor`).
          hideDate: !e.pinned && !e.keepByline,
          hideStar: true,
          // En Hoy, sin el fondo de destacada (ni por la ★ propia ni por su
          // proyecto)
          sinDestacado: from === "hoy",
          // Dentro de Hoy el distintivo sobra; en la Agenda sí informa.
          hideHoy: from === "hoy",
          dragHandle: true,
        });
    li.classList.add("day-item"); // clase común: el arrastre las mezcla
    // Pospuesta: solo se atenúa en Hoy, que es donde significa algo. En la
    // Agenda la tarea se sigue viendo normal.
    if (from === "hoy" && !e.agenda && isTaskPostponed(e.task))
      li.classList.add("is-postponed");
    return li;
  }

  // Pinta la lista de un día y habilita el arrastre. `from` es la pestaña que
  // la pinta ("hoy" / "agenda"), para refrescar solo la otra al soltar.
  // `todos` (opcional): los ids de todo el día, si `entries` es solo una parte
  // (en la Agenda, las tareas en su columna y las rutinas en su modal).
  function renderDayList(ul, dow, entries, from, todos) {
    entries.forEach((e) => ul.appendChild(dayEntryEl(e, from)));
    enableReorder(ul, "day-item", null, null, "day-handle", (ids) =>
      setDayOrder(dow, todos ? mezclarDayOrder(dow, ids, todos) : ids, from)
    );
  }

  // El orden del día con `ids` (una parte) recolocados entre sí, en los
  // puestos que ya ocupaban: el resto no se mueve
  function mezclarDayOrder(dow, ids, todos) {
    const deHoy = dow === dowOf(todayISO()); // Hoy guarda ahí también los suyos
    const base = (dayOrder[String(dow)] || []).filter(
      (id) => deHoy || todos.indexOf(id) !== -1
    );
    todos.forEach((id) => {
      if (base.indexOf(id) === -1) base.push(id);
    });
    const mios = new Set(ids);
    let i = 0;
    return base.map((id) => (mios.has(id) ? ids[i++] : id));
  }

  function setDayOrder(dow, ids, from) {
    if (ids.length) dayOrder[String(dow)] = ids;
    else delete dayOrder[String(dow)];
    saveDayOrder();
    // La pestaña desde la que se arrastra ya tiene el DOM en su sitio; se
    // repinta solo la otra (repintar la de origen se cargaría el "click" que
    // se anula tras soltar y abriría el detalle de la tarea).
    if (from === "hoy") renderAgenda();
    else renderHoyView();
  }

  // "4 ago" para la cabecera de cada día
  function agendaShortDate(iso) {
    const p = iso.split("-").map(Number);
    return p[2] + " " + mesCorto(iso); // "4 ago", sin año: ya lo da la semana
  }

  function deleteAgenda(id) {
    rememberDeleted(id); // que no vuelva si la nube aún no se enteró
    agenda = agenda.filter((a) => a.id !== id);
    saveAgenda();
    renderAgenda();
  }

  function toggleAgenda(id) {
    const item = agenda.find((a) => a.id === id);
    if (!item) return;
    item.done = !item.done;
    saveAgenda();
    renderAgenda();
    renderHoy(); // "Durante el día" muestra estas tareas
  }

  // Fila de una tarea: asa + checkbox + texto (abre sus ajustes al tocarlo).
  // `origin` (opcional): procedencia en la 2ª línea. En Hoy se pasa "Agenda",
  // para distinguirlas de las de Tareas/Recados; en la propia Agenda sobra.
  function agendaItem(item, origin) {
    const li = document.createElement("li");
    li.className = "agenda-item" + (item.done ? " is-done" : "");
    li.dataset.id = item.id;

    const handle = dayHandleEl();

    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "task-check";
    check.checked = !!item.done;
    check.setAttribute("aria-label", "Marcar como completada");
    check.addEventListener("change", () => toggleAgenda(item.id));

    const main = document.createElement("div");
    main.className = "agenda-item-main";
    main.addEventListener("click", () => openAgendaDetail(item.id));

    const text = document.createElement("span");
    text.className = "agenda-item-text";
    text.textContent = item.text;
    main.appendChild(text);

    if (origin) {
      const dateLine = document.createElement("span");
      dateLine.className = "task-date";
      const originEl = document.createElement("span");
      originEl.className = "task-origin";
      originEl.textContent = origin;
      dateLine.appendChild(originEl);
      main.appendChild(dateLine);
    }

    const more = document.createElement("span");
    more.className = "hoy-item-more";
    more.textContent = "›";
    more.setAttribute("aria-hidden", "true");

    li.append(handle, check, main, more);
    return li;
  }

  /* ---------- Eventos del calendario de iOS ----------
     Un atajo del iPhone lee los eventos y los deja en
     `recordatorios/calendarioIOS`: {actualizado, eventos}. `eventos` es un
     texto, una línea por evento:
       inicio;fin;todo el día;calendario;título
     con las fechas como 2026-12-17T10:30 y "todo el día" como lo diga iOS (Sí /
     No). El título va el último: puede llevar ";". En la Agenda salen en su
     día, de solo lectura. */
  var calIOS = { actualizado: "", eventos: [] };

  function calIOSLeer(raw) {
    const iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;
    const eventos = [];
    String((raw && raw.eventos) || "")
      .split(/\r?\n/)
      .forEach((linea) => {
        const p = linea.split(";");
        if (p.length < 5) return;
        const inicio = p[0].trim();
        if (!iso.test(inicio)) return;
        const fin = iso.test(p[1].trim()) ? p[1].trim() : inicio;
        const desde = inicio.slice(0, 10);
        let hasta = fin.slice(0, 10);
        // Acabar a las 0:00 es acabar el día anterior
        if (hasta > desde && fin.slice(11, 16) === "00:00")
          hasta = addDaysISO(hasta, -1);
        eventos.push({
          desde: desde,
          hasta: hasta < desde ? desde : hasta,
          hora: inicio.slice(11, 16),
          horaFin: fin.slice(11, 16),
          todoElDia: /^(s[ií]|yes|true|1)$/i.test(p[2].trim()),
          calendario: p[3].trim(),
          titulo: p.slice(4).join(";").trim() || "Sin título",
        });
      });
    const act = String((raw && raw.actualizado) || "").trim();
    return { actualizado: iso.test(act) ? act : "", eventos: eventos };
  }

  // Los de un día: primero los de todo el día y luego por hora. Uno de varios
  // días sale en todos, con la hora solo en el primero (la de inicio) y en el
  // último (la de fin).
  function calIOSHora(e, iso) {
    if (e.todoElDia) return "Todo el día";
    if (e.desde === e.hasta)
      return e.hora === e.horaFin ? e.hora : e.hora + " – " + e.horaFin;
    if (iso === e.desde) return "Desde las " + e.hora;
    if (iso === e.hasta && e.horaFin !== "00:00") return "Hasta las " + e.horaFin;
    return "Todo el día";
  }

  function calIOSDe(iso) {
    const orden = (e) =>
      calIOSHora(e, iso) === "Todo el día" ? "" : iso === e.desde ? e.hora : "00:00";
    return calIOS.eventos
      .filter((e) => e.desde <= iso && iso <= e.hasta)
      .sort((a, b) => orden(a).localeCompare(orden(b)));
  }

  function calIOSListaEl(eventos, iso) {
    const ul = document.createElement("ul");
    ul.className = "agenda-eventos";
    ul.setAttribute("aria-label", "Eventos del calendario");
    eventos.forEach((e) => {
      const li = document.createElement("li");
      li.className = "agenda-evento";
      if (e.calendario) li.title = "Calendario: " + e.calendario;
      const hora = document.createElement("span");
      hora.className = "agenda-evento-hora";
      hora.textContent = calIOSHora(e, iso);
      li.append(hora, e.titulo);
      ul.appendChild(li);
    });
    return ul;
  }

  // "Calendario de iOS actualizado hoy a las 8:00", para notar si el atajo
  // deja de ejecutarse
  function pintarCalIOSFecha() {
    const el = document.getElementById("agenda-calendario");
    const act = calIOS.actualizado;
    el.hidden = !act;
    if (!act) return;
    el.textContent =
      "Calendario de iOS actualizado " +
      (act.slice(0, 10) === todayISO() || act.slice(0, 10) === addDaysISO(todayISO(), -1)
        ? ""
        : "el ") +
      formatDateRel(act.slice(0, 10)) +
      " a las " +
      act.slice(11, 16);
  }

  // Al entrar en la Agenda, si las columnas no caben, se deja la de hoy a la
  // vista. En cuanto se pinta con la vista delante, se apaga.
  let agendaIrAHoy = false;

  // Días plegados de la Agenda (solo en móvil, donde van uno debajo de otro).
  // Valen para la semana en la que se plegaron: con la semana nueva (de
  // domingo a lunes) todos vuelven a salir desplegados. Solo en este
  // dispositivo (localStorage): `{lunes, dias: [1..7]}`.
  const AGENDA_PLEGADOS_KEY = "recordatorios-agenda-plegados";
  function agendaPlegados() {
    try {
      const g = JSON.parse(localStorage.getItem(AGENDA_PLEGADOS_KEY) || "null");
      if (g && g.lunes === agendaWeekStart() && Array.isArray(g.dias))
        return g.dias;
    } catch (e) {
      /* lo guardado no se lee: todos desplegados */
    }
    return [];
  }
  function toggleAgendaPlegado(dow) {
    const dias = agendaPlegados();
    const i = dias.indexOf(dow);
    if (i === -1) dias.push(dow);
    else dias.splice(i, 1);
    try {
      localStorage.setItem(
        AGENDA_PLEGADOS_KEY,
        JSON.stringify({ lunes: agendaWeekStart(), dias })
      );
    } catch (e) {
      /* sin localStorage: el plegado dura hasta repintar */
    }
  }

  function renderAgenda() {
    if (!agendaSectionsEl) return;
    const scrollX = agendaSectionsEl.scrollLeft; // repintar lo pondría a 0
    const today = dowOf(todayISO());
    const monday = agendaWeekStart();
    pintarCalIOSFecha();
    const plegados = agendaPlegados();

    agendaSectionsEl.innerHTML = "";
    AGENDA_DAYS.forEach((d, i) => {
      const iso = addDaysISO(monday, i); // fecha real de ese día esta semana
      const wrap = document.createElement("section");
      wrap.className =
        "agenda-section" +
        (d.day === today ? " is-today" : "") +
        (plegados.indexOf(d.day) !== -1 ? " is-plegado" : "");

      // En móvil el título pliega y despliega el día (en escritorio, con
      // las columnas, no: el triángulo no se ve y el toque no hace nada)
      const title = document.createElement("h2");
      title.className = "agenda-title";
      const chev = document.createElement("span");
      chev.className = "agenda-chevron";
      chev.setAttribute("aria-hidden", "true");
      chev.textContent = "▼";
      title.append(chev, d.name);
      title.addEventListener("click", () => {
        if (!window.matchMedia("(max-width: 767px)").matches) return;
        toggleAgendaPlegado(d.day);
        wrap.classList.toggle("is-plegado");
      });
      const date = document.createElement("span");
      date.className = "agenda-date";
      date.textContent = agendaShortDate(iso);
      title.appendChild(date);
      if (d.day === today) {
        const badge = document.createElement("span");
        badge.className = "agenda-today-badge";
        badge.textContent = "Hoy";
        title.appendChild(badge);
      }
      wrap.appendChild(title);

      // Las rutinas de ese día no van en la lista: se ven en su modal
      const dia = agendaDia(d.day, iso);
      if (dia.numRutinas) {
        const ver = document.createElement("button");
        ver.type = "button";
        ver.className = "agenda-rutinas-btn";
        const num = document.createElement("span");
        num.className = "agenda-rutinas-num";
        num.textContent = dia.numHechas + "/" + dia.numRutinas;
        num.title = "Hechas del total";
        ver.append("Ver rutinas", num);
        ver.addEventListener("click", () => openAgendaRutinas(d.day, iso));
        wrap.appendChild(ver);
      } else {
        // Sin rutinas, un texto que ocupa lo mismo que el botón: las tareas
        // empiezan a la misma altura en todos los días
        const sin = document.createElement("div");
        sin.className = "agenda-rutinas-btn is-vacio";
        sin.textContent = "No hay rutinas";
        wrap.appendChild(sin);
      }

      // Los eventos del calendario de iOS de ese día
      const eventos = calIOSDe(iso);
      if (eventos.length) wrap.appendChild(calIOSListaEl(eventos, iso));

      // Tareas de Agenda de ese día + tareas, compras y recados con fecha
      // exacta en ese día de la semana en curso, en el orden manual común con
      // Hoy.
      const ul = document.createElement("ul");
      ul.className = "task-list";
      wrap.appendChild(ul);
      renderDayList(ul, d.day, dia.tareas, "agenda", dia.ids);

      // Crear una con el formulario completo, o traer una de las listas, en
      // este día (en uno ya pasado, no). Al pie de la columna
      if (iso >= todayISO()) {
        const pie = document.createElement("div");
        pie.className = "agenda-pie";
        const nueva = document.createElement("button");
        nueva.type = "button";
        nueva.className = "agenda-asignar-btn";
        nueva.textContent = "Nueva tarea";
        nueva.title = "Crear una tarea para el " + d.name.toLowerCase();
        nueva.addEventListener("click", () => openFabEnDia(iso));
        pie.appendChild(nueva);

        const asignar = document.createElement("button");
        asignar.type = "button";
        asignar.className = "agenda-asignar-btn";
        asignar.textContent = "Asignar tarea";
        asignar.title = "Asignar a " + d.name + " una tarea de tus listas";
        asignar.addEventListener("click", () => openAgendaAsignar(d.day, iso));
        pie.appendChild(asignar);
        wrap.appendChild(pie);
      }

      agendaSectionsEl.appendChild(wrap);
    });

    agendaSectionsEl.scrollLeft = scrollX;
    const hoyEl = agendaSectionsEl.querySelector(".is-today");
    if (agendaIrAHoy && hoyEl && agendaSectionsEl.clientWidth) {
      agendaIrAHoy = false;
      const cont = agendaSectionsEl.getBoundingClientRect();
      const col = hoyEl.getBoundingClientRect();
      agendaSectionsEl.scrollLeft +=
        col.left - cont.left - (cont.width - col.width) / 2;
    }

    renderAgendaRutinas(); // los modales, si están abiertos
    renderAgendaAsignar();
  }

  /* ---------- Asignar a un día una tarea de las listas ----------
     "Asignar tarea", al final de cada día de la Agenda: un modal con las
     pendientes de las seis listas, agrupadas y con buscador. Tocar una le pone
     la fecha "En fecha" de ese día (lo mismo que en su panel), y el modal sigue
     abierto para asignar más. */
  var agendaAsignarDe = null; // {dow, iso} del día abierto, o null

  function openAgendaAsignar(dow, iso) {
    agendaAsignarDe = { dow: dow, iso: iso };
    const buscar = document.getElementById("agenda-asignar-search");
    buscar.value = "";
    document.getElementById("agenda-asignar-hecho").hidden = true;
    document.getElementById("agenda-asignar-overlay").hidden = false;
    renderAgendaAsignar();
    document.getElementById("agenda-asignar-list").scrollTop = 0;
    buscar.focus();
  }

  function closeAgendaAsignar() {
    agendaAsignarDe = null;
    document.getElementById("agenda-asignar-overlay").hidden = true;
  }

  // ¿Se puede asignar a ese día? No las que ya están en él ni las que no toca
  // hacer: en espera a mano, o retenidas por su proyecto (bloqueadas, en
  // espera, descartadas o de uno parado), que no saldrían en la Agenda
  function agendaAsignable(t, iso) {
    return (
      !t.done &&
      !t.enEspera &&
      !isTaskOnHold(t) &&
      !isTaskProyectoParado(t) &&
      !(t.dateMode === "on" && t.dateStart === iso)
    );
  }

  // La fecha que ya tiene una tarea ("" si ninguna)
  function agendaFechaDe(t) {
    const ini = t.dateStart ? formatDateRel(t.dateStart) : "";
    const fin = t.dateEnd ? formatDateRel(t.dateEnd) : "";
    if (t.dateMode === "on" && ini) return "📅 " + ini;
    if (t.dateMode === "from" && ini) return "A partir de " + ini;
    if (t.dateMode === "before" && ini) return "Antes de " + ini;
    if (t.dateMode === "between" && (ini || fin))
      return "Entre " + (ini || "…") + " y " + (fin || "…");
    return "";
  }

  function asignarADia(t) {
    const { dow, iso } = agendaAsignarDe;
    const entry = findTaskEntry(t.id);
    if (!entry) return;
    // Un plazo o un "a partir de" se perdería: se pregunta antes
    const antes = agendaFechaDe(t);
    if (
      antes &&
      t.dateMode !== "on" &&
      !confirm(
        "«" + t.text + "» ya tiene una fecha: " + antes +
          ". Se cambiará por la de este día. ¿Continuar?"
      )
    )
      return;
    t.dateMode = "on";
    t.dateStart = iso;
    delete t.dateEnd;
    entry.ctx.save();
    const hecho = document.getElementById("agenda-asignar-hecho");
    hecho.textContent =
      "✓ «" + t.text + "» asignada al " +
      AGENDA_DAYS.find((d) => d.day === dow).name.toLowerCase();
    hecho.hidden = false;
    renderAllLists(); // repinta la Agenda y, con ella, este modal
  }

  function renderAgendaAsignar() {
    if (!agendaAsignarDe) return;
    const { dow, iso } = agendaAsignarDe;
    document.getElementById("agenda-asignar-title").textContent =
      "Asignar una tarea · " +
      AGENDA_DAYS.find((d) => d.day === dow).name +
      ", " +
      agendaShortDate(iso);
    const palabras = textoBuscable(
      document.getElementById("agenda-asignar-search").value
    )
      .split(/\s+/)
      .filter(Boolean);
    const ul = document.getElementById("agenda-asignar-list");
    const scroll = ul.scrollTop;
    ul.innerHTML = "";
    COMP_LISTAS.forEach((lista) => {
      const suyas = lista
        .items()
        .filter((t) => agendaAsignable(t, iso))
        .filter((t) => busquedaCoincide(t.text, palabras));
      if (!suyas.length) return;
      const cab = document.createElement("li");
      cab.className = "agenda-asignar-lista";
      cab.textContent = lista.name;
      ul.appendChild(cab);
      suyas.forEach((t) => {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.className = "objetivo-pick-item";
        const nombre = document.createElement("span");
        nombre.className = "objetivo-pick-nombre";
        nombre.textContent = t.text;
        const project = taskProjectOf(t);
        const fecha = agendaFechaDe(t);
        if (project || fecha) {
          const byline = document.createElement("span");
          byline.className = "agenda-asignar-byline";
          if (project) {
            const p = document.createElement("span");
            p.textContent = project.text;
            pintarProyectoCat(p, project);
            byline.appendChild(p);
          }
          if (fecha) byline.append((project ? " · " : "") + fecha);
          nombre.appendChild(byline);
        }
        b.appendChild(nombre);
        b.addEventListener("click", () => asignarADia(t));
        li.appendChild(b);
        ul.appendChild(li);
      });
    });
    ul.scrollTop = scroll;
    const vacio = document.getElementById("agenda-asignar-empty");
    vacio.hidden = !!ul.children.length;
    vacio.textContent = palabras.length
      ? "Ninguna tarea coincide."
      : "No hay tareas pendientes que asignar.";
  }

  document
    .getElementById("agenda-asignar-search")
    .addEventListener("input", renderAgendaAsignar);
  document
    .getElementById("agenda-asignar-close")
    .addEventListener("click", closeAgendaAsignar);
  document
    .getElementById("agenda-asignar-overlay")
    .addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeAgendaAsignar();
    });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && agendaAsignarDe) closeAgendaAsignar();
  });

  /* ---------- Rutinas de un día de la Agenda ("Ver rutinas") ----------
     En la columna van solo las tareas; las rutinas de ese día (las nuestras y
     las de App lactancia y App tareas, también las que aún no han nacido) se
     ven en un modal, con las mismas filas. Comparten el orden del día. */
  function agendaDia(dow, iso) {
    const rutinas = agendaRutinasFor(iso);
    const atPrevias = agendaAtPreviasFor(iso);
    const todo = dayEntries(
      dow,
      iso,
      rutinas.copias.concat(agendaExternasFor(iso))
    );
    const esRutina = (e) =>
      !!e.task && !!(e.task.sourcePlannedId || e.task._lact || e.task._at);
    const suyas = todo.filter(esRutina);
    return {
      ids: todo.map((e) => e.id),
      tareas: todo.filter((e) => !esRutina(e)),
      rutinas: suyas,
      previas: rutinas.previas,
      atPrevias: atPrevias,
      numRutinas: suyas.length + rutinas.previas.length + atPrevias.length,
      numHechas: suyas.filter(dayEntryDone).length,
    };
  }

  var agendaRutinasDe = null; // {dow, iso} del día abierto, o null

  function openAgendaRutinas(dow, iso) {
    agendaRutinasDe = { dow: dow, iso: iso };
    document.getElementById("agenda-rutinas-overlay").hidden = false;
    renderAgendaRutinas();
  }

  function closeAgendaRutinas() {
    agendaRutinasDe = null;
    document.getElementById("agenda-rutinas-overlay").hidden = true;
  }

  function renderAgendaRutinas() {
    if (!agendaRutinasDe) return;
    const { dow, iso } = agendaRutinasDe;
    const dia = agendaDia(dow, iso);
    if (!dia.numRutinas) {
      closeAgendaRutinas();
      return;
    }
    document.getElementById("agenda-rutinas-title").textContent =
      "Rutinas · " +
      AGENDA_DAYS.find((d) => d.day === dow).name +
      ", " +
      agendaShortDate(iso);
    // Lista nueva cada vez: el arrastre se engancha a ella
    const vieja = document.getElementById("agenda-rutinas-list");
    const ul = vieja.cloneNode(false);
    vieja.replaceWith(ul);
    renderDayList(ul, dow, dia.rutinas, "agenda", dia.ids);
    // Las rutinas que aún no tienen tarea van al final: no se completan ni se
    // reordenan (su id no es el de ninguna tarea), solo anuncian lo que toca.
    dia.previas.forEach((p) => ul.appendChild(agendaRutinaPreviaEl(p, iso)));
    // Y lo que App tareas creará los días que aún no han llegado
    dia.atPrevias.forEach((t) => ul.appendChild(agendaAtPreviaEl(t, iso)));
  }

  document
    .getElementById("agenda-rutinas-close")
    .addEventListener("click", closeAgendaRutinas);
  document
    .getElementById("agenda-rutinas-overlay")
    .addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeAgendaRutinas();
    });
  // Escape lo cierra, salvo con algo abierto encima (el panel de una tarea u
  // otro modal), que se cierra primero. En captura, para mirarlo antes de que
  // lo cierre su propio listener.
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "Escape" || !agendaRutinasDe || !overlay.hidden) return;
      if (
        document.querySelector(
          ".fab-overlay:not([hidden]):not(#agenda-rutinas-overlay)"
        )
      )
        return;
      closeAgendaRutinas();
    },
    true
  );

  /* ---------- Ajustes de una tarea de la Agenda ---------- */
  const agendaDetailOverlay = document.getElementById("agenda-detail-overlay");
  const agendaDetailClose = document.getElementById("agenda-detail-close");
  const agendaDetailTitle = document.getElementById("agenda-detail-title");
  const agendaDetailDate = document.getElementById("agenda-detail-date");
  const agendaDetailDelete = document.getElementById("agenda-detail-delete");
  let agendaDetailId = null;

  function getAgendaDetailItem() {
    return agendaDetailId ? agenda.find((a) => a.id === agendaDetailId) : null;
  }

  // Fecha de esta semana que corresponde al día de la tarea
  function agendaDateOf(item) {
    const idx = AGENDA_DAYS.findIndex((d) => d.day === item.day);
    return addDaysISO(agendaWeekStart(), idx === -1 ? 0 : idx);
  }

  function openAgendaDetail(id) {
    const item = agenda.find((a) => a.id === id);
    if (!item) return;
    agendaDetailId = id;
    agendaDetailTitle.value = item.text;
    // Prerellenada con la fecha del día de la semana en curso
    agendaDetailDate.value = agendaDateOf(item);
    agendaDetailOverlay.hidden = false;
    document.body.classList.add("no-scroll");
    autoGrow(agendaDetailTitle);
  }

  function closeAgendaDetail() {
    if (agendaDetailOverlay.hidden) return;
    agendaDetailOverlay.hidden = true;
    agendaDetailId = null;
    document.body.classList.remove("no-scroll");
  }

  agendaDetailClose.addEventListener("click", closeAgendaDetail);
  agendaDetailOverlay.addEventListener("click", (e) => {
    if (e.target === agendaDetailOverlay) closeAgendaDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !agendaDetailOverlay.hidden) closeAgendaDetail();
  });

  // Texto: en memoria mientras se escribe; se persiste al salir del campo.
  agendaDetailTitle.addEventListener("input", () => {
    autoGrow(agendaDetailTitle);
    const item = getAgendaDetailItem();
    const v = agendaDetailTitle.value.trim();
    if (!item || !v) return;
    item.text = v;
    const el = agendaSectionsEl.querySelector(
      '.agenda-item[data-id="' + item.id + '"] .agenda-item-text'
    );
    if (el) el.textContent = v;
  });
  agendaDetailTitle.addEventListener("blur", () => {
    const item = getAgendaDetailItem();
    if (!item) return;
    const v = agendaDetailTitle.value.trim();
    if (v) {
      item.text = v;
      saveAgenda();
    } else {
      agendaDetailTitle.value = item.text;
    }
  });

  // Cambiar la fecha mueve la tarea al día de la semana correspondiente
  agendaDetailDate.addEventListener("change", () => {
    const item = getAgendaDetailItem();
    if (!item) return;
    const v = agendaDetailDate.value;
    if (!v) {
      agendaDetailDate.value = agendaDateOf(item);
      return;
    }
    item.day = dowOf(v);
    saveAgenda();
    renderAgenda();
    agendaDetailDate.value = agendaDateOf(item);
  });

  agendaDetailDelete.addEventListener("click", () => {
    const item = getAgendaDetailItem();
    if (!item) return;
    const id = item.id;
    closeAgendaDetail();
    deleteAgenda(id);
  });

  /* ---------- Proyectos (título, sin completar) ---------- */
  // El enlace de antes (`url`, ya sin campo; solo lo lee `migrarProyectos`),
  // utilizable: completa el esquema si falta y descarta lo que no sea
  // http(s) (un href "javascript:" sería ejecutable al pulsarlo).
  function proyectoUrl(item) {
    const raw = (item.url || "").trim();
    if (!raw) return "";
    const full = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : "https://" + raw;
    return /^https?:\/\//i.test(full) ? full : "";
  }

  // Progreso del proyecto: {done, total, ready, waiting} sobre todas sus tareas
  // (las de las tres listas que admiten proyecto y las que no tienen tipo).
  // `ready` son las ejecutables: pendientes, sin flecha del grafo que las
  // bloquee y sin dejar a mano en espera. `waiting` son justo esas últimas: las
  // que podrían hacerse pero están en espera. Las descartadas quedan fuera de
  // todo, incluido el total: si contasen, el proyecto no llegaría nunca a estar
  // al día. `enListas` son las ejecutables que ya están en Tareas, Compras o
  // Recados (no las sin tipo) y que se ven allí: sin esperar a una fecha ni
  // apartadas a mano en "En espera".
  function proyectoProgreso(id) {
    let done = 0;
    let total = 0;
    let ready = 0;
    let waiting = 0;
    let enListas = 0;
    const bloqueadas = proyectoBlockedIds(proyectos.find((p) => p.id === id));
    const listas = [tasks, digital, desarrollos, recados, compras, conFer, sinTipo, inbox];
    listas.forEach((arr) =>
      arr.forEach((t) => {
        if (t.projectId !== id) return;
        if (!t.done && t.projectState === "descartada") return;
        total++;
        if (t.done) done++;
        else if (bloqueadas.has(t.id)) return; // el diagrama manda: no cuenta
        else if (t.projectState === "espera") waiting++;
        else {
          ready++;
          if (arr !== sinTipo && !isTaskWaiting(t)) enListas++;
        }
      })
    );
    return {
      done: done,
      total: total,
      ready: ready,
      waiting: waiting,
      enListas: enListas,
    };
  }

  // `extra` (opcional): { plazo, desorden }. Como en los ajustes, el plazo de
  // por defecto y el desorden apagado no se guardan.
  function addProyecto(text, category, tipo, extra) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const x = extra || {};
    const nuevo = {
      id: newId(),
      text: trimmed,
      category: category || "",
    };
    // El modal siempre manda uno; la guarda es por si acaso
    if (tipo) nuevo.tipo = tipo;
    // Sin `status` es Empezado (`curso`), como en los ajustes
    setProyectoEstado(nuevo, x.estado);
    if (x.plazo && x.plazo !== PROYECTO_PLAZO_DEF) nuevo.plazo = x.plazo;
    if (x.desorden) nuevo.desorden = true;
    if (x.cola) setProyectoCola(nuevo, true); // la última de la cola
    proyectos.push(nuevo);
    saveProyectos();
    renderProyectos();
    return nuevo.id;
  }

  function deleteProyecto(id) {
    rememberDeleted(id); // que no vuelva si la nube aún no se enteró
    proyectos = proyectos.filter((p) => p.id !== id);
    saveProyectos();
    quitarProPestanasDe(id); // y sus pestañas de dentro de la app
    // Si era el que estaba abierto, se vuelve al índice (y la URL, con él).
    // El repintado va al final, con todo lo demás ya recolocado.
    if (proyectoOpenId === id) {
      proyectoOpenId = null;
      clearProyectoSel();
      volverHashProyectos();
    }
    // Las tareas sin tipo de ese proyecto se quedarían sin ninguna vista donde
    // aparecer: pasan a Tareas antes de soltar la referencia al proyecto.
    const huerfanas = sinTipo.filter((t) => t.projectId === id);
    if (huerfanas.length) {
      sinTipo = sinTipo.filter((t) => t.projectId !== id);
      tasks = tasks.concat(huerfanas);
      saveSinTipo();
      save();
    }
    // Las tareas que lo tenían asignado se quedan sin proyecto (si no, la
    // referencia quedaría colgando en los datos)
    [
      { list: tasks, save: save },
      { list: recados, save: saveRecados },
      { list: compras, save: saveCompras },
      { list: digital, save: saveDigital },
      { list: desarrollos, save: saveDesarrollos },
      { list: conFer, save: saveConFer },
      { list: inbox, save: saveInbox },
    ].forEach((l) => {
      let changed = false;
      l.list.forEach((t) => {
        if (t.projectId === id) {
          delete t.projectId;
          changed = true;
        }
      });
      if (changed) l.save();
    });
    // Y sale de los diagramas de los objetivos donde estuviera
    let enObjetivos = false;
    objetivos.forEach((o) => {
      if (!objetivoTieneProyecto(o, id)) return;
      setObjetivoProyectos(
        o,
        objetivoProyectos(o).filter((e) => e.id !== id)
      );
      // Y de sus "Pendientes"
      setObjetivoPendientes(
        o,
        objetivoPendientes(o).filter((x) => x !== id)
      );
      enObjetivos = true;
    });
    if (enObjetivos) saveObjetivos();
    renderProyectos();
    renderAllLists();
  }

  // Pinta lo que toque: el índice y, si hay un proyecto abierto, su página.
  // Todas las llamadas existentes siguen valiendo (se repinta lo visible).
  function renderProyectos() {
    // Primero se decide qué página se ve: el lienzo del grafo necesita estar
    // visible para poder medir su ancho y repartir los post-it. La de un
    // objetivo manda sobre la de un proyecto (no deberían coincidir).
    const enObjetivo = !!getObjetivoOpen();
    const open = !enObjetivo && !!getProyectoOpen();
    // La "Lista de proyectos" de un objetivo es el índice, con solo los suyos
    const enLista = enListaObjetivo();
    if (proyectosIndexEl)
      proyectosIndexEl.hidden = open || (enObjetivo && !enLista);
    if (proyectosDetailEl) proyectosDetailEl.hidden = !open;
    if (objetivoDetailEl) objetivoDetailEl.hidden = !enObjetivo || enLista;
    renderProyectosIndex();
    if (open) renderProyectoTasks();
    renderObjetivoPagina();
    updateNavCounts();
    renderCompletados(); // cuenta también los proyectos completados
    renderBusqueda(); // y en los resultados de la búsqueda
    // Las personalizadas filtran por proyecto y objetivo (su número ya lo
    // repinta `updateNavCounts`)
    renderPersonal();
    renderSemana(); // sigue a los proyectos, los objetivos y sus periodos
    renderPlanObjetivos(); // y en el calendario de Planificación
    // El título de la pestaña sigue a si hay un objetivo abierto
    if (currentView === "proyectos" || enSeccionObjetivos())
      applySectionTab(sectionOfView(currentView));
    // En la sección Objetivos, dentro de un objetivo (o de uno de sus
    // proyectos) la barra lateral es la de Proyectos, en su modo de dentro
    const root = document.getElementById("app-root");
    if (root)
      root.classList.toggle(
        "is-objetivos-dentro",
        enSeccionObjetivos() && (enObjetivo || open)
      );
  }

  // Proyecto abierto, si sigue existiendo (si se elimina, se vuelve al índice).
  // Mientras la lista esté vacía no se descarta el id: al recargar sobre un
  // proyecto, el hash se lee antes de que lleguen los datos, y ese id tiene que
  // sobrevivir hasta el primer repintado con los proyectos ya cargados.
  function getProyectoOpen() {
    if (!proyectoOpenId) return null;
    const item = proyectos.find((p) => p.id === proyectoOpenId);
    if (!item && proyectos.length) proyectoOpenId = null;
    return item || null;
  }

  // `vuelta` (opcional): el objetivo desde cuyo diagrama se entra, al que
  // vuelve su "‹"
  function openProyectoTasks(id, vuelta) {
    // Con pestañas (escritorio), en la suya o en una nueva
    const vueltaPagina =
      objetivoPagina === "lista" ||
      objetivoPagina === "tareas" ||
      objetivoPagina === "espera"
        ? objetivoPagina
        : "proyectos";
    if (
      abrirEnProPestana(id, null, (t) => {
        if (vuelta) {
          t.vuelta = vuelta;
          t.vueltaPagina = vueltaPagina;
        }
      })
    ) {
      window.scrollTo(0, 0);
      return;
    }
    proyectoOpenId = id;
    objetivoOpenId = null;
    objetivoVuelta = vuelta || null;
    objetivoVueltaPagina =
      objetivoPagina === "lista" ||
      objetivoPagina === "tareas" ||
      objetivoPagina === "espera"
        ? objetivoPagina
        : "proyectos";
    proyectoPagina = proyectoPaginaInicial();
    comentariosAbiertos.clear(); // los comentarios empiezan plegados
    // Cada proyecto se abre por la primera de sus pestañas visibles
    const item = proyectos.find((p) => p.id === id);
    proyectoTasksTab = proyectoVistasVisibles(item)[0];
    clearProyectoSel();
    // El proyecto abierto queda en la URL: al recargar se vuelve a él
    const target = hashProyectos() + "/" + id;
    if (location.hash !== target) location.hash = target;
    renderProyectos();
    window.scrollTo(0, 0);
  }

  // Desde cualquier vista (p. ej. el proyecto en el byline de una tarea): pasa
  // a Proyectos y entra en ese proyecto, por su diagrama o su lista.
  function goToProyecto(id) {
    activateView("proyectos", id);
    openProyectoTasks(id);
  }

  function closeProyectoTasks() {
    const vuelta = objetivoVuelta;
    // Abierto desde un objetivo: a ese objetivo (en su pestaña); si no, con
    // pestañas, a la de las listas
    if (vuelta && objetivos.some((o) => o.id === vuelta) && seccionConPestanas()) {
      openObjetivoPagina(vuelta, objetivoVueltaPagina);
      return;
    }
    if (volverAProPestanaListas()) return;
    objetivoVuelta = null;
    proyectoOpenId = null;
    clearProyectoSel();
    comentariosAbiertos.clear();
    // Abierto desde un objetivo: se vuelve a ese objetivo, a la pestaña de la
    // que se salió (su diagrama o su lista)
    if (vuelta && objetivos.some((o) => o.id === vuelta)) {
      openObjetivoPagina(vuelta, objetivoVueltaPagina);
      return;
    }
    volverHashProyectos();
    renderProyectos();
  }

  // Tareas asignadas al proyecto: las de las tres listas más las que no tienen
  // tipo (estas van sin etiqueta de procedencia). Sin completar primero.
  function proyectoTasks(id) {
    const out = [];
    const add = (arr, origin) =>
      arr.forEach((t) => {
        if (t.projectId === id) out.push({ task: t, origin: origin });
      });
    add(sinTipo, "");
    add(tasks, ORIGEN.tareas);
    add(digital, ORIGEN.digital);
    add(desarrollos, ORIGEN.desarrollos);
    add(recados, ORIGEN.recados);
    add(compras, ORIGEN.compras);
    add(conFer, ORIGEN.confer);
    add(inbox, ORIGEN.inbox);
    return out
      .filter((e) => !e.task.done)
      .concat(out.filter((e) => e.task.done));
  }

  // Nombre del proyecto editable en la cabecera de su página. Enter confirma,
  // Escape descarta y, si se deja vacío, vuelve el nombre guardado.
  proyectoTasksTitle.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      proyectoTasksTitle.blur();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      const item = getProyectoOpen();
      if (item) proyectoTasksTitle.textContent = item.text;
      proyectoTasksTitle.blur();
    }
  });
  proyectoTasksTitle.addEventListener("blur", () => {
    const item = getProyectoOpen();
    if (!item) return;
    const v = proyectoTasksTitle.textContent.replace(/\s+/g, " ").trim();
    if (v && v !== item.text) {
      item.text = v;
      saveProyectos();
      renderProyectos();
      renderAllLists(); // el nombre sale en el byline de sus tareas
    }
    proyectoTasksTitle.textContent = item.text;
  });

  // Byline bajo el nombre: el tipo y el estado (y "En espera" si está
  // apartado, que no es un estado) y, al final, los objetivos en cuyo
  // diagrama está, si alguno. Con las pintas y el "·" del índice.
  function pintarProyectoTasksByline(item) {
    if (!proyectoTasksByline) return;
    proyectoTasksByline.innerHTML = "";
    // Los asignados, estén ya en su diagrama o aún pendientes
    const enObjetivos = objetivos.filter((o) =>
      objetivoTieneProyecto(o, item.id)
    );
    const partes = [
      ["proyecto-tipo", proyectoTipoNombre(proyectoTipo(item))],
      ["proyecto-estado", proyectoEstadoTexto(item)],
      ["proyecto-estado", proyectoEnEspera(item) ? "🕑 En espera" : ""],
    ]
      .filter((p) => p[1])
      .map(([clase, texto]) => {
        const el = document.createElement("span");
        el.className = clase;
        el.textContent = texto;
        return el;
      });
    // Los objetivos, cada uno un enlace a su página (separados por comas)
    if (enObjetivos.length) {
      const el = document.createElement("span");
      el.className = "proyecto-estado";
      el.append("🎯 ");
      enObjetivos.forEach((o, i) => {
        if (i) el.append(", ");
        const a = document.createElement("button");
        a.type = "button";
        a.className = "proyecto-byline-link";
        a.textContent = objetivoNombre(o);
        a.title = "Abrir el objetivo";
        a.addEventListener("click", () => openObjetivoPagina(o.id));
        el.appendChild(a);
      });
      partes.push(el);
    }
    partes.forEach((el, i) => {
      if (i) {
        const sep = document.createElement("span");
        sep.className = "proyecto-byline-sep";
        sep.textContent = "·";
        sep.setAttribute("aria-hidden", "true");
        proyectoTasksByline.appendChild(sep);
      }
      proyectoTasksByline.appendChild(el);
    });
    proyectoTasksByline.hidden = !partes.length;
  }

  function renderProyectoTasks() {
    const item = getProyectoOpen();
    if (!item || !proyectoTasksList) return;
    // Mientras se está editando no se repinta: movería el cursor
    if (document.activeElement !== proyectoTasksTitle)
      proyectoTasksTitle.textContent = item.text;
    pintarProyectoTasksByline(item);
    proyectoTasksBack.textContent = volverDeProyectoTexto();
    // "Búsquedas" y "Otras aplicaciones": su lista en lugar del diagrama o
    // las listas, y en la cabecera su "+ Crear" en lugar de los botones de
    // las tareas. "Plan de
    // proyecto": su editor, sin botones de tareas. En móvil no hay barra
    // lateral, así que allí siempre es "Tareas".
    const enBusquedas = proyectoPagina === "busquedas";
    const enApps = proyectoPagina === "apps";
    const enPlan = proyectoPagina === "plan";
    proyectoBusquedasEl.hidden = !enBusquedas;
    proyectoAppsEl.hidden = !enApps;
    proyectoPlanEl.hidden = !enPlan;
    proyectoBusquedaAddBtn.hidden = !(enBusquedas || enApps);
    proyectoTaskAddBtn.hidden = enBusquedas || enApps || enPlan;
    proyectoVistasWrap.hidden = enBusquedas || enApps || enPlan;
    if (enBusquedas || enApps || enPlan) {
      abrirProyectoVistas(false);
      proyectoTasksTabs.hidden = true;
      proyectoTasksList.hidden = true;
      proyectoListadoEl.hidden = true;
      proyectoTasksCanvas.hidden = true;
      if (proyectoCommentAddBtn) proyectoCommentAddBtn.hidden = true;
      if (proyectoTextoAddBtn) proyectoTextoAddBtn.hidden = true;
      if (enBusquedas) renderProyectoBusquedas();
      else if (enApps) renderProyectoApps();
      else renderProyectoPlan(item);
      return;
    }
    const entries = proyectoTasks(item.id);
    // Solo las pestañas que se ven en este proyecto; si la de ahora se oculta,
    // se pasa a la primera
    const vistas = proyectoVistasVisibles(item);
    if (vistas.indexOf(proyectoTasksTab) === -1) proyectoTasksTab = vistas[0];
    pintarProyectoVistas(item);
    proyectoTasksTabs.hidden = false;
    const esGrafo = proyectoTasksTab === "grafo";
    const esListado = proyectoTasksTab === "listado";

    proyectoTasksTabs.querySelectorAll(".task-tab").forEach((b) => {
      const on = b.dataset.tab === proyectoTasksTab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.hidden = vistas.indexOf(b.dataset.tab) === -1;
    });

    proyectoTasksList.hidden = esGrafo || esListado;
    proyectoListadoEl.hidden = !esListado;
    proyectoTasksCanvas.hidden = !esGrafo;
    // Los comentarios son del lienzo: su botón solo está en esa vista, y en
    // móvil tampoco (allí el diagrama es de solo lectura).
    if (proyectoCommentAddBtn)
      proyectoCommentAddBtn.hidden = !esGrafo || grafoSoloLectura();
    if (proyectoTextoAddBtn)
      proyectoTextoAddBtn.hidden = !esGrafo || grafoSoloLectura();
    if (esGrafo) renderProyectoGrafo(item, entries);
    else if (esListado) renderProyectoListado(entries);
    else renderProyectoLista(item, entries);
  }

  /* ---------- Mostrar u ocultar las pestañas de vista ----------
     El 👁️ de la cabecera abre un menú con una casilla por pestaña. Se guarda
     en el proyecto (`vistasOcultas`). */
  function abrirProyectoVistas(abrir) {
    proyectoVistasMenu.hidden = !abrir;
    proyectoVistasBtn.setAttribute("aria-expanded", abrir ? "true" : "false");
  }

  function pintarProyectoVistas(item) {
    const visibles = proyectoVistasVisibles(item);
    proyectoVistasMenu.innerHTML = "";
    proyectoVistasOfrecidas(item).forEach((id) => {
      const on = visibles.indexOf(id) !== -1;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filtro-opcion";
      b.dataset.vista = id;
      b.setAttribute("role", "menuitemcheckbox");
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.textContent = PROYECTO_VISTAS.find((v) => v.id === id).name;
      if (on && visibles.length === 1) {
        b.disabled = true;
        b.title = "Tiene que quedar al menos una pestaña visible";
      }
      proyectoVistasMenu.appendChild(b);
    });
  }

  proyectoVistasBtn.addEventListener("click", () =>
    abrirProyectoVistas(proyectoVistasMenu.hidden)
  );
  // El menú sigue abierto al marcar, para poder cambiar varias
  proyectoVistasMenu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-vista]");
    const item = getProyectoOpen();
    if (!b || !item) return;
    toggleProyectoVista(item, b.dataset.vista);
    saveProyectos();
    proyectoLinkFrom = null; // por si se oculta el diagrama que se estaba viendo
    clearProyectoSel();
    renderProyectoTasks();
  });
  document.addEventListener("pointerdown", (e) => {
    if (!proyectoVistasMenu.hidden && !proyectoVistasWrap.contains(e.target))
      abrirProyectoVistas(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proyectoVistasMenu.hidden)
      abrirProyectoVistas(false);
  });

  /* ---------- Vista "Listado" ----------
     Todas las tareas del proyecto con las filas de las listas de Tareas
     (casilla, procedencia, estrella, 🤔…): las pendientes en el orden de
     `proyectoTasks` y las completadas aparte, plegadas como en las listas. */
  function renderProyectoListado(entries) {
    proyectoListadoList.innerHTML = "";
    proyectoListadoDoneList.innerHTML = "";
    const pendientes = entries.filter((e) => !e.task.done);
    const done = entries.filter((e) => e.task.done);
    // El proyecto ya lo dice la página: no se repite en la fila. El 🤔, como
    // en las listas, solo en las de las cinco listas (no Inbox ni sin tipo).
    const optsDe = (e) => ({
      hideProject: true,
      piensos: !!e.origin && e.origin !== ORIGEN.inbox,
    });
    pendientes.forEach((e) =>
      proyectoListadoList.appendChild(createTaskItem(e.task, e.origin, optsDe(e)))
    );
    proyectoListadoEmpty.hidden = pendientes.length > 0;
    proyectoListadoEmpty.textContent = done.length
      ? "¡Todo completado! 🎉"
      : "Este proyecto aún no tiene tareas.";
    if (!done.length) proyectoListadoDoneVisible = false;
    proyectoListadoDone.hidden = !done.length;
    proyectoListadoDoneList.hidden = !proyectoListadoDoneVisible;
    proyectoListadoToggle.textContent =
      (proyectoListadoDoneVisible ? "Ocultar completadas" : "Mostrar completadas") +
      " (" + done.length + ")";
    done.forEach((e) =>
      proyectoListadoDoneList.appendChild(createTaskItem(e.task, e.origin, optsDe(e)))
    );
  }

  proyectoListadoToggle.addEventListener("click", () => {
    proyectoListadoDoneVisible = !proyectoListadoDoneVisible;
    renderProyectoTasks();
  });

  /* ---------- Vista lista: ejecutables y bloqueadas ----------
     Una tarea está bloqueada si en el grafo es destino de alguna flecha: hay
     otra tarea que apunta a ella y, por tanto, va antes. */

  // Orden de las secciones en la vista lista. En escritorio son las columnas
  // del board, de izquierda a derecha (el CSS las coloca en rejilla).
  const LISTA_ESTADOS = [
    "bloqueada",
    "espera",
    "sin-empezar",
    "proceso",
    "completada",
    "descartada",
  ];

  // Columnas plegadas de un proyecto (se guardan con él, así que se respetan
  // entre sesiones y dispositivos)
  function columnasColapsadas(proyecto) {
    return new Set(
      proyecto && Array.isArray(proyecto.colapsadas) ? proyecto.colapsadas : []
    );
  }

  function toggleColumnaColapsada(proyecto, estadoId) {
    const set = columnasColapsadas(proyecto);
    if (set.has(estadoId)) set.delete(estadoId);
    else set.add(estadoId);
    if (set.size) proyecto.colapsadas = [...set];
    else delete proyecto.colapsadas;
    saveProyectos();
    renderProyectoTasks();
  }

  function renderProyectoLista(proyecto, entries) {
    proyectoTasksList.innerHTML = "";
    // Sin diagrama no hay flechas: la columna "Bloqueadas" sobra
    const estados = proyectoConDiagrama(proyecto)
      ? LISTA_ESTADOS
      : LISTA_ESTADOS.filter((id) => id !== "bloqueada");
    const colapsadas = columnasColapsadas(proyecto);
    // En escritorio, el board reparte una columna por estado: las desplegadas
    // se reparten el ancho a partes iguales y las plegadas ocupan lo justo.
    proyectoTasksList.style.setProperty("--board-cols", estados.length);
    proyectoTasksList.style.setProperty(
      "--board-template",
      estados
        .map((id) => (colapsadas.has(id) ? "auto" : "minmax(0, 1fr)"))
        .join(" ")
    );
    const bloqueadas = proyectoBlockedIds(proyecto);
    const grupos = estados.map((id) => {
      const estado = TASK_STATES.find((s) => s.id === id);
      return {
        nombre: estado.name,
        id: id,
        items: entries.filter((e) => taskStateOf(e.task, bloqueadas) === id),
      };
    });
    grupos.forEach((grupo) => {
      // Los grupos vacíos se pintan igual, marcados: en móvil el CSS los
      // esconde y en escritorio se quedan como columna vacía, para que las
      // demás no cambien de sitio.
      const plegada = colapsadas.has(grupo.id);
      const wrap = document.createElement("section");
      wrap.className =
        "proyecto-group estado-" +
        grupo.id +
        (grupo.items.length ? "" : " is-empty") +
        (plegada ? " is-collapsed" : "");
      wrap.dataset.state = grupo.id; // lo lee el arrastre entre columnas
      // El título pliega y despliega su columna
      const titulo = document.createElement("h2");
      titulo.className = "proyecto-group-title estado-" + grupo.id;
      titulo.textContent = grupo.nombre;
      titulo.title = plegada ? "Desplegar columna" : "Plegar columna";
      titulo.addEventListener("click", () =>
        toggleColumnaColapsada(proyecto, grupo.id)
      );
      const count = document.createElement("span");
      count.className = "proyecto-group-count";
      count.textContent = grupo.items.length;
      titulo.appendChild(count);
      // Crear una tarea que nazca ya en este estado. "Bloqueada" no se elige a
      // mano: ese lo decide el diagrama.
      if (grupo.id !== "bloqueada" && !plegada) {
        const add = document.createElement("button");
        add.type = "button";
        add.className = "proyecto-group-add";
        add.textContent = "+";
        const etiqueta = "Nueva tarea en " + taskStateName(grupo.id);
        add.title = etiqueta;
        add.setAttribute("aria-label", etiqueta);
        add.addEventListener("click", (ev) => {
          ev.stopPropagation(); // el "+" no pliega la columna
          openProyectoTaskNew(grupo.id);
        });
        titulo.appendChild(add);
      }
      const ul = document.createElement("ul");
      ul.className = "task-list";
      // Destacar y el nombre del proyecto se quedan en su lista de origen
      grupo.items.forEach((e) =>
        ul.appendChild(
          createTaskItem(e.task, e.origin, {
            hideStar: true,
            hideProject: true,
            // El estado ya lo dice la columna; se cambia desde la tarea
            hideCheck: true,
          })
        )
      );
      wrap.append(titulo, ul);
      proyectoTasksList.appendChild(wrap);
    });
  }

  /* ---------- Arrastrar una tarea de una columna a otra ----------
     Soltarla en otra columna le pone ese estado, igual que el selector del
     panel de la tarea. "Bloqueadas" queda fuera del juego (ni se arrastra ni
     se suelta ahí): ese estado lo decide el grafo, no la mano. */
  const BOARD_MOVE_PX = 8; // con ratón, se arrastra al pasar de este margen

  // Aplica el estado de la columna de destino. Misma lógica que el selector
  // "Estado" del panel: completada es el `done` de siempre.
  function boardApplyState(taskId, estado) {
    const e = findTaskEntry(taskId);
    if (!e) return;
    const task = e.item;
    if (estado === "completada") {
      if (task.done) return;
      task.done = true;
      task.completedAt = todayISO();
      task.starred = false; // al completar, deja de estar destacada
    } else {
      if (task.done) {
        task.done = false;
        delete task.completedAt;
      }
      if (esEstadoManual(estado)) task.projectState = estado;
      else delete task.projectState;
    }
    e.ctx.save();
    renderAllLists(); // repinta su lista de origen y este board
    if (estado === "completada") avisarSiUltimaTarea(task);
  }

  function enableBoardDrag(container) {
    let dragEl = null;
    let dragging = false;
    let pressTimer = null;
    let startX = 0;
    let startY = 0;
    let fromState = "";

    function cancelPress() {
      clearTimeout(pressTimer);
      pressTimer = null;
    }

    // Columna bajo el puntero, de las que admiten tareas. En escritorio manda
    // la x (todas ocupan la misma franja de alto); en móvil, apiladas, la x
    // vale para todas y desempata la distancia vertical.
    function columnAt(x, y) {
      let best = null;
      let bestDist = Infinity;
      container.querySelectorAll(".proyecto-group").forEach((col) => {
        if (col.dataset.state === "bloqueada") return;
        // En una columna plegada no se ve dónde cae: primero se despliega
        if (col.classList.contains("is-collapsed")) return;
        const r = col.getBoundingClientRect();
        if (!r.width || x < r.left || x > r.right) return;
        const dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
        if (dy < bestDist) {
          bestDist = dy;
          best = col;
        }
      });
      return best;
    }

    // Tarea de esa columna ante la que hay que soltar (la primera cuyo centro
    // queda por debajo del puntero), o null para dejarla la última.
    function itemAfter(ul, y) {
      const items = [...ul.querySelectorAll(".task-item:not(.dragging)")];
      let closest = { offset: Number.NEGATIVE_INFINITY, element: null };
      items.forEach((child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
          closest = { offset: offset, element: child };
        }
      });
      return closest.element;
    }

    function startDrag(pointerId) {
      if (!dragEl || dragging) return;
      dragging = true;
      reorderDragging = true;
      dragEl.classList.add("dragging");
      container.classList.add("is-dragging");
      try {
        if (pointerId != null) dragEl.setPointerCapture(pointerId);
      } catch (e) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
    }

    function consumeClick(e) {
      e.stopPropagation();
      e.preventDefault();
    }

    function endDrag() {
      cancelPress();
      if (dragging) {
        dragging = false;
        reorderDragging = false;
        const col = dragEl && dragEl.closest(".proyecto-group");
        const toState = col ? col.dataset.state : fromState;
        dragEl.classList.remove("dragging");
        container.classList.remove("is-dragging");
        // Anula el "click" que el navegador dispara al soltar (abriría la
        // tarea). Se auto-elimina al primer click o tras un breve margen.
        container.addEventListener("click", consumeClick, {
          capture: true,
          once: true,
        });
        setTimeout(() => {
          container.removeEventListener("click", consumeClick, true);
        }, 350);
        const id = dragEl.dataset.id;
        dragEl = null;
        // Dentro de la misma columna no hay nada que guardar: se repinta para
        // devolverla a su sitio (el orden lo manda su lista de origen).
        if (toState && toState !== fromState) boardApplyState(id, toState);
        else renderProyectoTasks();
        return;
      }
      dragEl = null;
    }

    container.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return; // solo botón principal
      const li = e.target.closest(".task-item");
      if (!li) return;
      const col = li.closest(".proyecto-group");
      // Las bloqueadas no se mueven, y las externas (lactancia / App tareas)
      // no son nuestras para cambiarles el estado.
      if (!col || col.dataset.state === "bloqueada") return;
      if (
        li.dataset.id &&
        (li.dataset.id.indexOf("lact:") === 0 ||
          li.dataset.id.indexOf("at:") === 0)
      )
        return;
      dragEl = li;
      fromState = col.dataset.state;
      startX = e.clientX;
      startY = e.clientY;
      cancelPress();
      // Con el dedo hace falta mantener pulsado, porque mover es scroll. Con
      // ratón basta con arrastrar un poco (lo natural en un board).
      if (e.pointerType === "touch") {
        pressTimer = setTimeout(() => startDrag(e.pointerId), LONG_PRESS_MS);
      }
    });

    container.addEventListener("pointermove", (e) => {
      if (!dragEl) return;
      if (!dragging) {
        // Se soltó fuera del board: ese pointerdown ya no cuenta
        if (!e.buttons) {
          cancelPress();
          dragEl = null;
          return;
        }
        const lejos =
          Math.abs(e.clientY - startY) > BOARD_MOVE_PX ||
          Math.abs(e.clientX - startX) > BOARD_MOVE_PX;
        if (!lejos) return;
        // Con el dedo, moverse antes del long-press es scroll, no arrastre
        if (e.pointerType === "touch") {
          cancelPress();
          dragEl = null;
          return;
        }
        startDrag(e.pointerId);
      }
      e.preventDefault();
      const col = columnAt(e.clientX, e.clientY);
      if (!col) return; // fuera del board (o sobre Bloqueadas): se queda donde está
      const ul = col.querySelector(".task-list");
      if (!ul) return;
      const after = itemAfter(ul, e.clientY);
      if (after == null) {
        if (ul.lastElementChild !== dragEl) ul.appendChild(dragEl);
      } else if (after !== dragEl && dragEl.nextElementSibling !== after) {
        ul.insertBefore(dragEl, after);
      }
    });

    container.addEventListener("pointerup", endDrag);
    container.addEventListener("pointercancel", endDrag);
  }

  enableBoardDrag(proyectoTasksList);

  /* ---------- Vista grafo: un post-it por tarea ---------- */
  const POSTIT_SIZE = 150; // lado del post-it (cuadrado), en px
  const POSTIT_GAP = 16;
  // Estados que colorean la tarjeta entera: en la esquina va solo su icono
  const POSTIT_STATE_ICONS = {
    completada: "✅",
    proceso: "🔄",
    espera: "🕑",
    descartada: "❌",
  };
  // En móvil el grafo es de solo lectura: se consulta, pero no se recolocan
  // los post-it ni se tocan las flechas (mismo corte que el CSS: 768px).
  const movilQuery = window.matchMedia("(max-width: 767px)");
  function grafoSoloLectura() {
    return movilQuery.matches;
  }

  // Posición guardada de la tarea dentro del proyecto, o una por defecto en
  // rejilla (no se persiste hasta que se arrastra).
  function postitPos(proyecto, taskId, index, columnas) {
    const saved = proyecto.graph && proyecto.graph[taskId];
    if (saved && typeof saved.x === "number" && typeof saved.y === "number") {
      return { x: saved.x, y: saved.y };
    }
    const paso = POSTIT_SIZE + POSTIT_GAP;
    return {
      x: (index % columnas) * paso,
      y: Math.floor(index / columnas) * paso,
    };
  }

  // Apunta la posición sin guardar (para mover varios de una vez y guardar
  // una sola). `savePostitPos` es lo mismo, pero para uno solo.
  function setPostitPos(proyecto, taskId, x, y) {
    if (!proyecto.graph) proyecto.graph = {};
    proyecto.graph[taskId] = { x: Math.round(x), y: Math.round(y) };
  }

  function savePostitPos(proyecto, taskId, x, y) {
    setPostitPos(proyecto, taskId, x, y);
    saveProyectos();
  }

  /* ---------- Selección múltiple en el diagrama ----------
     Ctrl/Cmd (o Mayús) + clic va marcando post-it, textos y comentarios, y
     arrastrando cualquiera de los marcados se mueven todos juntos. También se
     puede encerrar un grupo dibujando un rectángulo sobre el fondo del lienzo.
     En móvil no aplica: el grafo es de solo lectura. Los ids son únicos en
     toda la app, así que un mismo conjunto guarda los de los tres. */
  const SEL_MARCABLES = ".postit, .proyecto-texto, .comentario";
  let proyectoSel = new Set(); // ids de lo marcado en el diagrama

  function updateProyectoSel() {
    proyectoTasksCanvas.querySelectorAll(SEL_MARCABLES).forEach((n) => {
      n.classList.toggle("is-selected", proyectoSel.has(n.dataset.id));
    });
  }

  function clearProyectoSel() {
    if (!proyectoSel.size) return;
    proyectoSel.clear();
    updateProyectoSel();
  }

  function toggleProyectoSel(id) {
    if (proyectoSel.has(id)) proyectoSel.delete(id);
    else proyectoSel.add(id);
    updateProyectoSel();
  }

  /* ---------- Arrastre en grupo (los dos diagramas) ----------
     Lo comparten los post-it, los textos y los comentarios: al agarrar uno
     marcado con más cosas marcadas, se mueve todo lo marcado. */

  // El puntero en coordenadas del lienzo, las mismas que el `left`/`top` de lo
  // que hay dentro. El lienzo se desplaza por dentro (overflow), así que se
  // suma lo desplazado; sin eso, con scroll, lo arrastrado se alejaba del
  // cursor. `clientLeft/Top` descuentan el borde. Con zoom (el lienzo de un
  // objetivo, `aplicarZoomObjetivo`), lo medido en pantalla se divide por él.
  function puntoEnLienzo(canvas, e) {
    const r = canvas.getBoundingClientRect();
    const z = zoomDe(canvas);
    return {
      x: (e.clientX - r.left) / z - canvas.clientLeft + canvas.scrollLeft,
      y: (e.clientY - r.top) / z - canvas.clientTop + canvas.scrollTop,
    };
  }

  // El zoom de un lienzo (1 = 100 %, el tamaño de siempre)
  function zoomDe(canvas) {
    return (canvas && parseFloat(canvas.dataset.zoom)) || 1;
  }

  // Dónde se ha agarrado algo respecto a su esquina, en coordenadas del
  // lienzo: lo que hay que restar al puntero para colocarlo al moverlo
  function agarreEn(canvas, el, e) {
    const p = puntoEnLienzo(canvas, e);
    return {
      x: p.x - (parseFloat(el.style.left) || 0),
      y: p.y - (parseFloat(el.style.top) || 0),
    };
  }

  // Agarrar algo: con más cosas marcadas y siendo una de ellas, devuelve todo
  // lo marcado con su posición de salida; si no, null (se mueve solo). Agarrar
  // algo sin marcar deshace la selección.
  function empezarGrupo(canvas, sel, id) {
    if (!sel.get().has(id)) {
      sel.clear();
      return null;
    }
    if (sel.get().size < 2) return null;
    return [...canvas.querySelectorAll(SEL_MARCABLES)]
      .filter((n) => sel.get().has(n.dataset.id))
      .map((n) => ({
        nota: n,
        x0: parseFloat(n.style.left) || 0,
        y0: parseFloat(n.style.top) || 0,
      }));
  }

  // El grupo se mueve rígido: el desplazamiento se recorta para que nada se
  // salga por arriba o por la izquierda del lienzo. `dx`/`dy` llegan en px de
  // pantalla: con zoom, se pasan a los del lienzo.
  function moverGrupo(grupo, dx, dy) {
    const z = grupo.length ? zoomDe(grupo[0].nota.parentElement) : 1;
    dx /= z;
    dy /= z;
    grupo.forEach((g) => {
      dx = Math.max(dx, -g.x0);
      dy = Math.max(dy, -g.y0);
    });
    grupo.forEach((g) => {
      g.nota.style.left = g.x0 + dx + "px";
      g.nota.style.top = g.y0 + dy + "px";
    });
  }

  // Al soltar: apunta dónde ha quedado cada cosa del grupo y guarda una sola
  // vez. Los textos y comentarios van al dueño del lienzo; los post-it, a
  // `apuntarPostit(id, x, y)`, que sabe dónde los guarda cada diagrama.
  function soltarGrupo(lz, grupo, apuntarPostit) {
    const textos = proyectoTextos(lz.dueno);
    const comentarios = proyectoComentarios(lz.dueno);
    let maxY = 0;
    grupo.forEach((it) => {
      const n = it.nota;
      const x = Math.round(parseFloat(n.style.left) || 0);
      const y = Math.round(parseFloat(n.style.top) || 0);
      if (n.classList.contains("postit")) apuntarPostit(n.dataset.id, x, y);
      else {
        const lista = n.classList.contains("comentario") ? comentarios : textos;
        const item = lista.find((m) => m.id === n.dataset.id);
        if (item) {
          item.x = x;
          item.y = y;
        }
      }
      maxY = Math.max(maxY, y + n.offsetHeight);
    });
    if (textos.length) lz.dueno.textos = textos;
    if (comentarios.length) lz.dueno.comentarios = comentarios;
    lz.guardar();
    lz.ajustar(maxY);
  }

  // El post-it de una tarea, sin posición ni gestos: su texto y su pie
  function tareaPostitEl(task, origin, estadoId) {
    const nota = document.createElement("div");
    nota.className = "postit estado-" + estadoId + (task.done ? " is-done" : "");
    nota.dataset.id = task.id;
    nota.title = task.text;

    const texto = document.createElement("span");
    texto.className = "postit-text";
    texto.textContent = task.text;
    // Pie: lista de origen a la izquierda y estado a la derecha. El estado
    // aquí solo se consulta; se cambia en el panel de la tarea. Las tareas
    // sin tipo no vienen de ninguna lista: van sin etiqueta.
    const pie = document.createElement("div");
    pie.className = "postit-foot";
    const origen = document.createElement("span");
    origen.className = "postit-origin";
    origen.textContent = origin || "";
    pie.appendChild(origen);
    // El estado se lee de la propia tarjeta: Completada y En proceso la
    // tiñen y ponen su icono en la esquina; Sin empezar (blanca) y
    // Bloqueada (apagada) no llevan nada.
    const icono = POSTIT_STATE_ICONS[estadoId];
    if (icono) {
      const estado = document.createElement("span");
      estado.className = "postit-check";
      estado.textContent = icono;
      estado.title = taskStateName(estadoId);
      estado.setAttribute("aria-label", taskStateName(estadoId));
      pie.appendChild(estado);
    }
    nota.append(texto, pie);
    return nota;
  }

  function renderProyectoGrafo(proyecto, entries) {
    const devolverScroll = conservarScrollLienzo(proyectoTasksCanvas, proyecto.id);
    proyectoTasksCanvas.innerHTML = "";
    proyectoTasksCanvas.classList.toggle("is-readonly", grafoSoloLectura());
    const bloqueadas = proyectoBlockedIds(proyecto);
    const ancho = proyectoTasksCanvas.clientWidth || POSTIT_SIZE;
    const columnas = Math.max(
      1,
      Math.floor((ancho + POSTIT_GAP) / (POSTIT_SIZE + POSTIT_GAP))
    );
    let maxY = 0;

    // Capa de las flechas, por debajo de los post-it
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "proyecto-links");
    proyectoTasksCanvas.appendChild(svg);

    entries.forEach((e, i) => {
      const pos = postitPos(proyecto, e.task.id, i, columnas);
      const estadoId = taskStateOf(e.task, bloqueadas);
      const nota = tareaPostitEl(e.task, e.origin, estadoId);
      nota.style.left = pos.x + "px";
      nota.style.top = pos.y + "px";

      // Botón para empezar una flecha hacia otra tarea (no en solo lectura)
      if (!grafoSoloLectura()) {
        const enlazar = document.createElement("button");
        enlazar.type = "button";
        enlazar.className = "postit-link";
        enlazar.textContent = "↗";
        enlazar.title = "Unir con otra tarea";
        enlazar.setAttribute("aria-label", "Unir con otra tarea");
        enlazar.addEventListener("pointerdown", (ev) => ev.stopPropagation());
        enlazar.addEventListener("click", (ev) => {
          ev.stopPropagation();
          toggleLinkFrom(e.task.id);
        });
        nota.appendChild(enlazar);
      }

      enablePostitDrag(nota, proyecto, e.task);
      proyectoTasksCanvas.appendChild(nota);
      maxY = Math.max(maxY, pos.y + POSTIT_SIZE);
    });

    maxY = Math.max(maxY, pintarNotasLienzo(lienzoDeProyecto(proyecto)));

    // La selección sobrevive al repintado, menos lo que ya no existe
    const vivos = new Set(
      [...proyectoTasksCanvas.querySelectorAll(SEL_MARCABLES)].map(
        (n) => n.dataset.id
      )
    );
    proyectoSel.forEach((id) => {
      if (!vivos.has(id)) proyectoSel.delete(id);
    });
    updateProyectoSel();
    updateLinkMode();
    drawProyectoLinks(proyecto);
    fitProyectoCanvas(maxY);
    devolverScroll();
  }

  /* ---------- Lienzos: el diagrama de un proyecto y el de un objetivo ----------
     Los dos llevan comentarios y textos sueltos, con el mismo código. Cada
     lienzo dice quién los guarda (`dueno`, el objeto con sus `comentarios` y
     `textos`), en qué elemento se pintan, cómo se guarda (`guardar`), cómo se
     repinta (`pintar`), cómo se estira hacia abajo (`ajustar`) y cuál es su
     selección múltiple (`sel`). */
  function lienzoDeProyecto(proyecto) {
    return {
      dueno: proyecto,
      canvas: proyectoTasksCanvas,
      guardar: saveProyectos,
      pintar: renderProyectoTasks,
      ajustar: fitProyectoCanvas,
      sel: selProyecto,
      // Dónde va un post-it movido en grupo, y las flechas que lo siguen
      apuntarPostit: (id, x, y) => setPostitPos(proyecto, id, x, y),
      alMover: () => drawProyectoLinks(proyecto),
    };
  }

  function lienzoDeObjetivo(objetivo) {
    return {
      dueno: objetivo,
      canvas: objetivoCanvas,
      guardar: saveObjetivos,
      pintar: renderObjetivoPagina,
      ajustar: fitObjetivoCanvas,
      sel: selObjetivo,
      apuntarPostit: (id, x, y) => {
        const lista = objetivoProyectos(objetivo);
        const e = lista.find((n) => n.id === id);
        if (!e) return;
        e.x = x;
        e.y = y;
        setObjetivoProyectos(objetivo, lista);
      },
      alMover: () => {},
    };
  }

  // El que se está viendo: el del objetivo abierto o, si no, el del proyecto
  function lienzoAbierto() {
    const o = getObjetivoOpen();
    if (o) return lienzoDeObjetivo(o);
    const p = getProyectoOpen();
    return p ? lienzoDeProyecto(p) : null;
  }

  // Pinta los textos y los comentarios de un lienzo. Devuelve hasta dónde
  // llegan, para estirarlo.
  function pintarNotasLienzo(lz) {
    let maxY = 0;
    // Textos sueltos: por debajo de todo, que son rótulos de fondo
    proyectoTextos(lz.dueno).forEach((t) => {
      lz.canvas.appendChild(textoEl(lz, t));
      maxY = Math.max(maxY, (t.y || 0) + TEXTO_ALTO);
    });
    // Comentarios sueltos, por encima de los post-it
    proyectoComentarios(lz.dueno).forEach((c) => {
      lz.canvas.appendChild(comentarioEl(lz, c));
      maxY = Math.max(maxY, (c.y || 0) + COMENTARIO_ALTO);
    });
    return maxY;
  }

  /* ---------- Comentarios del diagrama ----------
     Notas sueltas que se colocan en cualquier punto del lienzo. Viven en el
     dueño del lienzo (`comentarios`), como las flechas y las posiciones de los
     post-it. Nacen plegados: se ve el icono y, al pulsarlo, el texto. */
  const COMENTARIO_ALTO = 34; // lo que ocupa plegado, para estirar el lienzo
  // Qué comentarios están desplegados ahora mismo. No se guarda: por defecto
  // todos empiezan plegados.
  let comentariosAbiertos = new Set();

  function proyectoComentarios(proyecto) {
    const raw = proyecto && proyecto.comentarios;
    const arr = Array.isArray(raw)
      ? raw
      : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
    return arr.filter((c) => c && c.id);
  }

  function saveComentarios(lz, lista) {
    if (lista.length) lz.dueno.comentarios = lista;
    else delete lz.dueno.comentarios;
    lz.guardar();
  }

  function addComentario(lz, text, x, y) {
    const trimmed = (text || "").trim();
    if (!trimmed) return null;
    const c = {
      id: newId(),
      text: trimmed,
      x: Math.max(0, Math.round(x)),
      y: Math.max(0, Math.round(y)),
    };
    saveComentarios(lz, proyectoComentarios(lz.dueno).concat([c]));
    return c;
  }

  function deleteComentario(lz, id) {
    comentariosAbiertos.delete(id);
    saveComentarios(
      lz,
      proyectoComentarios(lz.dueno).filter((c) => c.id !== id)
    );
    lz.pintar();
  }

  function comentarioEl(lz, c) {
    const abierto = comentariosAbiertos.has(c.id);
    const wrap = document.createElement("div");
    wrap.className = "comentario" + (abierto ? " is-open" : "");
    wrap.dataset.id = c.id;
    wrap.style.left = (c.x || 0) + "px";
    wrap.style.top = (c.y || 0) + "px";

    // Plegado: solo el icono. Es también el asa para moverlo y el interruptor.
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "comentario-chip";
    chip.textContent = "💬";
    chip.title = abierto ? "Plegar comentario" : c.text;
    chip.setAttribute(
      "aria-label",
      (abierto ? "Plegar" : "Ver") + " comentario: " + c.text
    );
    wrap.appendChild(chip);

    if (abierto) {
      const globo = document.createElement("div");
      globo.className = "comentario-globo";
      const texto = document.createElement("p");
      texto.className = "comentario-text";
      texto.textContent = c.text;
      globo.appendChild(texto);
      // En móvil el diagrama es de solo lectura: se lee, no se toca
      if (!grafoSoloLectura()) {
        const acciones = document.createElement("div");
        acciones.className = "comentario-acciones";
        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "comentario-accion";
        editar.textContent = "Editar";
        editar.addEventListener("click", (ev) => {
          ev.stopPropagation();
          openComentarioEdit(c.id);
        });
        const borrar = document.createElement("button");
        borrar.type = "button";
        borrar.className = "comentario-accion is-danger";
        borrar.textContent = "Eliminar";
        borrar.addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (confirm("¿Eliminar este comentario?"))
            deleteComentario(lz, c.id);
        });
        acciones.append(editar, borrar);
        globo.appendChild(acciones);
      }
      wrap.appendChild(globo);
    }

    enableComentarioDrag(wrap, chip, lz, c);
    return wrap;
  }

  // Mismo gesto que un post-it: se arrastra por el lienzo y, si no se ha
  // movido, el toque pliega o despliega el globo.
  function enableComentarioDrag(wrap, chip, lz, c) {
    if (grafoSoloLectura()) {
      chip.addEventListener("click", () => toggleComentario(lz, c.id));
      return;
    }
    let dragging = false;
    let moved = false;
    let offX = 0;
    let offY = 0;
    let startX = 0;
    let startY = 0;
    let grupo = null; // lo marcado, si se arrastra una selección

    chip.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      // Con Ctrl/Cmd/Mayús el clic solo marca o desmarca
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();
        lz.sel.toggle(c.id);
        return;
      }
      grupo = empezarGrupo(lz.canvas, lz.sel, c.id);
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const ag = agarreEn(lz.canvas, wrap, e);
      offX = ag.x;
      offY = ag.y;
      wrap.classList.add("is-dragging");
      try {
        chip.setPointerCapture(e.pointerId);
      } catch (err) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
      e.preventDefault();
      e.stopPropagation();
    });

    chip.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      moved = true;
      if (grupo) {
        moverGrupo(grupo, e.clientX - startX, e.clientY - startY);
        lz.alMover();
        return;
      }
      const p = puntoEnLienzo(lz.canvas, e);
      wrap.style.left = Math.max(0, p.x - offX) + "px";
      wrap.style.top = Math.max(0, p.y - offY) + "px";
    });

    function soltar() {
      if (!dragging) return;
      dragging = false;
      wrap.classList.remove("is-dragging");
      const g = grupo;
      grupo = null;
      if (!moved) {
        lz.sel.clear();
        toggleComentario(lz, c.id);
        return;
      }
      if (g) {
        soltarGrupo(lz, g, lz.apuntarPostit);
        return;
      }
      const x = parseFloat(wrap.style.left);
      const y = parseFloat(wrap.style.top);
      const lista = proyectoComentarios(lz.dueno);
      const actual = lista.find((n) => n.id === c.id);
      if (actual) {
        actual.x = Math.round(x);
        actual.y = Math.round(y);
        saveComentarios(lz, lista);
      }
      lz.ajustar(y + COMENTARIO_ALTO);
    }

    chip.addEventListener("pointerup", soltar);
    chip.addEventListener("pointercancel", soltar);
  }

  function toggleComentario(lz, id) {
    if (comentariosAbiertos.has(id)) comentariosAbiertos.delete(id);
    else comentariosAbiertos.add(id);
    lz.pintar();
  }

  /* ---------- Otras aplicaciones: enlaces de un proyecto ----------
     Enlaces sueltos a otras herramientas (Figma, Google Drive…), con su logo. Viven
     en el propio proyecto (`apps`), como las flechas o los comentarios del
     diagrama, así que se guardan y sincronizan con él.

     Los logos van aquí dentro, como SVG: así se ven sin conexión y sin pedir
     nada a servidores de fuera. Para añadir otra aplicación basta una entrada
     más en esta lista. */
  const APPS_ENLACE = [
    {
      id: "figma",
      name: "Figma",
      // Su marca, con sus cinco colores
      icon:
        '<svg viewBox="0 0 38 57" aria-hidden="true" focusable="false">' +
        '<path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/>' +
        '<path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z"/>' +
        '<path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z"/>' +
        '<path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/>' +
        '<path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/>' +
        "</svg>",
    },
    {
      id: "gdrive",
      name: "Google Drive",
      // El triángulo de Drive, con sus colores
      icon:
        '<svg viewBox="0 0 87.3 78" aria-hidden="true" focusable="false">' +
        '<path fill="#0066da" d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"/>' +
        '<path fill="#00ac47" d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z"/>' +
        '<path fill="#ea4335" d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z"/>' +
        '<path fill="#00832d" d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"/>' +
        '<path fill="#2684fc" d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"/>' +
        '<path fill="#ffba00" d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"/>' +
        "</svg>",
    },
    {
      id: "onedrive",
      name: "OneDrive",
      // Su nube, en sus dos azules
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path fill="#0364b8" d="M9.6 8.2a6 6 0 0 1 9.9 2.3A4.3 4.3 0 0 1 22 18.6l-8.8-6.2z"/>' +
        '<path fill="#0078d4" d="M6.5 19a4.5 4.5 0 0 1-.6-8.96 5.6 5.6 0 0 1 10.3 1.2A4.1 4.1 0 0 1 19.6 19z"/>' +
        "</svg>",
    },
    {
      id: "notas",
      name: "Notas",
      // La app Notas de Apple: la hoja blanca con su banda amarilla
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#fff"/>' +
        '<path fill="#fecb2e" d="M6.5 1.5h11a5 5 0 0 1 5 5V8h-21V6.5a5 5 0 0 1 5-5z"/>' +
        '<path fill="none" stroke="#b5b5ba" stroke-width="1.3" stroke-linecap="round" d="M5.5 12.2h13M5.5 15.4h13M5.5 18.6h8"/>' +
        '<rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="none" stroke="#d1d1d6" stroke-width=".8"/>' +
        "</svg>",
    },
  ];

  /* Aplicaciones que ya no se ofrecen al crear un enlace, pero que pueden
     tener enlaces guardados (los de Notion, que vienen del antiguo campo
     Enlace del proyecto): se siguen pintando con su logo. */
  const APPS_RETIRADAS = [
    {
      id: "notion",
      name: "Notion",
      // El cubo con la "N", en `currentColor` (sigue el tema)
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path fill="currentColor" d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.054-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952l1.448.327s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.083.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.727l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.446-1.632z"/>' +
        "</svg>",
    },
  ];

  /* Las aplicaciones de la pestaña "Búsquedas" de un proyecto: conversaciones
     guardadas con un asistente. Mismo formato que APPS_ENLACE. */
  const APPS_BUSQUEDA = [
    {
      id: "chatgpt",
      name: "ChatGPT",
      // El nudo de OpenAI, en `currentColor` (sigue el tema)
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path fill="currentColor" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>' +
        "</svg>",
    },
    {
      id: "claude",
      name: "Claude",
      // La chispa de Claude, en su terracota
      icon:
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path fill="#d97757" d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 0 1-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"/>' +
        "</svg>",
    },
  ];

  // Busca en todos los catálogos: un enlace guarda solo el id de su aplicación
  function appEnlace(id) {
    return (
      APPS_ENLACE.concat(APPS_BUSQUEDA, APPS_RETIRADAS).find(
        (a) => a.id === id
      ) || null
    );
  }

  /* Listas de enlaces de un proyecto: `apps` (pestaña "Otras aplicaciones") y
     `busquedas` (pestaña "Búsquedas"). Mismo formato: {id, title, url, app}.
     Viven en el propio proyecto, así que se guardan y sincronizan con él. */
  function proyectoEnlaces(proyecto, campo) {
    const raw = proyecto && proyecto[campo];
    const arr = Array.isArray(raw)
      ? raw
      : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
    return arr.filter((a) => a && a.id);
  }

  function saveEnlaces(proyecto, campo, lista) {
    if (lista.length) proyecto[campo] = lista;
    else delete proyecto[campo];
    saveProyectos();
  }

  function proyectoApps(proyecto) {
    return proyectoEnlaces(proyecto, "apps");
  }

  function saveApps(proyecto, lista) {
    saveEnlaces(proyecto, "apps", lista);
  }

  /* ---------- Textos sueltos del diagrama ----------
     Rótulos para organizar el lienzo: no son tareas ni comentarios, solo texto
     a la vista. Viven en el dueño del lienzo (`textos`), como las flechas, las
     posiciones de los post-it y los comentarios. */
  const TEXTO_ALTO = 24; // lo que ocupa de alto, para estirar el lienzo

  function proyectoTextos(proyecto) {
    const raw = proyecto && proyecto.textos;
    const arr = Array.isArray(raw)
      ? raw
      : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
    return arr.filter((t) => t && t.id);
  }

  function saveTextos(lz, lista) {
    if (lista.length) lz.dueno.textos = lista;
    else delete lz.dueno.textos;
    lz.guardar();
  }

  // Dos tipos: "heading" (el de siempre, grande y en negrita) y "body" (más
  // pequeño y sin negrita). Solo se guarda `tipo` en los "body": los textos
  // de antes, sin él, son headings.
  function textoTipo(t) {
    return t && t.tipo === "body" ? "body" : "heading";
  }

  function setTextoTipo(t, tipo) {
    if (tipo === "body") t.tipo = "body";
    else delete t.tipo;
  }

  function addTexto(lz, text, x, y, tipo) {
    const trimmed = (text || "").trim();
    if (!trimmed) return null;
    const t = {
      id: newId(),
      text: trimmed,
      x: Math.max(0, Math.round(x)),
      y: Math.max(0, Math.round(y)),
    };
    setTextoTipo(t, tipo);
    saveTextos(lz, proyectoTextos(lz.dueno).concat([t]));
    return t;
  }

  function deleteTexto(lz, id) {
    saveTextos(
      lz,
      proyectoTextos(lz.dueno).filter((t) => t.id !== id)
    );
    lz.pintar();
  }

  function textoEl(lz, t) {
    const el = document.createElement("div");
    el.className =
      "proyecto-texto" + (textoTipo(t) === "body" ? " is-body" : "");
    el.dataset.id = t.id;
    el.style.left = (t.x || 0) + "px";
    el.style.top = (t.y || 0) + "px";
    el.textContent = t.text;
    if (!grafoSoloLectura()) el.title = "Arrastra para moverlo, pulsa para editarlo";
    enableTextoDrag(el, lz, t);
    return el;
  }

  // Mismo gesto que un post-it: se arrastra por el lienzo y, si no se ha
  // movido, el toque abre su modal para editarlo o eliminarlo.
  function enableTextoDrag(el, lz, t) {
    if (grafoSoloLectura()) return; // en móvil el diagrama solo se consulta
    let dragging = false;
    let moved = false;
    let offX = 0;
    let offY = 0;
    let startX = 0;
    let startY = 0;
    let grupo = null; // lo marcado, si se arrastra una selección

    el.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      // Con Ctrl/Cmd/Mayús el clic solo marca o desmarca: ni mueve ni abre
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();
        lz.sel.toggle(t.id);
        return;
      }
      grupo = empezarGrupo(lz.canvas, lz.sel, t.id);
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const ag = agarreEn(lz.canvas, el, e);
      offX = ag.x;
      offY = ag.y;
      el.classList.add("is-dragging");
      try {
        el.setPointerCapture(e.pointerId);
      } catch (err) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
      e.preventDefault();
      e.stopPropagation();
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      moved = true;
      if (grupo) {
        moverGrupo(grupo, e.clientX - startX, e.clientY - startY);
        lz.alMover();
        return;
      }
      const p = puntoEnLienzo(lz.canvas, e);
      el.style.left = Math.max(0, p.x - offX) + "px";
      el.style.top = Math.max(0, p.y - offY) + "px";
    });

    function soltar() {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("is-dragging");
      const g = grupo;
      grupo = null;
      if (!moved) {
        lz.sel.clear();
        openTextoEdit(t.id);
        return;
      }
      if (g) {
        soltarGrupo(lz, g, lz.apuntarPostit);
        return;
      }
      const x = parseFloat(el.style.left);
      const y = parseFloat(el.style.top);
      const lista = proyectoTextos(lz.dueno);
      const actual = lista.find((n) => n.id === t.id);
      if (actual) {
        actual.x = Math.round(x);
        actual.y = Math.round(y);
        saveTextos(lz, lista);
      }
      lz.ajustar(y + TEXTO_ALTO);
    }

    el.addEventListener("pointerup", soltar);
    el.addEventListener("pointercancel", soltar);
  }

  /* ---------- Flechas entre post-it ---------- */
  const SVG_NS = "http://www.w3.org/2000/svg";
  let proyectoLinkFrom = null; // tarea desde la que se está trazando la flecha

  function proyectoLinks(proyecto) {
    const raw = proyecto.links;
    const arr = Array.isArray(raw)
      ? raw
      : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
    return arr.filter((l) => l && l.from && l.to);
  }

  // Marca/desmarca el origen. Con un origen activo, tocar otro post-it une.
  function toggleLinkFrom(id) {
    proyectoLinkFrom = proyectoLinkFrom === id ? null : id;
    updateLinkMode();
  }

  function updateLinkMode() {
    proyectoTasksCanvas.classList.toggle("is-linking", !!proyectoLinkFrom);
    proyectoTasksCanvas.querySelectorAll(".postit").forEach((n) => {
      n.classList.toggle("is-link-source", n.dataset.id === proyectoLinkFrom);
    });
  }

  function addProyectoLink(proyecto, from, to) {
    if (!from || !to || from === to) return;
    const links = proyectoLinks(proyecto);
    // Ya existe esa misma flecha (mismo sentido)
    if (links.some((l) => l.from === from && l.to === to)) return;
    links.push({ from: from, to: to });
    proyecto.links = links;
    saveProyectos();
  }

  function removeProyectoLink(proyecto, from, to) {
    proyecto.links = proyectoLinks(proyecto).filter(
      (l) => !(l.from === from && l.to === to)
    );
    saveProyectos();
  }

  /* ---------- Por qué lado sale y entra cada flecha ----------
     Los cuatro lados de una tarjeta, siempre anclados a su centro: "l"
     izquierda, "r" derecha, "t" arriba, "b" abajo. Cada uno con su normal
     (hacia dónde sale la flecha). Una flecha puede fijar los suyos en
     `fromSide` / `toSide`; el que no esté fijado se calcula solo, como antes. */
  const LADOS = {
    l: { fx: 0, fy: 0.5, nx: -1, ny: 0 },
    r: { fx: 1, fy: 0.5, nx: 1, ny: 0 },
    t: { fx: 0.5, fy: 0, nx: 0, ny: -1 },
    b: { fx: 0.5, fy: 1, nx: 0, ny: 1 },
  };
  const LADO_NOMBRE = {
    l: "izquierda",
    r: "derecha",
    t: "arriba",
    b: "abajo",
  };
  const LINK_STUB = 18; // tramo recto al salir de la tarjeta y al entrar

  // Punto de enganche (centro del lado) de la tarjeta colocada en `p`
  function anclaLado(p, lado) {
    const s = LADOS[lado] || LADOS.r;
    return { x: p.x + POSTIT_SIZE * s.fx, y: p.y + POSTIT_SIZE * s.fy };
  }

  // Punto donde acaba el tramo recto: ahí va el mango para reengancharla
  function mangoLado(p, lado) {
    const s = LADOS[lado] || LADOS.r;
    const a = anclaLado(p, lado);
    return { x: a.x + s.nx * LINK_STUB, y: a.y + s.ny * LINK_STUB };
  }

  // Lados por defecto: los que se miran entre sí (el comportamiento de siempre)
  function ladosAuto(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (Math.abs(dx) >= Math.abs(dy))
      return dx >= 0 ? { from: "r", to: "l" } : { from: "l", to: "r" };
    return dy >= 0 ? { from: "b", to: "t" } : { from: "t", to: "b" };
  }

  function ladosLink(l, a, b) {
    const auto = ladosAuto(a, b);
    return {
      from: LADOS[l.fromSide] ? l.fromSide : auto.from,
      to: LADOS[l.toSide] ? l.toSide : auto.to,
    };
  }

  // Lado de la tarjeta colocada en `p` más cercano a un punto del lienzo
  function ladoMasCercano(p, x, y) {
    let mejor = "r";
    let dist = Infinity;
    Object.keys(LADOS).forEach((k) => {
      const a = anclaLado(p, k);
      const d = (a.x - x) * (a.x - x) + (a.y - y) * (a.y - y);
      if (d < dist) {
        dist = d;
        mejor = k;
      }
    });
    return mejor;
  }

  // Eje del tramo central, que es el que desplaza `bend`: "h" si la flecha sale
  // y entra en horizontal, "v" si en vertical, null si hace un codo (ahí no hay
  // tramo central que mover).
  function ejeLink(l, a, b) {
    if (!a || !b) return null;
    const lados = ladosLink(l, a, b);
    const hA = LADOS[lados.from].nx !== 0;
    const hB = LADOS[lados.to].nx !== 0;
    if (hA && hB) return "h";
    if (!hA && !hB) return "v";
    return null;
  }

  // Ruta quebrada entre dos post-it: solo tramos horizontales y verticales.
  // Sale perpendicular al lado elegido, hace su recorrido y entra perpendicular
  // al lado de destino.
  // `bend` (opcional): {axis, off} desplaza el tramo central respecto a su
  // sitio por defecto. Solo cuenta si su eje es el de la ruta actual; si los
  // post-it se recolocan y la ruta cambia de eje, se ignora.
  function rutaOrtogonal(a, b, ladoA, ladoB, bend) {
    const sa = LADOS[ladoA] || LADOS.r;
    const sb = LADOS[ladoB] || LADOS.l;
    const s1 = anclaLado(a, ladoA);
    const e1 = anclaLado(b, ladoB);
    const s2 = mangoLado(a, ladoA);
    const e2 = mangoLado(b, ladoB);
    const hA = sa.nx !== 0;
    const hB = sb.nx !== 0;
    let medio;
    if (hA && hB) {
      // Las dos en horizontal: el tramo central es vertical, a media distancia
      const off = bend && bend.axis === "h" ? bend.off || 0 : 0;
      const mx = (s2.x + e2.x) / 2 + off;
      medio = [
        [mx, s2.y],
        [mx, e2.y],
      ];
    } else if (!hA && !hB) {
      // Las dos en vertical: el tramo central es horizontal
      const off = bend && bend.axis === "v" ? bend.off || 0 : 0;
      const my = (s2.y + e2.y) / 2 + off;
      medio = [
        [s2.x, my],
        [e2.x, my],
      ];
    } else if (hA) {
      medio = [[e2.x, s2.y]]; // codo: primero en horizontal, luego en vertical
    } else {
      medio = [[s2.x, e2.y]]; // codo al revés
    }
    const puntos = [[s1.x, s1.y], [s2.x, s2.y]]
      .concat(medio)
      .concat([
        [e2.x, e2.y],
        [e1.x, e1.y],
      ]);
    // Sin repetidos (cuando van alineados, el giro no existe)
    return puntos.filter(
      (p, i, arr) => i === 0 || p[0] !== arr[i - 1][0] || p[1] !== arr[i - 1][1]
    );
  }

  // Posición actual de cada post-it, leída del DOM (vale también mientras se
  // arrastra uno, porque su style ya está actualizado).
  function postitPositions() {
    const pos = {};
    proyectoTasksCanvas.querySelectorAll(".postit").forEach((n) => {
      pos[n.dataset.id] = {
        x: parseFloat(n.style.left) || 0,
        y: parseFloat(n.style.top) || 0,
      };
    });
    return pos;
  }

  // Geometría de una flecha: los puntos del trazo y dónde van sus dos mangos.
  // null si alguna de las dos tareas ya no está en el proyecto.
  function geoLink(l, pos) {
    const a = pos[l.from];
    const b = pos[l.to];
    if (!a || !b) return null;
    const lados = ladosLink(l, a, b);
    return {
      puntos: rutaOrtogonal(a, b, lados.from, lados.to, l.bend)
        .map((p) => p[0] + "," + p[1])
        .join(" "),
      lados: lados,
      m1: mangoLado(a, lados.from),
      m2: mangoLado(b, lados.to),
    };
  }

  // Arrastrar una flecha desplaza su tramo central (el recorrido sigue siendo
  // en ángulo recto). Si se pulsa sin arrastrar, se ofrece eliminarla.
  // `refrescar` vuelve a pintar esta flecha con la geometría al día.
  function enableLinkDrag(g, hit, proyecto, l, refrescar) {
    let dragging = false;
    let moved = false;
    let eje = "h";
    let startX = 0;
    let startY = 0;
    let startOff = 0;

    hit.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      const pos = postitPositions();
      // En codo no hay tramo central: la flecha solo se pulsa para eliminarla
      eje = ejeLink(l, pos[l.from], pos[l.to]);
      startOff = eje && l.bend && l.bend.axis === eje ? l.bend.off || 0 : 0;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      g.classList.add("is-dragging");
      try {
        hit.setPointerCapture(e.pointerId);
      } catch (err) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
      e.preventDefault();
      e.stopPropagation();
    });

    hit.addEventListener("pointermove", (e) => {
      if (!dragging || !eje) return;
      const d = eje === "h" ? e.clientX - startX : e.clientY - startY;
      if (!moved && Math.abs(d) <= 2) return; // todavía es una pulsación
      moved = true;
      l.bend = { axis: eje, off: Math.round(startOff + d) };
      refrescar();
    });

    function soltar() {
      if (!dragging) return;
      dragging = false;
      g.classList.remove("is-dragging");
      if (moved) {
        saveProyectos(); // el desvío ya está en el objeto guardado
        return;
      }
      if (confirm("¿Eliminar esta flecha?")) {
        removeProyectoLink(proyecto, l.from, l.to);
        renderProyectoTasks();
      }
    }

    hit.addEventListener("pointerup", soltar);
    hit.addEventListener("pointercancel", soltar);
  }

  // Arrastrar el mango de un extremo lo engancha al lado más cercano de su
  // tarjeta: derecha, izquierda, arriba o abajo, siempre por el centro.
  // `extremo` es "from" o "to" (que son también los campos con el id de la tarea).
  function enableLinkEndDrag(mango, g, proyecto, l, extremo, refrescar) {
    const campo = extremo === "from" ? "fromSide" : "toSide";
    let dragging = false;
    let inicial = null;

    mango.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      dragging = true;
      inicial = l[campo];
      g.classList.add("is-dragging");
      try {
        mango.setPointerCapture(e.pointerId);
      } catch (err) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
      e.preventDefault();
      e.stopPropagation(); // ni bend, ni rectángulo de selección
    });

    mango.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const p = postitPositions()[l[extremo]];
      if (!p) return;
      const q = puntoEnLienzo(proyectoTasksCanvas, e);
      const lado = ladoMasCercano(p, q.x, q.y);
      if (l[campo] === lado) return;
      l[campo] = lado;
      refrescar();
    });

    function soltar() {
      if (!dragging) return;
      dragging = false;
      g.classList.remove("is-dragging");
      if (l[campo] !== inicial) saveProyectos();
    }

    mango.addEventListener("pointerup", soltar);
    mango.addEventListener("pointercancel", soltar);
  }

  function drawProyectoLinks(proyecto) {
    const svg = proyectoTasksCanvas.querySelector(".proyecto-links");
    if (!svg) return;
    const pos = postitPositions();

    svg.innerHTML =
      '<defs><marker id="postit-arrow" viewBox="0 0 10 10" refX="9" refY="5" ' +
      'markerWidth="6" markerHeight="6" markerUnits="strokeWidth" orient="auto">' +
      '<path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>';

    // Se normaliza para que los objetos que se pasan al arrastre sean los
    // mismos que están guardados (ajustar el recorrido los modifica).
    proyecto.links = proyectoLinks(proyecto);
    proyecto.links.forEach((l) => {
      const geo = geoLink(l, pos);
      if (!geo) return;

      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "proyecto-link");
      // Trazo ancho invisible: da área para poder pulsar la flecha
      const hit = document.createElementNS(SVG_NS, "polyline");
      hit.setAttribute("class", "proyecto-link-hit");
      const linea = document.createElementNS(SVG_NS, "polyline");
      linea.setAttribute("class", "proyecto-link-line");
      linea.setAttribute("marker-end", "url(#postit-arrow)");
      [hit, linea].forEach((el) => {
        el.setAttribute("points", geo.puntos);
        el.setAttribute("fill", "none"); // si no, el polígono se rellena
        g.appendChild(el);
      });

      if (grafoSoloLectura()) {
        svg.appendChild(g);
        return;
      }

      // Un mango en cada extremo, en la punta del tramo recto (fuera de la
      // tarjeta, para que no lo tape). Arrastrarlo cambia de lado.
      const mangos = [0, 1].map(() => {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("class", "proyecto-link-end");
        c.setAttribute("r", "5");
        g.appendChild(c);
        return c;
      });

      // Repinta esta flecha con la geometría al día (posiciones y lados)
      const refrescar = () => {
        const ahora = geoLink(l, postitPositions());
        if (!ahora) return;
        hit.setAttribute("points", ahora.puntos);
        linea.setAttribute("points", ahora.puntos);
        [ahora.m1, ahora.m2].forEach((m, i) => {
          mangos[i].setAttribute("cx", m.x);
          mangos[i].setAttribute("cy", m.y);
        });
        mangos[0].setAttribute(
          "aria-label",
          "Sale por la " + LADO_NOMBRE[ahora.lados.from]
        );
        mangos[1].setAttribute(
          "aria-label",
          "Entra por la " + LADO_NOMBRE[ahora.lados.to]
        );
      };
      refrescar();

      enableLinkDrag(g, hit, proyecto, l, refrescar);
      enableLinkEndDrag(mangos[0], g, proyecto, l, "from", refrescar);
      enableLinkEndDrag(mangos[1], g, proyecto, l, "to", refrescar);
      svg.appendChild(g);
    });
  }

  // El lienzo llega hasta el final de la pantalla (respetando el hueco de la
  // barra de navegación) y, si algún post-it queda más abajo, crece con él.
  function fitProyectoCanvas(maxY) {
    ajustarLienzo(proyectoTasksCanvas, maxY);
  }

  function fitObjetivoCanvas(maxY) {
    ajustarLienzo(objetivoCanvas, maxY);
  }

  // Repintar un lienzo lo vacía, y al vaciarse el navegador lleva su scroll a
  // 0: tras soltar algo se volvía a la esquina de arriba a la izquierda. Se
  // apunta antes de vaciarlo y se devuelve al acabar (llamar a lo que devuelve
  // tras `ajustarLienzo`), solo si sigue siendo el mismo dueño: otro proyecto
  // u objetivo empieza arriba del todo.
  // Además, mientras se está en el mismo lienzo, este **no encoge**. Mide lo
  // justo para lo más lejano, así que meter hacia dentro el post-it de más a
  // la derecha (o el de más abajo) lo achicaba, y el navegador recolocaba el
  // scroll: el del lienzo en horizontal y el de la página en vertical (el
  // lienzo crece de alto con lo que tiene). Lo sostienen un tope invisible en
  // la esquina más lejana a la que ha llegado (`lienzo-tope`) y el alto, que
  // `ajustarLienzo` no rebaja.
  function lienzoExtremo(canvas) {
    // Por los hijos y no con `scrollWidth`, que suma el relleno y haría crecer
    // el lienzo un poco en cada repintado. Las flechas (SVG) ocupan el lienzo
    // visible: no cuentan.
    let ancho = 0;
    let alto = 0;
    [...canvas.children].forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      ancho = Math.max(ancho, n.offsetLeft + n.offsetWidth);
      alto = Math.max(alto, n.offsetTop + n.offsetHeight);
    });
    return { ancho: ancho, alto: alto };
  }

  function conservarScrollLienzo(canvas, duenoId) {
    const id = String(duenoId);
    const mismo = canvas.dataset.scrollDe === id && !canvas.hidden;
    const x = canvas.scrollLeft;
    const y = canvas.scrollTop;
    const antes = mismo ? lienzoExtremo(canvas) : { ancho: 0, alto: 0 };
    canvas.dataset.scrollDe = id;
    return () => {
      // El tope va a lo más lejano de antes o de ahora: así tampoco encoge
      // mientras se arrastra, antes del siguiente repintado
      const ahora = lienzoExtremo(canvas);
      const tope = document.createElement("div");
      tope.className = "lienzo-tope";
      tope.setAttribute("aria-hidden", "true");
      tope.style.left = Math.max(0, Math.max(antes.ancho, ahora.ancho) - 1) + "px";
      tope.style.top = Math.max(0, Math.max(antes.alto, ahora.alto) - 1) + "px";
      canvas.appendChild(tope);
      if (!mismo) return;
      canvas.scrollLeft = x;
      canvas.scrollTop = y;
    };
  }

  // Alto de pantalla que le queda a un lienzo que empieza en `el`, hasta el
  // final de la pantalla (con la página arriba del todo)
  function altoDisponibleLienzo(el) {
    const top = el.getBoundingClientRect().top + window.scrollY;
    const main = document.querySelector(".app-main");
    const hueco = main
      ? parseFloat(getComputedStyle(main).paddingBottom) || 24
      : 24;
    return Math.max(240, window.innerHeight - top - hueco);
  }

  // Alto del lienzo: hasta el final de la pantalla o lo que pida lo de dentro.
  // Mientras se esté en el mismo (`scrollDe`), nunca menos que el que ya
  // tenía: soltar algo más arriba lo achicaba y movía el scroll de la página.
  // Con zoom, la pantalla vale más px del lienzo, y su marco toma el alto que
  // ocupa ya escalado.
  function ajustarLienzo(canvas, maxY) {
    if (!canvas || canvas.hidden) return;
    const z = zoomDe(canvas);
    let alto = Math.max(altoDisponibleLienzo(canvas) / z, maxY + POSTIT_GAP);
    const de = canvas.dataset.scrollDe || "";
    if (canvas.dataset.altoDe === de)
      alto = Math.max(alto, parseFloat(canvas.style.minHeight) || 0);
    canvas.dataset.altoDe = de;
    canvas.style.minHeight = alto + "px";
    const marco = canvas.parentElement;
    if (marco && marco.classList.contains("lienzo-marco"))
      marco.style.height = z < 1 ? canvas.offsetHeight * z + "px" : "";
  }

  // Al cambiar el tamaño de la ventana se recolocan las columnas por defecto
  window.addEventListener("resize", () => {
    if (proyectoTasksCanvas && !proyectoTasksCanvas.hidden) renderProyectoTasks();
    // El de un objetivo no tiene columnas por defecto, pero al cruzar el
    // corte de móvil pasa a (o deja de ser) solo lectura
    if (objetivoDetailEl && !objetivoDetailEl.hidden) renderObjetivoPagina();
  });

  // Arrastre libre por el lienzo. Empieza al momento (no hay scroll que
  // competir: el post-it tiene `touch-action: none`) y, si no se ha movido,
  // el toque abre los ajustes de la tarea.
  function enablePostitDrag(nota, proyecto, task) {
    // Solo lectura: el post-it sigue abriendo su tarea, pero no se mueve
    if (grafoSoloLectura()) {
      nota.addEventListener("click", () => openDetail(task.id));
      return;
    }
    let dragging = false;
    let moved = false;
    let offX = 0;
    let offY = 0;
    let startX = 0;
    let startY = 0;
    // Cuando se arrastra una selección: posición de salida de cada post-it
    let grupo = null;

    nota.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      // Con Ctrl/Cmd/Mayús el clic solo marca o desmarca: ni mueve ni abre
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();
        toggleProyectoSel(task.id);
        return;
      }
      // Con varios marcados se mueven todos (textos y comentarios incluidos):
      // se anotan sus posiciones de salida. Agarrar algo que no está marcado
      // deshace la selección anterior.
      grupo = empezarGrupo(proyectoTasksCanvas, selProyecto, task.id);
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const caja = nota.getBoundingClientRect();
      offX = e.clientX - caja.left;
      offY = e.clientY - caja.top;
      nota.classList.add("is-dragging");
      try {
        nota.setPointerCapture(e.pointerId);
      } catch (err) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
      e.preventDefault();
    });

    nota.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      moved = true;
      if (grupo) {
        moverGrupo(grupo, e.clientX - startX, e.clientY - startY);
      } else {
        const p = puntoEnLienzo(proyectoTasksCanvas, e);
        nota.style.left = Math.max(0, p.x - offX) + "px";
        nota.style.top = Math.max(0, p.y - offY) + "px";
      }
      drawProyectoLinks(proyecto); // las flechas siguen a los post-it
    });

    function soltar() {
      if (!dragging) return;
      dragging = false;
      nota.classList.remove("is-dragging");
      const g = grupo;
      grupo = null;
      if (!moved) {
        // Con una flecha empezada, el toque la remata en esta tarea
        if (proyectoLinkFrom) {
          const desde = proyectoLinkFrom;
          proyectoLinkFrom = null;
          if (desde !== task.id) {
            addProyectoLink(proyecto, desde, task.id);
            renderProyectoTasks();
          } else {
            updateLinkMode(); // tocar el propio origen cancela
          }
          return;
        }
        clearProyectoSel();
        openDetail(task.id); // un toque limpio abre la tarea
        return;
      }
      // Movimiento en grupo: se apuntan todas las posiciones y se guarda una vez
      if (g) {
        const lz = lienzoDeProyecto(proyecto);
        soltarGrupo(lz, g, lz.apuntarPostit);
        return;
      }
      const x = parseFloat(nota.style.left);
      const y = parseFloat(nota.style.top);
      savePostitPos(proyecto, task.id, x, y);
      fitProyectoCanvas(y + POSTIT_SIZE); // que siga dando de sí hacia abajo
    }

    nota.addEventListener("pointerup", soltar);
    nota.addEventListener("pointercancel", soltar);
  }

  /* ---------- Rectángulo de selección sobre el fondo del lienzo ----------
     Vale para el diagrama de un proyecto y para el de un objetivo: `sel` dice
     de qué selección se trata (`get`/`set` del conjunto de ids, `clear`,
     `update`) y en `movido` apunta si el último gesto en el fondo fue un
     rectángulo, para que el "click" que llega después no deshaga nada. */
  function enableProyectoMarquee(canvas, sel) {
    let caja = null; // el <div> del rectángulo, mientras se dibuja
    let base = null; // lo que ya estaba marcado al empezar (Ctrl/Cmd suma)
    let arrastrando = false;
    let x0 = 0;
    let y0 = 0;

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      if (grafoSoloLectura()) return;
      if (e.target !== canvas) return; // solo desde el fondo, no desde un post-it
      const p0 = puntoEnLienzo(canvas, e);
      x0 = p0.x;
      y0 = p0.y;
      arrastrando = true;
      sel.movido = false; // gesto nuevo: lo del anterior ya no cuenta
      // Sin Ctrl/Cmd/Mayús se empieza una selección nueva
      if (!(e.ctrlKey || e.metaKey || e.shiftKey)) sel.clear();
      base = new Set(sel.get());
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (err) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!arrastrando) return;
      const { x, y } = puntoEnLienzo(canvas, e);
      if (!caja) {
        // Hasta que no se mueve de verdad, sigue siendo un clic
        if (Math.abs(x - x0) < 4 && Math.abs(y - y0) < 4) return;
        caja = document.createElement("div");
        caja.className = "proyecto-marquee";
        canvas.appendChild(caja);
      }
      const izq = Math.min(x, x0);
      const arriba = Math.min(y, y0);
      const ancho = Math.abs(x - x0);
      const alto = Math.abs(y - y0);
      caja.style.left = izq + "px";
      caja.style.top = arriba + "px";
      caja.style.width = ancho + "px";
      caja.style.height = alto + "px";
      // Se marca en vivo todo lo que toca el rectángulo (y se desmarca al
      // encogerlo: se parte siempre de lo que había al empezar).
      const marcados = new Set(base);
      canvas.querySelectorAll(SEL_MARCABLES).forEach((n) => {
        const nx = parseFloat(n.style.left) || 0;
        const ny = parseFloat(n.style.top) || 0;
        const toca =
          nx < izq + ancho &&
          nx + n.offsetWidth > izq &&
          ny < arriba + alto &&
          ny + n.offsetHeight > arriba;
        if (toca) marcados.add(n.dataset.id);
      });
      sel.set(marcados);
      sel.update();
    });

    function fin() {
      if (!arrastrando) return;
      arrastrando = false;
      base = null;
      if (caja) {
        caja.remove();
        caja = null;
        // Tras dibujar el rectángulo llega un "click" en el fondo: que no
        // cancele de paso la flecha que estuviera a medias.
        sel.movido = true;
      }
    }

    canvas.addEventListener("pointerup", fin);
    canvas.addEventListener("pointercancel", fin);
  }

  const selProyecto = {
    get: () => proyectoSel,
    set: (s) => {
      proyectoSel = s;
    },
    clear: clearProyectoSel,
    update: updateProyectoSel,
    toggle: toggleProyectoSel,
    movido: false,
  };
  enableProyectoMarquee(proyectoTasksCanvas, selProyecto);

  /* ---------- Modal del comentario (crear y editar) ---------- */
  const proyectoCommentAddBtn = document.getElementById(
    "proyecto-comment-add-btn"
  );
  const proyectoCommentOverlay = document.getElementById(
    "proyecto-comment-overlay"
  );
  const proyectoCommentForm = document.getElementById("proyecto-comment-form");
  const proyectoCommentText = document.getElementById("proyecto-comment-text");
  const proyectoCommentCancel = document.getElementById(
    "proyecto-comment-cancel"
  );
  const proyectoCommentTitle = document.getElementById(
    "proyecto-comment-title"
  );
  let comentarioEditId = null; // null = se está creando uno nuevo
  let comentarioNuevoPos = { x: 0, y: 0 };

  // Los comentarios son del lienzo que se está viendo: el del proyecto abierto
  // o el del objetivo abierto (`lienzoAbierto`)
  function openComentarioNew(x, y) {
    if (!lienzoAbierto() || grafoSoloLectura()) return;
    comentarioEditId = null;
    comentarioNuevoPos = { x: x, y: y };
    proyectoCommentTitle.textContent = "Nuevo comentario";
    proyectoCommentText.value = "";
    proyectoCommentOverlay.hidden = false;
    proyectoCommentText.focus();
  }

  function openComentarioEdit(id) {
    const lz = lienzoAbierto();
    if (!lz) return;
    const c = proyectoComentarios(lz.dueno).find((n) => n.id === id);
    if (!c) return;
    comentarioEditId = id;
    proyectoCommentTitle.textContent = "Comentario";
    proyectoCommentText.value = c.text;
    proyectoCommentOverlay.hidden = false;
    proyectoCommentText.focus();
  }

  function closeComentarioModal() {
    if (proyectoCommentOverlay.hidden) return;
    proyectoCommentOverlay.hidden = true;
    comentarioEditId = null;
  }

  proyectoCommentCancel.addEventListener("click", closeComentarioModal);
  proyectoCommentOverlay.addEventListener("click", (e) => {
    if (e.target === proyectoCommentOverlay) closeComentarioModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proyectoCommentOverlay.hidden)
      closeComentarioModal();
  });

  proyectoCommentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const lz = lienzoAbierto();
    const texto = proyectoCommentText.value.trim();
    if (!lz || !texto) return;
    if (comentarioEditId) {
      const lista = proyectoComentarios(lz.dueno);
      const c = lista.find((n) => n.id === comentarioEditId);
      if (c) {
        c.text = texto;
        saveComentarios(lz, lista);
      }
    } else {
      // Nace desplegado: se acaba de escribir, tiene sentido verlo
      const c = addComentario(
        lz,
        texto,
        comentarioNuevoPos.x,
        comentarioNuevoPos.y
      );
      if (c) comentariosAbiertos.add(c.id);
    }
    closeComentarioModal();
    lz.pintar();
  });

  // Desde la cabecera: cae arriba a la izquierda del lienzo, y ya se arrastra
  proyectoCommentAddBtn.addEventListener("click", () =>
    openComentarioNew(16, 16)
  );

  // Doble clic en un hueco del lienzo: el comentario nace justo ahí
  proyectoTasksCanvas.addEventListener("dblclick", (e) => {
    if (e.target !== proyectoTasksCanvas) return;
    const p = puntoEnLienzo(proyectoTasksCanvas, e);
    openComentarioNew(p.x, p.y);
  });

  /* ---------- Pestaña "Otras aplicaciones" de un proyecto ----------
     Antes era un panel lateral que se abría con el 🔗 de la cabecera; ahora
     es una pestaña de la barra lateral, como "Búsquedas". Mismo campo
     (`apps`), así que los enlaces guardados se conservan. */
  const proyectoAppsEl = document.getElementById("proyecto-apps");
  const proyectoAppsList = document.getElementById("proyecto-apps-list");
  const proyectoAppsEmpty = document.getElementById("proyecto-apps-empty");
  const proyectoAppsNewOverlay = document.getElementById(
    "proyecto-apps-new-overlay"
  );
  const proyectoAppsCancel = document.getElementById("proyecto-apps-cancel");
  const proyectoAppsForm = document.getElementById("proyecto-apps-form");
  const proyectoAppsTitulo = document.getElementById("proyecto-apps-titulo");
  const proyectoAppsUrl = document.getElementById("proyecto-apps-url");
  const proyectoAppsApp = document.getElementById("proyecto-apps-app");

  const proyectoAppsNewTitle = document.getElementById(
    "proyecto-apps-new-title"
  );

  // Pinta una lista de enlaces en `listEl`: logo de su aplicación, título,
  // abrir en una pestaña nueva, editar y eliminar. La comparten las pestañas "Otras
  // aplicaciones" y "Búsquedas" (`campo`: "apps" | "busquedas").
  function pintarEnlaces(listEl, emptyEl, proyecto, campo, alBorrar) {
    if (!listEl) return;
    // Con uno en la mano no se repinta (se perdería): se hace al soltarlo
    if (listEl.querySelector(".dragging")) return;
    listEl.innerHTML = "";
    const lista = proyecto ? proyectoEnlaces(proyecto, campo) : [];
    lista.forEach((enlace) => {
      const app = appEnlace(enlace.app);
      const li = document.createElement("li");
      li.className = "apps-item";
      li.dataset.id = enlace.id;

      // Asa para reordenar arrastrando (ver `conectarOrdenEnlaces`)
      const asa = document.createElement("span");
      asa.className = "apps-asa day-handle";
      asa.textContent = "⠿";
      asa.title = "Arrastrar para reordenar";
      asa.setAttribute("aria-hidden", "true");
      li.appendChild(asa);

      // Avatar con el logo de su aplicación (🔗 si no se reconoce)
      const avatar = document.createElement("span");
      avatar.className = "apps-avatar";
      if (app) {
        avatar.innerHTML = app.icon;
        avatar.title = app.name;
      } else {
        avatar.textContent = "🔗";
      }
      li.appendChild(avatar);

      const titulo = document.createElement("span");
      titulo.className = "apps-title";
      titulo.textContent = enlace.title;
      li.appendChild(titulo);

      // Abrir en una pestaña nueva
      const abrir = document.createElement("a");
      abrir.className = "apps-open";
      abrir.href = enlace.url;
      abrir.target = "_blank";
      abrir.rel = "noopener noreferrer";
      abrir.textContent = "↗";
      const etiqueta =
        "Abrir " + enlace.title + (app ? " en " + app.name : "") + " en una pestaña nueva";
      abrir.title = etiqueta;
      abrir.setAttribute("aria-label", etiqueta);
      li.appendChild(abrir);

      const editar = document.createElement("button");
      editar.type = "button";
      editar.className = "apps-edit";
      editar.textContent = "✎";
      editar.title = "Editar el enlace";
      editar.setAttribute("aria-label", "Editar el enlace " + enlace.title);
      editar.addEventListener("click", () =>
        openProyectoAppNew(campo, enlace.id)
      );
      li.appendChild(editar);

      const borrar = document.createElement("button");
      borrar.type = "button";
      borrar.className = "apps-del";
      borrar.textContent = "🗑";
      borrar.title = "Eliminar el enlace";
      borrar.setAttribute("aria-label", "Eliminar el enlace " + enlace.title);
      borrar.addEventListener("click", () => {
        if (!confirm('¿Eliminar el enlace "' + enlace.title + '"?')) return;
        saveEnlaces(
          proyecto,
          campo,
          proyectoEnlaces(proyecto, campo).filter((a) => a.id !== enlace.id)
        );
        alBorrar();
      });
      li.appendChild(borrar);

      listEl.appendChild(li);
    });
    if (emptyEl) emptyEl.hidden = lista.length !== 0;
  }

  // Reordenar una lista de enlaces arrastrando el asa: al soltar, el proyecto
  // guarda el orden de la pantalla (el orden es el del propio array)
  function conectarOrdenEnlaces(listEl, campo, repintar) {
    if (!listEl) return;
    enableReorder(listEl, "apps-item", null, null, "apps-asa", (ids) => {
      const proyecto = getProyectoOpen();
      if (!proyecto) return;
      // Uno que no esté en pantalla (recién llegado de la nube) va al final
      const pos = (a) => {
        const i = ids.indexOf(a.id);
        return i === -1 ? ids.length : i;
      };
      saveEnlaces(
        proyecto,
        campo,
        proyectoEnlaces(proyecto, campo)
          .slice()
          .sort((a, b) => pos(a) - pos(b))
      );
      repintar();
    });
  }
  conectarOrdenEnlaces(proyectoAppsList, "apps", () => renderProyectoApps());

  function renderProyectoApps() {
    pintarEnlaces(
      proyectoAppsList,
      proyectoAppsEmpty,
      getProyectoOpen(),
      "apps",
      renderProyectoApps
    );
    renderProyectosTabs(); // el contador de la pestaña "Otras aplicaciones"
  }

  /* ---------- Modal de un enlace (crear y editar) ----------
     El mismo para "Otras aplicaciones" y para "Búsquedas": cambian el título,
     las aplicaciones que ofrece y la lista donde se guarda. */
  const DESTINOS_ENLACE = {
    apps: {
      titulo: "Nuevo enlace",
      tituloEditar: "Editar enlace",
      // ChatGPT se ofrece en las dos pestañas, con la misma entrada
      catalogo: APPS_ENLACE.concat(
        APPS_BUSQUEDA.filter((a) => a.id === "chatgpt")
      ),
      alGuardar: () => renderProyectoApps(),
    },
    busquedas: {
      titulo: "Nueva búsqueda",
      tituloEditar: "Editar búsqueda",
      catalogo: APPS_BUSQUEDA,
      alGuardar: () => renderProyectoBusquedas(),
    },
  };
  let enlaceNuevoCampo = "apps"; // a qué lista va el enlace que se crea
  let enlaceEditId = null; // el que se edita (null = uno nuevo)

  // `id` (opcional): el enlace que se edita
  function openProyectoAppNew(campo, id) {
    if (!getProyectoOpen()) return;
    enlaceNuevoCampo = DESTINOS_ENLACE[campo] ? campo : "apps";
    const destino = DESTINOS_ENLACE[enlaceNuevoCampo];
    proyectoAppsForm.reset();
    const enlace = id
      ? proyectoEnlaces(getProyectoOpen(), enlaceNuevoCampo).find(
          (a) => a.id === id
        )
      : null;
    enlaceEditId = enlace ? enlace.id : null;
    proyectoAppsNewTitle.textContent = enlace
      ? destino.tituloEditar
      : destino.titulo;
    proyectoAppsForm.querySelector(".fab-submit").textContent = enlace
      ? "Guardar"
      : "Crear";
    proyectoAppsApp.innerHTML = "";
    // Al editar, también la suya si ya no se ofrece (Notion), para no perderla
    const suya = enlace && appEnlace(enlace.app);
    const opciones =
      suya && !destino.catalogo.some((a) => a.id === suya.id)
        ? destino.catalogo.concat([suya])
        : destino.catalogo;
    opciones.forEach((a) => {
      const opt = document.createElement("option");
      opt.value = a.id;
      opt.textContent = a.name;
      proyectoAppsApp.appendChild(opt);
    });
    proyectoAppsApp.value = suya ? suya.id : destino.catalogo[0].id;
    if (enlace) {
      proyectoAppsTitulo.value = enlace.title || "";
      proyectoAppsUrl.value = enlace.url || "";
    }
    proyectoAppsNewOverlay.hidden = false;
    proyectoAppsTitulo.focus();
  }

  function closeProyectoAppNew() {
    if (proyectoAppsNewOverlay.hidden) return;
    proyectoAppsNewOverlay.hidden = true;
  }

  proyectoAppsCancel.addEventListener("click", closeProyectoAppNew);
  proyectoAppsNewOverlay.addEventListener("click", (e) => {
    if (e.target === proyectoAppsNewOverlay) closeProyectoAppNew();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proyectoAppsNewOverlay.hidden)
      closeProyectoAppNew();
  });

  proyectoAppsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const proyecto = getProyectoOpen();
    if (!proyecto) return;
    const titulo = proyectoAppsTitulo.value.trim();
    if (!titulo) {
      proyectoAppsTitulo.focus();
      return;
    }
    // Mismo colador que los enlaces de las instrucciones: completa el esquema
    // si falta y descarta lo que no sea navegable
    const url = safeHref(proyectoAppsUrl.value);
    if (!url) {
      alert("Ese enlace no vale. Tiene que ser una dirección web.");
      proyectoAppsUrl.focus();
      return;
    }
    const destino = DESTINOS_ENLACE[enlaceNuevoCampo];
    const app = appEnlace(proyectoAppsApp.value) || destino.catalogo[0];
    const datos = { title: titulo, url: url, app: app.id };
    const lista = proyectoEnlaces(proyecto, enlaceNuevoCampo);
    saveEnlaces(
      proyecto,
      enlaceNuevoCampo,
      // Editado, se queda en su sitio de la lista
      enlaceEditId
        ? lista.map((a) => (a.id === enlaceEditId ? { ...a, ...datos } : a))
        : lista.concat([{ id: newId(), ...datos }])
    );
    closeProyectoAppNew();
    destino.alGuardar();
  });

  /* ---------- Pestaña "Búsquedas" de un proyecto ----------
     Su otra pestaña de la barra lateral, junto a "Tareas": conversaciones
     guardadas con ChatGPT o Claude (`busquedas` del proyecto). */
  const proyectoBusquedasEl = document.getElementById("proyecto-busquedas");
  const proyectoBusquedasList = document.getElementById(
    "proyecto-busquedas-list"
  );
  const proyectoBusquedasEmpty = document.getElementById(
    "proyecto-busquedas-empty"
  );
  const proyectoBusquedaAddBtn = document.getElementById(
    "proyecto-busqueda-add-btn"
  );

  conectarOrdenEnlaces(proyectoBusquedasList, "busquedas", () =>
    renderProyectoBusquedas()
  );

  function renderProyectoBusquedas() {
    pintarEnlaces(
      proyectoBusquedasList,
      proyectoBusquedasEmpty,
      getProyectoOpen(),
      "busquedas",
      renderProyectoBusquedas
    );
    renderProyectosTabs(); // el contador de la pestaña "Búsquedas"
  }

  // El "+ Crear" de la cabecera sirve a las dos pestañas de enlaces
  proyectoBusquedaAddBtn.addEventListener("click", () =>
    openProyectoAppNew(proyectoPagina === "apps" ? "apps" : "busquedas")
  );

  /* ---------- Pestaña "Plan de proyecto" ----------
     Un texto con formato a toda la página, guardado en el proyecto (`plan`,
     HTML que entra y sale por `sanitizeInstr`, como las Instrucciones). Usa
     la misma barra de formato, con la lista de casillas, que aquí se marcan
     en el propio texto (`conectarCasillasMarcables`). */
  const proyectoPlanEl = document.getElementById("proyecto-plan");
  const proyectoPlanEditor = document.getElementById("proyecto-plan-editor");
  const proyectoPlanToolbar = document.getElementById("proyecto-plan-toolbar");

  // Un texto con formato a toda la página, guardado en un campo de su dueño:
  // el Plan de un proyecto y las Notas de un objetivo. `lista()` da dónde
  // buscar al dueño (se reasigna, por eso es una función), `campo` el campo
  // donde va el HTML y `guardarTodo` lo sube. Devuelve `render(dueño)`.
  function editorTextoLargo(editor, toolbar, lista, campo, guardarTodo) {
    let timer = null;

    function render(item) {
      if (!editor) return;
      // Mientras se escribe no se repinta (movería el cursor), aunque llegue
      // un cambio de la nube; sí al pasar a otro dueño
      const id = String(item.id);
      if (document.activeElement === editor && editor.dataset.dueno === id)
        return;
      editor.dataset.dueno = id;
      editor.innerHTML = sanitizeInstr(item[campo]);
    }

    // Guarda en el dueño del editor (no en el abierto: puede haber cambiado)
    function guardar() {
      clearTimeout(timer);
      timer = null;
      if (!editor) return;
      const id = editor.dataset.dueno;
      const item = lista().find((p) => String(p.id) === id);
      if (!item) return;
      const limpio = sanitizeInstr(editor.innerHTML);
      const valor = instrVacio(limpio) ? "" : limpio;
      if ((item[campo] || "") === valor) return;
      if (valor) item[campo] = valor;
      else delete item[campo];
      guardarTodo();
    }

    // Al escribir se espera un poco: cada guardado sube la lista entera
    function guardarLuego() {
      clearTimeout(timer);
      timer = setTimeout(guardar, 800);
    }

    conectarBarraFormato(toolbar, editor, guardar);
    conectarEditorFormato(editor, guardarLuego, guardar);
    conectarCasillasMarcables(editor, guardar);
    // En una lista, Tab sangra y Mayús+Tab quita sangría (fuera de una lista,
    // Tab sigue pasando al siguiente control)
    if (editor) {
      editor.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey) return;
        if (sangrarLista(editor, !e.shiftKey)) e.preventDefault();
      });
    }
    // Lo que quedara por guardar no se pierde al cerrar o esconder la app
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && timer) guardar();
    });
    return { render: render };
  }

  const editorPlan = editorTextoLargo(
    proyectoPlanEditor,
    proyectoPlanToolbar,
    () => proyectos,
    "plan",
    saveProyectos
  );

  function renderProyectoPlan(item) {
    editorPlan.render(item);
  }

  /* ---------- Modal del texto suelto (crear, editar y eliminar) ---------- */
  const proyectoTextoAddBtn = document.getElementById("proyecto-texto-add-btn");
  const proyectoTextoOverlay = document.getElementById(
    "proyecto-texto-overlay"
  );
  const proyectoTextoForm = document.getElementById("proyecto-texto-form");
  const proyectoTextoInput = document.getElementById("proyecto-texto-text");
  const proyectoTextoCancel = document.getElementById("proyecto-texto-cancel");
  const proyectoTextoDelete = document.getElementById("proyecto-texto-delete");
  const proyectoTextoTitle = document.getElementById("proyecto-texto-title");
  const proyectoTextoTipo = document.getElementById("proyecto-texto-tipo");
  let textoEditId = null; // null = se está creando uno nuevo
  // Dónde nace el nuevo; null = sin sitio aún: al aceptar, sigue al cursor
  // hasta que se toque el lienzo (`empezarColocarTexto`)
  let textoNuevoPos = { x: 0, y: 0 };

  // Como los comentarios: del lienzo que se está viendo (`lienzoAbierto`).
  // Sin `x`, se coloca después, con el cursor.
  function openTextoNew(x, y) {
    if (!lienzoAbierto() || grafoSoloLectura()) return;
    textoEditId = null;
    textoNuevoPos = x == null ? null : { x: x, y: y };
    proyectoTextoTitle.textContent = "Nuevo texto";
    proyectoTextoInput.value = "";
    proyectoTextoTipo.value = "heading"; // nace como Heading
    proyectoTextoDelete.hidden = true;
    proyectoTextoOverlay.hidden = false;
    proyectoTextoInput.focus();
  }

  function openTextoEdit(id) {
    const lz = lienzoAbierto();
    if (!lz) return;
    const t = proyectoTextos(lz.dueno).find((n) => n.id === id);
    if (!t) return;
    textoEditId = id;
    proyectoTextoTitle.textContent = "Texto";
    proyectoTextoInput.value = t.text;
    proyectoTextoTipo.value = textoTipo(t);
    proyectoTextoDelete.hidden = false;
    proyectoTextoOverlay.hidden = false;
    proyectoTextoInput.focus();
  }

  function closeTextoModal() {
    if (proyectoTextoOverlay.hidden) return;
    proyectoTextoOverlay.hidden = true;
    textoEditId = null;
  }

  proyectoTextoCancel.addEventListener("click", closeTextoModal);
  proyectoTextoOverlay.addEventListener("click", (e) => {
    if (e.target === proyectoTextoOverlay) closeTextoModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proyectoTextoOverlay.hidden) closeTextoModal();
  });

  proyectoTextoDelete.addEventListener("click", () => {
    const lz = lienzoAbierto();
    if (!lz || !textoEditId) return;
    const id = textoEditId;
    closeTextoModal();
    deleteTexto(lz, id);
  });

  proyectoTextoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const lz = lienzoAbierto();
    const valor = proyectoTextoInput.value.trim();
    if (!lz || !valor) return;
    if (textoEditId) {
      const lista = proyectoTextos(lz.dueno);
      const t = lista.find((n) => n.id === textoEditId);
      if (t) {
        t.text = valor;
        setTextoTipo(t, proyectoTextoTipo.value);
        saveTextos(lz, lista);
      }
    } else if (!textoNuevoPos) {
      const tipo = proyectoTextoTipo.value;
      closeTextoModal();
      empezarColocarTexto(lz, valor, tipo);
      return;
    } else {
      addTexto(
        lz,
        valor,
        textoNuevoPos.x,
        textoNuevoPos.y,
        proyectoTextoTipo.value
      );
    }
    closeTextoModal();
    lz.pintar();
  });

  // Desde la cabecera: al aceptar, sigue al cursor hasta que se toque el lienzo
  proyectoTextoAddBtn.addEventListener("click", () => openTextoNew(null, null));

  /* Colocar algo nuevo con el cursor (un texto, una tarea en el diagrama de un
     proyecto o un proyecto en el de un objetivo): va pegado al puntero (un fantasma en el body, con el zoom
     del lienzo, que no se pierde si el lienzo se repinta) y nace donde se
     toque el lienzo, con su esquina en la punta del cursor. Un toque fuera
     del lienzo o Escape lo descartan. */
  let colocando = null; // { lz, fantasma, alColocar(lienzo, punto) }

  function empezarColocar(lz, fantasma, alColocar) {
    cancelarColocar();
    fantasma.hidden = true; // hasta que el puntero entre en el lienzo
    document.body.appendChild(fantasma);
    document.body.classList.add("is-colocando");
    colocando = { lz: lz, fantasma: fantasma, alColocar: alColocar };
  }

  function empezarColocarTexto(lz, text, tipo) {
    const fantasma = document.createElement("div");
    fantasma.className =
      "proyecto-texto texto-fantasma" + (tipo === "body" ? " is-body" : "");
    fantasma.textContent = text;
    empezarColocar(lz, fantasma, (abierto, p) => {
      addTexto(abierto, text, p.x, p.y, tipo);
      abierto.pintar();
    });
  }

  // Con la misma pinta que tendrá en el diagrama, sin sus botones
  function empezarColocarProyecto(objetivo, proyecto) {
    const fantasma = objetivoPostitEl(objetivo, proyecto, {});
    fantasma.classList.add("postit-fantasma");
    fantasma.querySelectorAll(".postit-link").forEach((b) => b.remove());
    empezarColocar(lienzoDeObjetivo(objetivo), fantasma, (abierto, p) => {
      addProyectoAObjetivo(abierto.dueno.id, proyecto.id, {
        x: Math.max(0, p.x),
        y: Math.max(0, p.y),
      });
    });
  }

  function cancelarColocar() {
    if (!colocando) return;
    colocando.fantasma.remove();
    colocando = null;
    document.body.classList.remove("is-colocando");
  }

  // ¿Está el puntero sobre el lienzo en el que se coloca?
  function enLienzoColocando(e) {
    const canvas = colocando.lz.canvas;
    if (canvas.offsetParent === null) return false; // ya no se ve
    const r = canvas.getBoundingClientRect();
    return (
      e.clientX >= r.left &&
      e.clientX <= r.right &&
      e.clientY >= r.top &&
      e.clientY <= r.bottom
    );
  }

  document.addEventListener("pointermove", (e) => {
    if (!colocando) return;
    const f = colocando.fantasma;
    f.hidden = !enLienzoColocando(e);
    f.style.left = e.clientX + "px";
    f.style.top = e.clientY + "px";
    f.style.transform = "scale(" + zoomDe(colocando.lz.canvas) + ")";
  });

  // En captura: el toque es para colocar, no llega a lo que haya debajo
  // (post-it, rectángulo de selección…), y tampoco el clic que lo sigue
  let tragarClicColocar = false;
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!colocando) return;
      e.preventDefault();
      e.stopPropagation();
      tragarClicColocar = true;
      const c = colocando;
      const abierto = lienzoAbierto();
      const mismo = abierto && abierto.dueno.id === c.lz.dueno.id;
      const dentro = mismo && enLienzoColocando(e);
      cancelarColocar();
      if (!dentro) return;
      c.alColocar(abierto, puntoEnLienzo(abierto.canvas, e));
    },
    true
  );
  document.addEventListener(
    "click",
    (e) => {
      if (!tragarClicColocar) return;
      tragarClicColocar = false;
      e.preventDefault();
      e.stopPropagation();
    },
    true
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cancelarColocar();
  });

  /* ---------- Nueva tarea dentro de un proyecto ----------
     Desde la cabecera nace "Sin empezar"; desde el "+" de una columna de la
     vista Tablero, ya en el estado de esa columna. */
  let proyectoTaskEstado = "sin-empezar";

  function openProyectoTaskNew(estado) {
    if (!getProyectoOpen()) return;
    const valido =
      estado &&
      estado !== "bloqueada" && // ese lo decide el diagrama, no se elige
      TASK_STATES.some((s) => s.id === estado);
    proyectoTaskEstado = valido ? estado : "sin-empezar";
    proyectoTaskInput.value = "";
    proyectoTaskListSel.value = "sinTipo"; // por defecto, solo en el proyecto
    proyectoTaskModalTitle.textContent =
      proyectoTaskEstado === "sin-empezar"
        ? "Nueva tarea"
        : "Nueva tarea · " + taskStateName(proyectoTaskEstado);
    proyectoTaskOverlay.hidden = false;
    autoGrow(proyectoTaskInput); // vuelve a una línea al vaciarlo
    proyectoTaskInput.focus();
  }

  function closeProyectoTaskNew() {
    if (proyectoTaskOverlay.hidden) return;
    proyectoTaskOverlay.hidden = true;
  }

  proyectoTaskAddBtn.addEventListener("click", () => openProyectoTaskNew());
  campoNombreMultilinea(proyectoTaskInput);
  proyectoTaskCancel.addEventListener("click", closeProyectoTaskNew);
  proyectoTaskOverlay.addEventListener("click", (e) => {
    if (e.target === proyectoTaskOverlay) closeProyectoTaskNew();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proyectoTaskOverlay.hidden)
      closeProyectoTaskNew();
  });

  // Crear una tarea ya asignada al proyecto, en la lista y el estado elegidos
  proyectoTaskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const item = getProyectoOpen();
    const text = proyectoTaskInput.value.trim();
    if (!item || !text) return;
    const nueva = {
      id: newId(),
      text: text,
      done: false,
      starred: false,
      projectId: item.id,
    };
    // Mismo criterio que el selector "Estado" del panel de la tarea
    if (proyectoTaskEstado === "completada") {
      nueva.done = true;
      nueva.completedAt = todayISO();
    } else if (esEstadoManual(proyectoTaskEstado)) {
      nueva.projectState = proyectoTaskEstado;
    }
    const lista = proyectoTaskListSel.value;
    const ctx = CTX_BY_TYPE[lista]();
    const crear = () => {
      ctx.items().unshift(nueva);
      ctx.save();
      renderAllLists(); // repinta su lista de origen y esta página
    };
    closeProyectoTaskNew();
    // Con el diagrama a la vista, no existe hasta que se coloca con el cursor
    const conDiagrama =
      proyectoTasksTab === "grafo" &&
      proyectoTasksCanvas.offsetParent !== null &&
      !grafoSoloLectura();
    if (!conDiagrama) {
      crear();
      return;
    }
    const fantasma = tareaPostitEl(
      nueva,
      ORIGEN[lista],
      taskStateOf(nueva, proyectoBlockedIds(item))
    );
    fantasma.classList.add("postit-fantasma");
    empezarColocar(lienzoDeProyecto(item), fantasma, (abierto, p) => {
      savePostitPos(
        abierto.dueno,
        nueva.id,
        Math.max(0, p.x),
        Math.max(0, p.y)
      );
      crear();
    });
  });

  proyectoTasksTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".task-tab");
    if (!btn) return;
    proyectoTasksTab = btn.dataset.tab;
    proyectoLinkFrom = null; // no queda una flecha a medias al cambiar de vista
    clearProyectoSel();
    renderProyectoTasks();
  });

  // Escape, o tocar el fondo del lienzo, cancela la flecha a medias y deshace
  // la selección de post-it
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (proyectoLinkFrom) {
      proyectoLinkFrom = null;
      updateLinkMode();
    }
    clearProyectoSel();
  });
  proyectoTasksCanvas.addEventListener("click", (e) => {
    // Si el gesto fue dibujar un rectángulo de selección, este clic no cuenta
    if (selProyecto.movido) {
      selProyecto.movido = false;
      return;
    }
    if (e.target !== proyectoTasksCanvas) return;
    if (proyectoLinkFrom) {
      proyectoLinkFrom = null;
      updateLinkMode();
    }
    clearProyectoSel();
  });

  function proyectoItemEl(item) {
    const li = document.createElement("li");
    li.className = "proyecto-item";
    li.dataset.id = item.id;

    // La fila entera abre la lista de tareas del proyecto (desde la lista de
    // un objetivo, su "‹" vuelve a ella)
    const main = document.createElement("div");
    main.className = "proyecto-main";
    const abrir = () =>
      openProyectoTasks(item.id, enListaObjetivo() ? objetivoOpenId : null);
    main.addEventListener("click", abrir);
    // En la pestaña "En curso", a la izquierda, el avatar del Listado de
    // Planificación (tocarlo también abre el proyecto)
    if (proyectosEnPestanaEnCurso()) {
      const avatar = avatarCardEl("proyecto", item.category);
      avatar.style.cursor = "pointer";
      avatar.addEventListener("click", abrir);
      li.appendChild(avatar);
    }
    const text = document.createElement("span");
    text.className = "proyecto-text";
    text.textContent = item.text;
    main.appendChild(text);
    // 2ª línea: su categoría, en el color que le toca, detrás su tipo, en un
    // color neutro (el tipo no tiene color).
    // Sale solo lo que tenga, separado por "·".
    const partes = [];
    // En "Empezados", "Todos", las pestañas de tipo (Quiero, Necesito…) y "En
    // espera" el progreso va en el byline (texto discreto), sin accionables,
    // con el 🔥 y el ⚙️ delante de las chips; en "Sin tipo", a la derecha de
    // la fila.
    const enEmpezados = proyectosConPlazos();
    const progEnByline =
      enEmpezados ||
      proyectosComoTodos() ||
      proyectosEnTipo() ||
      proyectosSel.eje === "espera" ||
      proyectosEnPestanaEnCurso();
    // Agrupando por categoría, la categoría ya la dice su bloque: en su lugar
    // va el estado, en el mismo color neutro que el tipo
    const porCategoria = proyectosAgrupaPorCategoria();
    // Agrupando por categoría, el bloque ya dice la categoría padre: en el
    // byline solo se añade la subcategoría, que es lo que no se ve.
    const catItem = proyectoCatDe(item.category);
    const cat = porCategoria ? (catItem && catItem.parent ? catItem : null) : catItem;
    if (cat) {
      const catEl = document.createElement("span");
      catEl.className = "proyecto-cat";
      catEl.textContent = cat.name;
      // El color es dato de la categoría, no una clase del CSS: una categoría
      // nueva no tendría regla
      const colCat = proyectoCatColores(cat.id);
      if (colCat) catEl.style.color = colCat.text;
      partes.push(catEl);
    }
    // Agrupando por categoría va el estado en su lugar, detrás de la
    // subcategoría (si la tiene); también en "Empezados", que reúne los En
    // curso y los Empezados. En "Todos" por tipo, plazo u objetivo, también,
    // detrás de la categoría: el bloque no lo dice (en "Por estado", sí)
    // En la pestaña En curso, los de la cola (los otros ya lo dice su bloque)
    const estadoEnByline =
      porCategoria ||
      (proyectosEnPestanaEnCurso() && proyectoEstado(item) !== "encurso") ||
      (proyectosComoTodos() &&
        ["tipo", "plazo", "objetivo"].indexOf(proyectosVistaActual()) !== -1);
    if (estadoEnByline) {
      const estadoEl = document.createElement("span");
      estadoEl.className = "proyecto-estado";
      estadoEl.textContent = proyectoEstadoTexto(item);
      partes.push(estadoEl);
    }
    // En una pestaña personalizada puede haber apartados entre los demás: lo
    // dice aquí (por estado, ya lo dice su bloque)
    const apartado = proyectosSel.eje === "personal" && proyectoEnEspera(item);
    if (apartado && proyectosVistaActual() !== "estado") {
      const esperaEl = document.createElement("span");
      esperaEl.className = "proyecto-estado";
      esperaEl.textContent = "🕑 En espera";
      partes.push(esperaEl);
    }
    // En una pestaña de tipo, el tipo sobra: todos lo son. Y en "Todos" por
    // tipo, ya lo dice su bloque. En "En curso", sus pestañas de arriba.
    const tipoNombre =
      proyectosEnTipo() ||
      proyectosVistaActual() === "tipo" ||
      proyectosEnPestanaEnCurso()
      ? ""
      : proyectoTipoNombre(proyectoTipo(item));
    if (tipoNombre) {
      const tipoEl = document.createElement("span");
      tipoEl.className = "proyecto-tipo";
      tipoEl.textContent = tipoNombre;
      partes.push(tipoEl);
    }
    // En la pestaña "En espera" (y los apartados de una personalizada), el motivo va en una línea propia, debajo del
    // byline (se añade más abajo)
    const motivoEspera =
      (proyectosSel.eje === "espera" || apartado) && item.esperaMotivo
        ? item.esperaMotivo
        : "";
    // El progreso del proyecto: en "Empezados" y "Todos", texto suelto en el
    // byline
    const prog = proyectoProgreso(item.id);
    if (progEnByline) {
      const suelto = (texto, title) => {
        const el = document.createElement("span");
        el.className = "proyecto-prog";
        el.textContent = texto;
        if (title) el.title = title;
        partes.push(el);
      };
      // En "Empezados" solo va el progreso: ni "Completado" ni "En espera"
      // (en "Todos", las de tipo y "En espera", sí). El número de accionables no va en
      // ninguna (se quitó de "Todos", las de tipo y "En espera")
      if (!enEmpezados) {
        if (prog.total && prog.done === prog.total)
          suelto("Completado", "Todas sus tareas están completadas");
        else if (!apartado && !prog.ready && prog.waiting)
          suelto(
            "En espera",
            "Nada que hacer ahora: sus tareas disponibles están en espera"
          );
      }
      // "✅ hechas/total". Sin tareas no hay progreso que contar: no se
      // escribe "✅ 0/0". En la pestaña "En curso" no sale
      if (prog.total && !proyectosEnPestanaEnCurso())
        suelto(
          "✅ " + prog.done + "/" + prog.total,
          "Tareas completadas del total"
        );
    }
    if (partes.length) {
      const byline = document.createElement("span");
      byline.className = "proyecto-byline";
      partes.forEach((el, i) => {
        if (i) {
          const sep = document.createElement("span");
          sep.className = "proyecto-byline-sep";
          sep.textContent = "·";
          sep.setAttribute("aria-hidden", "true");
          byline.appendChild(sep);
        }
        byline.appendChild(el);
      });
      main.appendChild(byline);
    }
    // El motivo de la espera: su propia línea, la última, con el 🕑 delante y
    // en un texto más fino que el byline (como el de las tareas en espera)
    if (motivoEspera) {
      const motivoEl = document.createElement("span");
      motivoEl.className = "proyecto-motivo";
      motivoEl.textContent = "🕑 " + motivoEspera;
      main.appendChild(motivoEl);
    }
    li.appendChild(main);

    // En "Empezados" y "Todos" (`progEnByline`, que cubre las dos), a la
    // derecha, el desorden que trae a casa
    if (progEnByline && item.desorden) {
      const des = document.createElement("span");
      des.className = "proyecto-desorden";
      des.textContent = "🔥 Desorden";
      des.title = "Este proyecto implica desorden en casa";
      li.appendChild(des);
    }

    // Chip "✅ N": de las accionables, cuántas ya están en Tareas / Compras /
    // Recados
    const chipEnListas = (dentro) => {
      const listas = document.createElement("span");
      listas.className = "proyecto-en-listas";
      listas.textContent = "✅ " + prog.enListas;
      listas.title =
        prog.enListas +
        (prog.enListas === 1
          ? " accionable ya está en una lista de tareas"
          : " accionables ya están en una lista de tareas");
      listas.setAttribute("aria-label", listas.title);
      (dentro || li).appendChild(listas);
    };
    // En "Empezados", detrás del desorden, pegada a la estrella. Va en un hueco
    // (`proyecto-en-listas-slot`) que mide lo que la chip y, vacío, no ocupa
    // nada: las chips van a 12px entre sí, sin alinearse entre filas.
    // Chip "🎯 N": en cuántos objetivos está el proyecto (en el diagrama de su
    // página). Va a la derecha de la de "✅ N", con su mismo aspecto.
    const enObjetivos = objetivos.filter((o) =>
      objetivoTieneProyecto(o, item.id)
    );
    const chipObjetivos = (dentro) => {
      const chip = document.createElement("span");
      chip.className = "proyecto-en-listas";
      chip.textContent = "🎯 " + enObjetivos.length;
      chip.title =
        (enObjetivos.length === 1
          ? "En 1 objetivo: "
          : "En " + enObjetivos.length + " objetivos: ") +
        enObjetivos.map(objetivoNombre).join(", ");
      chip.setAttribute("aria-label", chip.title);
      (dentro || li).appendChild(chip);
    };

    if (enEmpezados) {
      const slotListas = document.createElement("span");
      slotListas.className = "proyecto-en-listas-slot";
      if (prog.enListas) chipEnListas(slotListas);
      li.appendChild(slotListas);
      // Su propio hueco, igual. Solo se crea si algún objetivo tiene
      // proyectos.
      if (objetivos.some((o) => objetivoProyectoIds(o).length)) {
        const slotObj = document.createElement("span");
        slotObj.className = "proyecto-en-listas-slot";
        if (enObjetivos.length) chipObjetivos(slotObj);
        li.appendChild(slotObj);
      }
    } else {
      // Delante del aviso de estado: "✅ N" (si hay accionables) y "🎯 N"
      if (prog.ready && prog.enListas) chipEnListas();
      if (enObjetivos.length) chipObjetivos();
    }

    // Estado del proyecto de un vistazo: terminado, con trabajo disponible, o
    // esperando a algo. Un proyecto sin tareas no dice nada (no está
    // "completado": está vacío).
    if (!progEnByline && prog.total && prog.done === prog.total) {
      const fin = document.createElement("span");
      fin.className = "proyecto-fin";
      fin.textContent = "✅ Completado";
      fin.title = "Todas sus tareas están completadas";
      li.appendChild(fin);
    } else if (!progEnByline && prog.ready) {
      const ready = document.createElement("span");
      // En los colores de la categoría del proyecto (sin ella, el de acento)
      const colReady = proyectoCatColores(proyectoCategoria(item));
      ready.className = "proyecto-ready";
      if (colReady) {
        ready.style.color = colReady.text;
        ready.style.background = colReady.bg;
      }
      ready.textContent =
        prog.ready + (prog.ready === 1 ? " accionable" : " accionables");
      ready.title = "Tareas que se pueden hacer ahora";
      li.appendChild(ready);
    } else if (!progEnByline && prog.waiting) {
      const espera = document.createElement("span");
      espera.className = "proyecto-espera";
      espera.textContent = "🕑 En espera";
      espera.title =
        "Nada que hacer ahora: sus tareas disponibles están en espera";
      li.appendChild(espera);
    }

    // Progreso: completadas / total. Va en un hueco de ancho fijo (la pastilla
    // se ajusta a su texto) para que las de estado alineen entre filas. En
    // "Empezados" y "Todos" esto ya está en el byline.
    if (!progEnByline) {
      const slot = document.createElement("span");
      slot.className = "proyecto-count-slot";
      const count = document.createElement("span");
      count.className = "proyecto-count";
      count.textContent = prog.done + "/" + prog.total;
      count.title = "Tareas completadas del total";
      slot.appendChild(count);
      li.appendChild(slot);
    }

    // Ajustes del proyecto, sin tener que entrar en él
    const ajustes = document.createElement("button");
    ajustes.type = "button";
    ajustes.className = "proyecto-ajustes";
    ajustes.textContent = "⚙️";
    ajustes.title = "Ajustes del proyecto";
    ajustes.setAttribute("aria-label", "Ajustes de " + item.text);
    ajustes.addEventListener("click", (e) => {
      e.stopPropagation();
      openProyectoDetail(item.id);
    });
    // En "Empezados", delante de sus chips ("🔥 Desorden" y "✅ N"): así
    // quedan pegadas a la estrella, y el hueco del ⚙️ (oculto hasta pasar por
    // encima) no las separa. En "Todos" (y la lista de un objetivo) y las
    // pestañas de tipo y "En espera", igual:
    // el ⚙️ delante de las chips ("🔥 Desorden", "✅ N", "🎯 N"), que quedan a
    // la derecha del todo.
    const primeraChip = enEmpezados
      ? li.querySelector(".proyecto-desorden, .proyecto-en-listas-slot")
      : progEnByline
      ? li.querySelector(".proyecto-desorden, .proyecto-en-listas")
      : null;
    if (primeraChip) li.insertBefore(ajustes, primeraChip);
    else li.appendChild(ajustes);
    // Detrás del ⚙️ y delante de las chips, los 🤔 pensamientos, como en una
    // tarea: cada toque suma uno. A 0 solo se ve al pasar por encima, como el
    // ⚙️. Los completados no lo llevan.
    if (proyectoEstado(item) !== "completado")
      ajustes.after(
        crearPiensosBtn(item, () => sumarPensamientoProyecto(item.id))
      );
    // Y detrás, el ⏭️ que lo añade a la cola o lo quita. Fuera de ella, solo
    // se ve al pasar por encima. Ni los En curso ni los completados lo llevan.
    if (proyectoPuedeCola(item)) {
      const enCola = proyectoEnCola(item);
      const cola = document.createElement("button");
      cola.type = "button";
      cola.className = "cola-btn" + (enCola ? " is-on" : "");
      cola.textContent = "⏭️";
      cola.title = enCola ? "En la cola · Quitar" : "Añadir a la cola";
      cola.setAttribute(
        "aria-label",
        (enCola ? "Quitar de la cola " : "Añadir a la cola ") + item.text
      );
      cola.setAttribute("aria-pressed", enCola ? "true" : "false");
      cola.addEventListener("click", (e) => {
        e.stopPropagation(); // no abre el proyecto
        toggleProyectoCola(item.id);
      });
      (li.querySelector(".piensos-btn") || ajustes).after(cola);
    }
    // En "Todos", las de tipo y "En espera" las chips cierran la fila: 6px más de aire a
    // su derecha (ver `.is-chips-al-final`)
    if (progEnByline && !enEmpezados) li.classList.add("is-chips-al-final");

    // Destacar: solo en las pestañas que suben los destacados
    if (proyectosConDestacados()) {
      if (proyectoDestacado(item)) {
        li.classList.add("is-destacado");
        // El fondo, en el tono suave de su categoría, y la estrella, en el
        // fuerte (sin categoría, los de acento)
        const colDest = proyectoCatColores(proyectoCategoria(item));
        if (colDest) {
          li.style.setProperty("--destacado-bg", colDest.bg);
          li.style.setProperty("--destacado-star", colDest.text);
        }
      }
      const estrella = document.createElement("button");
      estrella.type = "button";
      estrella.className = "star-btn";
      estrella.textContent = proyectoDestacado(item) ? "★" : "☆";
      estrella.title = proyectoDestacado(item)
        ? "Quitar destacado"
        : "Destacar proyecto";
      estrella.setAttribute(
        "aria-label",
        (proyectoDestacado(item) ? "Quitar destacado de " : "Destacar ") +
          item.text
      );
      estrella.setAttribute(
        "aria-pressed",
        proyectoDestacado(item) ? "true" : "false"
      );
      estrella.addEventListener("click", (e) => {
        e.stopPropagation(); // no abre el proyecto
        toggleProyectoDestacado(item.id);
      });
      li.appendChild(estrella);
    }

    return li;
  }

  // Las pestañas del índice: primero los estados y luego los tipos (más "Sin
  // tipo"). Se pintan en dos sitios: la barra lateral (escritorio) y la fila de
  // pestañas del índice (móvil). Solo se elige una.
  function proyectosFiltros() {
    // Los apartados ("En espera") solo cuentan en su pestaña
    const activos = proyectos.filter((p) => !proyectoEnEspera(p));
    const cuentaEstado = (id) =>
      activos.filter((p) => proyectoEnEstadoTab(p, id)).length;
    // Las de tipo, como "Todos", cuentan solo lo que está por hacer (Empezados
    // y Sin empezar): ni los completados ni los apartados, que tienen su
    // pestaña "En espera". Su vista sí los enseña.
    const porHacer = activos.filter((p) => proyectoEstado(p) !== "completado");
    const cuentaTipo = (id) =>
      porHacer.filter((p) => proyectoTipo(p) === id).length;
    // El tipo es obligatorio, así que no hay pestaña "Sin tipo"... salvo que
    // queden proyectos de antes sin él: entonces sale mientras haga falta, para
    // que no se queden sin ninguna pestaña donde aparecer.
    const tipos = PROYECTO_TIPOS.map((t) => ({
      eje: "tipo",
      id: t.id,
      name: t.name,
      n: cuentaTipo(t.id),
    }));
    // La pestaña "Sin tipo" sale mientras quede alguno, aunque no cuente
    if (proyectos.some((p) => !proyectoTipo(p)))
      tipos.push({ eje: "tipo", id: "", name: "Sin tipo", n: cuentaTipo("") });
    // Cada estado con pestaña propia y, en su sitio, sus duplicadas (con su
    // mismo recuento). Una duplicada sale aunque su original no tenga pestaña:
    // "En curso" no la tiene, y su contenido se ve en "Empezados".
    // La primera, "En curso": los que están En curso y los de la cola
    const estados = [
      {
        eje: "encurso",
        id: "encurso",
        name: "En curso",
        n: activos.filter(
          (p) => proyectoEstado(p) === "encurso" || proyectoEnCola(p)
        ).length,
      },
    ];
    PROYECTO_ESTADOS.forEach((e) => {
      if (e.tab !== false)
        estados.push({
          eje: "estado",
          id: e.id,
          name: e.plural || e.name,
          n: cuentaEstado(e.id),
        });
      PROYECTOS_TAB_DUPLICADAS.filter((dup) => dup.de === e.id).forEach((dup) =>
        estados.push({
          eje: "estado",
          id: dup.id,
          name: dup.name,
          n: cuentaEstado(dup.de),
        })
      );
      // Debajo de "Empezados", "En espera" (los apartados a mano) y "Todos"
      // (como una pestaña de tipo, pero con todos). "Todos" cuenta como las de
      // tipo: solo Empezados y Sin empezar.
      if (e.id === "curso") {
        estados.push({
          eje: "espera",
          id: "espera",
          name: "En espera",
          n: proyectos.length - activos.length,
        });
        estados.push({
          eje: "todos",
          id: "todos",
          name: "Todos",
          n: porHacer.length,
        });
      }
    });
    // "Objetivos" ya no es una pestaña de Proyectos: tiene su sección en el
    // rail (🎯), que pinta su índice con `proyectosSel` en el eje "objetivos"
    return {
      estados: estados,
      tipos: tipos,
    };
  }

  // Los grupos de pestañas, en el orden en que se pintan (con un divisor
  // entre uno y otro)
  function proyectosGrupos() {
    const g = proyectosFiltros();
    const grupos = [g.estados, g.tipos];
    // Las personalizadas, al final, con su número también a 0
    if (proyectosPersonales.length)
      grupos.push(
        proyectosPersonales.map((pt) => ({
          eje: "personal",
          id: pt.id,
          name: pt.name || "Sin nombre",
          n: proPersonalCuenta(pt),
        }))
      );
    return grupos;
  }

  // Categoría del proyecto ("" = Sin categoría, también si ya no existe)
  // El bloque en el que cae al agrupar por categoría: su categoría si es de
  // primer nivel, o la de su padre si está en una subcategoría.
  function proyectoCatGrupo(p) {
    const padre = proyectoCatPadreDe(p && p.category);
    return padre ? padre.id : "";
  }

  function proyectoCategoria(p) {
    const c = p && p.category;
    return proyectoCatDe(c) ? c : "";
  }

  // ¿Esa pestaña se sigue ofreciendo?
  function proyectosTabExiste(sel) {
    if (!sel) return false;
    // Los objetivos solo se ven en su sección
    if (sel.eje === "objetivos") return enSeccionObjetivos();
    if (sel.eje === "personal")
      return (
        !proyectosPersonalesCargadas ||
        proyectosPersonales.some((x) => x.id === sel.id)
      );
    const grupos = proyectosFiltros();
    const lista =
      ["estado", "todos", "espera", "encurso"].indexOf(sel.eje) !== -1
        ? grupos.estados
        : grupos.tipos;
    return lista.some((f) => f.eje === sel.eje && f.id === sel.id);
  }

  // Con un proyecto abierto se resalta la pestaña a la que pertenece, en el eje
  // que esté elegido.
  function proyectosSelVisible() {
    const abierto = getProyectoOpen();
    if (
      !abierto ||
      proyectosSel.eje === "todos" ||
      proyectosSel.eje === "espera" ||
      proyectosSel.eje === "encurso" ||
      proyectosSel.eje === "personal" ||
      proyectosSel.eje === "objetivos"
    )
      return proyectosSel;
    if (proyectosSel.eje === "tipo")
      return { eje: "tipo", id: proyectoTipo(abierto) };
    // En una duplicada se queda resaltada ella misma, no la original, mientras
    // el proyecto siga siendo de ese estado
    if (proyectoEnEstadoTab(abierto, proyectosEstadoSel())) return proyectosSel;
    return { eje: "estado", id: proyectoEstado(abierto) };
  }

  /* ---------- Pestañas dentro de Proyectos y de Objetivos ----------
     Como las de un navegador, pero dentro de la sección; cada sección tiene
     las suyas (solo escritorio). Sin nada abierto no hay barra y se navega
     por las listas. Abrir un proyecto o un objetivo, desde donde sea, lo
     abre en una pestaña nueva (o va a la suya, si ya la tiene); la primera
     vez se crean dos: la de las listas, que es siempre la primera y no se
     cierra, y la de lo abierto. Volver a una lista ("‹ Proyectos", la barra
     lateral…) lleva a la primera. Van en sessionStorage: sobreviven a
     recargar, no a cerrar la ventana. */
  const PRO_PESTANAS_KEY = "recordatorios-pestanas";
  const proPestanasEl = document.getElementById("proyectos-pestanas");
  // sección → {lista, activa}. Cada pestaña: {id, view, sel, plazo, proyectoId,
  // pagina, tasksTab, objetivoId, objPagina, vuelta, vueltaPagina, scroll}
  const proPestanas = {
    proyectos: { lista: [], activa: null },
    objetivos: { lista: [], activa: null },
  };
  try {
    const g = JSON.parse(sessionStorage.getItem(PRO_PESTANAS_KEY) || "null");
    Object.keys(proPestanas).forEach((sec) => {
      const c = g && g[sec];
      if (
        c &&
        Array.isArray(c.lista) &&
        c.lista.length > 1 &&
        c.lista.every((t) => t && t.id && t.view && t.sel) &&
        c.lista.some((t) => t.id === c.activa)
      )
        proPestanas[sec] = { lista: c.lista, activa: c.activa };
    });
  } catch (e) {
    /* sin sessionStorage: solo en memoria */
  }

  function guardarProPestanas() {
    try {
      sessionStorage.setItem(PRO_PESTANAS_KEY, JSON.stringify(proPestanas));
    } catch (e) {
      /* ídem */
    }
  }

  // La sección de ahora, si es de las que llevan pestañas ("" en el resto)
  function seccionConPestanas() {
    if (window.matchMedia("(max-width: 767px)").matches) return ""; // móvil
    const sec = sectionOfView(currentView);
    return proPestanas[sec] ? sec : "";
  }

  // ¿Enseña un proyecto o un objetivo (y no una lista)?
  const proPestanaEsCosa = (t) => !!(t && (t.proyectoId || t.objetivoId));

  function proPestanaDelante(sec) {
    const c = proPestanas[sec];
    return (c && c.lista.find((t) => t.id === c.activa)) || null;
  }

  // Lo que enseña una: un proyecto, un objetivo o, sin nada abierto, una lista
  const proPestanaClave = (proyectoId, objetivoId) =>
    proyectoId ? "p:" + proyectoId : objetivoId ? "o:" + objetivoId : "";
  const buscarProPestana = (sec, clave) =>
    proPestanas[sec].lista.find(
      (t) => proPestanaClave(t.proyectoId, t.objetivoId) === clave
    );

  // Una nueva, al final, en la lista de ahora; con un proyecto o un objetivo,
  // en él y como se abre siempre (`openProyectoTasks`, `openObjetivoPagina`)
  function crearProPestana(sec, proyectoId, objetivoId) {
    const p = proyectos.find((x) => x.id === proyectoId);
    const t = {
      id: "pp" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      view: currentView,
      sel: { eje: proyectosSel.eje, id: proyectosSel.id },
      plazo: proyectosPlazoVista,
      proyectoId: proyectoId || null,
      pagina: proyectoPaginaInicial(),
      tasksTab: p ? proyectoVistasVisibles(p)[0] : "grafo",
      objetivoId: objetivoId || null,
      objPagina: objetivoPaginaInicial(),
      // Desde la lista de un objetivo, el "‹" del proyecto vuelve a ella
      vuelta: proyectoId && enListaObjetivo() ? objetivoOpenId : null,
      vueltaPagina: "lista",
      scroll: 0,
    };
    proPestanas[sec].lista.push(t);
    return t;
  }

  // Apunta en la de delante lo que se está viendo
  function apuntarProPestana() {
    const sec = seccionConPestanas();
    const t = proPestanaDelante(sec);
    if (!t) return;
    if (sec === "proyectos" && proyectosSel.eje === "objetivos") return;
    t.view = currentView;
    t.sel = { eje: proyectosSel.eje, id: proyectosSel.id };
    t.plazo = proyectosPlazoVista;
    t.proyectoId = proyectoOpenId;
    t.pagina = proyectoPagina;
    t.tasksTab = proyectoTasksTab;
    t.objetivoId = objetivoOpenId;
    t.objPagina = objetivoPagina;
    t.vuelta = objetivoVuelta;
    t.vueltaPagina = objetivoVueltaPagina;
    guardarProPestanas();
  }

  // Y al revés: deja la sección (que es la de ahora) como la guarda la
  // pestaña, sin pintar
  function cargarProPestana(t) {
    const sec = sectionOfView(t.view);
    proPestanas[sec].activa = t.id;
    // En Objetivos, cada pestaña de su barra lateral es una vista
    if (t.view !== currentView) {
      currentView = t.view;
      lastViewBySection[sec] = t.view;
      document
        .querySelectorAll(".app-nav-item")
        .forEach((n) =>
          n.classList.toggle("is-active", n.dataset.view === t.view)
        );
    }
    proyectosSel = { eje: t.sel.eje, id: t.sel.id };
    if (sec === "proyectos") proyectosPlazoVista = t.plazo || null;
    proyectoOpenId = t.proyectoId || null;
    proyectoPagina = t.pagina;
    proyectoTasksTab = t.tasksTab;
    objetivoOpenId = t.objetivoId || null;
    objetivoPagina = t.objPagina;
    objetivoVuelta = (sec === "objetivos" && t.vuelta) || null;
    objetivoVueltaPagina = t.vueltaPagina || "proyectos";
    comentariosAbiertos.clear();
    clearProyectoSel();
    clearObjetivoSel();
    guardarProPestanas();
    // La URL se cambia sin añadir historial. Si todavía es la de otra sección
    // no se toca (se perdería a dónde volver): la pone quien abre.
    if (sectionOfView(routeFromHash().view) !== sec) return;
    try {
      history.replaceState(
        null,
        "",
        "#" +
          t.view +
          (t.proyectoId
            ? "/" + t.proyectoId
            : t.objetivoId
            ? "/" + HASH_OBJETIVO + t.objetivoId
            : "")
      );
    } catch (e) {
      /* sin history: la URL se queda como estaba */
    }
  }

  function irAProPestana(id) {
    const sec = seccionConPestanas();
    const antes = proPestanaDelante(sec);
    const t = sec && proPestanas[sec].lista.find((x) => x.id === id);
    if (!t || t === antes) return;
    // Lo que se esté escribiendo se guarda al salir del campo, con su dueño
    // todavía abierto
    if (document.activeElement) document.activeElement.blur();
    apuntarProPestana();
    if (antes) antes.scroll = window.scrollY;
    cargarProPestana(t);
    renderProyectos();
    window.scrollTo(0, t.scroll || 0);
  }

  // Abre un proyecto o un objetivo en su pestaña: la que ya tenga o una
  // nueva (la primera vez, con la de las listas delante). `ajustar(t)`
  // retoca la pestaña nueva antes de cargarla. Devuelve false si no toca
  // (sin pestañas, en móvil, o si ya es lo que se ve): se abre como siempre.
  function abrirEnProPestana(proyectoId, objetivoId, ajustar) {
    const sec = seccionConPestanas();
    if (!sec) return false;
    const c = proPestanas[sec];
    const clave = proPestanaClave(proyectoId, objetivoId);
    const delante = proPestanaDelante(sec);
    if (delante && proPestanaClave(delante.proyectoId, delante.objetivoId) === clave)
      return false;
    // Sin pestañas, lo que se ve ahora (una lista) pasa a ser la primera
    if (!c.lista.length) {
      const lista = crearProPestana(sec);
      lista.proyectoId = null;
      lista.objetivoId = null;
      lista.vuelta = null;
      c.activa = lista.id;
    }
    apuntarProPestana();
    let t = buscarProPestana(sec, clave);
    if (!t) {
      t = crearProPestana(sec, proyectoId, objetivoId);
      if (ajustar) ajustar(t);
    }
    irAProPestana(t.id);
    return true;
  }

  // Volver a una lista desde una pestaña de un proyecto u objetivo: a la
  // primera (la de las listas). Devuelve false si no hay pestañas.
  function volverAProPestanaListas() {
    const sec = seccionConPestanas();
    if (!sec) return false;
    const c = proPestanas[sec];
    const lista = c.lista.find((t) => !proPestanaEsCosa(t));
    if (!lista || !proPestanaEsCosa(proPestanaDelante(sec))) return false;
    irAProPestana(lista.id);
    return true;
  }

  // Quita una (sin pintar). Si era la de delante, pasa a la de su izquierda;
  // si solo queda una, se acaban las pestañas y se sigue donde se está.
  function quitarProPestana(sec, id) {
    const c = proPestanas[sec];
    const i = c.lista.findIndex((t) => t.id === id);
    if (i === -1) return;
    c.lista.splice(i, 1);
    if (c.activa === id) {
      const vecina = c.lista[Math.max(0, i - 1)];
      c.activa = vecina ? vecina.id : null;
      if (vecina && seccionConPestanas() === sec) cargarProPestana(vecina);
    }
    if (c.lista.length < 2) {
      c.lista = [];
      c.activa = null;
    }
    guardarProPestanas();
  }

  function cerrarProPestana(id) {
    const sec = seccionConPestanas();
    if (!sec) return;
    const eraActiva = id === proPestanas[sec].activa;
    if (eraActiva && document.activeElement) document.activeElement.blur();
    apuntarProPestana();
    // La que quedará delante (puede ser la última, que deja de ser pestaña)
    const i = proPestanas[sec].lista.findIndex((t) => t.id === id);
    const resto = proPestanas[sec].lista.filter((t) => t.id !== id);
    const vecina = resto[Math.max(0, i - 1)];
    quitarProPestana(sec, id);
    renderProyectos();
    if (eraActiva) window.scrollTo(0, (vecina && vecina.scroll) || 0);
  }

  // Las de un proyecto o un objetivo que se borra, en las dos secciones
  function quitarProPestanasDe(proyectoId, objetivoId) {
    apuntarProPestana();
    const clave = proPestanaClave(proyectoId, objetivoId);
    Object.keys(proPestanas).forEach((sec) =>
      proPestanas[sec].lista
        .filter((t) => proPestanaClave(t.proyectoId, t.objetivoId) === clave)
        .forEach((t) => quitarProPestana(sec, t.id))
    );
  }

  // Al entrar en la sección por la URL o desde otra (`activateView`), que ya
  // ha dejado el estado en lo que se pide
  function entrarEnProPestana(proyectoId, objetivoId, desdeFuera) {
    const sec = seccionConPestanas();
    if (!sec) return;
    const c = proPestanas[sec];
    const clave = proPestanaClave(proyectoId, objetivoId);
    const t = proPestanaDelante(sec);
    if (!t) {
      // Sin pestañas: una lista se ve como siempre; un proyecto u objetivo
      // estrena las dos (la de las listas, con la vista de ahora)
      if (!clave) return;
      const lista = crearProPestana(sec);
      lista.proyectoId = null;
      lista.objetivoId = null;
      lista.vuelta = null;
      c.activa = lista.id;
      cargarProPestana(crearProPestana(sec, proyectoId, objetivoId));
      return;
    }
    if (!clave) {
      if (desdeFuera) {
        // De vuelta a la sección: la pestaña, como se dejó
        cargarProPestana(t);
        return;
      }
      // Una lista pedida con un proyecto u objetivo delante: en la primera,
      // con la vista que se ha pedido
      if (proPestanaEsCosa(t)) {
        const lista = c.lista.find((x) => !proPestanaEsCosa(x));
        if (lista) {
          if (sectionOfView(currentView) === sec) lista.view = currentView;
          cargarProPestana(lista);
        }
      }
      return;
    }
    if (proPestanaClave(t.proyectoId, t.objetivoId) === clave) {
      if (desdeFuera) cargarProPestana(t);
      return;
    }
    cargarProPestana(
      buscarProPestana(sec, clave) || crearProPestana(sec, proyectoId, objetivoId)
    );
  }

  const OBJETIVOS_VISTA_NOMBRE = {
    objetivos: "Todos",
    "objetivos-curso": "En curso",
    "objetivos-espera": "En espera",
    "objetivos-sin": "Sin planificar",
  };
  function proPestanaTexto(t) {
    if (t.proyectoId) {
      const p = proyectos.find((x) => x.id === t.proyectoId);
      return p ? p.text : "Proyecto";
    }
    if (t.objetivoId) {
      const o = objetivos.find((x) => x.id === t.objetivoId);
      return o ? objetivoNombre(o) : "Objetivo";
    }
    if (OBJETIVOS_VISTA_NOMBRE[t.view])
      return "🎯 " + OBJETIVOS_VISTA_NOMBRE[t.view];
    const f = proyectosGrupos()
      .reduce((a, g) => a.concat(g), [])
      .find((x) => x.eje === t.sel.eje && x.id === t.sel.id);
    return "📁 " + (f ? f.name : "Proyectos");
  }

  let proPestanasPintado = "";
  function pintarProPestanas() {
    if (!proPestanasEl) return;
    apuntarProPestana();
    const sec = seccionConPestanas();
    // Las de lo que ya no existe (borrado en otro dispositivo). Con la lista
    // vacía aún no han llegado los datos.
    if (sec)
      proPestanas[sec].lista
        .filter(
          (t) =>
            t.id !== proPestanas[sec].activa &&
            (t.proyectoId
              ? proyectos.length &&
                !proyectos.some((p) => p.id === t.proyectoId)
              : t.objetivoId &&
                objetivos.length &&
                !objetivos.some((o) => o.id === t.objetivoId))
        )
        .forEach((t) => quitarProPestana(sec, t.id));
    const c = sec ? proPestanas[sec] : { lista: [], activa: null };
    proPestanasEl.hidden = !c.lista.length;
    // Baja la barra lateral y el contenido para hacerle sitio. Al salir de la
    // sección no hace falta quitarla: el CSS mira también en cuál se está
    const root = document.getElementById("app-root");
    if (root) root.classList.toggle("is-con-pestanas", !proPestanasEl.hidden);
    const datos = c.lista.map((t) => ({
      id: t.id,
      texto: proPestanaTexto(t),
      on: t.id === c.activa,
      fija: !proPestanaEsCosa(t), // la de las listas no se cierra
    }));
    // Sin cambios no se toca: se llega aquí con cada repintado
    const firma = JSON.stringify(datos);
    if (firma === proPestanasPintado) return;
    proPestanasPintado = firma;
    proPestanasEl.innerHTML = "";
    datos.forEach((d) => {
      const caja = document.createElement("div");
      caja.className = "pro-pestana" + (d.on ? " is-active" : "");
      const ir = document.createElement("button");
      ir.type = "button";
      ir.className = "pro-pestana-ir";
      ir.textContent = d.texto;
      ir.title = d.texto;
      if (d.on) ir.setAttribute("aria-current", "page");
      ir.addEventListener("click", () => irAProPestana(d.id));
      const x = document.createElement("button");
      x.type = "button";
      x.className = "pro-pestana-x";
      x.textContent = "×";
      x.title = "Cerrar pestaña";
      x.setAttribute("aria-label", "Cerrar la pestaña " + d.texto);
      x.addEventListener("click", () => cerrarProPestana(d.id));
      caja.append(ir);
      if (!d.fija) caja.appendChild(x);
      proPestanasEl.appendChild(caja);
      if (d.on && !proPestanasEl.hidden)
        caja.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }

  function renderProyectosTabs() {
    pintarProPestanas();
    const sel = proyectosSelVisible();
    const activa = (f) => f.eje === sel.eje && f.id === sel.id;
    const grupos = proyectosGrupos();

    if (proyectosTabsEl) {
      proyectosTabsEl.innerHTML = "";
      grupos.forEach((grupo, i) => {
        // Separador entre los grupos: la fila es larga y se desplaza
        if (i) {
          const sep = document.createElement("span");
          sep.className = "task-tabs-sep";
          sep.setAttribute("aria-hidden", "true");
          proyectosTabsEl.appendChild(sep);
        }
        grupo.forEach((f) => {
          const on = activa(f);
          const tab = document.createElement("button");
          tab.type = "button";
          tab.className = "task-tab" + (on ? " is-active" : "");
          tab.dataset.eje = f.eje;
          tab.dataset.id = f.id;
          tab.setAttribute("role", "tab");
          tab.setAttribute("aria-selected", on ? "true" : "false");
          tab.textContent =
            f.name + (f.n || f.eje === "personal" ? " (" + f.n + ")" : "");
          proyectosTabsEl.appendChild(tab);
        });
      });
      // "+ Nueva pestaña", una personalizada
      const nueva = document.createElement("button");
      nueva.type = "button";
      nueva.className = "task-tab";
      nueva.textContent = "+ Nueva pestaña";
      nueva.addEventListener("click", () => openProPersonal(null));
      proyectosTabsEl.appendChild(nueva);
    }

    // Dentro de un proyecto, la barra lateral es la suya: arriba, "‹ Proyectos"
    // para volver al índice (en lugar del título y el ⚙️ de categorías, que
    // son del índice) y una sola pestaña, Tareas, que es la página del
    // proyecto.
    const abierto = !!getProyectoOpen();
    // Lo mismo dentro de un objetivo: "‹ Objetivos" y sus pestañas, "Notas"
    // (como el Plan de un proyecto), un divisor y "Proyectos", su diagrama
    const enObjetivo = !abierto && !!getObjetivoOpen();
    if (proyectosNavEl)
      proyectosNavEl.classList.toggle("is-proyecto", abierto || enObjetivo);
    if (proyectosNavItemsEl && enObjetivo) {
      proyectosNavItemsEl.innerHTML = "";
      const volver = document.createElement("button");
      volver.type = "button";
      volver.className = "detail-close app-nav-back";
      volver.textContent = "‹ Objetivos";
      volver.addEventListener("click", closeObjetivoPagina);
      // A su derecha, los ajustes del objetivo, arriba a la derecha de la
      // barra como el ⚙️ de categorías del índice
      const ajustes = document.createElement("button");
      ajustes.type = "button";
      ajustes.className = "app-nav-icon-btn";
      ajustes.textContent = "⚙️";
      ajustes.title = "Ajustes del objetivo";
      ajustes.setAttribute("aria-label", "Ajustes del objetivo");
      ajustes.addEventListener("click", () => {
        if (objetivoOpenId) openObjetivoEdit(objetivoOpenId);
      });
      const fila = document.createElement("div");
      fila.className = "app-nav-backrow";
      fila.append(volver, ajustes);
      // Debajo, el nombre del objetivo. En escritorio el título y los ajustes
      // van aquí y no en la cabecera de la página (en móvil, que no tiene
      // barra, siguen allí).
      const titulo = document.createElement("h2");
      titulo.className = "app-nav-titulo";
      titulo.textContent = objetivoNombre(getObjetivoOpen());
      proyectosNavItemsEl.append(fila, titulo);
      [
        { id: "notas", name: "Notas", sepDespues: true },
        // Agrupadas en dos secciones, cada una con su título encima
        { id: "proyectos", name: "Diagrama", seccionAntes: "Proyectos" },
        { id: "lista", name: "Lista" },
        // Las tareas de sus proyectos, con el contador de pendientes (como
        // la pestaña Tareas de un proyecto, también a 0)
        {
          id: "tareas",
          name: "Tareas",
          seccionAntes: "Tareas",
          n: objetivoTareas(getObjetivoOpen()).filter((e) => !e.task.done)
            .length,
        },
        // Las que esperan, que no salen en "Tareas"
        {
          id: "espera",
          name: "En espera",
          n: objetivoTareas(getObjetivoOpen(), true).length,
        },
      ].forEach((pag) => {
        if (pag.seccionAntes) {
          const h = document.createElement("h3");
          h.className = "app-nav-seccion";
          h.textContent = pag.seccionAntes;
          proyectosNavItemsEl.appendChild(h);
        }
        const on = objetivoPagina === pag.id;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "app-nav-item" + (on ? " is-active" : "");
        if (on) b.setAttribute("aria-current", "page");
        b.textContent = pag.name;
        if (pag.n !== undefined) {
          const badge = document.createElement("span");
          badge.className = "nav-count";
          badge.textContent = String(pag.n);
          b.appendChild(badge);
        }
        b.addEventListener("click", () => {
          if (objetivoPagina === pag.id) return;
          objetivoPagina = pag.id;
          renderProyectos();
          window.scrollTo(0, 0);
        });
        proyectosNavItemsEl.appendChild(b);
        if (pag.sepDespues) {
          const sep = document.createElement("hr");
          sep.className = "app-nav-sep";
          proyectosNavItemsEl.appendChild(sep);
        }
      });
    } else if (proyectosNavItemsEl && abierto) {
      proyectosNavItemsEl.innerHTML = "";
      // Sin botón de volver ("‹ Proyectos", "‹ Objetivos", "‹ Objetivo"): se
      // navega por la barra de pestañas.
      // Sus pestañas: "Plan de proyecto", un divisor, "Tareas" (el diagrama y
      // las listas), "Búsquedas" y "Otras aplicaciones". Estas tres llevan su contador, como las
      // listas del rail: Tareas, solo las pendientes.
      const proyecto = getProyectoOpen();
      [
        { id: "plan", name: "Plan de proyecto", sepDespues: true },
        {
          id: "tareas",
          name: "Tareas",
          // Pendientes: sin las completadas ni las descartadas (cuentan
          // como cerradas).
          n: proyectoTasks(proyecto.id).filter(
            (e) => !e.task.done && e.task.projectState !== "descartada"
          ).length,
        },
        {
          id: "busquedas",
          name: "Búsquedas",
          n: proyectoEnlaces(proyecto, "busquedas").length,
        },
        {
          id: "apps",
          name: "Otras aplicaciones",
          n: proyectoEnlaces(proyecto, "apps").length,
        },
      ].forEach((pag) => {
        const on = proyectoPagina === pag.id;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "app-nav-item" + (on ? " is-active" : "");
        if (on) b.setAttribute("aria-current", "page");
        b.textContent = pag.name;
        // A diferencia del rail, el contador sale también a 0
        if (pag.n !== undefined) {
          const badge = document.createElement("span");
          badge.className = "nav-count";
          badge.textContent = String(pag.n);
          b.appendChild(badge);
        }
        b.addEventListener("click", () => {
          if (proyectoPagina === pag.id) return;
          proyectoPagina = pag.id;
          renderProyectos();
          window.scrollTo(0, 0);
        });
        proyectosNavItemsEl.appendChild(b);
        if (pag.sepDespues) {
          const sep = document.createElement("hr");
          sep.className = "app-nav-sep";
          proyectosNavItemsEl.appendChild(sep);
        }
      });
    } else if (proyectosNavItemsEl) {
      proyectosNavItemsEl.innerHTML = "";
      grupos.forEach((grupo, i) => {
        if (i) {
          const sep = document.createElement("hr");
          sep.className = "app-nav-sep";
          proyectosNavItemsEl.appendChild(sep);
        }
        grupo.forEach((f) => {
          const on = activa(f);
          const item = document.createElement("button");
          item.type = "button";
          item.className = "app-nav-item" + (on ? " is-active" : "");
          item.dataset.eje = f.eje;
          item.dataset.id = f.id;
          const txt = document.createElement("span");
          txt.className = "nav-personal-texto"; // una larga, con elipsis
          txt.textContent = f.name;
          item.appendChild(txt);
          if (f.eje === "personal") item.title = f.name;
          if (f.n || f.eje === "personal") {
            const badge = document.createElement("span");
            // El de "Tengo", en rojo (esté o no elegida la pestaña)
            badge.className =
              "nav-count" +
              (f.eje === "tipo" && f.id === "tengo" ? " is-rojo" : "");
            badge.textContent = String(f.n);
            item.appendChild(badge);
          }
          proyectosNavItemsEl.appendChild(item);
        });
      });
      // "+ Nueva pestaña", como en Tareas. Sin ninguna personalizada, con su
      // propio divisor
      if (!proyectosPersonales.length) {
        const sep = document.createElement("hr");
        sep.className = "app-nav-sep";
        proyectosNavItemsEl.appendChild(sep);
      }
      const nueva = document.createElement("button");
      nueva.type = "button";
      nueva.className = "app-nav-item app-nav-add";
      nueva.textContent = "+ Nueva pestaña";
      nueva.addEventListener("click", () => openProPersonal(null));
      proyectosNavItemsEl.appendChild(nueva);
    }
  }

  // Elegir pestaña: desde el índice solo cambia de lista; con un proyecto
  // abierto, vuelve al índice y se planta en esa pestaña.
  function setProyectosTab(eje, id) {
    if (
      [
        "encurso",
        "objetivos",
        "estado",
        "tipo",
        "todos",
        "espera",
        "personal",
      ].indexOf(eje) === -1
    )
      return;
    const enObjetivo = !!getObjetivoOpen();
    const abierto = !!getProyectoOpen();
    if (
      !abierto &&
      !enObjetivo &&
      eje === proyectosSel.eje &&
      id === proyectosSel.id
    )
      return;
    proyectosSel = { eje: eje, id: id };
    objetivoVuelta = null; // se elige otra pestaña: no se vuelve al objetivo
    if (enObjetivo) closeObjetivoPagina();
    else if (abierto) closeProyectoTasks();
    else renderProyectosIndex();
  }

  if (proyectosTabsEl) {
    proyectosTabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".task-tab");
      if (tab) setProyectosTab(tab.dataset.eje, tab.dataset.id);
    });
  }

  if (proyectosNavItemsEl) {
    proyectosNavItemsEl.addEventListener("click", (e) => {
      const item = e.target.closest(".app-nav-item");
      if (item) setProyectosTab(item.dataset.eje, item.dataset.id);
    });
  }

  // Pliega o despliega una sección de "En curso" ("" = Sin sección) o una
  // categoría ("cat:<id>") o un estado ("estado:<id>")
  function toggleSeccionPlegada(id) {
    if (seccionesPlegadas.has(id)) seccionesPlegadas.delete(id);
    else seccionesPlegadas.add(id);
    if (db)
      idbSet(IDB_KEY_SECCIONES_PLEGADAS, [...seccionesPlegadas]).catch(() => {});
    renderProyectosIndex();
  }

  // Las pestañas de tipo (no el resto "Sin tipo") tienen dos vistas: agrupada
  // por categoría o por estado
  /* ---------- Pestañas duplicadas ----------
     Una pestaña de estado puede ser un duplicado de otra: muestra lo mismo y se
     comporta igual, solo cambia el nombre. "Empezados" es un duplicado de "En
     curso", así que las dos filtran por el estado "curso" y agrupan por las
     mismas secciones; lo que cambies en una se ve en la otra. */
  const PROYECTOS_TAB_DUPLICADAS = [
    {
      id: "empezados",
      name: "Empezados",
      de: "curso",
      destacados: true,
      plazos: true,
    },
  ];

  // El estado por el que filtra la pestaña elegida: el suyo o, si es un
  // duplicado, el de la pestaña original.
  function proyectosEstadoSel() {
    const dup = PROYECTOS_TAB_DUPLICADAS.find((d) => d.id === proyectosSel.id);
    return dup ? dup.de : proyectosSel.id;
  }

  // ¿Sale el proyecto en la pestaña de ese estado? La de Empezado (`curso`,
  // que se ve como "Empezados") enseña también los En curso
  function proyectoEnEstadoTab(p, id) {
    return id === "curso" ? proyectoEnMarcha(p) : proyectoEstado(p) === id;
  }

  // ¿La pestaña elegida es la de Empezado (o su duplicado)?
  function proyectosEnCurso() {
    return proyectosSel.eje === "estado" && proyectosEstadoSel() === "curso";
  }

  /* ---------- Proyectos destacados ----------
     Como las tareas destacadas: suben al principio de la lista. Solo en las
     pestañas que lo ordenan así (hoy, "Empezados"), que son las que enseñan la
     estrella; en el resto el proyecto se queda donde esté y la marca no se ve,
     pero se conserva. */
  function proyectoDestacado(p) {
    return !!(p && p.starred);
  }

  // La pestaña elegida se recuerda en este dispositivo, para aterrizar en ella
  // al recargar. Se guarda desde el render: ahí pasan todos los caminos que la
  // cambian (elegirla, crear un proyecto, cambiarle el estado o el tipo…).
  let proyectosTabGuardada = null;

  function guardarProyectosTab() {
    // La sección Objetivos no toca la pestaña que se recuerda en Proyectos
    if (enSeccionObjetivos()) return;
    const clave = proyectosSel.eje + ":" + proyectosSel.id;
    if (clave === proyectosTabGuardada) return;
    proyectosTabGuardada = clave;
    if (db) idbSet(IDB_KEY_PROYECTOS_TAB, clave).catch(() => {});
  }

  // Al arrancar: la que se dejó, si todavía se ofrece
  function restaurarProyectosTab(clave) {
    if (typeof clave !== "string" || !clave) return;
    const i = clave.indexOf(":");
    if (i === -1) return;
    const sel = { eje: clave.slice(0, i), id: clave.slice(i + 1) };
    proyectosTabGuardada = clave;
    // Al recargar sobre la sección Objetivos, esto llega cuando ya se está en
    // ella: se apunta para cuando se vuelva a Proyectos, pero no se aplica
    if (enSeccionObjetivos()) return;
    if (proyectosTabExiste(sel)) proyectosSel = sel;
  }

  // ¿Esta pestaña sube los destacados (y ofrece la estrella)?
  function proyectosConDestacados() {
    const dup = PROYECTOS_TAB_DUPLICADAS.find((d) => d.id === proyectosSel.id);
    return !!(dup && dup.destacados);
  }

  function toggleProyectoDestacado(id) {
    const item = proyectos.find((p) => p.id === id);
    if (!item) return;
    if (item.starred) delete item.starred;
    else item.starred = true;
    saveProyectos();
    renderProyectosIndex();
    renderAllLists(); // sus tareas salen (o dejan de salir) destacadas
  }

  // 🤔 Pensamientos de un proyecto: suma uno (o lo resta, con `delta` -1, desde
  // sus ajustes) y guarda
  function sumarPensamientoProyecto(id, delta) {
    const item = proyectos.find((p) => p.id === id);
    if (!item) return;
    const d = delta || 1;
    cambiarPensamientos(item, d);
    saveProyectos();
    renderProyectosIndex();
    if (proyectoDetailId === id) renderProyectoPiensos(item);
    if (d > 0) saltoPiensos(id);
  }

  // El plazo de la pestaña de arriba, con su valor por defecto resuelto
  function plazoVista() {
    return proyectosPlazoVista || PROYECTO_PLAZO_DEF;
  }

  // ¿Esta pestaña se reparte en pestañas de plazo (y filtra por el elegido)?
  function proyectosConPlazos() {
    const dup = PROYECTOS_TAB_DUPLICADAS.find((d) => d.id === proyectosSel.id);
    return !!(dup && dup.plazos);
  }

  // El nombre de la pestaña elegida, tal como sale en la barra lateral
  function proyectosTabNombre() {
    const dup = PROYECTOS_TAB_DUPLICADAS.find((d) => d.id === proyectosSel.id);
    if (dup) return dup.name;
    const e = PROYECTO_ESTADOS.find((x) => x.id === proyectosSel.id);
    return e ? e.plural || e.name : "Proyectos";
  }

  // El tipo que se ve en la pestaña "En curso" (siempre uno; "" = Sin tipo).
  // Vive en memoria.
  let enCursoTipo = "quiero";

  // Sus pestañas de tipo: "Quiero" la primera y el resto en su orden. "Sin
  // tipo" solo si algún proyecto de los de antes sigue sin él, para que no se
  // quede sin sitio donde verse.
  function enCursoTipos() {
    const tipos = PROYECTO_TIPOS.filter((t) => t.id === "quiero").concat(
      PROYECTO_TIPOS.filter((t) => t.id !== "quiero")
    );
    const sinTipo = proyectos.some(
      (p) =>
        !proyectoTipo(p) &&
        !proyectoEnEspera(p) &&
        (proyectoEstado(p) === "encurso" || proyectoEnCola(p))
    );
    return sinTipo ? tipos.concat([{ id: "", name: "Sin tipo" }]) : tipos;
  }

  // ¿La pestaña elegida es "En curso" (los En curso y la cola)?
  function proyectosEnPestanaEnCurso() {
    return proyectosSel.eje === "encurso";
  }

  function proyectosEnTipo() {
    return proyectosSel.eje === "tipo" && !!proyectoTipoNombre(proyectosSel.id);
  }

  // "Todos" o la "Lista de proyectos" de un objetivo, que se pinta igual (con
  // su selector "Agrupar por:") pero solo con los proyectos de ese objetivo
  // (y las personalizadas, con los que pasan su filtro)
  function proyectosComoTodos() {
    return (
      proyectosSel.eje === "todos" ||
      proyectosSel.eje === "personal" ||
      enListaObjetivo()
    );
  }

  // Las que ofrecen esas dos vistas: las de tipo y "Todos"
  function proyectosConVistas() {
    return proyectosEnTipo() || proyectosComoTodos();
  }

  // La vista elegida ahora en las que la ofrecen: la de "Todos" (o la de la
  // lista de un objetivo) o la de las de tipo ("" en el resto)
  function proyectosVistaActual() {
    if (enListaObjetivo()) return objetivoListaAgrupar;
    if (proyectosSel.eje === "todos") return proyectosTodosAgrupar;
    if (proyectosSel.eje === "personal") {
      const pt = proPersonalActual();
      return (pt && pt.agrupar) || "categoria";
    }
    return proyectosEnTipo() ? proyectosTipoVista : "";
  }

  // ¿El índice se agrupa ahora por categoría? En las de tipo y "Todos", si su
  // vista es esa; en las de plazo ("Empezados"), siempre.
  function proyectosAgrupaPorCategoria() {
    return (
      proyectosConPlazos() ||
      proyectosSel.eje === "espera" ||
      proyectosVistaActual() === "categoria"
    );
  }

  // Los objetivos en el orden de su pestaña: estado a estado
  // (OBJETIVO_ESTADOS) y, dentro, en el suyo
  function objetivosEnOrden() {
    return OBJETIVO_ESTADOS.reduce(
      (acc, e) => acc.concat(objetivos.filter((o) => objetivoEstado(o) === e.id)),
      []
    );
  }

  // ¿Lleva una primera sección con los destacados, fuera de su categoría?
  function proyectosSeccionDestacados() {
    return proyectosConPlazos();
  }

  // La fila de pestañas de arriba del índice. En las de tipo, las dos vistas
  // ("Por categoría" / "Por estado"); en la que filtra por plazo
  // ("Empezados"), los tres plazos. Mismo sitio y mismo estilo. En "Todos",
  // esas dos vistas van en el selector "Agrupar por:" de la cabecera. En "En
  // curso", los tipos.
  function renderProyectosVista() {
    if (!proyectosVistaEl) return;
    const enTodos = proyectosComoTodos();
    if (proyectosAgruparEl) {
      proyectosAgruparEl.hidden = !enTodos;
      // En la lista de un objetivo no se agrupa por objetivo: la opción se
      // quita (un <option hidden> no se oculta en todos los navegadores)
      const enLista = enListaObjetivo();
      if (enLista && agruparOpcionObjetivo.parentNode)
        agruparOpcionObjetivo.remove();
      else if (!enLista && !agruparOpcionObjetivo.parentNode)
        proyectosAgruparSelect.appendChild(agruparOpcionObjetivo);
      if (enTodos) proyectosAgruparSelect.value = proyectosVistaActual();
    }
    const porPlazo = proyectosConPlazos();
    const porTipo = proyectosEnPestanaEnCurso();
    // "Sin tipo" deja de ofrecerse al repartir el último
    if (porTipo && !enCursoTipos().some((t) => t.id === enCursoTipo))
      enCursoTipo = "quiero";
    const visible = porPlazo || porTipo || (proyectosConVistas() && !enTodos);
    proyectosVistaEl.hidden = !visible;
    proyectosVistaEl.innerHTML = "";
    if (!visible) return;
    const opciones = porPlazo
      ? PROYECTO_PLAZOS.map((x) => ({ id: x.id, name: x.name }))
      : porTipo
      ? enCursoTipos()
      : [
          { id: "categoria", name: "Por categoría" },
          { id: "estado", name: "Por estado" },
        ];
    const actual = porPlazo
      ? plazoVista()
      : porTipo
      ? enCursoTipo
      : proyectosTipoVista;
    opciones.forEach((o) => {
      const on = o.id === actual;
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "task-tab" + (on ? " is-active" : "");
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.textContent = o.name;
      tab.addEventListener("click", () => {
        if (o.id === actual) return;
        if (porPlazo) proyectosPlazoVista = o.id;
        else if (porTipo) enCursoTipo = o.id;
        else proyectosTipoVista = o.id;
        renderProyectosIndex();
      });
      proyectosVistaEl.appendChild(tab);
    });
  }

  // Aviso de que la pestaña elegida no tiene ningún proyecto
  function proyectosVacioTexto() {
    if (proyectosConPlazos())
      return (
        "No hay proyectos de " +
        (proyectoPlazoNombre(plazoVista()) || "este plazo").toLowerCase() +
        "."
      );
    if (proyectosSel.eje === "estado") {
      const e = PROYECTO_ESTADOS.find((x) => x.id === proyectosEstadoSel());
      return e ? e.vacio : "";
    }
    if (enListaObjetivo()) return "Este objetivo aún no tiene proyectos.";
    if (proyectosSel.eje === "todos") return "No hay proyectos.";
    if (proyectosSel.eje === "personal")
      return "No hay proyectos con estos filtros.";
    if (proyectosSel.eje === "espera") return "No hay proyectos en espera.";
    const t = PROYECTO_TIPOS.find((x) => x.id === proyectosSel.id);
    return t ? "No hay proyectos de tipo " + t.name + "." : "";
  }

  // Índice de proyectos: los de la pestaña elegida, agrupados por el otro eje.
  // En una pestaña de estado, un bloque por tipo. En una de tipo, un bloque por
  // estado. Arrastrar un proyecto de un bloque a otro le cambia ese valor.
  // Sección de completados de las vistas "Por categoría", como la de las
  // listas de tareas: plegada por defecto, y la elección vive solo en memoria
  // (se vuelve a plegar cuando la pestaña no tiene ninguno).
  let proyectosDoneVisible = false;
  // Los completados que enseña ahora esa sección (los de la pestaña elegida):
  // son los que se lleva "Borrar completados"
  let proyectosDoneItems = [];

  function renderProyectosDone(items) {
    proyectosDoneItems = items;
    if (!proyectosDoneSection) return;
    if (!items.length) proyectosDoneVisible = false;
    proyectosDoneSection.hidden = !items.length;
    proyectosDoneList.hidden = !proyectosDoneVisible;
    proyectosDoneList.innerHTML = "";
    items.forEach((p) => proyectosDoneList.appendChild(proyectoItemEl(p)));
    proyectosToggleDone.textContent =
      (proyectosDoneVisible ? "Ocultar completados" : "Mostrar completados") +
      " (" + items.length + ")";
  }

  proyectosToggleDone.addEventListener("click", () => {
    proyectosDoneVisible = !proyectosDoneVisible;
    renderProyectosDone(proyectosDoneItems);
  });

  // Borra de verdad (con tumba, como cualquier proyecto) los completados de la
  // pestaña, avisando antes de cuántos. Sus tareas se quedan, sin proyecto.
  proyectosClearDone.addEventListener("click", () => {
    const ids = proyectosDoneItems.map((p) => p.id);
    if (!ids.length) return;
    const aviso =
      (ids.length === 1
        ? "¿Borrar 1 proyecto completado?"
        : "¿Borrar " + ids.length + " proyectos completados?") +
      " Sus tareas se quedan, sin proyecto. No se puede deshacer.";
    if (!confirm(aviso)) return;
    ids.forEach(deleteProyecto);
  });

  function renderProyectosIndex() {
    if (!proyectosListEl) return;
    // Mientras se reordena Objetivos > En curso no se repinta: se perdería la
    // fila que se lleva en la mano
    if (arrastrandoObjetivo) return;
    proyectosListEl.innerHTML = "";
    // Fuera de "Por categoría" no sale (sin tocar si estaba desplegada)
    proyectosDoneItems = [];
    if (proyectosDoneSection) proyectosDoneSection.hidden = true;
    // El "Agrupar por:" de los objetivos solo lo enseña `renderObjetivos`
    // (y su filtro por Planificación, también)
    if (objetivosAgruparEl) objetivosAgruparEl.hidden = true;
    // (sin cerrar su desplegable: este repintado llega también al marcar
    // una opción, y `renderObjetivos` la vuelve a enseñar). El + de la
    // cabecera, a la vista; Objetivos > En curso lo esconde
    if (proyectosAddBtn) proyectosAddBtn.hidden = false;
    if (objPlanAgruparEl) objPlanAgruparEl.hidden = true;
    if (objPlanFiltroBtn) {
      objPlanFiltroBtn.hidden = true;
      objPlanFiltro.barra.hidden = true;
    }
    // La sección Objetivos enseña siempre los objetivos, cambie lo que cambie
    // `proyectosSel` por el camino
    if (enSeccionObjetivos())
      proyectosSel = { eje: "objetivos", id: "objetivos" };
    // Si la pestaña elegida ya no se ofrece (un estado sin pestaña, o "Sin
    // tipo" cuando ya no queda ninguno), se vuelve a la de siempre.
    if (!proyectosTabExiste(proyectosSel))
      proyectosSel = { eje: "estado", id: "empezados" };
    guardarProyectosTab();
    renderProyectosTabs();
    // El ⚙️ de la cabecera, solo en una personalizada: edita la pestaña
    const personal = proPersonalActual();
    const editarBtn = document.getElementById("pro-personal-edit-btn");
    if (editarBtn) editarBtn.hidden = !personal;
    // La "Lista de proyectos" de un objetivo es "Todos" con los suyos
    const enLista = enListaObjetivo();
    // Dentro de un objetivo, la pestaña elegida sigue siendo "Objetivos"
    if (proyectosSel.eje === "objetivos" && !enLista) {
      renderObjetivos();
      return;
    }
    const porEstado = proyectosSel.eje === "estado";
    renderProyectosVista();
    // En una pestaña de tipo (y en "Todos"), la cabecera lleva su nombre en
    // vez de "Proyectos"
    if (proyectosTitleEl)
      proyectosTitleEl.textContent = enLista
        ? "Lista"
        : proyectosEnTipo()
        ? proyectoTipoNombre(proyectosSel.id)
        : proyectosSel.eje === "todos"
        ? "Todos"
        : proyectosSel.eje === "espera"
        ? "En espera"
        : proyectosEnPestanaEnCurso()
        ? "En curso"
        : personal
        ? personal.name || "Sin nombre"
        : proyectosEnCurso()
        ? proyectosTabNombre()
        : "Proyectos";
    // El eje por el que se agrupa es el que no filtra. Por categoría se agrupa
    // en "Empezados", en "En espera" y en las de tipo y "Todos" con su vista
    // así.
    // "Todos" puede agrupar además por tipo, por plazo o por objetivo
    const agrupaCat = proyectosAgrupaPorCategoria();
    const vistaTodos = proyectosComoTodos() ? proyectosVistaActual() : "";
    // La pestaña "En curso" tiene siempre sus dos secciones
    const enCursoTab = proyectosEnPestanaEnCurso();
    const ejeBloques = enCursoTab
      ? "cola"
      : agrupaCat
      ? "categoria"
      : ["tipo", "plazo", "objetivo"].indexOf(vistaTodos) !== -1
      ? vistaTodos
      : porEstado
      ? "tipo"
      : "estado";
    // Por objetivo, un proyecto sale en el bloque de cada objetivo en el que
    // esté: con filas repetidas, arrastrar no tendría un solo destino
    if (ejeBloques === "objetivo") proyectosListEl.dataset.sinArrastre = "1";
    else delete proyectosListEl.dataset.sinArrastre;
    // "En espera": los apartados a mano, de cualquier estado y tipo. En el
    // resto de pestañas esos no salen, salvo agrupando por estado, donde tienen
    // su propio bloque "En espera". "Todos", sin filtrar.
    const enEsperaTab = proyectosSel.eje === "espera";
    const base =
      ejeBloques === "estado"
        ? proyectos.slice()
        : proyectos.filter((p) => !proyectoEnEspera(p));
    // La lista de un objetivo: los que tiene asignados (en su diagrama o
    // pendientes de añadir), igual que "Todos" por lo demás
    const objLista = enLista ? getObjetivoOpen() : null;
    let visibles = enEsperaTab
      ? proyectos.filter(proyectoEnEspera)
      : objLista
      ? base.filter((p) => objetivoTieneProyecto(objLista, p.id))
      : enCursoTab
      ? base
          .filter((p) => proyectoEstado(p) === "encurso")
          .concat(proyectosCola().filter((p) => !proyectoEnEspera(p)))
      : proyectosSel.eje === "todos"
      ? base
      : // Una personalizada: los de su filtro, que decide también si salen los
      // apartados
      proyectosSel.eje === "personal"
      ? proPersonalProyectos(personal)
      : base.filter((p) =>
          porEstado
            ? proyectoEnEstadoTab(p, proyectosEstadoSel())
            : proyectoTipo(p) === proyectosSel.id
        );
    // Y, donde hay pestañas de plazo, solo las del plazo elegido
    if (proyectosConPlazos())
      visibles = visibles.filter((p) => proyectoPlazo(p) === plazoVista());
    // En "En curso", los del tipo elegido en sus pestañas
    if (enCursoTab)
      visibles = visibles.filter((p) => proyectoTipo(p) === enCursoTipo);

    // Agrupando por categoría, los completados no van en su bloque (ni en el
    // de destacados): se apartan, al final, en su sección plegable. Como en
    // las listas de tareas, el aviso de vacío mira solo a los que quedan. En
    // "Todos", igual por tipo, por plazo y por objetivo.
    // Una personalizada que solo pide completados no los aparta.
    if (
      (agrupaCat || (vistaTodos && ejeBloques !== "estado")) &&
      !(personal && proPersonalSoloCompletados(personal))
    ) {
      renderProyectosDone(
        visibles.filter((p) => proyectoEstado(p) === "completado")
      );
      visibles = visibles.filter((p) => proyectoEstado(p) !== "completado");
    }

    // Pestaña vacía: solo su aviso, sin cabeceras de bloques vacíos
    if (proyectosEmpty) {
      proyectosEmpty.hidden = visibles.length !== 0 || enCursoTab;
      proyectosEmpty.textContent = proyectosVacioTexto();
    }
    // (En curso enseña siempre sus dos secciones, cada una con su aviso)
    if (!visibles.length && !enCursoTab) return;

    // Agrupando por tipo, el bloque "Sin tipo" solo sale mientras quede algún
    // proyecto de antes de que el tipo fuera obligatorio: es un resto a repartir,
    // no un destino (no se puede soltar ahí), y desaparece al vaciarse.
    const sinTipoPend =
      ejeBloques === "tipo" && visibles.some((p) => !proyectoTipo(p))
        ? [{ id: "", name: "Sin tipo" }]
        : [];
    // La sección de los destacados va primera, y solo si hay alguno: ahí caen
    // da igual su categoría (las categorías, debajo, solo llevan el resto).
    const conDest = proyectosSeccionDestacados();
    const hayDest = conDest && visibles.some(proyectoDestacado);
    const bloqueDest = hayDest
      ? [{ id: "destacados", name: "Destacados", destacados: true }]
      : [];
    const bloques = enCursoTab
      ? [
          {
            id: "encurso",
            name: "Proyectos en curso",
            vacio: "Ningún proyecto en curso de este tipo.",
          },
          {
            id: "cola",
            name: "En la cola",
            vacio:
              "Nada en la cola de este tipo. Añade proyectos con el +, con el ⏭️ de su fila o desde sus ajustes.",
          },
        ]
      : agrupaCat
      ? bloqueDest.concat(
          proyectoCatsPadre().map((c) => ({ id: c.id, name: c.name })),
          [{ id: "", name: "Sin categoría" }]
        )
      : ejeBloques === "tipo"
      ? PROYECTO_TIPOS.map((t) => ({ id: t.id, name: t.name })).concat(
          sinTipoPend
        )
      : ejeBloques === "plazo"
      ? PROYECTO_PLAZOS.map((x) => ({ id: x.id, name: x.name }))
      : ejeBloques === "objetivo"
      ? objetivosEnOrden()
          .map((o) => ({ id: o.id, name: objetivoNombre(o) }))
          .concat([{ id: "", name: "Sin objetivo" }])
      : PROYECTO_ESTADOS.map((e) => ({ id: e.id, name: e.plural || e.name }))
          // Los apartados a mano, en su bloque, delante de los completados
          .reduce(
            (acc, b) =>
              b.id === "completado"
                ? acc.concat([{ id: "espera", name: "En espera" }, b])
                : acc.concat([b]),
            []
          );

    // Por objetivo: los proyectos de cada uno (los de su diagrama) y los que
    // no están en ninguno
    const deObjetivo = new Map(
      objetivos.map((o) => [o.id, new Set(objetivoProyectoIds(o))])
    );
    const enAlgunObjetivo = (p) =>
      [...deObjetivo.values()].some((ids) => ids.has(p.id));

    bloques.forEach((bloque) => {
      const valorDe =
        ejeBloques === "categoria"
          ? proyectoCatGrupo
          : ejeBloques === "tipo"
          ? proyectoTipo
          : ejeBloques === "plazo"
          ? proyectoPlazo
          : enCursoTab
          ? (p) => (proyectoEnCola(p) ? "cola" : "encurso")
          : proyectoEstadoBloque;
      const enBloque = (p) =>
        ejeBloques !== "objetivo"
          ? valorDe(p) === bloque.id
          : bloque.id
          ? deObjetivo.get(bloque.id).has(p.id)
          : !enAlgunObjetivo(p);
      // Con sección de destacados, esa se los lleva y las demás solo el resto
      const items = bloque.destacados
        ? visibles.filter(proyectoDestacado)
        : visibles.filter(
            (p) => enBloque(p) && !(conDest && proyectoDestacado(p))
          );
      // Por objetivo no se arrastra, así que un bloque vacío no sirve de nada
      if (ejeBloques === "objetivo" && !items.length) return;

      const resto = ejeBloques === "tipo" && bloque.id === "";
      const wrap = document.createElement("section");
      wrap.className = "proyecto-sec";
      // Los destacados no son una categoría: sin eje, para que arrastrar dentro
      // solo reordene y no les cambie nada
      wrap.dataset.eje =
        bloque.destacados || ejeBloques === "objetivo" ? "" : ejeBloques;
      wrap.dataset.valor = bloque.destacados ? "" : bloque.id;
      // Ni al resto sin tipo ni a los destacados se les suelta nada: el tipo es
      // obligatorio, y destacar se hace con la estrella
      if (resto || bloque.destacados) wrap.dataset.nodrop = "1";
      // Y los destacados tampoco salen de la suya (seguirían saliendo ahí, pero
      // con la categoría cambiada): dentro, solo se reordenan
      if (bloque.destacados) wrap.dataset.cerrada = "1";
      // En la pestaña En curso, cada sección se reordena por su lado: la cola
      // (eje "cola") guarda sus puestos; la otra, solo el orden
      if (enCursoTab) {
        wrap.dataset.cerrada = "1";
        if (bloque.id !== "cola") wrap.dataset.eje = "";
      }
      // Agrupando por categoría, ninguna categoría vacía se ve (son muchas), salvo
      // mientras se arrastra un proyecto, para poder soltarlo en ella
      // (y en una personalizada, ningún bloque vacío: suelen ser los que su
      // filtro deja fuera)
      if (
        (ejeBloques === "categoria" || personal) &&
        !bloque.destacados &&
        !items.length
      )
        wrap.classList.add("is-oculta-vacia");
      // Todos los bloques (categorías, estados, tipos, plazos y objetivos) se
      // pliegan tocando su cabecera. Comparten el registro de plegadas, con
      // los prefijos "cat:", "estado:", "tipo:", "plazo:" y "objetivo:".
      const porCat = ejeBloques === "categoria" && !bloque.destacados;
      const clavePlegada = bloque.destacados
        ? "destacados"
        : porCat
        ? "cat:" + bloque.id
        : ejeBloques + ":" + bloque.id;
      const plegada = seccionesPlegadas.has(clavePlegada);
      if (plegada) wrap.classList.add("is-plegada");

      {
        const head = document.createElement("div");
        head.className = "proyecto-sec-head";
        const title = document.createElement("h2");
        title.className = "proyecto-sec-title";
        title.textContent = bloque.name;
        const n = document.createElement("span");
        n.className = "proyecto-sec-count";
        n.textContent = items.length;
        // Triángulo a la izquierda y el nombre en una chip, de su color en las
        // categorías y sin relleno en el resto
        head.classList.add("is-cat");
        title.classList.add("proyecto-sec-chip");
        if (porCat) {
          const colBloque = proyectoCatColores(bloque.id);
          if (colBloque) {
            title.style.color = colBloque.text;
            title.style.background = colBloque.bg;
          } else title.classList.add("is-seccion"); // "Sin categoría"
        } else title.classList.add("is-seccion");
        head.append(title, n);
        {
          const flecha = document.createElement("span");
          flecha.className = "proyecto-sec-chevron";
          flecha.textContent = "▼";
          flecha.setAttribute("aria-hidden", "true");
          head.prepend(flecha);
          head.classList.add("is-plegable");
          head.setAttribute("role", "button");
          head.tabIndex = 0;
          head.setAttribute("aria-expanded", plegada ? "false" : "true");
          const alternar = () => toggleSeccionPlegada(clavePlegada);
          head.addEventListener("click", alternar);
          head.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              alternar();
            }
          });
        }
        // Crear un proyecto ya con este tipo puesto. Agrupando por estado no se
        // ofrece: un proyecto nuevo nace siempre "En curso".
        if (ejeBloques === "tipo" && !resto) {
          const add = document.createElement("button");
          add.type = "button";
          add.className = "proyecto-sec-add";
          add.textContent = "+";
          const etiqueta =
            bloque.id === ""
              ? "Nuevo proyecto sin tipo"
              : "Nuevo proyecto de tipo " + bloque.name;
          add.title = etiqueta;
          add.setAttribute("aria-label", etiqueta);
          // La cabecera pliega el bloque: el + no tiene que hacerlo. En la
          // lista de un objetivo, el nuevo entra en él.
          add.addEventListener("click", (e) => {
            e.stopPropagation();
            openProyectoNew(bloque.id, undefined, desdeListaObjetivo());
          });
          add.addEventListener("keydown", (e) => e.stopPropagation());
          head.appendChild(add);
        }
        // En "En la cola", uno que ya nace en ella y con el tipo que se ve
        if (enCursoTab && bloque.id === "cola") {
          const add = document.createElement("button");
          add.type = "button";
          add.className = "proyecto-sec-add";
          add.textContent = "+";
          add.title = "Nuevo proyecto en la cola";
          add.setAttribute("aria-label", add.title);
          add.addEventListener("click", (e) => {
            e.stopPropagation();
            openProyectoNew(enCursoTipo || undefined, undefined, { cola: true });
          });
          add.addEventListener("keydown", (e) => e.stopPropagation());
          head.appendChild(add);
        }
        // En "Empezados" y en las de tipo (vista por categoría), lo mismo con
        // la categoría de cada bloque ("Sin categoría" incluida; los destacados
        // no, que no son una categoría), y en las de tipo, también con su tipo.
        // La cabecera pliega el bloque: el + no tiene que hacerlo.
        if (porCat && (proyectosConPlazos() || proyectosEnTipo())) {
          const tipoBloque = proyectosEnTipo() ? proyectosSel.id : undefined;
          const add = document.createElement("button");
          add.type = "button";
          add.className = "proyecto-sec-add";
          add.textContent = "+";
          const etiqueta =
            bloque.id === ""
              ? "Nuevo proyecto sin categoría"
              : "Nuevo proyecto de " + bloque.name;
          add.title = etiqueta;
          add.setAttribute("aria-label", etiqueta);
          add.addEventListener("click", (e) => {
            e.stopPropagation();
            openProyectoNew(tipoBloque, bloque.id);
          });
          add.addEventListener("keydown", (e) => e.stopPropagation());
          head.appendChild(add);
        }
        wrap.appendChild(head);
      }

      const ul = document.createElement("ul");
      ul.className = "proyecto-list";
      items.forEach((item) => ul.appendChild(proyectoItemEl(item)));
      wrap.appendChild(ul);

      if (resto) {
        const hint = document.createElement("p");
        hint.className = "proyecto-sec-empty";
        hint.textContent = "Arrastra cada uno a su tipo.";
        wrap.appendChild(hint);
      } else if (!items.length) {
        const hint = document.createElement("p");
        hint.className = "proyecto-sec-empty";
        hint.textContent = bloque.vacio || "Arrastra proyectos aquí.";
        wrap.appendChild(hint);
      }

      proyectosListEl.appendChild(wrap);
    });
  }

  /* ---------- Objetivos ----------
     La pestaña Todos de la sección Objetivos: objetivos (un texto) agrupados
     por categoría o por estado ("Agrupar por:", `objetivosBloques`). Los
     bloques se pliegan como los del índice (`seccionesPlegadas`). Las secciones de antes
     (`objetivoSecciones`, `seccion` en cada objetivo) ya no se pintan ni se
     editan; sus datos se conservan. */

  /* ---------- Estado de un objetivo ----------
     En espera (por defecto), En curso o Completado. Se guarda en el objetivo,
     `estado`, solo si no es el de por defecto: sin el campo, En espera. */
  const OBJETIVO_ESTADOS = [
    // En este orden, los bloques de Todos y el campo Estado
    { id: "curso", name: "En curso" },
    { id: "espera", name: "En espera" },
    { id: "completado", name: "Completado" },
  ];
  const OBJETIVO_ESTADO_DEF = "espera";
  function objetivoEstado(o) {
    const e = o && o.estado;
    return OBJETIVO_ESTADOS.some((x) => x.id === e) ? e : OBJETIVO_ESTADO_DEF;
  }
  // Cómo se nombra un objetivo donde se le menciona: su texto. (Los En curso
  // llevaban delante su posición, "#1 - Título"; se quitó. Se queda como
  // punto único por si vuelve a hacer falta.)
  function objetivoNombre(o) {
    return o ? o.text : "";
  }

  function setObjetivoEstado(o, estado) {
    if (estado && estado !== OBJETIVO_ESTADO_DEF &&
        OBJETIVO_ESTADOS.some((x) => x.id === estado))
      o.estado = estado;
    else delete o.estado;
  }

  // "Agrupar por:" de Todos: por categoría (de los proyectos) o por estado.
  // Solo en memoria, como el de Proyectos > Todos.
  if (objetivosAgruparSelect)
    objetivosAgruparSelect.addEventListener("change", () => {
      objetivosAgrupar = objetivosAgruparSelect.value;
      // Se recuerda hasta que se vuelva a cambiar
      if (db)
        idbSet(IDB_KEY_OBJETIVOS_AGRUPAR, objetivosAgrupar).catch(() => {});
      renderProyectosIndex();
    });

  // Los bloques de Todos según cómo se agrupe. Cada uno: id, nombre, colores
  // de su chip (o ninguno), clave de plegado, si va plegado por defecto, los
  // objetivos que lleva y con qué se crea uno desde su +.
  // `soloEstado` (En curso / En espera): solo los de ese estado, y siempre por
  // categoría
  /* ---------- Filtro de Objetivos > Todos por Planificación ----------
     El embudo de la cabecera (`objetivos-filtro-btn`) enseña u oculta una
     barra con un selector, **Planificación**, como los de las listas
     (`crearSelectorFiltro`; solo "contiene" / "no contiene"), con las cuatro
     opciones del byline (`PLAN_ESTADOS`) y su número de objetivos. En
     memoria. Con `var`: `renderProyectos` puede llegar antes que esto. */
  var objPlanFiltroBtn = document.getElementById("objetivos-filtro-btn");
  var objPlanFiltro = { modo: "incluye", elegidos: new Set(), barra: null, sel: null };
  if (objPlanFiltroBtn) {
    objPlanFiltro.barra = document.createElement("div");
    objPlanFiltro.barra.className = "filtro-barra";
    objPlanFiltro.barra.hidden = true;
    objPlanFiltro.sel = crearSelectorFiltro(
      "Planificación",
      "Seleccionar una o varias…",
      ["incluye", "excluye"]
    );
    objPlanFiltro.barra.appendChild(objPlanFiltro.sel.wrap);
    objPlanFiltroBtn.closest(".app-header").appendChild(objPlanFiltro.barra);
    objPlanFiltroBtn.addEventListener("click", () =>
      mostrarObjPlanFiltro(objPlanFiltro.barra.hidden)
    );
    conectarSelectorFiltro(objPlanFiltro.sel, {
      setModo: (m) => (objPlanFiltro.modo = m),
      elegidos: objPlanFiltro.elegidos,
      quitar: quitarObjPlanFiltro,
      repintar: () => renderProyectos(),
    });
  }
  function quitarObjPlanFiltro() {
    objPlanFiltro.modo = "incluye";
    objPlanFiltro.elegidos.clear();
  }
  // Lo que filtra de verdad ("" = nada)
  function objPlanFiltroEfectivo() {
    return objPlanFiltro && objPlanFiltro.elegidos.size ? objPlanFiltro.modo : "";
  }
  // Enseña u oculta la barra (ocultarla no quita el filtro). `soloBarra`:
  // fuera de Todos, se esconde sin tocar el estado del botón
  function mostrarObjPlanFiltro(mostrar, soloBarra) {
    if (!objPlanFiltro || !objPlanFiltro.barra) return;
    if (soloBarra) {
      objPlanFiltro.barra.hidden = true;
      abrirSelectorFiltro(objPlanFiltro.sel, false);
      return;
    }
    objPlanFiltro.barra.hidden = !mostrar;
    objPlanFiltroBtn.setAttribute("aria-expanded", mostrar ? "true" : "false");
    if (!mostrar) abrirSelectorFiltro(objPlanFiltro.sel, false);
  }
  function pintarObjPlanFiltro() {
    if (!PLAN_ESTADOS) return; // aún sin llegar a su definición
    const efectivo = objPlanFiltroEfectivo();
    objPlanFiltroBtn.classList.toggle("is-filtrando", !!efectivo);
    // Al volver a Todos, la barra como se dejó
    objPlanFiltro.barra.hidden =
      objPlanFiltroBtn.getAttribute("aria-expanded") !== "true";
    const cuenta = new Map();
    objetivos.forEach((o) => {
      const e = planEstadoDe(o, "objetivo");
      cuenta.set(e, (cuenta.get(e) || 0) + 1);
    });
    pintarSelectorFiltro(
      objPlanFiltro.sel,
      objPlanFiltro.modo,
      objPlanFiltro.elegidos,
      PLAN_ESTADOS.map((e) => ({ id: e.id, name: e.name, n: cuenta.get(e.id) || 0 })),
      !!efectivo
    );
  }

  // "Agrupar por:" de En curso, En espera y Sin planificar. En curso: "tipo"
  // (Protagonista / Mantenimiento, la de entrada) o "categoria"; las otras
  // dos: "ninguno" (lista única, la de entrada) o "categoria". Uno por
  // pestaña, en memoria. Sus opciones, en `OBJ_PLAN_AGRUPAR_OPS`.
  var objPlanAgrupar = { curso: "tipo", espera: "ninguno", sin: "ninguno" };
  var OBJ_PLAN_AGRUPAR_OPS = {
    curso: [
      { id: "tipo", name: "Por tipo" },
      { id: "categoria", name: "Por categoría" },
    ],
    espera: [
      { id: "ninguno", name: "Sin agrupar" },
      { id: "categoria", name: "Por categoría" },
    ],
    sin: [
      { id: "ninguno", name: "Sin agrupar" },
      { id: "categoria", name: "Por categoría" },
    ],
  };
  var objPlanAgruparEl = document.getElementById("objetivos-plan-agrupar");
  var objPlanAgruparSelect = document.getElementById("objetivos-plan-agrupar-select");
  if (objPlanAgruparSelect)
    objPlanAgruparSelect.addEventListener("change", () => {
      const v = OBJETIVOS_VISTA_ESTADO[currentView];
      if (v in objPlanAgrupar) objPlanAgrupar[v] = objPlanAgruparSelect.value;
      renderProyectos();
    });

  // Las pestañas En curso y En espera de Objetivos: qué bloques de
  // Planificación (`PLAN_ESTADOS`) enseñan
  var PLAN_VISTA_BLOQUES = {
    curso: ["protagonista", "mantenimiento"],
    espera: ["espera"],
    sin: ["sin"],
  };

  function objetivosBloques(soloEstado) {
    // En Todos, el filtro por Planificación (`objPlanFiltro`)
    const planModo = soloEstado ? "" : objPlanFiltroEfectivo();
    // En curso / En espera: lo de Todos agrupado por Planificación, solo sus
    // bloques ("En curso · …" / "En espera"; no el estado del objetivo)
    const planBloques = PLAN_VISTA_BLOQUES && PLAN_VISTA_BLOQUES[soloEstado];
    // En espera / Sin planificar: sin agrupar, una lista única (un bloque sin
    // cabecera); o por categoría, abajo
    const agruparPlan = objPlanAgrupar && objPlanAgrupar[soloEstado];
    if (planBloques && agruparPlan === "ninguno")
      return [
        {
          id: soloEstado,
          name: "",
          col: null,
          clave: "objplan-lista:" + soloEstado,
          plegadoDef: false,
          items: objetivosEnOrden().filter(
            (o) => planBloques.indexOf(planEstadoDe(o, "objetivo")) !== -1
          ),
          nuevo: null,
          siempre: false,
          sinCabecera: true,
        },
      ];
    if (planBloques && agruparPlan !== "categoria")
      return (PLAN_ESTADOS || [])
        .filter((e) => planBloques.indexOf(e.id) !== -1)
        .map((e) => ({
          id: e.id,
          name: e.name,
          col: null,
          clave: "objplan-" + soloEstado + ":" + e.id,
          plegadoDef: false,
          items: objetivosEnOrden().filter(
            (o) => planEstadoDe(o, "objetivo") === e.id
          ),
          nuevo: null, // sin + en estas pestañas
          siempre: true,
        }));
    const orden = objetivosEnOrden().filter(
      (o) =>
        // En espera / Sin planificar por categoría: los de su bloque de
        // Planificación, no los del estado del objetivo
        (planBloques
          ? planBloques.indexOf(planEstadoDe(o, "objetivo")) !== -1
          : !soloEstado || objetivoEstado(o) === soloEstado) &&
        (!planModo ||
          objPlanFiltro.elegidos.has(planEstadoDe(o, "objetivo")) ===
            (planModo === "incluye"))
    ); // estado a estado
    // Por estado: el de Planificación esta semana (`planEstadoDe`), un bloque
    // por cada uno de `PLAN_ESTADOS`, siempre los cuatro. Solo "Sin
    // planificar" lleva +: uno nuevo nace sin periodos.
    if (!soloEstado && objetivosAgrupar === "estado")
      return (PLAN_ESTADOS || []).map((e) => ({
        id: e.id,
        name: e.name,
        col: null,
        clave: "objplan:" + e.id,
        plegadoDef: false,
        items: orden.filter((o) => planEstadoDe(o, "objetivo") === e.id),
        nuevo: e.id === "sin" ? () => openObjetivoNew("", "") : null,
        siempre: true, // los cuatro, aunque estén vacíos
      }));
    // Por categoría: una por categoría padre (las de una subcategoría caen en
    // la de la suya) y "Sin categoría" al final. Las vacías no salen.
    const grupoDe = (o) => {
      const padre = proyectoCatPadreDe(o.category);
      return padre ? padre.id : "";
    };
    return proyectoCatsPadre()
      .map((c) => ({ id: c.id, name: c.name }))
      .concat([{ id: "", name: "Sin categoría" }])
      .map((c) => ({
        id: c.id,
        name: c.name,
        col: c.id ? proyectoCatColores(c.id) : null,
        clave: (planBloques ? "objcat-" + soloEstado + ":" : "objcat:") + c.id,
        plegadoDef: false,
        items: orden.filter((o) => grupoDe(o) === c.id),
        // Sin + en En espera / Sin planificar
        nuevo: planBloques ? null : () => openObjetivoNew(soloEstado || "", c.id),
        siempre: false,
      }));
  }

  function renderObjetivos() {
    proyectosListEl.innerHTML = "";
    renderProyectosVista(); // sin fila de vistas
    // En curso / En espera: Todos filtrado por ese estado, sin "Agrupar por:"
    // (siempre por categoría)
    const soloEstado = OBJETIVOS_VISTA_ESTADO[currentView] || "";
    // El nombre de la pestaña (Sin planificar no es un estado del objetivo)
    const estadoObj = OBJETIVO_ESTADOS.find((x) => x.id === soloEstado);
    const nombreEstado = !soloEstado
      ? ""
      : estadoObj
      ? estadoObj.name
      : soloEstado === "sin"
      ? "Sin planificar"
      : "";
    if (objetivosAgruparEl) {
      objetivosAgruparEl.hidden = !!soloEstado;
      objetivosAgruparSelect.value = objetivosAgrupar;
    }
    // El filtro por Planificación, solo en Todos
    if (objPlanFiltroBtn) {
      objPlanFiltroBtn.hidden = !!soloEstado;
      if (soloEstado) mostrarObjPlanFiltro(false, true);
      else pintarObjPlanFiltro();
    }
    // Pestañas de móvil (sin barra lateral): la de ahora, marcada, y cada una
    // con su número, como las de Proyectos ("Todos (5)")
    const cuentas = objetivosCounts();
    document.querySelectorAll("[data-objetivos-view]").forEach((b) => {
      if (!b.dataset.nombre) b.dataset.nombre = b.textContent;
      const nObj = cuentas[b.dataset.objetivosView];
      b.textContent = b.dataset.nombre + " (" + (nObj || 0) + ")"; // también a 0
      const on = b.dataset.objetivosView === currentView;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    // El título es el de su pestaña
    if (proyectosTitleEl) proyectosTitleEl.textContent = nombreEstado || "Todos";
    // En curso y En espera se pintan como Todos agrupado por estado (de
    // Planificación), con solo sus bloques
    const enCursoPlan = !!(PLAN_VISTA_BLOQUES && PLAN_VISTA_BLOQUES[soloEstado]);
    // Sin el + de la cabecera: uno nuevo nace sin planificar y no saldría
    // (en Sin planificar, sí)
    if (proyectosAddBtn) proyectosAddBtn.hidden = enCursoPlan;
    // "Agrupar por:" propio de En espera y Sin planificar
    if (objPlanAgruparEl) {
      const tieneAgrupar = !!objPlanAgrupar && soloEstado in objPlanAgrupar;
      objPlanAgruparEl.hidden = !tieneAgrupar;
      if (tieneAgrupar) {
        // Las opciones de esta pestaña
        const ops = OBJ_PLAN_AGRUPAR_OPS[soloEstado];
        if (objPlanAgruparSelect.dataset.de !== soloEstado) {
          objPlanAgruparSelect.innerHTML = "";
          ops.forEach((op) => {
            const opt = document.createElement("option");
            opt.value = op.id;
            opt.textContent = op.name;
            objPlanAgruparSelect.appendChild(opt);
          });
          objPlanAgruparSelect.dataset.de = soloEstado;
        }
        objPlanAgruparSelect.value = objPlanAgrupar[soloEstado];
      }
    }
    const comoTodos = !soloEstado || enCursoPlan;
    // (En curso por categoría: el byline sí dice su tipo, "En curso ·
    // Protagonista", que el bloque ya no dice)
    const porEstado =
      (enCursoPlan &&
        !(
          soloEstado === "curso" &&
          objPlanAgrupar &&
          objPlanAgrupar.curso === "categoria"
        )) ||
      (!soloEstado && objetivosAgrupar === "estado");
    const bloques = objetivosBloques(soloEstado);
    if (proyectosEmpty) {
      // Con bloques que salen siempre (por estado), estos bastan
      proyectosEmpty.hidden =
        bloques.some((b) => b.siempre) || bloques.some((b) => b.items.length);
      proyectosEmpty.textContent = soloEstado
        ? "Ningún objetivo " + nombreEstado.toLowerCase() + "."
        : objPlanFiltroEfectivo()
        ? "Ningún objetivo con ese filtro."
        : "Todavía no hay objetivos.";
    }

    bloques.forEach((bloque) => {
      const items = bloque.items;
      if (!bloque.siempre && !items.length) return;

      const wrap = document.createElement("section");
      wrap.className = "proyecto-sec objetivo-sec";
      // Lista única (sin agrupar): solo las filas, sin cabecera ni plegado
      if (bloque.sinCabecera) {
        const ulU = document.createElement("ul");
        ulU.className = "proyecto-list";
        items.forEach((o) => {
          const li = objetivoItemEl(o, porEstado, true, comoTodos);
          if (comoTodos) li.insertBefore(avatarCardEl("objetivo", o.category), li.firstChild);
          ulU.appendChild(li);
        });
        wrap.appendChild(ulU);
        proyectosListEl.appendChild(wrap);
        return;
      }
      const clavePlegada = bloque.clave;
      const plegada = seccionesPlegadas.has(clavePlegada) !== bloque.plegadoDef;
      if (plegada) wrap.classList.add("is-plegada");

      const head = document.createElement("div");
      head.className = "proyecto-sec-head is-cat is-plegable";
      const flecha = document.createElement("span");
      flecha.className = "proyecto-sec-chevron";
      flecha.textContent = "▼";
      flecha.setAttribute("aria-hidden", "true");
      const title = document.createElement("h2");
      title.className = "proyecto-sec-title proyecto-sec-chip";
      title.textContent = bloque.name;
      // La chip de una categoría, en su color; la de un estado, neutra
      if (bloque.col) {
        title.style.color = bloque.col.text;
        title.style.background = bloque.col.bg;
      } else title.classList.add("is-seccion");
      const n = document.createElement("span");
      n.className = "proyecto-sec-count";
      n.textContent = items.length;
      head.append(flecha, title, n);
      head.setAttribute("role", "button");
      head.tabIndex = 0;
      head.setAttribute("aria-expanded", plegada ? "false" : "true");
      const alternar = () => toggleSeccionPlegada(clavePlegada);
      head.addEventListener("click", alternar);
      head.addEventListener("keydown", (e) => {
        if (e.target !== head) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          alternar();
        }
      });
      // El + de la cabecera (no pliega el bloque): crea uno con el estado o
      // la categoría del bloque
      const add = document.createElement("button");
      add.type = "button";
      add.className = "proyecto-sec-add";
      add.textContent = "+";
      add.title = "Nuevo objetivo en " + bloque.name;
      add.setAttribute("aria-label", add.title);
      add.addEventListener("click", (e) => {
        e.stopPropagation();
        bloque.nuevo();
      });
      add.addEventListener("keydown", (e) => e.stopPropagation());
      if (bloque.nuevo) head.appendChild(add);
      wrap.appendChild(head);

      const ul = document.createElement("ul");
      ul.className = "proyecto-list";
      items.forEach((o) => {
        // Sin el estado (en En espera lo dice la pestaña; en Todos se
        // quitó) y, en Todos y En curso, sin el "📁 N/M"
        const li = objetivoItemEl(o, porEstado, true, comoTodos);
        // En Todos y En curso, con el avatar de Planificación > Listado
        if (comoTodos) li.insertBefore(avatarCardEl("objetivo", o.category), li.firstChild);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      if (!items.length) {
        const hint = document.createElement("p");
        hint.className = "proyecto-sec-empty";
        hint.textContent = "Sin objetivos todavía.";
        wrap.appendChild(hint);
      }
      proyectosListEl.appendChild(wrap);
    });
  }

  // Reordenar la lista de En curso arrastrando una fila (con ratón: con el
  // botón pulsado, a partir de 5 px empieza el arrastre, y un clic quieto
  // sigue abriendo el objetivo). Al soltar, los de la lista se recolocan en
  // los huecos que ya ocupaban en `objetivos`, sin mover al resto.
  let arrastrandoObjetivo = false;
  function enableObjetivosOrden(ul) {
    const UMBRAL_PX = 5;
    let item = null;
    let startY = 0;
    let movido = false;
    const tragarClic = (e) => {
      e.stopPropagation();
      e.preventDefault();
    };
    function soltar() {
      if (!item) return;
      const fue = arrastrandoObjetivo;
      item.classList.remove("dragging");
      ul.classList.remove("is-dragging");
      item = null;
      arrastrandoObjetivo = false;
      if (!fue) return; // un clic normal: lo abre su listener
      // Tras soltar, el navegador dispara un clic que abriría el objetivo
      ul.addEventListener("click", tragarClic, { capture: true, once: true });
      setTimeout(() => ul.removeEventListener("click", tragarClic, true), 350);
      if (!movido) return;
      const ids = [...ul.children].map((el) => el.dataset.id);
      const huecos = [];
      objetivos.forEach((o, i) => {
        if (ids.indexOf(o.id) !== -1) huecos.push(i);
      });
      const nuevos = objetivos.slice();
      huecos.forEach((pos, k) => {
        nuevos[pos] = objetivos.find((o) => o.id === ids[k]);
      });
      objetivos = nuevos;
      saveObjetivos();
      renderProyectos();
    }
    ul.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return; // en táctil, el scroll de siempre
      if (e.button && e.button !== 0) return;
      // Los botones de la fila (⚙️) no arrastran
      if (e.target.closest("button")) return;
      const el = e.target.closest(".objetivo-item[data-id]");
      if (!el) return;
      item = el;
      startY = e.clientY;
      movido = false;
    });
    ul.addEventListener("pointermove", (e) => {
      if (!item) return;
      if (!arrastrandoObjetivo) {
        if (e.buttons === 0) {
          item = null; // se soltó fuera antes de empezar
          return;
        }
        if (Math.abs(e.clientY - startY) < UMBRAL_PX) return;
        arrastrandoObjetivo = true;
        item.classList.add("dragging");
        ul.classList.add("is-dragging");
        try {
          item.setPointerCapture(e.pointerId);
        } catch (err) {
          /* no es crítico */
        }
      }
      e.preventDefault();
      // Delante de la primera cuyo centro quede por debajo del puntero
      const otra = [...ul.children].find((el) => {
        if (el === item) return false;
        const r = el.getBoundingClientRect();
        return e.clientY < r.top + r.height / 2;
      });
      if (otra) {
        if (item.nextElementSibling !== otra) {
          ul.insertBefore(item, otra);
          movido = true;
        }
      } else if (ul.lastElementChild !== item) {
        ul.appendChild(item);
        movido = true;
      }
    });
    ul.addEventListener("pointerup", soltar);
    ul.addEventListener("pointercancel", soltar);
  }

  // La fila de un objetivo. Debajo del nombre, lo que no dice su bloque, como
  // en el byline de un proyecto: por estado, su categoría (u hoja) en su
  // color; por categoría, su estado y, si está en una subcategoría, esta.
  // `sinEstado`: en En curso / En espera, el estado lo dice la pestaña.
  // `sinProg` (Objetivos > Todos): sin el "📁 N/M" del final del byline y,
  // en su lugar, sus periodos en Planificación (`planPeriodosEl`)
  function objetivoItemEl(o, porEstado, sinEstado, sinProg) {
    const li = document.createElement("li");
    li.className = "objetivo-item";
    li.tabIndex = 0;
    li.setAttribute("role", "button");
    const main = document.createElement("div");
    main.className = "proyecto-main";
    const txt = document.createElement("span");
    txt.className = "proyecto-text";
    txt.textContent = o.text;
    main.appendChild(txt);
    const partes = [];
    const catO = proyectoCatDe(o.category);
    // Primero la categoría (o subcategoría) y detrás el estado. En Todos
    // (`sinProg`), siempre: la subcategoría si tiene y, si no, la categoría
    if (catO && (porEstado || catO.parent || sinProg)) {
      const catEl = document.createElement("span");
      catEl.className = "proyecto-cat";
      catEl.textContent = catO.name;
      const colCat = proyectoCatColores(catO.id);
      if (colCat) catEl.style.color = colCat.text;
      partes.push(catEl);
    }
    if (!porEstado && !sinEstado) {
      const estadoEl = document.createElement("span");
      estadoEl.className = "proyecto-estado";
      const est = OBJETIVO_ESTADOS.find((x) => x.id === objetivoEstado(o));
      estadoEl.textContent = est ? est.name : "";
      partes.push(estadoEl);
    }
    // Al final, "📁 N/M": de sus proyectos (los que aún existen), cuántos
    // están completados. Sin proyectos, no sale.
    const suyos = objetivoProyectoIds(o)
      .map((id) => proyectos.find((x) => x.id === id))
      .filter(Boolean);
    if (suyos.length && !sinProg) {
      const hechos = suyos.filter(
        (p) => proyectoEstado(p) === "completado"
      ).length;
      const progEl = document.createElement("span");
      progEl.className = "proyecto-prog";
      progEl.textContent = "📁 " + hechos + "/" + suyos.length;
      progEl.title =
        hechos +
        " de " +
        suyos.length +
        (suyos.length === 1 ? " proyecto completado" : " proyectos completados");
      partes.push(progEl);
    }
    // Objetivos > Todos: en su lugar, sus periodos en Planificación
    // (agrupando por ese estado, lo dice el bloque: solo "2 periodos")
    if (sinProg) partes.push(planPeriodosEl(o, !porEstado, "objetivo"));
    if (partes.length) {
      const byline = document.createElement("span");
      byline.className = "proyecto-byline";
      partes.forEach((el, i) => {
        if (i) {
          const sep = document.createElement("span");
          sep.className = "proyecto-byline-sep";
          sep.textContent = "·";
          sep.setAttribute("aria-hidden", "true");
          byline.appendChild(sep);
        }
        byline.appendChild(el);
      });
      main.appendChild(byline);
    }
    li.appendChild(main);
    // Ajustes del objetivo sin entrar en él, como el ⚙️ de un proyecto
    // (con ratón, solo al pasar por encima de la fila)
    const ajustes = document.createElement("button");
    ajustes.type = "button";
    ajustes.className = "proyecto-ajustes";
    ajustes.textContent = "⚙️";
    ajustes.title = "Ajustes del objetivo";
    ajustes.setAttribute("aria-label", "Ajustes de " + o.text);
    ajustes.addEventListener("click", (e) => {
      e.stopPropagation(); // no abre el objetivo
      openObjetivoEdit(o.id);
    });
    // Enter y Espacio sobre el botón no abren el objetivo
    ajustes.addEventListener("keydown", (e) => e.stopPropagation());
    li.appendChild(ajustes);
    // Abre su página
    li.addEventListener("click", () => openObjetivoPagina(o.id));
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openObjetivoPagina(o.id);
      }
    });
    return li;
  }

  /* ---------- Planificación (sección 🗓️ del rail) ----------
     Calendario mensual con objetivos y proyectos puestos en él. Cada uno
     puede ir varias veces, cada una un tramo de días (`planes: [{id, desde,
     hasta}]`, ISO, en el propio objetivo o proyecto: viaja con
     recordatorios/objetivos o recordatorios/proyectos y con la copia). Un tramo de varios días es una sola barra; si cruza de
     semana, sigue en la fila siguiente. Varios en un mismo día se apilan.
     Con `var`: `renderProyectos` puede llamar a `renderPlanObjetivos` antes
     de que el script llegue aquí. */
  var planMes = null; // "AAAA-MM" del mes que se ve (null: el de hoy)
  var planEditando = null; // {tipo, id, planId} del que se edita, o null
  var planTipo = "objetivo"; // lo que se elige en el modal: objetivo | proyecto
  var planRolElegido = "protagonista"; // y su papel: protagonista | mantenimiento
  var planArrastre = null; // días que se están eligiendo: {desde, hasta}
  // Barra que se está arrastrando (moverla, o estirar su inicio o su fin):
  // {tipo, id, planId, modo, isoAgarre, desde, hasta, x, y, movido}
  var planMoviendo = null;
  var planTragarClic = false; // el clic que sigue a un arrastre no abre nada
  // Pestaña de Planificación: agenda (la primera y la de entrada) | semana |
  // calendario | listado
  var planVista = "agenda";
  // Semana del Listado, en semanas desde la de ahora (0, la de entrada; 1, la
  // próxima; -1, la pasada…)
  var planListadoSemana = 0;
  var PLAN_MESES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio",
    "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ];
  var PLAN_MESES_CORTOS = [
    "ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic",
  ];

  function planesDe(o) {
    return Array.isArray(o && o.planes)
      ? o.planes.filter((p) => p && p.id && p.desde && p.hasta)
      : [];
  }

  // Semanas en las que un tramo está apagado a mano (`apagadas`: el lunes
  // ISO de cada una; sin ninguna, sin el campo) o en espera (`esperas`,
  // igual). Se cambian desde el tooltip de su barra, en la semana de ahora
  // y en las anteriores. Las dos cosas se excluyen: poner una quita la otra
  function planSemanaMarcada(p, campo, lunes) {
    return Array.isArray(p && p[campo]) && p[campo].includes(lunes);
  }
  function planSetSemanaMarcada(p, campo, lunes, on) {
    const resto = (Array.isArray(p[campo]) ? p[campo] : []).filter(
      (x) => x !== lunes
    );
    if (on) resto.push(lunes);
    if (resto.length) p[campo] = resto.sort();
    else delete p[campo];
  }
  function planApagadoEn(p, lunes) {
    return planSemanaMarcada(p, "apagadas", lunes);
  }
  function planSetApagado(p, lunes, on) {
    if (on) planSetSemanaMarcada(p, "esperas", lunes, false);
    planSetSemanaMarcada(p, "apagadas", lunes, on);
  }
  function planEsperaEn(p, lunes) {
    return planSemanaMarcada(p, "esperas", lunes);
  }
  function planSetEspera(p, lunes, on) {
    if (on) planSetSemanaMarcada(p, "apagadas", lunes, false);
    planSetSemanaMarcada(p, "esperas", lunes, on);
  }

  // Papel de un tramo: Protagonista (relleno de color, arriba) o
  // Mantenimiento (con borde, debajo). Se guarda en el tramo, `rol`; los de
  // antes de que existiera no lo llevan, y conservan su pinta de entonces:
  // los de objetivos, Protagonista; los de proyectos, Mantenimiento.
  var PLAN_ROLES = ["protagonista", "mantenimiento"];
  function planRol(tipo, p) {
    // (sin `PLAN_ROLES` aún: los contadores pueden llegar antes que esto)
    if (p && PLAN_ROLES && PLAN_ROLES.indexOf(p.rol) !== -1) return p.rol;
    return tipo === "proyecto" ? "mantenimiento" : "protagonista";
  }

  // Lo que va en el calendario: un objetivo o un proyecto
  function planLista(tipo) {
    return tipo === "proyecto" ? proyectos : objetivos;
  }
  function planDueno(tipo, id) {
    return planLista(tipo).find((x) => x.id === id) || null;
  }
  function planNombre(tipo, o) {
    return tipo === "proyecto" ? o.text : objetivoNombre(o);
  }
  function planCompletado(tipo, o) {
    return tipo === "proyecto"
      ? proyectoEstado(o) === "completado"
      : objetivoEstado(o) === "completado";
  }
  function planGuardar(tipo) {
    if (tipo === "proyecto") saveProyectos();
    else saveObjetivos();
  }

  // Todos los tramos del calendario, con su dueño (y desde <= hasta)
  function planEventos() {
    const out = [];
    ["objetivo", "proyecto"].forEach((tipo) =>
      planLista(tipo).forEach((o, orden) =>
        planesDe(o).forEach((p) => {
          const a = p.desde <= p.hasta ? p.desde : p.hasta;
          const b = p.desde <= p.hasta ? p.hasta : p.desde;
          out.push({ tipo, o, p, orden, desde: a, hasta: b, rol: planRol(tipo, p) });
        })
      )
    );
    return out;
  }

  function planMesActual() {
    return planMes || todayISO().slice(0, 7);
  }

  function planCambiarMes(n) {
    const [y, m] = planMesActual().split("-").map(Number);
    const d = new Date(y, m - 1 + n, 1);
    planMes = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
    renderPlanObjetivos();
  }

  // Días de `a` a `b` (b - a)
  function planDiasEntre(a, b) {
    const pa = a.split("-").map(Number);
    const pb = b.split("-").map(Number);
    return Math.round(
      (Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) /
        86400000
    );
  }

  // "1 – 7 dic 2026", "28 nov – 3 dic 2026" o "3 dic 2026"
  function planRangoTexto(a, b) {
    const pa = a.split("-").map(Number);
    const pb = b.split("-").map(Number);
    const fin = pb[2] + " " + PLAN_MESES_CORTOS[pb[1] - 1] + " " + pb[0];
    if (a === b) return fin;
    if (pa[0] !== pb[0])
      return pa[2] + " " + PLAN_MESES_CORTOS[pa[1] - 1] + " " + pa[0] + " – " + fin;
    if (pa[1] !== pb[1])
      return pa[2] + " " + PLAN_MESES_CORTOS[pa[1] - 1] + " – " + fin;
    return pa[2] + " – " + fin;
  }

  // Semana(s) del año de un tramo: "S45", o "S45–S46" si cruza de semana
  // (ISO, por su jueves: `compNumSemana`, la misma que el calendario)
  function planSemanasTexto(a, b) {
    const sa = compNumSemana(addDaysISO(a, 1 - dowOf(a)));
    const lb = addDaysISO(b, 1 - dowOf(b));
    const sb = compNumSemana(lb);
    return lb === addDaysISO(a, 1 - dowOf(a)) ? "S" + sa : "S" + sa + "–S" + sb;
  }

  function renderPlanObjetivos() {
    if (currentView !== "planificacion") return;
    ocultarPlanTip(); // sus barras se rehacen: el tooltip quedaría huérfano
    // Pestañas Calendario / Listado
    document.querySelectorAll("[data-plan-vista]").forEach((b) => {
      const on = b.dataset.planVista === planVista;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    const calEl = document.getElementById("plan-cal");
    const listadoEl = document.getElementById("plan-listado");
    if (calEl) calEl.hidden = planVista !== "calendario";
    const notaEl = document.getElementById("plan-cal-nota");
    if (notaEl) notaEl.hidden = planVista !== "calendario";
    if (listadoEl) listadoEl.hidden = planVista !== "listado";
    const semanaEl = document.getElementById("plan-semana-tipo");
    if (semanaEl) semanaEl.hidden = planVista !== "semana";
    const agendaEl = document.getElementById("plan-agenda");
    if (agendaEl) agendaEl.hidden = planVista !== "agenda";
    // El + añade al calendario o, en la Semana, un bloque; en la Agenda,
    // una tarea para hoy
    const addBtnEl = document.getElementById("plan-add-btn");
    if (addBtnEl) {
      const txt =
        planVista === "agenda"
          ? "Nueva tarea para hoy"
          : planVista === "semana"
          ? "Añadir un bloque"
          : "Añadir al calendario";
      addBtnEl.title = txt;
      addBtnEl.setAttribute("aria-label", txt);
    }
    if (planVista === "agenda") {
      renderAgenda();
      return;
    }
    if (planVista === "semana") {
      renderPlanSemana();
      return;
    }
    if (planVista === "listado") {
      renderPlanListado();
      return;
    }
    const cont = document.getElementById("plan-semanas");
    const mesEl = document.getElementById("plan-mes");
    if (!cont) return;
    const mes = planMesActual();
    const [y, m] = mes.split("-").map(Number);
    if (mesEl) mesEl.textContent = PLAN_MESES[m - 1] + " " + y;
    const primero = mes + "-01";
    const ultimo =
      mes + "-" + String(new Date(y, m, 0).getDate()).padStart(2, "0");
    const inicio = addDaysISO(primero, 1 - dowOf(primero)); // su lunes
    const fin = addDaysISO(ultimo, 7 - dowOf(ultimo)); // su domingo
    const hoy = todayISO();
    const eventos = planEventos();
    cont.innerHTML = "";
    for (let lunes = inicio; lunes <= fin; lunes = addDaysISO(lunes, 7)) {
      const domingo = addDaysISO(lunes, 6);
      const semana = document.createElement("div");
      semana.className = "plan-semana";
      // Los días, de fondo (ocupan todas las filas de la semana)
      for (let i = 0; i < 7; i++) {
        const iso = addDaysISO(lunes, i);
        const cel = document.createElement("div");
        cel.className = "plan-dia";
        cel.classList.toggle("is-fuera", iso.slice(0, 7) !== mes);
        cel.classList.toggle("is-hoy", iso === hoy);
        cel.classList.toggle("is-finde", i >= 5);
        cel.dataset.iso = iso;
        cel.style.gridColumn = String(i + 1);
        cel.style.gridRow = "1 / -1";
        const num = document.createElement("span");
        num.className = "plan-dia-num";
        const dia = Number(iso.slice(8));
        // El día 1 lleva su mes, para no perderse en los días de fuera
        num.textContent =
          dia === 1
            ? "1 " + PLAN_MESES_CORTOS[Number(iso.slice(5, 7)) - 1]
            : String(dia);
        cel.appendChild(num);
        semana.appendChild(cel);
      }
      // Los tramos que tocan esta semana, recortados a ella, en carriles:
      // cada uno en el primero que tenga libre su hueco. Los Protagonistas
      // van siempre en los de arriba y los de Mantenimiento, debajo de todos
      const trozos = eventos
        .filter((ev) => ev.desde <= domingo && ev.hasta >= lunes)
        .map((ev) => {
          const a = ev.desde < lunes ? lunes : ev.desde;
          const b = ev.hasta > domingo ? domingo : ev.hasta;
          return {
            ev,
            col: planDiasEntre(lunes, a),
            span: planDiasEntre(a, b) + 1,
            corteIzq: ev.desde < lunes,
            corteDer: ev.hasta > domingo,
          };
        })
        .sort(
          (x, z) =>
            // Primero el orden puesto a mano arrastrando (`pos`); lo que no
            // lo tiene, después
            planPosDe(x.ev) - planPosDe(z.ev) ||
            x.col - z.col ||
            z.span - x.span ||
            // a igualdad, los objetivos antes que los proyectos
            (x.ev.tipo === z.ev.tipo ? 0 : x.ev.tipo === "objetivo" ? -1 : 1) ||
            x.ev.orden - z.ev.orden
        );
      const carrilesProta = []; // por carril, la última columna ocupada
      const carrilesMant = [];
      const carrilDe = (carriles, t) => {
        let c = carriles.findIndex((ult) => ult < t.col);
        if (c === -1) {
          c = carriles.length;
          carriles.push(-1);
        }
        carriles[c] = t.col + t.span - 1;
        return c;
      };
      trozos.forEach((t) => {
        if (t.ev.rol === "protagonista") t.carril = carrilDe(carrilesProta, t);
      });
      trozos.forEach((t) => {
        if (t.ev.rol !== "protagonista")
          t.carril = carrilesProta.length + carrilDe(carrilesMant, t);
      });
      trozos.forEach((t) => {
        const c = t.carril;
        const bar = document.createElement("button");
        bar.type = "button";
        bar.className =
          "plan-evento " +
          (t.ev.tipo === "proyecto" ? "is-proyecto" : "is-objetivo") +
          " is-" + t.ev.rol;
        bar.style.gridColumn = t.col + 1 + " / span " + t.span;
        bar.style.gridRow = String(c + 2);
        // Apagada a mano en esa semana (`is-apagado`), en gris; el CSS le
        // devuelve los colores de su categoría al pasar el ratón (o con su
        // tooltip abierto, `is-tip`). Las semanas pasadas ya no se apagan
        // solas
        // En espera esa semana (`is-espera`): el mismo gris, y el icono
        // pasa a ser 🕒
        const apagado = planApagadoEn(t.ev.p, lunes);
        const espera = planEsperaEn(t.ev.p, lunes);
        const col = proyectoCatColores(t.ev.o.category);
        bar.classList.toggle("is-apagado", apagado);
        bar.classList.toggle("is-espera", espera);
        bar.dataset.lunes = lunes;
        // Protagonista: relleno del color de su categoría. Mantenimiento: en
        // blanco, con el borde y el texto de ese color (ver
        // `.plan-evento.is-mantenimiento`)
        if (col) {
          bar.style.setProperty("--plan-bg", col.bg);
          bar.style.setProperty("--plan-fg", col.text);
          // El tono intermedio: el fondo de un proyecto protagonista
          if (col.mid) bar.style.setProperty("--plan-mid", col.mid);
        }
        bar.classList.toggle("is-corte-izq", t.corteIzq);
        bar.classList.toggle("is-corte-der", t.corteDer);
        bar.classList.toggle("is-completado", planCompletado(t.ev.tipo, t.ev.o));
        const nombre = planNombre(t.ev.tipo, t.ev.o);
        const ico = document.createElement("span");
        ico.className = "plan-evento-ico";
        ico.setAttribute("aria-hidden", "true");
        if (espera) {
          ico.classList.add("is-emoji");
          ico.textContent = "🕒";
        } else ico.innerHTML = planIcono(t.ev.tipo); // en el color del texto de la barra
        const txt = document.createElement("span");
        txt.className = "plan-evento-txt";
        txt.textContent = nombre;
        bar.append(ico, txt);
        // Asas para estirar el tramo desde un extremo (no en el lado cortado,
        // que sigue en otra semana). Solo con ratón: ver `.plan-evento-asa`
        if (!t.corteIzq) bar.appendChild(planAsa("inicio"));
        if (!t.corteDer) bar.appendChild(planAsa("fin"));
        bar.dataset.tipo = t.ev.tipo;
        bar.dataset.id = t.ev.o.id;
        bar.dataset.planId = t.ev.p.id;
        bar.classList.toggle(
          "is-arrastrando",
          !!planMoviendo && planMoviendo.movido && planMoviendo.planId === t.ev.p.id
        );
        // Sin `title`: al pasar el ratón sale su tooltip rico (`planTip`)
        bar.setAttribute(
          "aria-label",
          (t.ev.tipo === "proyecto" ? "Proyecto: " : "Objetivo: ") +
            nombre +
            (t.ev.rol === "protagonista" ? " (Protagonista)" : " (Mantenimiento)") +
            " · " +
            planRangoTexto(t.ev.desde, t.ev.hasta)
        );
        bar.addEventListener("click", (e) => {
          e.stopPropagation();
          if (planTragarClic) return;
          openPlanEdit(t.ev.tipo, t.ev.o.id, t.ev.p.id);
        });
        semana.appendChild(bar);
      });
      const n = carrilesProta.length + carrilesMant.length;
      semana.style.gridTemplateRows =
        "28px " + (n ? "repeat(" + n + ", auto) " : "") + "1fr";
      // A la izquierda, el número de semana del año (ISO, la de su jueves:
      // `compNumSemana`, el mismo de Completados), fuera de la rejilla
      const fila = document.createElement("div");
      fila.className = "plan-semana-fila";
      fila.classList.toggle("is-actual", hoy >= lunes && hoy <= domingo);
      const numSem = document.createElement("span");
      numSem.className = "plan-semana-num";
      numSem.textContent = "S" + compNumSemana(lunes);
      numSem.title = "Semana " + compNumSemana(lunes);
      fila.append(numSem, semana);
      cont.appendChild(fila);
    }
    planMarcarSeleccion();
  }

  /* Listado: lo que tiene algún tramo en la semana de ahora (de lunes a
     domingo), en dos bloques según su papel ahí: "Protagonistas" (si alguno
     de esos tramos lo es) y "Mantenimiento" (el resto); y "En espera", con lo
     que solo tiene tramos en otras semanas (antes o después), sin separar por
     papel. Objetivos y proyectos juntos, cada uno una vez, con sus tramos en
     el byline. */
  // El lunes de la semana del Listado
  function planListadoLunes() {
    const hoy = todayISO();
    return addDaysISO(hoy, 1 - dowOf(hoy) + 7 * planListadoSemana);
  }

  function planListadoEntradas() {
    const lunes = planListadoLunes();
    const domingo = addDaysISO(lunes, 6);
    const porDueno = new Map();
    planEventos().forEach((ev) => {
      const clave = ev.tipo + ":" + ev.o.id;
      if (!porDueno.has(clave))
        porDueno.set(clave, { tipo: ev.tipo, o: ev.o, orden: ev.orden, tramos: [] });
      porDueno.get(clave).tramos.push(ev);
    });
    const curso = [];
    const espera = [];
    const prota = [];
    const mant = [];
    porDueno.forEach((e) => {
      e.tramos.sort((a, b) => (a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : 0));
      const deEsta = e.tramos.filter((t) => t.desde <= domingo && t.hasta >= lunes);
      if (deEsta.length) {
        e.clave = deEsta[0].desde;
        curso.push(e);
        if (deEsta.some((t) => t.rol === "protagonista")) prota.push(e);
        else mant.push(e);
      } else {
        // Primero lo que viene (el más cercano antes); al final lo pasado,
        // lo más reciente antes
        const prox = e.tramos.find((t) => t.desde > domingo);
        e.futuro = !!prox;
        e.clave = prox ? prox.desde : e.tramos[e.tramos.length - 1].hasta;
        espera.push(e);
      }
    });
    const tipoOrden = (a, b) =>
      (a.tipo === b.tipo ? 0 : a.tipo === "objetivo" ? -1 : 1) || a.orden - b.orden;
    const porClave = (a, b) =>
      a.clave < b.clave ? -1 : a.clave > b.clave ? 1 : tipoOrden(a, b);
    curso.sort(porClave);
    prota.sort(porClave);
    mant.sort(porClave);
    espera.sort((a, b) => {
      if (a.futuro !== b.futuro) return a.futuro ? -1 : 1;
      if (a.clave !== b.clave)
        return (a.clave < b.clave) === a.futuro ? -1 : 1;
      return tipoOrden(a, b);
    });
    return { curso, prota, mant, espera };
  }

  // Iconos del avatar del Listado, en trazo y del color del texto (el de la
  // categoría): una diana (objetivo) y un documento con texto (proyecto)
  // (Función y no constante: el calendario puede pintarse antes de que el
  // script llegue aquí.) Lo usan el avatar del Listado y las barras.
  function planIcono(tipo) {
    if (tipo === "calendario") // el del byline del Listado
      return '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
    return tipo === "proyecto"
      ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6M9 9h2"/></svg>'
      : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>';
  }

  // Cómo está un objetivo o proyecto en Planificación la semana de ahora:
  // "protagonista" (algún periodo de esta semana lo es), "mantenimiento" (los
  // de esta semana, todos de mantenimiento), "espera" (solo en otras
  // semanas) o "sin" (sin ninguno). Lo dicen el byline y el filtro de
  // Objetivos > Todos.
  var PLAN_ESTADOS = [
    { id: "protagonista", name: "En curso · Protagonista" },
    { id: "mantenimiento", name: "En curso · Mantenimiento" },
    { id: "espera", name: "En espera" },
    { id: "sin", name: "Sin planificar" },
  ];
  function planEstadoDe(o, tipo) {
    const tramos = planesDe(o);
    if (!tramos.length) return "sin";
    const hoy = todayISO();
    const lunes = addDaysISO(hoy, 1 - dowOf(hoy));
    const domingo = addDaysISO(lunes, 6);
    const deEsta = tramos.filter((p) => {
      const a = p.desde <= p.hasta ? p.desde : p.hasta;
      const b = p.desde <= p.hasta ? p.hasta : p.desde;
      return a <= domingo && b >= lunes;
    });
    if (!deEsta.length) return "espera";
    return deEsta.some((p) => planRol(tipo, p) === "protagonista")
      ? "protagonista"
      : "mantenimiento";
  }

  // Los periodos de un objetivo o proyecto en el calendario, para el byline
  // (Planificación > Listado y Objetivos > Todos): un calendario en trazo y
  // "2 periodos", con las fechas de cada uno en un tooltip al pasar por
  // encima (una por línea, `data-tip`; cada una con su semana del año
  // delante: "S45 (2 – 8 nov 2026)", o "S45–S46 (…)" si ocupa más de una).
  // Sin ninguno, "Sin planificar" (sin tooltip).
  // `conEstado` (Objetivos > Todos; `tipo` dice el papel por defecto): en vez
  // de "2 periodos", cómo está en la semana de ahora, como los bloques del
  // Listado: "En curso · Protagonista" (algún periodo de esta semana lo es),
  // "En curso · Mantenimiento" o "En espera" (solo en otras semanas); el
  // número de periodos pasa a la primera línea del tooltip.
  function planPeriodosEl(o, conEstado, tipo) {
    const tramos = planesDe(o)
      .map((p) =>
        p.desde <= p.hasta
          ? { desde: p.desde, hasta: p.hasta, rol: planRol(tipo, p) }
          : { desde: p.hasta, hasta: p.desde, rol: planRol(tipo, p) }
      )
      .sort((a, b) => (a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : 0));
    const fechas = document.createElement("span");
    fechas.className = "proyecto-prog plan-item-fechas";
    fechas.innerHTML = planIcono("calendario");
    if (!tramos.length) {
      fechas.classList.add("is-sin");
      fechas.appendChild(document.createTextNode("Sin planificar"));
      return fechas;
    }
    const rangos = tramos.map((t) => planRangoTexto(t.desde, t.hasta));
    const conSemana = tramos.map(
      (t, i) => planSemanasTexto(t.desde, t.hasta) + " (" + rangos[i] + ")"
    );
    const cuantos =
      rangos.length + (rangos.length === 1 ? " periodo" : " periodos");
    let texto = cuantos;
    if (conEstado) {
      const e = PLAN_ESTADOS.find((x) => x.id === planEstadoDe(o, tipo));
      texto = e ? e.name : cuantos;
    }
    fechas.appendChild(document.createTextNode(texto));
    fechas.dataset.tip = (conEstado ? [cuantos + ":"] : [])
      .concat(conSemana)
      .join("\n");
    fechas.setAttribute("aria-label", rangos.join(", "));
    return fechas;
  }

  // Avatar de una card (Planificación > Listado y Objetivos > Todos): un
  // cuadrado redondeado con la diana (objetivo) o el documento (proyecto), en
  // el color de su categoría y sobre su fondo; sin ella, gris
  function avatarCardEl(tipo, categoria) {
    const cat = proyectoCatDe(categoria);
    const col = cat ? proyectoCatColores(cat.id) : null;
    const avatar = document.createElement("span");
    avatar.className = "plan-item-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.innerHTML = planIcono(tipo);
    if (col) {
      avatar.style.background = col.bg;
      avatar.style.color = col.text;
    }
    return avatar;
  }

  // `papel`: el bloque en el que va, como su barra en el calendario:
  // "protagonista" (fondo del color de su categoría) o "mantenimiento" (borde
  // de ese color); sin él (En espera), la card de siempre
  function planListadoItemEl(e, papel) {
    const li = document.createElement("li");
    li.className =
      "proyecto-item plan-item " +
      (e.tipo === "proyecto" ? "is-proyecto" : "is-objetivo");
    li.tabIndex = 0;
    li.setAttribute("role", "button");
    li.classList.toggle("is-completado", planCompletado(e.tipo, e.o));
    // A la izquierda, el avatar
    const cat = proyectoCatDe(e.o.category);
    const avatar = avatarCardEl(e.tipo, e.o.category);
    const colP = proyectoCatColores(e.o.category);
    if (papel === "protagonista") {
      li.classList.add("is-protagonista");
      if (colP) {
        li.style.setProperty("--plan-bg", colP.bg);
        li.style.setProperty("--plan-fg", colP.text); // el borde
      }
      // Sobre el fondo de color, el avatar en blanco
      avatar.style.background = "var(--card)";
    } else if (papel === "mantenimiento") {
      li.classList.add("is-mantenimiento");
      if (colP) li.style.setProperty("--plan-fg", colP.text);
    }
    li.appendChild(avatar);
    const main = document.createElement("div");
    main.className = "proyecto-main";
    const txt = document.createElement("span");
    txt.className = "proyecto-text";
    txt.textContent = planNombre(e.tipo, e.o);
    main.appendChild(txt);
    // Byline: la categoría (u hoja) en su color y los tramos
    const partes = [];
    if (cat) {
      const catEl = document.createElement("span");
      catEl.className = "proyecto-cat";
      catEl.textContent = cat.name;
      const col = proyectoCatColores(cat.id);
      if (col) catEl.style.color = col.text;
      partes.push(catEl);
    }
    partes.push(planPeriodosEl(e.o, false, e.tipo));
    const byline = document.createElement("span");
    byline.className = "proyecto-byline";
    partes.forEach((el, i) => {
      if (i) {
        const sep = document.createElement("span");
        sep.className = "proyecto-byline-sep";
        sep.textContent = "·";
        sep.setAttribute("aria-hidden", "true");
        byline.appendChild(sep);
      }
      byline.appendChild(el);
    });
    main.appendChild(byline);
    li.appendChild(main);
    // Ajustes del objetivo o del proyecto, a la derecha (con ratón, solo al
    // pasar por encima: la regla común de `.proyecto-item .proyecto-ajustes`)
    const ajustes = document.createElement("button");
    ajustes.type = "button";
    ajustes.className = "proyecto-ajustes";
    ajustes.textContent = "⚙️";
    ajustes.title =
      e.tipo === "proyecto" ? "Ajustes del proyecto" : "Ajustes del objetivo";
    ajustes.setAttribute("aria-label", "Ajustes de " + e.o.text);
    ajustes.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (e.tipo === "proyecto") openProyectoDetail(e.o.id);
      else openObjetivoEdit(e.o.id);
    });
    ajustes.addEventListener("keydown", (ev) => ev.stopPropagation());
    li.appendChild(ajustes);
    const abrir = () => {
      if (e.tipo === "proyecto") openProyectoTasks(e.o.id);
      else openObjetivoPagina(e.o.id);
    };
    li.addEventListener("click", abrir);
    li.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        abrir();
      }
    });
    return li;
  }

  function renderPlanListado() {
    const cont = document.getElementById("plan-listado");
    if (!cont) return;
    const { prota, mant, espera } = planListadoEntradas();
    cont.innerHTML = "";
    // Qué semana se ve: ‹ / su nombre, número y fechas / ›, y "Hoy" para
    // volver a la de ahora (solo si se está en otra)
    const lunes = planListadoLunes();
    const barra = document.createElement("div");
    barra.className = "plan-listado-semana";
    const flecha = (txt, label, delta) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "plan-cal-flecha";
      b.textContent = txt;
      b.setAttribute("aria-label", label);
      b.addEventListener("click", () => {
        planListadoSemana += delta;
        renderPlanListado();
      });
      return b;
    };
    const centro = document.createElement("div");
    centro.className = "plan-listado-rango";
    const nombre = document.createElement("strong");
    nombre.textContent =
      planListadoSemana === 0
        ? "Esta semana"
        : planListadoSemana === 1
        ? "Próxima semana"
        : planListadoSemana === -1
        ? "Semana pasada"
        : "Semana " + compNumSemana(lunes);
    const fechasSem = document.createElement("span");
    fechasSem.textContent =
      "S" + compNumSemana(lunes) + " · " + planRangoTexto(lunes, addDaysISO(lunes, 6));
    centro.append(nombre, fechasSem);
    // El paginado en el centro (como el de meses) y Hoy a la derecha
    const pag = document.createElement("div");
    pag.className = "plan-cal-pag";
    pag.append(
      flecha("‹", "Semana anterior", -1),
      centro,
      flecha("›", "Semana siguiente", 1)
    );
    barra.appendChild(pag);
    if (planListadoSemana !== 0) {
      const hoyBtn = document.createElement("button");
      hoyBtn.type = "button";
      hoyBtn.className = "plan-cal-hoy";
      hoyBtn.textContent = "Hoy";
      hoyBtn.title = "Volver a esta semana";
      hoyBtn.addEventListener("click", () => {
        planListadoSemana = 0;
        renderPlanListado();
      });
      barra.appendChild(hoyBtn);
    }
    cont.appendChild(barra);
    // Los bloques vacíos no se enseñan; si no hay nada en ninguno, un aviso
    const bloques = [
      { titulo: "Protagonistas", items: prota, papel: "protagonista" },
      { titulo: "Mantenimiento", items: mant, papel: "mantenimiento" },
      { titulo: "En espera", items: espera },
    ].filter((b) => b.items.length);
    if (!bloques.length) {
      const p = document.createElement("p");
      p.className = "plan-bloque-vacio";
      p.textContent = "Nada planificado en el calendario todavía.";
      cont.appendChild(p);
      return;
    }
    bloques.forEach((b) => {
      const sec = document.createElement("section");
      // (no `plan-bloque`: es el bloque del horario de la Semana)
      sec.className = "busqueda-bloque plan-listado-bloque";
      const h = document.createElement("h2");
      h.className = "busqueda-bloque-title";
      h.textContent = b.titulo;
      const n = document.createElement("span");
      n.className = "busqueda-bloque-count";
      n.textContent = b.items.length;
      h.appendChild(n);
      sec.appendChild(h);
      const ul = document.createElement("ul");
      ul.className = "proyecto-list";
      b.items.forEach((e) => ul.appendChild(planListadoItemEl(e, b.papel)));
      sec.appendChild(ul);
      cont.appendChild(sec);
    });
  }

  // Semana: el horario de una semana tipo, de lunes a domingo y sin fechas
  // (siempre la misma). Hay varios (pestañas arriba, `planHorarios`), cada
  // uno con sus bloques y sus horas: una fila por hora, de su `inicio` a su
  // `fin`, que se eligen arriba a la derecha y se guardan en él.
  var PLAN_DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  function planHoraTexto(h) {
    return h + ":00";
  }
  function renderPlanSemana() {
    const cont = document.getElementById("plan-semana-tipo");
    if (!cont) return;
    const actual = planHorarioActual();
    const { inicio, fin } = actual;
    cont.innerHTML = "";

    // Arriba: a la izquierda, las pestañas de los horarios (la elegida, con
    // su ✎) y un + para crear otro; a la derecha, a qué hora empieza y
    // termina el día de la elegida
    const nav = document.createElement("div");
    nav.className = "plan-horario-nav";
    const tabs = document.createElement("div");
    tabs.className = "plan-horarios-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Horarios");
    planHorarios.forEach((h) => {
      const on = h.id === actual.id;
      const tab = document.createElement("div");
      tab.className = "plan-horarios-tab" + (on ? " is-active" : "");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "plan-horarios-nombre";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.textContent = h.name;
      btn.addEventListener("click", () => {
        if (on) return;
        planHorarioSel = h.id;
        if (db) idbSet(IDB_KEY_PLAN_HORARIO_SEL, h.id).catch(() => {});
        renderPlanSemana();
      });
      tab.appendChild(btn);
      if (on) {
        const ed = document.createElement("button");
        ed.type = "button";
        ed.className = "plan-horarios-editar";
        ed.textContent = "✎";
        ed.title = "Renombrar o eliminar el horario";
        ed.setAttribute("aria-label", "Renombrar o eliminar el horario");
        ed.addEventListener("click", () => openHorarioEdit(h.id));
        tab.appendChild(ed);
      }
      tabs.appendChild(tab);
    });
    const nuevo = document.createElement("button");
    nuevo.type = "button";
    nuevo.className = "plan-horarios-nuevo";
    nuevo.textContent = "+";
    nuevo.title = "Nuevo horario";
    nuevo.setAttribute("aria-label", "Nuevo horario");
    nuevo.addEventListener("click", () => openHorarioEdit(null));
    tabs.appendChild(nuevo);
    nav.appendChild(tabs);
    const horasEl = document.createElement("div");
    horasEl.className = "plan-horario-horas";
    const selectHora = (label, valor, desde, hasta, alCambiar) => {
      const wrap = document.createElement("label");
      wrap.className = "plan-horario-campo";
      const txt = document.createElement("span");
      txt.textContent = label;
      const sel = document.createElement("select");
      sel.className = "plan-horario-select";
      for (let h = desde; h <= hasta; h++) {
        const op = document.createElement("option");
        op.value = String(h);
        op.textContent = planHoraTexto(h);
        if (h === valor) op.selected = true;
        sel.appendChild(op);
      }
      sel.addEventListener("change", () => alCambiar(Number(sel.value)));
      wrap.append(txt, sel);
      return wrap;
    };
    const cambiar = (horas) => {
      Object.assign(actual, horas);
      if (!planHorarios.includes(actual)) planHorarios.push(actual);
      savePlanHorarios();
      renderPlanSemana();
    };
    horasEl.append(
      selectHora("Empieza", inicio, 0, fin - 1, (h) => cambiar({ inicio: h, fin })),
      selectHora("Termina", fin, inicio + 1, 24, (h) => cambiar({ inicio, fin: h }))
    );
    nav.appendChild(horasEl);
    cont.appendChild(nav);

    // Cabecera: la columna de las horas (vacía) y los siete días
    const dias = document.createElement("div");
    dias.className = "plan-horario-dias";
    dias.setAttribute("aria-hidden", "true");
    dias.appendChild(document.createElement("span"));
    PLAN_DIAS_SEMANA.forEach((d) => {
      const s = document.createElement("span");
      s.textContent = d;
      dias.appendChild(s);
    });
    cont.appendChild(dias);

    // Una fila por hora, con su hora en la raya de arriba; la de fin, en la
    // raya de abajo del todo
    const cuerpo = document.createElement("div");
    cuerpo.className = "plan-horario-cuerpo";
    for (let h = inicio; h < fin; h++) {
      const fila = document.createElement("div");
      fila.className = "plan-horario-fila";
      const hora = document.createElement("span");
      hora.className = "plan-horario-hora";
      hora.textContent = planHoraTexto(h);
      fila.appendChild(hora);
      for (let d = 0; d < 7; d++) {
        const celda = document.createElement("div");
        celda.className = "plan-horario-celda";
        fila.appendChild(celda);
      }
      cuerpo.appendChild(fila);
    }
    const finEl = document.createElement("div");
    finEl.className = "plan-horario-fin";
    const finHora = document.createElement("span");
    finHora.className = "plan-horario-hora";
    finHora.textContent = planHoraTexto(fin);
    finEl.appendChild(finHora);
    cuerpo.appendChild(finEl);

    // Encima de las rayas, una columna por día con sus bloques
    const capa = document.createElement("div");
    capa.className = "plan-horario-capa";
    capa.style.height = "calc(var(--plan-hora-h) * " + (fin - inicio) + ")";
    for (let d = 1; d <= 7; d++) {
      const col = document.createElement("div");
      col.className = "plan-horario-col";
      col.dataset.dia = String(d);
      planBloquesColocados(d).forEach((c) => col.appendChild(planBloqueEl(c)));
      if (planBloqueSel && planBloqueSel.dia === d)
        col.appendChild(planBloqueSelEl());
      capa.appendChild(col);
    }
    cuerpo.appendChild(capa);
    cont.appendChild(cuerpo);
  }

  /* ---------- Bloques de la Semana ---------- */
  var PLAN_BLOQUE_PASO = 15; // minutos: lo que se ajusta al arrastrar
  var planBloqueSel = null; // franja que se está eligiendo: {dia, a, b}
  var planBloqueArrastre = null; // {col, dia, y, minIni, movido}
  // Bloque que se está moviendo: {id, x, y, agarre, antes: {dia, desde,
  // hasta}, movido}
  var planBloqueMov = null;
  var planBloqueTragarClic = 0; // cuándo acabó un arrastre: el clic que lo sigue no cuenta

  function planMinTexto(m) {
    return Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  }

  // Lo que pinta un bloque: nombre, icono y colores (de su categoría, o de
  // la de su objetivo o proyecto). null si su objetivo o proyecto ya no está.
  function planBloqueInfo(b) {
    if (b.tipo === "objetivo" || b.tipo === "proyecto") {
      const o = planDueno(b.tipo, b.refId);
      if (!o) return null;
      return {
        nombre: planNombre(b.tipo, o),
        col: proyectoCatColores(o.category),
        tipo: b.tipo,
      };
    }
    return {
      nombre: b.text || "Sin nombre",
      col: proyectoCatColores(b.category),
      tipo: "libre",
    };
  }

  // Los bloques de un día, recortados al horario que se ve y repartidos en
  // carriles cuando se pisan (cada grupo que se pisa, a partes iguales)
  function planBloquesColocados(dia) {
    const ini = planHorarioActual().inicio * 60;
    const fin = planHorarioActual().fin * 60;
    const lista = planBloques
      .filter((b) => b.horario === planHorarioActual().id && b.dias.includes(dia))
      .map((b) => ({ b, dia, info: planBloqueInfo(b) }))
      .filter((x) => x.info && x.b.hasta > ini && x.b.desde < fin)
      .sort((x, y) => x.b.desde - y.b.desde || y.b.hasta - x.b.hasta);
    let grupo = [];
    let grupoFin = -1;
    const cerrar = () => {
      const carriles = [];
      grupo.forEach((x) => {
        let i = carriles.findIndex((finCarril) => finCarril <= x.b.desde);
        if (i === -1) {
          i = carriles.length;
          carriles.push(0);
        }
        carriles[i] = x.b.hasta;
        x.carril = i;
      });
      grupo.forEach((x) => (x.carriles = carriles.length));
      grupo = [];
    };
    lista.forEach((x) => {
      if (grupo.length && x.b.desde >= grupoFin) cerrar();
      grupo.push(x);
      grupoFin = Math.max(grupoFin, x.b.hasta);
    });
    if (grupo.length) cerrar();
    return lista;
  }

  // Posición en la columna, en % de su alto (lo que cae fuera, recortado)
  function planFranjaEstilo(el, a, b) {
    const ini = planHorarioActual().inicio * 60;
    const total = planHorarioActual().fin * 60 - ini;
    const top = Math.max(a, ini) - ini;
    const bot = Math.min(b, ini + total) - ini;
    el.style.top = (top / total) * 100 + "%";
    el.style.height = ((bot - top) / total) * 100 + "%";
  }

  function planBloqueEl(c) {
    const { b, info } = c;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "plan-bloque is-" + info.tipo;
    planFranjaEstilo(el, b.desde, b.hasta);
    el.style.left = (c.carril / c.carriles) * 100 + "%";
    el.style.width = 100 / c.carriles + "%";
    if (info.col) {
      el.style.setProperty("--plan-bg", info.col.bg);
      el.style.setProperty("--plan-fg", info.col.text);
    }
    if (b.hasta - b.desde <= 30) el.classList.add("is-corto");
    const horas = planMinTexto(b.desde) + " – " + planMinTexto(b.hasta);
    const nom = document.createElement("span");
    nom.className = "plan-bloque-nombre";
    if (info.tipo !== "libre") {
      const ico = document.createElement("span");
      ico.className = "plan-evento-ico";
      ico.innerHTML = planIcono(info.tipo);
      nom.appendChild(ico);
    }
    nom.appendChild(document.createTextNode(info.nombre));
    const hor = document.createElement("span");
    hor.className = "plan-bloque-horas";
    hor.textContent = horas;
    el.append(nom, hor);
    // Asas de arriba y de abajo, para estirar solo el inicio o el fin (no en
    // un lado recortado por el horario que se ve)
    if (b.desde >= planHorarioActual().inicio * 60) el.appendChild(planBloqueAsa("ini"));
    if (b.hasta <= planHorarioActual().fin * 60) el.appendChild(planBloqueAsa("fin"));
    el.title = info.nombre + " · " + horas;
    // Levantado, solo el día que se arrastra (los otros días del bloque lo
    // siguen de hora)
    if (
      planBloqueMov &&
      planBloqueMov.id === b.id &&
      planBloqueMov.movido &&
      planBloqueMov.dia === c.dia
    )
      el.classList.add(
        "is-arrastrando",
        ...(planBloqueMov.modo === "mover" ? [] : ["is-estirando"])
      );
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (Date.now() - planBloqueTragarClic < 400) return; // acaba de moverse
      openBloqueEdit(b.id);
    });
    el.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      // Con ratón, arrastrarlo lo mueve (en táctil no: pelearía con el scroll)
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const col = el.closest(".plan-horario-col");
      if (!col) return;
      e.preventDefault();
      planBloqueMov = {
        id: b.id,
        x: e.clientX,
        y: e.clientY,
        agarre: planMinutoEn(col, e.clientY) - b.desde, // del inicio al puntero
        // "mover", o estirar solo el inicio ("ini") o el fin ("fin")
        modo: (e.target.closest(".plan-bloque-asa") || {}).dataset?.modo || "mover",
        dia: c.dia, // el día que se arrastra
        antes: { dias: b.dias.slice(), desde: b.desde, hasta: b.hasta },
        movido: false,
      };
    });
    return el;
  }

  function planBloqueAsa(modo) {
    const asa = document.createElement("span");
    asa.className = "plan-bloque-asa is-" + modo;
    asa.dataset.modo = modo;
    asa.setAttribute("aria-hidden", "true");
    return asa;
  }

  function planBloqueSelEl() {
    const s = planBloqueSel;
    const el = document.createElement("div");
    el.className = "plan-bloque-sel";
    planFranjaEstilo(el, Math.min(s.a, s.b), Math.max(s.a, s.b));
    return el;
  }

  // Minuto del día bajo el puntero en una columna (dentro del horario)
  function planMinutoEn(col, clientY) {
    const r = col.getBoundingClientRect();
    const ini = planHorarioActual().inicio * 60;
    const total = planHorarioActual().fin * 60 - ini;
    const frac = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
    return ini + frac * total;
  }
  function planRedondear(m) {
    return Math.round(m / PLAN_BLOQUE_PASO) * PLAN_BLOQUE_PASO;
  }

  // Un toque en una hora: un bloque de una hora desde esa hora en punto
  function planBloqueDesdeToque(dia, m) {
    const fin = planHorarioActual().fin * 60;
    let a = Math.floor(m / 60) * 60;
    let b = Math.min(a + 60, fin);
    if (b <= a) a = b - 60;
    openBloqueNew(dia, a, b);
  }

  // Crear: con ratón, arrastrar en un día elige la franja (cada 15 min); un
  // clic quieto (o un toque) crea uno de una hora
  (function conectarSemanaTipo() {
    const cont = document.getElementById("plan-semana-tipo");
    if (!cont) return;
    cont.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const col = e.target.closest(".plan-horario-col");
      if (!col) return;
      e.preventDefault();
      planBloqueArrastre = {
        col,
        dia: Number(col.dataset.dia),
        y: e.clientY,
        minIni: planMinutoEn(col, e.clientY),
        movido: false,
      };
    });
    document.addEventListener("pointermove", (e) => {
      const a = planBloqueArrastre;
      if (!a) return;
      if (!a.movido && Math.abs(e.clientY - a.y) < 5) return;
      a.movido = true;
      const col =
        document.querySelector('.plan-horario-col[data-dia="' + a.dia + '"]') || a.col;
      const m = planMinutoEn(col, e.clientY);
      let ini = planRedondear(Math.min(a.minIni, m));
      let fin = planRedondear(Math.max(a.minIni, m));
      if (fin - ini < PLAN_BLOQUE_PASO) fin = ini + PLAN_BLOQUE_PASO;
      planBloqueSel = { dia: a.dia, a: ini, b: fin };
      col.querySelectorAll(".plan-bloque-sel").forEach((x) => x.remove());
      col.appendChild(planBloqueSelEl());
    });
    document.addEventListener("pointerup", () => {
      const a = planBloqueArrastre;
      if (!a) return;
      planBloqueArrastre = null;
      planBloqueTragarClic = Date.now(); // el clic que sigue ya está atendido
      // La franja elegida se queda marcada mientras el modal está abierto
      // (la quita closeBloqueModal)
      const s = planBloqueSel;
      if (a.movido && s) openBloqueNew(s.dia, s.a, s.b);
      else planBloqueDesdeToque(a.dia, a.minIni);
    });
    // Mover un bloque: a partir de 5 px; de día por la columna bajo el
    // puntero (la más cercana) y de hora cada 15 min, con la misma duración
    // y sin salirse del horario que se ve. Se guarda al soltar; Escape lo
    // deja como estaba.
    document.addEventListener("pointermove", (e) => {
      const mv = planBloqueMov;
      if (!mv) return;
      if (!mv.movido && Math.hypot(e.clientX - mv.x, e.clientY - mv.y) < 5) return;
      const b = planBloques.find((x) => x.id === mv.id);
      if (!b) return;
      mv.movido = true;
      const ini = planHorarioActual().inicio * 60;
      const fin = planHorarioActual().fin * 60;
      // Estirar: solo el inicio o el fin, en su día, sin pasar del otro (como
      // poco, 15 min) ni salirse del horario
      if (mv.modo === "ini" || mv.modo === "fin") {
        const col = document.querySelector(
          '.plan-horario-col[data-dia="' + mv.dia + '"]'
        );
        if (!col) return;
        const m = planRedondear(planMinutoEn(col, e.clientY));
        if (mv.modo === "ini") {
          const desde = Math.max(ini, Math.min(m, b.hasta - PLAN_BLOQUE_PASO));
          if (desde === b.desde) return;
          b.desde = desde;
        } else {
          const hasta = Math.min(fin, Math.max(m, b.desde + PLAN_BLOQUE_PASO));
          if (hasta === b.hasta) return;
          b.hasta = hasta;
        }
        renderPlanSemana();
        return;
      }
      const cols = [...document.querySelectorAll(".plan-horario-col")];
      if (!cols.length) return;
      let col = cols[0];
      let dist = Infinity;
      cols.forEach((c) => {
        const r = c.getBoundingClientRect();
        const d =
          e.clientX < r.left ? r.left - e.clientX : e.clientX > r.right ? e.clientX - r.right : 0;
        if (d < dist) {
          dist = d;
          col = c;
        }
      });
      const dur = mv.antes.hasta - mv.antes.desde;
      let desde = planRedondear(planMinutoEn(col, e.clientY) - mv.agarre);
      desde = Math.max(Math.min(desde, fin - dur), Math.min(ini, fin - dur));
      desde = Math.max(0, Math.min(desde, 24 * 60 - dur));
      // De día: cambia solo el que se arrastra (si el bloque ya está en el
      // de destino, se queda en el suyo); de hora, todos
      let dia = Number(col.dataset.dia);
      if (dia !== mv.dia && b.dias.includes(dia)) dia = mv.dia;
      if (dia === mv.dia && b.desde === desde) return;
      if (dia !== mv.dia) {
        b.dias = b.dias.map((d) => (d === mv.dia ? dia : d)).sort((x, y) => x - y);
        mv.dia = dia;
      }
      b.desde = desde;
      b.hasta = desde + dur;
      renderPlanSemana();
    });
    document.addEventListener("pointerup", () => {
      const mv = planBloqueMov;
      if (!mv) return;
      planBloqueMov = null;
      if (!mv.movido) return; // un clic quieto: lo abre su click
      planBloqueTragarClic = Date.now();
      const b = planBloques.find((x) => x.id === mv.id);
      const a = mv.antes;
      if (
        b &&
        (b.dias.join() !== a.dias.join() || b.desde !== a.desde || b.hasta !== a.hasta)
      )
        savePlanBloques();
      renderPlanSemana();
    });
    document.addEventListener("keydown", (e) => {
      const mv = planBloqueMov;
      if (e.key !== "Escape" || !mv) return;
      planBloqueMov = null;
      const b = planBloques.find((x) => x.id === mv.id);
      if (b) Object.assign(b, mv.antes, { dias: mv.antes.dias.slice() });
      planBloqueTragarClic = Date.now();
      renderPlanSemana();
    });

    // Sin ratón (táctil): el toque
    cont.addEventListener("click", (e) => {
      if (Date.now() - planBloqueTragarClic < 400) return;
      const col = e.target.closest(".plan-horario-col");
      if (!col || e.target.closest(".plan-bloque")) return;
      planBloqueDesdeToque(Number(col.dataset.dia), planMinutoEn(col, e.clientY));
    });
  })();

  document.querySelectorAll("[data-plan-vista]").forEach((b) =>
    b.addEventListener("click", () => {
      if (planVista === b.dataset.planVista) return;
      planVista = b.dataset.planVista;
      if (planVista === "agenda") agendaIrAHoy = true; // (ver renderAgenda)
      idbSet(IDB_KEY_PLAN_VISTA, planVista).catch(() => {});
      renderPlanObjetivos();
    })
  );

  function planAsa(modo) {
    const asa = document.createElement("span");
    asa.className = "plan-evento-asa is-" + modo;
    asa.dataset.modo = modo;
    asa.setAttribute("aria-hidden", "true");
    return asa;
  }

  // El día que hay bajo el puntero, por la geometría de la rejilla (encima
  // de los días están las barras, así que `elementFromPoint` no sirve).
  // Fuera del calendario, el día más cercano.
  function planDiaEn(x, y) {
    const semanas = document.querySelectorAll("#plan-semanas .plan-semana");
    if (!semanas.length) return null;
    let fila = semanas[semanas.length - 1];
    for (const sem of semanas) {
      if (y < sem.getBoundingClientRect().bottom) {
        fila = sem;
        break;
      }
    }
    const r = fila.getBoundingClientRect();
    const col = Math.max(0, Math.min(6, Math.floor(((x - r.left) / r.width) * 7)));
    const lunes = fila.querySelector(".plan-dia");
    return lunes ? addDaysISO(lunes.dataset.iso, col) : null;
  }

  /* Orden a mano de las barras: arrastrándolas arriba o abajo, sobre otra de
     su mismo papel. Cada tramo guarda `pos` (un número: menos, más arriba);
     los carriles se reparten en ese orden, así que en un mismo día la de
     menos `pos` va encima. La primera vez que se reordena, todos los tramos
     reciben su `pos` con el orden que tenían (`planNormalizarPos`); los que
     nacen después, sin `pos`, van detrás. */
  function planPosDe(ev) {
    return typeof ev.p.pos === "number" ? ev.p.pos : Infinity;
  }
  // El orden de todos los tramos: por `pos` y, sin ella, por inicio, el más
  // largo primero y, a igualdad, los objetivos antes
  function planEventosOrdenados() {
    return planEventos().sort(
      (a, b) =>
        planPosDe(a) - planPosDe(b) ||
        (a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : 0) ||
        planDiasEntre(b.desde, b.hasta) - planDiasEntre(a.desde, a.hasta) ||
        (a.tipo === b.tipo ? 0 : a.tipo === "objetivo" ? -1 : 1) ||
        a.orden - b.orden
    );
  }
  function planNormalizarPos() {
    planEventosOrdenados().forEach((ev, i) => (ev.p.pos = i * 10));
  }
  // Pone el tramo `planId` justo antes (o después) de `otroId`
  function planReordenar(planId, otroId, despues) {
    planNormalizarPos();
    const evs = planEventosOrdenados();
    const yo = evs.find((ev) => ev.p.id === planId);
    const otro = evs.find((ev) => ev.p.id === otroId);
    if (!yo || !otro) return false;
    const antes = yo.p.pos;
    yo.p.pos = otro.p.pos + (despues ? 5 : -5);
    planNormalizarPos();
    return yo.p.pos !== antes;
  }

  // El tramo que se arrastra, tal como está ahora en los datos
  function planTramoMoviendo() {
    const m = planMoviendo;
    const o = m && planDueno(m.tipo, m.id);
    return (o && planesDe(o).find((x) => x.id === m.planId)) || null;
  }

  // Arrastrar una barra (con ratón): por el medio la mueve entera; por sus
  // asas, cambia solo el inicio o el fin. Se ve al momento y se guarda al
  // soltar; Escape lo deja como estaba.
  {
    const cont = document.getElementById("plan-semanas");
    const UMBRAL_PX = 5;
    if (cont) {
      cont.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || e.pointerType !== "mouse") return;
        const bar = e.target.closest(".plan-evento");
        if (!bar) return;
        const o = planDueno(bar.dataset.tipo, bar.dataset.id);
        const p = o && planesDe(o).find((x) => x.id === bar.dataset.planId);
        const iso = planDiaEn(e.clientX, e.clientY);
        if (!p || !iso) return;
        e.preventDefault(); // sin seleccionar texto
        const asa = e.target.closest(".plan-evento-asa");
        planMoviendo = {
          tipo: bar.dataset.tipo,
          id: bar.dataset.id,
          planId: p.id,
          modo: asa ? asa.dataset.modo : "mover",
          isoAgarre: iso,
          desde: p.desde <= p.hasta ? p.desde : p.hasta,
          hasta: p.desde <= p.hasta ? p.hasta : p.desde,
          x: e.clientX,
          y: e.clientY,
          movido: false,
          // Para deshacer el orden con Escape
          posAntes: new Map(planEventos().map((ev) => [ev.p.id, ev.p.pos])),
          reordenado: false,
        };
      });
    }
    document.addEventListener("pointermove", (e) => {
      const m = planMoviendo;
      if (!m) return;
      if (!m.movido) {
        if (Math.hypot(e.clientX - m.x, e.clientY - m.y) < UMBRAL_PX) return;
        m.movido = true;
        document.body.classList.add(
          m.modo === "mover" ? "is-plan-moviendo" : "is-plan-estirando"
        );
      }
      const p = planTramoMoviendo();
      const iso = planDiaEn(e.clientX, e.clientY);
      if (!p || !iso) return;
      // Arriba o abajo sobre otra barra de su mismo papel: se reordena, delante
      // (en su mitad de arriba) o detrás (en la de abajo)
      let reordenado = false;
      if (m.modo === "mover") {
        const otra = document
          .elementsFromPoint(e.clientX, e.clientY)
          .map((el) => el.closest && el.closest("#plan-semanas .plan-evento"))
          .find((el) => el && el.dataset.planId !== m.planId);
        const rolYo = planRol(m.tipo, p);
        if (otra) {
          const oo = planDueno(otra.dataset.tipo, otra.dataset.id);
          const po = oo && planesDe(oo).find((x) => x.id === otra.dataset.planId);
          if (po && planRol(otra.dataset.tipo, po) === rolYo) {
            const r = otra.getBoundingClientRect();
            const despues = e.clientY > r.top + r.height / 2;
            if (planReordenar(m.planId, po.id, despues)) {
              reordenado = true;
              m.reordenado = true;
            }
          }
        }
      }
      const delta = planDiasEntre(m.isoAgarre, iso);
      let desde = m.desde;
      let hasta = m.hasta;
      if (m.modo === "mover") {
        desde = addDaysISO(m.desde, delta);
        hasta = addDaysISO(m.hasta, delta);
      } else if (m.modo === "inicio") {
        desde = addDaysISO(m.desde, delta);
        if (desde > m.hasta) desde = m.hasta; // como mucho, un día
      } else {
        hasta = addDaysISO(m.hasta, delta);
        if (hasta < m.desde) hasta = m.desde;
      }
      if (desde === p.desde && hasta === p.hasta && !reordenado) return;
      p.desde = desde;
      p.hasta = hasta;
      renderPlanObjetivos();
    });
    function terminar(guardar) {
      const m = planMoviendo;
      if (!m) return;
      planMoviendo = null;
      document.body.classList.remove("is-plan-moviendo", "is-plan-estirando");
      if (!m.movido) return; // un clic: abre la barra
      planTragarClic = true;
      setTimeout(() => (planTragarClic = false), 0);
      const o = planDueno(m.tipo, m.id);
      const tramo = o && planesDe(o).find((x) => x.id === m.planId);
      if (tramo) {
        if (!guardar) {
          tramo.desde = m.desde;
          tramo.hasta = m.hasta;
        } else if (tramo.desde !== m.desde || tramo.hasta !== m.hasta) {
          if (!m.reordenado) planGuardar(m.tipo);
        }
      }
      if (m.reordenado) {
        if (!guardar) {
          // El orden, como estaba
          planEventos().forEach((ev) => {
            const v = m.posAntes.get(ev.p.id);
            if (typeof v === "number") ev.p.pos = v;
            else delete ev.p.pos;
          });
        } else {
          // El orden toca tramos de objetivos y de proyectos: se guardan los dos
          planGuardar("objetivo");
          planGuardar("proyecto");
        }
      }
      renderPlanObjetivos();
    }
    document.addEventListener("pointerup", () => terminar(true));
    document.addEventListener("pointercancel", () => terminar(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && planMoviendo) terminar(false);
    });
  }

  /* Tooltip rico de una barra del calendario (con ratón): al pasar por
     encima, tras un momento, una tarjeta con lo esencial del objetivo o
     proyecto: tipo y papel, nombre, categoría, estado, este periodo (semanas,
     fechas y días), cuántos periodos tiene y, de un proyecto, su progreso y
     sus objetivos; de un objetivo, sus proyectos completados. Uno solo, en el
     body (`plan-tip`), fijo junto a la barra. Se va al salir, al pulsar y
     mientras se arrastra. */
  var planTipEl = null;
  var planTipTimer = null;
  var planTipBar = null;

  function planTipFila(etiqueta, valor) {
    const fila = document.createElement("div");
    fila.className = "plan-tip-fila";
    const e = document.createElement("span");
    e.className = "plan-tip-etiqueta";
    e.textContent = etiqueta;
    const v = document.createElement("span");
    v.className = "plan-tip-valor";
    if (valor instanceof Node) v.appendChild(valor);
    else v.textContent = valor;
    fila.append(e, v);
    return fila;
  }

  function planTipContenido(tipo, o, p, lunes) {
    const caja = document.createDocumentFragment();
    const col = proyectoCatColores(o.category);
    // Cabecera: icono, "Objetivo · Protagonista" y el nombre
    const head = document.createElement("div");
    head.className = "plan-tip-head";
    const av = avatarCardEl(tipo, o.category);
    av.classList.add("plan-tip-avatar");
    const titulos = document.createElement("div");
    titulos.className = "plan-tip-titulos";
    const sup = document.createElement("span");
    sup.className = "plan-tip-sup";
    sup.textContent =
      (tipo === "proyecto" ? "Proyecto" : "Objetivo") +
      " · " +
      (planRol(tipo, p) === "protagonista" ? "Protagonista" : "Mantenimiento");
    const nom = document.createElement("strong");
    nom.className = "plan-tip-nombre";
    nom.textContent = planNombre(tipo, o);
    titulos.append(sup, nom);
    head.append(av, titulos);
    caja.appendChild(head);

    const filas = document.createElement("div");
    filas.className = "plan-tip-filas";
    const cat = proyectoCatDe(o.category);
    if (cat) {
      const chip = document.createElement("span");
      chip.className = "plan-tip-chip";
      chip.textContent = cat.name;
      if (col) {
        chip.style.background = col.bg;
        chip.style.color = col.text;
      }
      filas.appendChild(planTipFila("Categoría", chip));
    }
    if (tipo === "proyecto") {
      filas.appendChild(
        planTipFila(
          "Estado",
          proyectoEnEspera(o) ? "🕑 En espera" : proyectoEstadoTexto(o)
        )
      );
    } else {
      const est = OBJETIVO_ESTADOS.find((x) => x.id === objetivoEstado(o));
      if (est) filas.appendChild(planTipFila("Estado", est.name));
    }
    const a = p.desde <= p.hasta ? p.desde : p.hasta;
    const b = p.desde <= p.hasta ? p.hasta : p.desde;
    const dias = planDiasEntre(a, b) + 1;
    filas.appendChild(
      planTipFila(
        "Este periodo",
        planSemanasTexto(a, b) +
          " · " +
          planRangoTexto(a, b) +
          " (" +
          dias +
          (dias === 1 ? " día)" : " días)")
      )
    );
    const n = planesDe(o).length;
    if (n > 1) filas.appendChild(planTipFila("Periodos", n + " en total"));
    if (tipo === "proyecto") {
      const prog = proyectoProgreso(o.id);
      if (prog.total)
        filas.appendChild(
          planTipFila("Tareas", prog.done + " de " + prog.total + " hechas")
        );
      const suyos = objetivos.filter((x) => objetivoTieneProyecto(x, o.id));
      if (suyos.length)
        filas.appendChild(
          planTipFila(
            suyos.length === 1 ? "Objetivo" : "Objetivos",
            suyos.map((x) => objetivoNombre(x)).join(", ")
          )
        );
    } else {
      const suyos = objetivoProyectoIds(o)
        .map((id) => proyectos.find((x) => x.id === id))
        .filter(Boolean);
      if (suyos.length) {
        const hechos = suyos.filter((x) => proyectoEstado(x) === "completado").length;
        filas.appendChild(
          planTipFila("Proyectos", hechos + " de " + suyos.length + " completados")
        );
      }
    }
    caja.appendChild(filas);
    // Fila de acciones: en la semana de ahora y en las anteriores, Apagar /
    // Encender y Poner en espera / Quitar de espera el tramo en esa semana,
    // y a la derecha del todo (siempre), ↗ para abrirlo
    const acc = document.createElement("div");
    acc.className = "plan-tip-acciones";
    const lunesHoy = addDaysISO(todayISO(), 1 - dowOf(todayISO()));
    if (lunes && lunes <= lunesHoy) {
      const accion = (texto, alPulsar) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "plan-tip-btn";
        btn.textContent = texto;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          alPulsar();
          planGuardar(tipo);
          renderPlanObjetivos(); // rehace las barras y cierra el tooltip
        });
        acc.appendChild(btn);
      };
      const apagado = planApagadoEn(p, lunes);
      const espera = planEsperaEn(p, lunes);
      accion(apagado ? "💡 Encender" : "🌑 Apagar", () =>
        planSetApagado(p, lunes, !apagado)
      );
      accion(espera ? "▶️ Quitar de espera" : "🕒 En espera", () =>
        planSetEspera(p, lunes, !espera)
      );
    }
    const abrir = document.createElement("button");
    abrir.type = "button";
    abrir.className = "plan-tip-btn plan-tip-abrir";
    abrir.textContent = "↗";
    const abrirTxt =
      tipo === "proyecto" ? "Abrir el proyecto" : "Abrir el objetivo";
    abrir.title = abrirTxt;
    abrir.setAttribute("aria-label", abrirTxt);
    abrir.addEventListener("click", (e) => {
      e.stopPropagation();
      ocultarPlanTip();
      if (tipo === "proyecto") openProyectoTasks(o.id);
      else openObjetivoPagina(o.id);
    });
    acc.appendChild(abrir);
    caja.appendChild(acc);
    return caja;
  }

  var planTipCierre = null; // cierre aplazado, para poder llegar al tooltip
  // Cambio aplazado a otra barra con un tooltip a la vista: camino del
  // tooltip se pasa por encima de la barra de debajo, y no debe quitarlo
  var planTipCambio = null;

  function ocultarPlanTip() {
    clearTimeout(planTipTimer);
    clearTimeout(planTipCierre);
    clearTimeout(planTipCambio);
    planTipTimer = null;
    planTipCierre = null;
    planTipCambio = null;
    if (planTipBar) planTipBar.classList.remove("is-tip");
    planTipBar = null;
    if (planTipEl) planTipEl.hidden = true;
  }

  // Al salir de la barra (o del tooltip), se cierra tras un momento, salvo
  // que se entre en el otro: así se puede llegar al botón del tooltip
  function cerrarPlanTipLuego() {
    clearTimeout(planTipCierre);
    planTipCierre = setTimeout(ocultarPlanTip, 200);
  }

  function mostrarPlanTip(bar) {
    const o = planDueno(bar.dataset.tipo, bar.dataset.id);
    const p = o && planesDe(o).find((x) => x.id === bar.dataset.planId);
    if (!p || !bar.isConnected) return;
    if (!planTipEl) {
      planTipEl = document.createElement("div");
      planTipEl.className = "plan-tip";
      planTipEl.setAttribute("role", "tooltip");
      planTipEl.addEventListener("pointerenter", () => {
        clearTimeout(planTipCierre);
        clearTimeout(planTipCambio);
      });
      planTipEl.addEventListener("pointerleave", (e) => {
        if (planTipBar && e.relatedTarget && planTipBar.contains(e.relatedTarget))
          return;
        cerrarPlanTipLuego();
      });
      document.body.appendChild(planTipEl);
    }
    planTipEl.innerHTML = "";
    planTipEl.appendChild(
      planTipContenido(bar.dataset.tipo, o, p, bar.dataset.lunes)
    );
    planTipEl.hidden = false;
    bar.classList.add("is-tip"); // con su color, aunque esté apagada
    // Debajo de la barra (si no cabe, encima), sin salirse de la ventana
    const r = bar.getBoundingClientRect();
    const t = planTipEl.getBoundingClientRect();
    const margen = 8;
    let x = Math.min(
      Math.max(margen, r.left),
      window.innerWidth - t.width - margen
    );
    let y = r.bottom + 6;
    if (y + t.height > window.innerHeight - margen) y = r.top - t.height - 6;
    planTipEl.style.left = Math.round(x) + "px";
    planTipEl.style.top = Math.round(Math.max(margen, y)) + "px";
  }

  {
    const cont = document.getElementById("plan-semanas");
    if (cont) {
      cont.addEventListener("pointerover", (e) => {
        if (e.pointerType !== "mouse") return;
        const bar = e.target.closest(".plan-evento");
        if (bar && bar === planTipBar) {
          clearTimeout(planTipCierre);
          clearTimeout(planTipCambio);
        }
        if (!bar || bar === planTipBar) return;
        if (planMoviendo && planMoviendo.movido) return;
        // Con un tooltip a la vista, no se cambia al momento: se espera un
        // poco por si se va camino de él (si se entra en él, no cambia)
        if (planTipEl && !planTipEl.hidden) {
          clearTimeout(planTipCierre);
          clearTimeout(planTipCambio);
          planTipCambio = setTimeout(() => {
            if (!bar.isConnected || (planMoviendo && planMoviendo.movido))
              return;
            ocultarPlanTip();
            planTipBar = bar;
            mostrarPlanTip(bar);
          }, 400);
          return;
        }
        ocultarPlanTip();
        planTipBar = bar;
        planTipTimer = setTimeout(() => {
          if (planTipBar === bar && !(planMoviendo && planMoviendo.movido))
            mostrarPlanTip(bar);
        }, 350);
      });
      cont.addEventListener("pointerout", (e) => {
        const bar = e.target.closest(".plan-evento");
        if (!bar) return;
        // Dentro de la misma barra (su icono, su texto…) no cuenta
        if (e.relatedTarget && bar.contains(e.relatedTarget)) return;
        // Con el tooltip a la vista, se deja un momento para llegar a él
        if (planTipEl && !planTipEl.hidden && planTipBar === bar) {
          if (e.relatedTarget && planTipEl.contains(e.relatedTarget)) {
            clearTimeout(planTipCierre);
            return;
          }
          cerrarPlanTipLuego();
          return;
        }
        // Se sale de una barra de paso con el tooltip de otra a la vista: no
        // cambia a ella, y el tooltip aguanta un momento por si se va a él
        if (planTipEl && !planTipEl.hidden) {
          clearTimeout(planTipCambio);
          if (e.relatedTarget && planTipEl.contains(e.relatedTarget)) return;
          const otra =
            e.relatedTarget && e.relatedTarget.closest
              ? e.relatedTarget.closest(".plan-evento")
              : null;
          if (otra !== planTipBar) cerrarPlanTipLuego();
          return;
        }
        ocultarPlanTip();
      });
      cont.addEventListener("pointerdown", ocultarPlanTip);
    }
    window.addEventListener("scroll", ocultarPlanTip, true);
  }

  // Los días que se están eligiendo arrastrando, resaltados
  function planMarcarSeleccion() {
    const a = planArrastre
      ? planArrastre.desde <= planArrastre.hasta
        ? planArrastre.desde
        : planArrastre.hasta
      : null;
    const b = planArrastre
      ? planArrastre.desde <= planArrastre.hasta
        ? planArrastre.hasta
        : planArrastre.desde
      : null;
    document.querySelectorAll("#plan-semanas .plan-dia").forEach((cel) => {
      const iso = cel.dataset.iso;
      cel.classList.toggle("is-seleccion", !!a && iso >= a && iso <= b);
    });
  }

  // Elegir días: un toque en un día lo elige; arrastrar (con ratón) elige
  // del primero al último. Al soltar se abre el modal con ese tramo.
  {
    const cont = document.getElementById("plan-semanas");
    const diaBajo = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const cel = el && el.closest ? el.closest("#plan-semanas .plan-dia") : null;
      return cel ? cel.dataset.iso : null;
    };
    if (cont) {
      cont.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const cel = e.target.closest(".plan-dia");
        if (!cel) return; // una barra: abre la suya
        if (e.pointerType === "mouse") e.preventDefault(); // sin seleccionar texto
        planArrastre = { desde: cel.dataset.iso, hasta: cel.dataset.iso };
        planMarcarSeleccion();
      });
      document.addEventListener("pointermove", (e) => {
        if (!planArrastre) return;
        const iso = diaBajo(e);
        if (iso && iso !== planArrastre.hasta) {
          planArrastre.hasta = iso;
          planMarcarSeleccion();
        }
      });
      document.addEventListener("pointerup", () => {
        if (!planArrastre) return;
        const { desde, hasta } = planArrastre;
        planArrastre = null;
        planMarcarSeleccion();
        openPlanNew(desde <= hasta ? desde : hasta, desde <= hasta ? hasta : desde);
      });
      // En el móvil, empezar a hacer scroll no elige nada
      document.addEventListener("pointercancel", () => {
        if (!planArrastre) return;
        planArrastre = null;
        planMarcarSeleccion();
      });
    }
    const prev = document.getElementById("plan-prev");
    const next = document.getElementById("plan-next");
    const hoyBtn = document.getElementById("plan-hoy");
    const addBtn = document.getElementById("plan-add-btn");
    if (prev) prev.addEventListener("click", () => planCambiarMes(-1));
    if (next) next.addEventListener("click", () => planCambiarMes(1));
    if (hoyBtn)
      hoyBtn.addEventListener("click", () => {
        planMes = null;
        renderPlanObjetivos();
      });
    if (addBtn)
      addBtn.addEventListener("click", () => {
        // En la Agenda, una tarea para hoy, como su "Nueva tarea"
        if (planVista === "agenda") {
          openFabEnDia(todayISO());
          return;
        }
        // En la Semana, un bloque: hoy (su día de la semana), la primera
        // hora del día
        if (planVista === "semana") {
          const ini = planHorarioActual().inicio * 60;
          openBloqueNew(dowOf(todayISO()), ini, ini + 60);
          return;
        }
        // Hoy, si se está en su mes; si no, el día 1 del que se ve
        const hoy = todayISO();
        const dia =
          hoy.slice(0, 7) === planMesActual() ? hoy : planMesActual() + "-01";
        openPlanNew(dia, dia);
      });
  }

  /* Modal: poner un objetivo o un proyecto en el calendario, o cambiar /
     quitar un tramo */
  const planOverlay = document.getElementById("plan-overlay");
  const planForm = document.getElementById("plan-form");
  const planTitle = document.getElementById("plan-title");
  const planObjetivoSel = document.getElementById("plan-objetivo");
  const planObjetivoLabel = document.querySelector('label[for="plan-objetivo"]');
  const planTipoTabs = document.getElementById("plan-tipo");
  const planRolTabs = document.getElementById("plan-rol");
  const planSinObjetivos = document.getElementById("plan-sin-objetivos");
  const planDesde = document.getElementById("plan-desde");
  const planHasta = document.getElementById("plan-hasta");
  const planAbrir = document.getElementById("plan-abrir");
  const planDelete = document.getElementById("plan-delete");
  const planCancel = document.getElementById("plan-cancel");
  const planSubmit = document.getElementById("plan-submit");
  colorSelect(planObjetivoSel, { buscar: "Buscar…" });

  // Pastillas Objetivo / Proyecto
  // Pastillas Protagonista / Mantenimiento
  function pintarPlanRol() {
    planRolTabs.querySelectorAll("[data-rol]").forEach((b) => {
      const on = b.dataset.rol === planRolElegido;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
  }
  planRolTabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-rol]");
    if (!b) return;
    planRolElegido = b.dataset.rol;
    pintarPlanRol();
  });

  function pintarPlanTipo() {
    planTipoTabs.querySelectorAll("[data-tipo]").forEach((b) => {
      const on = b.dataset.tipo === planTipo;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
    if (planObjetivoLabel)
      planObjetivoLabel.textContent =
        planTipo === "proyecto" ? "Proyecto" : "Objetivo";
  }
  planTipoTabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tipo]");
    if (!b || b.dataset.tipo === planTipo) return;
    planTipo = b.dataset.tipo;
    pintarPlanTipo();
    planFillObjetivos("");
  });

  // Los objetivos (o proyectos) que no están completados, más el elegido
  // aunque lo esté: los objetivos en el orden de su pestaña y los proyectos
  // por nombre, con el color de su categoría
  function planFillObjetivos(elegido) {
    planObjetivoSel.innerHTML = "";
    const base =
      planTipo === "proyecto"
        ? proyectos
            .slice()
            .sort((a, b) => (a.text || "").localeCompare(b.text || "", "es"))
        : objetivosEnOrden();
    const lista = base.filter(
      (o) => !planCompletado(planTipo, o) || o.id === elegido
    );
    lista.forEach((o) => {
      const opt = document.createElement("option");
      opt.value = o.id;
      opt.textContent = planNombre(planTipo, o);
      const col = proyectoCatColores(o.category);
      if (col) opt.dataset.punto = col.text;
      planObjetivoSel.appendChild(opt);
    });
    if (elegido && lista.some((o) => o.id === elegido))
      planObjetivoSel.value = elegido;
    pintarSelectElegido(planObjetivoSel);
    const vacio = !lista.length;
    planSinObjetivos.textContent =
      planTipo === "proyecto"
        ? "No hay proyectos sin completar."
        : "Todavía no hay objetivos: créalos en Todos.";
    planSinObjetivos.hidden = !vacio;
    planSubmit.disabled = vacio;
  }

  function openPlanNew(desde, hasta) {
    planEditando = null;
    planTitle.textContent = "Añadir al calendario";
    planSubmit.textContent = "Añadir";
    pintarPlanTipo(); // se queda en el último tipo elegido
    pintarPlanRol(); // y en el último papel
    planFillObjetivos("");
    planDesde.value = desde;
    planHasta.value = hasta;
    planAbrir.hidden = true;
    planDelete.hidden = true;
    planOverlay.hidden = false;
  }

  function openPlanEdit(tipo, id, planId) {
    const o = planDueno(tipo, id);
    const p = o && planesDe(o).find((x) => x.id === planId);
    if (!p) return;
    planEditando = { tipo, id, planId };
    planTipo = tipo;
    planTitle.textContent = "En el calendario";
    planSubmit.textContent = "Guardar";
    pintarPlanTipo();
    planRolElegido = planRol(tipo, p);
    pintarPlanRol();
    planFillObjetivos(id);
    planAbrir.textContent =
      tipo === "proyecto" ? "📁 Abrir el proyecto" : "🎯 Abrir el objetivo";
    planDesde.value = p.desde <= p.hasta ? p.desde : p.hasta;
    planHasta.value = p.desde <= p.hasta ? p.hasta : p.desde;
    planAbrir.hidden = false;
    planDelete.hidden = false;
    planOverlay.hidden = false;
  }

  function closePlanModal() {
    if (planOverlay.hidden) return;
    planOverlay.hidden = true;
    planEditando = null;
  }

  // Quita un tramo de su objetivo (sin el campo si no le queda ninguno)
  function planQuitar(o, planId) {
    const resto = planesDe(o).filter((x) => x.id !== planId);
    if (resto.length) o.planes = resto;
    else delete o.planes;
  }

  // "Desde" después de "Hasta": este lo sigue (y al revés)
  planDesde.addEventListener("change", () => {
    if (planDesde.value && planHasta.value && planHasta.value < planDesde.value)
      planHasta.value = planDesde.value;
  });
  planHasta.addEventListener("change", () => {
    if (planDesde.value && planHasta.value && planHasta.value < planDesde.value)
      planDesde.value = planHasta.value;
  });

  planCancel.addEventListener("click", closePlanModal);
  planOverlay.addEventListener("click", (e) => {
    if (e.target === planOverlay) closePlanModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !planOverlay.hidden) closePlanModal();
  });

  planAbrir.addEventListener("click", () => {
    const ed = planEditando;
    closePlanModal();
    if (!ed || !planDueno(ed.tipo, ed.id)) return;
    if (ed.tipo === "proyecto") openProyectoTasks(ed.id);
    else openObjetivoPagina(ed.id);
  });

  planDelete.addEventListener("click", () => {
    const ed = planEditando;
    const o = ed && planDueno(ed.tipo, ed.id);
    if (!o || !confirm("¿Quitar «" + o.text + "» de estos días del calendario?"))
      return;
    closePlanModal();
    planQuitar(o, ed.planId);
    planGuardar(ed.tipo);
    renderPlanObjetivos();
  });

  planForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const o = planDueno(planTipo, planObjetivoSel.value);
    let desde = planDesde.value;
    let hasta = planHasta.value || desde;
    if (!o || !desde) return;
    if (hasta < desde) [desde, hasta] = [hasta, desde];
    const ed = planEditando;
    const antes = ed && planDueno(ed.tipo, ed.id);
    const p = antes && planesDe(antes).find((x) => x.id === ed.planId);
    const rol = planRolElegido;
    if (p && antes === o) {
      p.desde = desde;
      p.hasta = hasta;
      p.rol = rol;
    } else {
      // Nuevo, o pasa a otro objetivo o proyecto (con el mismo id)
      if (p) planQuitar(antes, p.id);
      o.planes = planesDe(o).concat([
        Object.assign(
          { id: p ? p.id : newId(), desde, hasta, rol },
          p && p.apagadas ? { apagadas: p.apagadas } : {},
          p && p.esperas ? { esperas: p.esperas } : {}
        ),
      ]);
    }
    const tipo = planTipo;
    closePlanModal();
    planGuardar(tipo);
    if (ed && p && ed.tipo !== tipo) planGuardar(ed.tipo);
    renderPlanObjetivos();
  });

  /* Modal: un bloque de la Semana (crear, editar, quitar) */
  const bloqueOverlay = document.getElementById("bloque-overlay");
  const bloqueForm = document.getElementById("bloque-form");
  const bloqueTitle = document.getElementById("bloque-title");
  const bloqueText = document.getElementById("bloque-text");
  const bloqueCat = document.getElementById("bloque-cat");
  const bloqueDiasEl = document.getElementById("bloque-dias");
  const bloqueDesde = document.getElementById("bloque-desde");
  const bloqueHasta = document.getElementById("bloque-hasta");
  const bloqueDelete = document.getElementById("bloque-delete");
  const bloqueCancel = document.getElementById("bloque-cancel");
  const bloqueSubmit = document.getElementById("bloque-submit");
  colorSelect(bloqueCat);

  var bloqueEditando = null; // id del bloque que se edita, o null
  var bloqueDias = []; // días marcados (1 = lunes … 7 = domingo; uno como poco)
  var PLAN_DIAS_LETRA = ["L", "M", "X", "J", "V", "S", "D"];

  // Horas cada 15 min: Desde, de 0:00 a 23:45; Hasta, de 0:15 a 24:00
  (function llenarHorasBloque() {
    for (let m = 0; m <= 24 * 60; m += PLAN_BLOQUE_PASO) {
      const op = () => {
        const o = document.createElement("option");
        o.value = String(m);
        o.textContent = planMinTexto(m);
        return o;
      };
      if (m < 24 * 60) bloqueDesde.appendChild(op());
      if (m > 0) bloqueHasta.appendChild(op());
    }
  })();
  bloqueDesde.addEventListener("change", () => {
    const a = Number(bloqueDesde.value);
    if (Number(bloqueHasta.value) <= a)
      bloqueHasta.value = String(Math.min(a + 60, 24 * 60));
  });
  bloqueHasta.addEventListener("change", () => {
    const b = Number(bloqueHasta.value);
    if (Number(bloqueDesde.value) >= b)
      bloqueDesde.value = String(Math.max(b - 60, 0));
  });

  function pintarBloqueDias() {
    bloqueDiasEl.innerHTML = "";
    PLAN_DIAS_LETRA.forEach((l, i) => {
      const d = i + 1;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "task-tab";
      btn.textContent = l;
      btn.title = PLAN_DIAS_SEMANA[i];
      const on = bloqueDias.includes(d);
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.addEventListener("click", () => {
        if (on) {
          if (bloqueDias.length > 1) bloqueDias = bloqueDias.filter((x) => x !== d);
        } else bloqueDias = bloqueDias.concat([d]).sort((x, y) => x - y);
        pintarBloqueDias();
      });
      bloqueDiasEl.appendChild(btn);
    });
  }

  function abrirBloqueModal() {
    bloqueOverlay.hidden = false;
    if (!bloqueEditando) setTimeout(() => bloqueText.focus(), 0);
  }

  function openBloqueNew(dia, desde, hasta) {
    bloqueEditando = null;
    bloqueTitle.textContent = "Nuevo bloque";
    bloqueSubmit.textContent = "Añadir";
    bloqueText.value = "";
    fillProyectoCatSelect(bloqueCat);
    bloqueCat.value = "";
    pintarSelectElegido(bloqueCat);
    bloqueDias = [dia];
    pintarBloqueDias();
    bloqueDesde.value = String(desde);
    bloqueHasta.value = String(hasta);
    bloqueDelete.hidden = true;
    abrirBloqueModal();
  }

  function openBloqueEdit(id) {
    const b = planBloques.find((x) => x.id === id);
    if (!b) return;
    bloqueEditando = id;
    bloqueTitle.textContent = "Bloque";
    bloqueSubmit.textContent = "Guardar";
    // Los bloques solo son libres. Uno de antes que apunta a un objetivo o
    // proyecto se abre con su nombre y su categoría, y al guardar pasa a
    // libre.
    const dueno =
      (b.tipo === "objetivo" || b.tipo === "proyecto") && planDueno(b.tipo, b.refId);
    bloqueText.value = dueno ? planNombre(b.tipo, dueno) : b.text || "";
    fillProyectoCatSelect(bloqueCat);
    const padre = proyectoCatPadreDe(dueno ? dueno.category : b.category);
    bloqueCat.value = padre ? padre.id : "";
    pintarSelectElegido(bloqueCat);
    bloqueDias = b.dias.slice();
    pintarBloqueDias();
    bloqueDesde.value = String(b.desde);
    bloqueHasta.value = String(b.hasta);
    bloqueDelete.hidden = false;
    abrirBloqueModal();
  }

  function closeBloqueModal() {
    if (bloqueOverlay.hidden) return;
    bloqueOverlay.hidden = true;
    bloqueEditando = null;
    if (planBloqueSel) {
      planBloqueSel = null;
      renderPlanObjetivos();
    }
  }

  bloqueCancel.addEventListener("click", closeBloqueModal);
  bloqueOverlay.addEventListener("click", (e) => {
    if (e.target === bloqueOverlay) closeBloqueModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !bloqueOverlay.hidden) closeBloqueModal();
  });

  bloqueDelete.addEventListener("click", () => {
    const id = bloqueEditando;
    const bl = planBloques.find((x) => x.id === id);
    const n = bl ? bl.dias.length : 1;
    const msg =
      n > 1
        ? "¿Quitar este bloque de la semana? Se quita de los " + n + " días."
        : "¿Quitar este bloque de la semana?";
    if (!id || !confirm(msg)) return;
    closeBloqueModal();
    planBloques = planBloques.filter((x) => x.id !== id);
    rememberDeleted(id);
    savePlanBloques();
    renderPlanObjetivos();
  });

  bloqueForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let desde = Number(bloqueDesde.value);
    let hasta = Number(bloqueHasta.value);
    if (hasta <= desde) return;
    const text = bloqueText.value.trim();
    if (!text) return;
    const datos = { desde, hasta, tipo: "libre", text };
    if (bloqueCat.value) datos.category = bloqueCat.value;
    if (bloqueEditando) {
      const i = planBloques.findIndex((x) => x.id === bloqueEditando);
      if (i === -1) return;
      planBloques[i] = {
        id: bloqueEditando,
        horario: planBloques[i].horario,
        dias: bloqueDias.slice(),
        ...datos,
      };
    } else {
      planBloques.push({
        id: newId(),
        horario: planHorarioActual().id,
        dias: bloqueDias.slice(),
        ...datos,
      });
    }
    planBloqueSel = null;
    closeBloqueModal();
    savePlanBloques();
    renderPlanObjetivos();
  });

  /* Modal: un horario de la Semana (crear, renombrar, eliminar) */
  const horarioOverlay = document.getElementById("horario-overlay");
  const horarioForm = document.getElementById("horario-form");
  const horarioTitle = document.getElementById("horario-title");
  const horarioNombre = document.getElementById("horario-nombre");
  const horarioDelete = document.getElementById("horario-delete");
  const horarioCancel = document.getElementById("horario-cancel");
  const horarioSubmit = document.getElementById("horario-submit");
  var horarioEditando = null; // id del que se edita; null, uno nuevo

  // `id` null: uno nuevo (con las horas de siempre)
  function openHorarioEdit(id) {
    const h = id && planHorarios.find((x) => x.id === id);
    horarioEditando = h ? h.id : null;
    horarioTitle.textContent = h ? "Horario" : "Nuevo horario";
    horarioSubmit.textContent = h ? "Guardar" : "Crear";
    horarioNombre.value = h ? h.name : "";
    // El último no se elimina: la Semana siempre tiene alguno
    horarioDelete.hidden = !h || planHorarios.length < 2;
    horarioOverlay.hidden = false;
    setTimeout(() => {
      horarioNombre.focus();
      horarioNombre.select();
    }, 0);
  }

  function closeHorarioModal() {
    if (horarioOverlay.hidden) return;
    horarioOverlay.hidden = true;
    horarioEditando = null;
  }

  horarioCancel.addEventListener("click", closeHorarioModal);
  horarioOverlay.addEventListener("click", (e) => {
    if (e.target === horarioOverlay) closeHorarioModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !horarioOverlay.hidden) closeHorarioModal();
  });

  horarioForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = horarioNombre.value.trim();
    if (!name) return;
    const h = horarioEditando && planHorarios.find((x) => x.id === horarioEditando);
    if (h) h.name = name;
    else {
      const nuevo = { id: newId(), name, ...PLAN_HORARIO_DEF };
      planHorarios.push(nuevo);
      planHorarioSel = nuevo.id; // se pasa a él
      if (db) idbSet(IDB_KEY_PLAN_HORARIO_SEL, nuevo.id).catch(() => {});
    }
    closeHorarioModal();
    savePlanHorarios();
    renderPlanObjetivos();
  });

  // Eliminar un horario se lleva sus bloques
  horarioDelete.addEventListener("click", () => {
    const h = planHorarios.find((x) => x.id === horarioEditando);
    if (!h || planHorarios.length < 2) return;
    const suyos = planBloques.filter((b) => b.horario === h.id);
    const aviso =
      suyos.length === 0
        ? ""
        : suyos.length === 1
          ? " Se borra también su bloque."
          : " Se borran también sus " + suyos.length + " bloques.";
    if (!confirm("¿Eliminar el horario «" + h.name + "»?" + aviso)) return;
    closeHorarioModal();
    planHorarios = planHorarios.filter((x) => x.id !== h.id);
    rememberDeleted(h.id);
    if (suyos.length) {
      planBloques = planBloques.filter((b) => b.horario !== h.id);
      rememberDeletedMany(suyos.map((b) => b.id));
      savePlanBloques();
    }
    savePlanHorarios();
    renderPlanObjetivos();
  });

  /* ---------- Modal de un objetivo (crear, editar y eliminar) ---------- */
  const objetivoOverlay = document.getElementById("objetivo-overlay");
  const objetivoForm = document.getElementById("objetivo-form");
  const objetivoTitle = document.getElementById("objetivo-title");
  const objetivoText = document.getElementById("objetivo-text");
  const objetivoEstadoSel = document.getElementById("objetivo-estado");
  const objetivoCat = document.getElementById("objetivo-cat");
  const objetivoSubcat = document.getElementById("objetivo-subcat");
  const objetivoSubcatWrap = document.getElementById("objetivo-subcat-wrap");
  // Con el círculo de color, como en los proyectos
  colorSelect(objetivoCat);
  colorSelect(objetivoSubcat);

  // Coloca Categoría y Subcategoría a partir de la hoja guardada (`category`,
  // como en un proyecto: la subcategoría si tiene, si no la categoría)
  function fillObjCatFields(hoja) {
    const cat = proyectoCatDe(hoja);
    const padre = cat ? (cat.parent ? cat.parent : cat.id) : "";
    fillProyectoCatSelect(objetivoCat);
    objetivoCat.value = padre;
    pintarSelectElegido(objetivoCat);
    fillSubcatSelect(
      objetivoSubcat,
      objetivoSubcatWrap,
      padre,
      cat && cat.parent ? cat.id : ""
    );
  }
  // Otra categoría: sus subcategorías son otras, así que se empieza sin una
  objetivoCat.addEventListener("change", () =>
    fillSubcatSelect(objetivoSubcat, objetivoSubcatWrap, objetivoCat.value, "")
  );
  function setObjetivoCategoria(o, hoja) {
    if (hoja && proyectoCatDe(hoja)) o.category = hoja;
    else delete o.category;
  }
  const objetivoDelete = document.getElementById("objetivo-delete");
  const objetivoCancel = document.getElementById("objetivo-cancel");
  const objetivoSubmit = document.getElementById("objetivo-submit");
  let objetivoEditId = null; // null = se está creando uno nuevo

  // Opciones del campo Estado, en el orden de OBJETIVO_ESTADOS
  function fillObjEstadoSelect(elegido) {
    objetivoEstadoSel.innerHTML = "";
    OBJETIVO_ESTADOS.forEach((x) => {
      const opt = document.createElement("option");
      opt.value = x.id;
      opt.textContent = x.name;
      objetivoEstadoSel.appendChild(opt);
    });
    objetivoEstadoSel.value = elegido || OBJETIVO_ESTADO_DEF;
  }

  // `estado` y `cat` (opcionales): los del bloque desde cuyo + se crea
  function openObjetivoNew(estado, cat) {
    objetivoEditId = null;
    objetivoTitle.textContent = "Nuevo objetivo";
    objetivoSubmit.textContent = "Crear";
    objetivoText.value = "";
    fillObjEstadoSelect(estado || OBJETIVO_ESTADO_DEF);
    fillObjCatFields(cat || "");
    objetivoDelete.hidden = true;
    objetivoOverlay.hidden = false;
    objetivoText.focus();
  }

  function openObjetivoEdit(id) {
    const o = objetivos.find((x) => x.id === id);
    if (!o) return;
    objetivoEditId = id;
    objetivoTitle.textContent = "Objetivo";
    objetivoSubmit.textContent = "Guardar";
    objetivoText.value = o.text;
    fillObjEstadoSelect(objetivoEstado(o));
    fillObjCatFields(o.category);
    objetivoDelete.hidden = false;
    objetivoOverlay.hidden = false;
    objetivoText.focus();
  }

  function closeObjetivoModal() {
    if (objetivoOverlay.hidden) return;
    objetivoOverlay.hidden = true;
    objetivoEditId = null;
  }

  objetivoCancel.addEventListener("click", closeObjetivoModal);
  objetivoOverlay.addEventListener("click", (e) => {
    if (e.target === objetivoOverlay) closeObjetivoModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !objetivoOverlay.hidden) closeObjetivoModal();
  });
  // Enter guarda; Mayús+Enter, salto de línea
  objetivoText.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      objetivoForm.requestSubmit();
    }
  });

  objetivoDelete.addEventListener("click", () => {
    const id = objetivoEditId;
    if (!id || !confirm("¿Eliminar este objetivo?")) return;
    closeObjetivoModal();
    quitarProPestanasDe(null, id); // y sus pestañas de dentro de la app
    objetivos = objetivos.filter((x) => x.id !== id);
    rememberDeleted(id);
    saveObjetivos();
    // Borrado desde su propia página: se vuelve a la lista
    if (objetivoOpenId === id) closeObjetivoPagina();
    else renderProyectos();
  });

  objetivoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = objetivoText.value.trim();
    if (!texto) {
      objetivoText.focus();
      return;
    }
    const estado = objetivoEstadoSel.value;
    const hoja = objetivoSubcat.value || objetivoCat.value;
    if (objetivoEditId) {
      const o = objetivos.find((x) => x.id === objetivoEditId);
      if (o) {
        // Cambiar de estado lo lleva al final de su nuevo bloque
        if (objetivoEstado(o) !== estado) {
          objetivos = objetivos.filter((x) => x !== o).concat([o]);
        }
        o.text = texto;
        setObjetivoEstado(o, estado);
        setObjetivoCategoria(o, hoja);
      }
    } else {
      const o = { id: newId(), text: texto };
      setObjetivoEstado(o, estado);
      setObjetivoCategoria(o, hoja);
      objetivos.push(o);
    }
    saveObjetivos();
    closeObjetivoModal();
    renderProyectos(); // también el título de su página, si está abierta
  });

  /* ---------- Página de un objetivo: su diagrama de proyectos ----------
     Tocar un objetivo abre su página: un lienzo como el diagrama de un
     proyecto, pero cada post-it es un proyecto que ya existe (se añaden con
     "+ Añadir proyecto"; aquí no se crean). Sin flechas. Lleva también
     comentarios y textos sueltos, los mismos del diagrama de un proyecto (ver
     "Lienzos"). En móvil, como aquel, es de solo lectura.

     Todo vive en el propio objetivo: `proyectos` ({id, x, y}: qué proyectos y
     dónde), `comentarios` y `textos`. */
  function getObjetivoOpen() {
    if (!objetivoOpenId) return null;
    const o = objetivos.find((x) => x.id === objetivoOpenId);
    if (!o && objetivos.length) objetivoOpenId = null;
    return o || null;
  }

  function objetivoProyectos(o) {
    const raw = o && o.proyectos;
    const arr = Array.isArray(raw)
      ? raw
      : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
    return arr.filter((e) => e && e.id);
  }

  // Sin guardar: quien llama decide cuándo (`saveObjetivos`)
  function setObjetivoProyectos(o, lista) {
    if (lista.length) o.proyectos = lista;
    else delete o.proyectos;
  }

  /* Proyectos asignados al objetivo desde los ajustes del proyecto que aún no
     están en su diagrama: esperan en "Pendientes" (botón de la página del
     objetivo) a que se añadan a mano. Solo los ids, en `pendientes`. */
  function objetivoPendientes(o) {
    const raw = o && o.pendientes;
    const arr = Array.isArray(raw)
      ? raw
      : raw && typeof raw === "object"
      ? Object.values(raw)
      : [];
    return arr.filter((id) => typeof id === "string" && id);
  }

  // Sin guardar, como `setObjetivoProyectos`
  function setObjetivoPendientes(o, ids) {
    if (ids.length) o.pendientes = ids;
    else delete o.pendientes;
  }

  // Los proyectos asignados al objetivo: los de su diagrama y los pendientes
  function objetivoProyectoIds(o) {
    const ids = objetivoProyectos(o).map((e) => e.id);
    objetivoPendientes(o).forEach((id) => {
      if (ids.indexOf(id) === -1) ids.push(id);
    });
    return ids;
  }

  function objetivoTieneProyecto(o, proyectoId) {
    return objetivoProyectoIds(o).indexOf(proyectoId) !== -1;
  }

  // Desde los ajustes del proyecto: a "Pendientes", no al diagrama
  function asignarProyectoAObjetivo(objetivoId, proyectoId) {
    const o = objetivos.find((n) => n.id === objetivoId);
    if (!o || objetivoTieneProyecto(o, proyectoId)) return;
    setObjetivoPendientes(o, objetivoPendientes(o).concat([proyectoId]));
    saveObjetivos();
  }

  // Lo quita del objetivo, esté en el diagrama o pendiente
  function desasignarProyectoDeObjetivo(objetivoId, proyectoId) {
    const o = objetivos.find((n) => n.id === objetivoId);
    if (!o) return;
    setObjetivoPendientes(
      o,
      objetivoPendientes(o).filter((id) => id !== proyectoId)
    );
    quitarProyectoDeObjetivo(objetivoId, proyectoId); // guarda
  }

  function openObjetivoPagina(id, pagina) {
    // Los objetivos viven en su sección del rail: desde cualquier otra (el
    // byline de un proyecto en Proyectos, por ejemplo) se pasa a ella
    // (ya con él, para que no pise la pestaña que se tuviera allí)
    if (!enSeccionObjetivos()) {
      objetivoPagina = objetivoPaginaInicial();
      activateView(SECTION_HOME.objetivos, HASH_OBJETIVO + id);
    }
    // Cada objetivo se abre por su primera pestaña, salvo que se pida otra
    // (volver de uno de sus proyectos vuelve a su diagrama)
    // Con pestañas (escritorio), en la suya o en una nueva
    if (
      abrirEnProPestana(null, id, (t) => {
        if (pagina) t.objPagina = pagina;
      })
    ) {
      if (pagina && objetivoPagina !== pagina) {
        objetivoPagina = pagina;
        renderProyectos();
      }
      window.scrollTo(0, 0);
      return;
    }
    if (pagina) objetivoPagina = pagina;
    else if (objetivoOpenId !== id) objetivoPagina = objetivoPaginaInicial();
    objetivoOpenId = id;
    proyectoOpenId = null;
    objetivoVuelta = null;
    proyectosSel = { eje: "objetivos", id: "objetivos" };
    comentariosAbiertos.clear(); // los comentarios empiezan plegados
    clearProyectoSel();
    clearObjetivoSel();
    // Queda en la URL, como un proyecto: al recargar se vuelve a él
    const target = hashProyectos() + "/" + HASH_OBJETIVO + id;
    if (location.hash !== target) location.hash = target;
    renderProyectos();
    window.scrollTo(0, 0);
  }

  function closeObjetivoPagina() {
    if (volverAProPestanaListas()) return; // con pestañas, a la de las listas
    objetivoOpenId = null;
    comentariosAbiertos.clear();
    clearObjetivoSel();
    volverHashProyectos();
    renderProyectos();
  }

  // El "‹" de un proyecto dice a dónde vuelve: a su objetivo si se abrió desde
  // el diagrama de uno (ver `closeProyectoTasks`)
  function volverDeProyectoTexto() {
    if (objetivoVuelta) return "‹ Objetivo";
    // En la sección Objetivos, el índice al que se vuelve es el de objetivos
    return enSeccionObjetivos() ? "‹ Objetivos" : "‹ Proyectos";
  }

  // Un post-it lleva el estado del proyecto con las pintas del de una tarea:
  // En curso como "En proceso", En espera, Completado. Empezado, en blanco con
  // ⏸️. Sin empezar, en blanco.
  const OBJ_POSTIT_ESTADO = {
    encurso: { clase: "estado-proceso", icono: "🔄" },
    curso: { clase: "", icono: "⏸️" },
    espera: { clase: "estado-espera", icono: "🕑" },
    completado: { clase: "is-done", icono: "✅" },
  };

  const objetivoBack = document.getElementById("objetivo-back");
  const objetivoPendientesBtn = document.getElementById(
    "objetivo-pendientes-btn"
  );
  const objetivoPendientesN = document.getElementById("objetivo-pendientes-n");
  const objetivoPendOverlay = document.getElementById("objetivo-pend-overlay");
  const objetivoPendList = document.getElementById("objetivo-pend-list");
  const objetivoPendTodos = document.getElementById("objetivo-pend-todos");
  const objetivoPendClose = document.getElementById("objetivo-pend-close");
  const objetivoProyectoAddBtn = document.getElementById(
    "objetivo-proyecto-add-btn"
  );
  const objetivoProyectoNewBtn = document.getElementById(
    "objetivo-proyecto-new-btn"
  );
  const objetivoCommentAddBtn = document.getElementById(
    "objetivo-comment-add-btn"
  );
  const objetivoTextoAddBtn = document.getElementById("objetivo-texto-add-btn");
  const objetivoSettingsBtn = document.getElementById("objetivo-settings-btn");

  // Pestaña "Notas" del objetivo: el mismo editor que el Plan de un proyecto,
  // guardado en el objetivo (`notas`)
  const objetivoNotasEl = document.getElementById("objetivo-notas");
  const editorNotasObjetivo = editorTextoLargo(
    document.getElementById("objetivo-notas-editor"),
    document.getElementById("objetivo-notas-toolbar"),
    () => objetivos,
    "notas",
    saveObjetivos
  );

  /* ---------- Pestaña "Tareas" del objetivo ----------
     Las tareas de todos sus proyectos asignados (los del diagrama y los
     pendientes), un bloque plegable por proyecto en el orden del objetivo.
     Arriba las pendientes de cada uno; las completadas, todas juntas al
     final, plegadas como en las listas. */
  const objetivoTareasEl = document.getElementById("objetivo-tareas");
  const objetivoTareasList = document.getElementById("objetivo-tareas-list");
  const objetivoTareasDone = document.getElementById(
    "objetivo-tareas-done-section"
  );
  const objetivoTareasDoneList = document.getElementById(
    "objetivo-tareas-done-list"
  );
  const objetivoTareasToggle = document.getElementById(
    "objetivo-tareas-toggle-done"
  );
  let objetivoTareasDoneVisible = false; // en memoria
  // "Agrupar por:" de la cabecera: "proyecto" o "tipo" (la lista de cada
  // una). Una sola elección para todos los objetivos, que se recuerda en
  // este dispositivo (`IDB_KEY_OBJ_TAREAS_AGRUPAR`).
  const objetivoTareasAgrupar = document.getElementById(
    "objetivo-tareas-agrupar"
  );
  const objetivoTareasAgruparSelect = document.getElementById(
    "objetivo-tareas-agrupar-select"
  );
  let objetivoTareasAgruparPor = "proyecto";
  // Bloques "Por tipo", en el orden de siempre de las listas; la procedencia
  // es la que pone `proyectoTasks` ("" = sin tipo, solo en su proyecto)
  const OBJ_TAREAS_TIPOS = [
    { id: "inbox", origin: ORIGEN.inbox, name: "Inbox" },
    { id: "tareas", origin: ORIGEN.tareas, name: "Tareas" },
    { id: "digital", origin: ORIGEN.digital, name: "Digital" },
    { id: "desarrollos", origin: ORIGEN.desarrollos, name: "Desarrollos" },
    { id: "compras", origin: ORIGEN.compras, name: "Compras" },
    { id: "recados", origin: ORIGEN.recados, name: "Recados" },
    { id: "confer", origin: ORIGEN.confer, name: "Con Fer" },
    { id: "sintipo", origin: "", name: "Sin tipo" },
  ];

  // [{proyecto, task, origin}] de los proyectos que aún existen, en su orden.
  // Sin las pendientes que todavía no toca hacer: las bloqueadas (otra
  // pendiente del diagrama les apunta), las que tienen el estado "En espera"
  // en su proyecto y las que esperan, a mano o por fecha (`isTaskWaiting`).
  // Con `enEspera`, al revés: solo las pendientes que esperan (las de la
  // pestaña "Tareas en espera").
  function objetivoTareaEnEspera(t) {
    return !t.done && (t.projectState === "espera" || isTaskWaiting(t));
  }

  function objetivoTareas(o, enEspera) {
    if (!o) return [];
    const out = [];
    objetivoProyectoIds(o).forEach((id) => {
      const p = proyectos.find((x) => x.id === id);
      if (!p) return;
      const bloqueadas = proyectoBlockedIds(p);
      proyectoTasks(id).forEach((e) => {
        const t = e.task;
        if (enEspera) {
          if (!objetivoTareaEnEspera(t)) return;
        } else if (
          !t.done &&
          (bloqueadas.has(t.id) || objetivoTareaEnEspera(t))
        )
          return;
        out.push({ proyecto: p, task: e.task, origin: e.origin });
      });
    });
    return out;
  }

  // Aquí no se destaca: sin estrella y todas en blanco
  const SIN_DESTACADO = { hideStar: true, sinDestacado: true };

  /* ---------- Filtro de la pestaña "Tareas" de un objetivo ----------
     Como el de las cinco listas: el embudo de la cabecera enseña u oculta
     una barra (`objFiltro.barra`) con un selector, **Proyecto**, cuyo
     desplegable ofrece solo "contiene" / "no contiene" (aquí todas las
     tareas tienen proyecto, así que "está vacío" no tiene sentido) y la
     lista de los proyectos del objetivo. Filtra solo las pendientes. En
     memoria, y se reinicia al cambiar de objetivo. */
  const objFiltroBtn = document.getElementById("objetivo-tareas-filtro-btn");
  const objFiltro = {
    objetivoId: null, // de qué objetivo es lo elegido
    modo: "incluye", // "incluye" | "excluye"
    elegidos: new Set(),
    // Segundo selector, Estado: el del proyecto de cada tarea (los bloques
    // de `proyectoEstadoBloque`, `OBJ_FILTRO_ESTADOS`)
    estadoModo: "incluye", // "incluye" | "excluye"
    estados: new Set(),
    barra: null,
    sel: null,
    selEstado: null,
  };
  // Las opciones del selector Estado, en el orden de las vistas "Por estado"
  // ("En espera" no es un estado, sino el interruptor del proyecto)
  const OBJ_FILTRO_ESTADOS = [
    { id: "encurso", name: proyectoEstadoNombre("encurso") },
    { id: "curso", name: proyectoEstadoNombre("curso") },
    { id: "sinempezar", name: proyectoEstadoNombre("sinempezar") },
    { id: "espera", name: "En espera" },
    { id: "completado", name: proyectoEstadoNombre("completado") },
  ];
  if (objFiltroBtn) {
    objFiltro.barra = document.createElement("div");
    objFiltro.barra.className = "filtro-barra";
    objFiltro.barra.hidden = true;
    objFiltro.sel = crearSelectorFiltro(
      "Proyecto",
      "Seleccionar uno o varios proyectos…",
      ["incluye", "excluye"]
    );
    objFiltro.selEstado = crearSelectorFiltro(
      "Estado del proyecto",
      "Seleccionar uno o varios estados…",
      ["incluye", "excluye"]
    );
    objFiltro.barra.append(objFiltro.sel.wrap, objFiltro.selEstado.wrap);
    objFiltroBtn.closest(".app-header").appendChild(objFiltro.barra);
  }

  function quitarObjFiltro() {
    objFiltro.modo = "incluye";
    objFiltro.elegidos.clear();
  }

  // La opción del selector Estado en la que cae un proyecto
  function objFiltroEstadoDe(p) {
    return proyectoEstadoBloque(p);
  }

  function quitarObjFiltroEstado() {
    objFiltro.estadoModo = "incluye";
    objFiltro.estados.clear();
  }

  // Lo que filtra de verdad el selector Estado ("" = nada)
  function objFiltroEstadoEfectivo() {
    return objFiltro.estados.size ? objFiltro.estadoModo : "";
  }

  // Lo de otro objetivo no vale para este; y los proyectos que ya no están
  // en él se caen. Devuelve lo que filtra de verdad ("" = nada).
  function objFiltroDe(o) {
    if (objFiltro.objetivoId !== o.id) {
      objFiltro.objetivoId = o.id;
      quitarObjFiltro();
      quitarObjFiltroEstado();
    }
    const ids = objetivoProyectoIds(o);
    objFiltro.elegidos.forEach((id) => {
      if (ids.indexOf(id) === -1) objFiltro.elegidos.delete(id);
    });
    return objFiltro.elegidos.size ? objFiltro.modo : "";
  }

  // El selector: los proyectos del objetivo con alguna pendiente (más los
  // marcados), en el orden del objetivo, con el color de su categoría y su
  // número
  function pintarObjFiltro(o, pendientes, efectivo, efectivoEstado) {
    objFiltroBtn.classList.toggle("is-filtrando", !!(efectivo || efectivoEstado));
    // Estado: siempre los cuatro, aunque no tengan pendientes, con su
    // número; la chip, neutra
    const cuentaE = new Map();
    pendientes.forEach((e) => {
      const id = objFiltroEstadoDe(e.proyecto);
      cuentaE.set(id, (cuentaE.get(id) || 0) + 1);
    });
    pintarSelectorFiltro(
      objFiltro.selEstado,
      objFiltro.estadoModo,
      objFiltro.estados,
      OBJ_FILTRO_ESTADOS.map((s) => ({
        id: s.id,
        name: s.name,
        n: cuentaE.get(s.id) || 0,
      })),
      !!efectivoEstado
    );
    const cuenta = new Map();
    pendientes.forEach((e) =>
      cuenta.set(e.proyecto.id, (cuenta.get(e.proyecto.id) || 0) + 1)
    );
    const items = objetivoProyectoIds(o)
      .filter((id) => cuenta.has(id) || objFiltro.elegidos.has(id))
      .map((id) => proyectos.find((p) => p.id === id))
      .filter(Boolean)
      .map((p) => ({
        id: p.id,
        name: p.text || "Sin nombre",
        color: proyectoCatColores(p.category),
        n: cuenta.get(p.id) || 0,
      }));
    pintarSelectorFiltro(objFiltro.sel, objFiltro.modo, objFiltro.elegidos, items, !!efectivo);
  }

  // Enseña u oculta la barra (ocultarla no quita el filtro)
  function mostrarObjFiltro(mostrar) {
    objFiltro.barra.hidden = !mostrar;
    objFiltroBtn.setAttribute("aria-expanded", mostrar ? "true" : "false");
    if (!mostrar) abrirSelectorFiltro(objFiltro.sel, false);
  }

  function repintarObjTareas() {
    const o = getObjetivoOpen();
    if (o) renderObjetivoTareasPagina(o, objetivoPagina === "espera");
  }

  if (objFiltroBtn) {
    objFiltroBtn.addEventListener("click", () =>
      mostrarObjFiltro(objFiltro.barra.hidden)
    );
    conectarSelectorFiltro(objFiltro.sel, {
      setModo: (m) => (objFiltro.modo = m),
      elegidos: objFiltro.elegidos,
      quitar: quitarObjFiltro,
      repintar: repintarObjTareas,
    });
    conectarSelectorFiltro(objFiltro.selEstado, {
      setModo: (m) => (objFiltro.estadoModo = m),
      elegidos: objFiltro.estados,
      quitar: quitarObjFiltroEstado,
      repintar: repintarObjTareas,
    });
  }

  // `enEspera`: la pestaña "Tareas en espera" (misma vista, otras tareas)
  function renderObjetivoTareasPagina(o, enEspera) {
    if (!objetivoTareasList) return;
    objetivoTareasList.innerHTML = "";
    objetivoTareasDoneList.innerHTML = "";
    const todas = objetivoTareas(o, enEspera);
    // Lo que se pliega en una pestaña no se pliega en la otra
    const prefijo = enEspera ? "objespera" : "objtareas";
    const done = todas.filter((e) => e.task.done);
    const pendientesTodas = todas.filter((e) => !e.task.done);
    // Filtro "Por proyecto" (solo en la pestaña Tareas; solo pendientes)
    const filtroModo = !enEspera && objFiltroBtn ? objFiltroDe(o) : "";
    // y "Por estado del proyecto"; los dos se suman
    const estadoModo = !enEspera && objFiltroBtn ? objFiltroEstadoEfectivo() : "";
    const pendientes = pendientesTodas.filter(
      (e) =>
        (!filtroModo ||
          objFiltro.elegidos.has(e.proyecto.id) === (filtroModo === "incluye")) &&
        (!estadoModo ||
          objFiltro.estados.has(objFiltroEstadoDe(e.proyecto)) ===
            (estadoModo === "incluye"))
    );
    if (!enEspera && objFiltroBtn)
      pintarObjFiltro(o, pendientesTodas, filtroModo, estadoModo);
    if (objetivoTareasAgruparSelect)
      objetivoTareasAgruparSelect.value = objetivoTareasAgruparPor;
    const porTipo = objetivoTareasAgruparPor === "tipo";
    // Los bloques con alguna pendiente: uno por proyecto, en el orden del
    // objetivo, o uno por tipo, en el de las listas
    const bloques = [];
    if (porTipo) {
      OBJ_TAREAS_TIPOS.forEach((t) => {
        const items = pendientes.filter((e) => e.origin === t.origin);
        if (items.length)
          bloques.push({ clave: prefijo + "-tipo:" + t.id, nombre: t.name, items });
      });
    } else {
      const porProyecto = new Map();
      pendientes.forEach((e) => {
        if (!porProyecto.has(e.proyecto.id)) {
          const b = {
            clave: prefijo + ":" + e.proyecto.id,
            nombre: e.proyecto.text,
            proyecto: e.proyecto,
            items: [],
          };
          porProyecto.set(e.proyecto.id, b);
          bloques.push(b);
        }
        porProyecto.get(e.proyecto.id).items.push(e);
      });
    }
    bloques.forEach(({ clave, nombre, proyecto, items }) => {
      const plegada = seccionesPlegadas.has(clave);
      const wrap = document.createElement("section");
      wrap.className = "proyecto-sec" + (plegada ? " is-plegada" : "");
      const head = document.createElement("div");
      head.className = "proyecto-sec-head is-cat is-plegable";
      head.setAttribute("role", "button");
      head.tabIndex = 0;
      head.setAttribute("aria-expanded", plegada ? "false" : "true");
      const flecha = document.createElement("span");
      flecha.className = "proyecto-sec-chevron";
      flecha.textContent = "▼";
      flecha.setAttribute("aria-hidden", "true");
      // El nombre, en una chip: la de un proyecto, del color de su
      // categoría; la de un tipo, neutra
      const title = document.createElement("h2");
      title.className = "proyecto-sec-title proyecto-sec-chip";
      title.textContent = nombre;
      const col = proyecto ? proyectoCatColores(proyecto.category) : null;
      if (col) {
        title.style.color = col.text;
        title.style.background = col.bg;
      } else title.classList.add("is-seccion");
      const n = document.createElement("span");
      n.className = "proyecto-sec-count";
      n.textContent = items.length;
      head.append(flecha, title, n);
      // Abrir el proyecto; su "‹ Objetivo" vuelve aquí
      if (proyecto) {
        const abrir = document.createElement("button");
        abrir.type = "button";
        abrir.className = "proyecto-sec-add";
        abrir.textContent = "↗";
        abrir.title = "Abrir el proyecto";
        abrir.setAttribute("aria-label", "Abrir el proyecto " + proyecto.text);
        abrir.addEventListener("click", (e) => {
          e.stopPropagation();
          openProyectoTasks(proyecto.id, o.id);
        });
        abrir.addEventListener("keydown", (e) => e.stopPropagation());
        head.appendChild(abrir);
      }
      const alternar = () => {
        if (seccionesPlegadas.has(clave)) seccionesPlegadas.delete(clave);
        else seccionesPlegadas.add(clave);
        if (db)
          idbSet(IDB_KEY_SECCIONES_PLEGADAS, [...seccionesPlegadas]).catch(
            () => {}
          );
        renderObjetivoTareasPagina(o, enEspera);
      };
      head.addEventListener("click", alternar);
      head.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          alternar();
        }
      });
      const ul = document.createElement("ul");
      ul.className = "task-list";
      // Lo que ya dice el bloque no se repite en la fila: el proyecto, o la
      // procedencia. En espera, con su motivo, como en la pestaña "En espera".
      const opts = enEspera
        ? { ...SIN_DESTACADO, showMotivo: true }
        : SIN_DESTACADO;
      items.forEach((e) =>
        ul.appendChild(
          porTipo
            ? createTaskItem(e.task, "", opts)
            : createTaskItem(e.task, e.origin, { ...opts, hideProject: true })
        )
      );
      wrap.append(head, ul);
      objetivoTareasList.appendChild(wrap);
    });
    if (!bloques.length) {
      const vacio = document.createElement("p");
      vacio.className = "proyecto-sec-empty";
      vacio.textContent = !objetivoProyectoIds(o).length
        ? "Este objetivo aún no tiene proyectos."
        : estadoModo && pendientesTodas.length
        ? "No hay tareas con estos filtros."
        : filtroModo === "incluye" && pendientesTodas.length
        ? "No hay tareas de estos proyectos."
        : filtroModo === "excluye" && pendientesTodas.length
        ? "No hay tareas fuera de estos proyectos."
        : enEspera
        ? "No hay tareas en espera en este objetivo."
        : done.length
        ? "¡Todo completado! 🎉"
        : "Los proyectos de este objetivo aún no tienen tareas.";
      objetivoTareasList.appendChild(vacio);
    }
    // Completadas: mezcladas de varios proyectos, así que llevan el suyo
    if (!done.length) objetivoTareasDoneVisible = false;
    objetivoTareasDone.hidden = !done.length;
    objetivoTareasDoneList.hidden = !objetivoTareasDoneVisible;
    objetivoTareasToggle.textContent =
      (objetivoTareasDoneVisible ? "Ocultar completadas" : "Mostrar completadas") +
      " (" + done.length + ")";
    done.forEach((e) =>
      objetivoTareasDoneList.appendChild(
        createTaskItem(e.task, e.origin, SIN_DESTACADO)
      )
    );
  }

  if (objetivoTareasAgruparSelect)
    objetivoTareasAgruparSelect.addEventListener("change", () => {
      objetivoTareasAgruparPor = objetivoTareasAgruparSelect.value;
      if (db)
        idbSet(IDB_KEY_OBJ_TAREAS_AGRUPAR, objetivoTareasAgruparPor).catch(
          () => {}
        );
      const o = getObjetivoOpen();
      if (o) renderObjetivoTareasPagina(o, objetivoPagina === "espera");
    });

  if (objetivoTareasToggle)
    objetivoTareasToggle.addEventListener("click", () => {
      objetivoTareasDoneVisible = !objetivoTareasDoneVisible;
      const o = getObjetivoOpen();
      if (o) renderObjetivoTareasPagina(o, objetivoPagina === "espera");
    });

  function renderObjetivoPagina() {
    const o = getObjetivoOpen();
    if (!o || !objetivoCanvas) return;
    // Su "Lista de proyectos" la pinta el índice (`renderProyectosIndex`)
    if (objetivoPagina === "lista") return;
    objetivoDetailTitle.textContent = objetivoNombre(o);
    // En "Notas", su editor en lugar del diagrama, y sin los botones de este.
    // En "Tareas", la lista de las tareas de sus proyectos, tampoco con ellos.
    const enNotas = objetivoPagina === "notas";
    // "Tareas en espera" es la misma vista que "Tareas", con otras tareas
    const enEsperaPag = objetivoPagina === "espera";
    const enTareas = objetivoPagina === "tareas" || enEsperaPag;
    const sinLienzo = enNotas || enTareas;
    if (objetivoNotasEl) objetivoNotasEl.hidden = !enNotas;
    if (objetivoTareasEl) objetivoTareasEl.hidden = !enTareas;
    if (objetivoTareasAgrupar) objetivoTareasAgrupar.hidden = !enTareas;
    // El embudo, solo en "Tareas" (no en "En espera")
    // y su barra, que se queda como estaba al volver a Tareas
    if (objFiltroBtn) {
      objFiltroBtn.hidden = objetivoPagina !== "tareas";
      if (objFiltroBtn.hidden) abrirSelectorFiltro(objFiltro.sel, false);
      objFiltro.barra.hidden =
        objFiltroBtn.hidden || objFiltroBtn.getAttribute("aria-expanded") !== "true";
    }
    objetivoCanvas.hidden = sinLienzo;
    objetivoMarco.hidden = sinLienzo;
    objetivoZoomEl.hidden = sinLienzo;
    pintarObjetivoSelStats(); // fuera del diagrama, sin barra
    // El nombre de la pestaña en la cabecera (solo escritorio, lo decide el
    // CSS); en Notas, ninguno
    objetivoPaginaTitle.hidden = enNotas;
    objetivoPaginaTitle.textContent = enEsperaPag
      ? "En espera"
      : enTareas
      ? "Tareas"
      : "Diagrama";
    const soloLectura = grafoSoloLectura();
    objetivoProyectoAddBtn.hidden = soloLectura || sinLienzo;
    objetivoProyectoNewBtn.hidden = soloLectura || sinLienzo;
    // "Pendientes", solo si queda alguno por añadir
    const nPend = objetivoPendientesVivos(o).length;
    objetivoPendientesBtn.hidden = soloLectura || sinLienzo || !nPend;
    objetivoPendientesN.textContent = nPend ? "(" + nPend + ")" : "";
    if (!objetivoPendOverlay.hidden) renderObjetivoPend();
    objetivoCommentAddBtn.hidden = soloLectura || sinLienzo;
    objetivoTextoAddBtn.hidden = soloLectura || sinLienzo;
    if (enNotas) {
      editorNotasObjetivo.render(o);
      return;
    }
    if (enTareas) {
      renderObjetivoTareasPagina(o, enEsperaPag);
      return;
    }
    ponerZoomLienzo(zoomObjetivo()); // cada objetivo, con el suyo
    const devolverScroll = conservarScrollLienzo(objetivoCanvas, o.id);
    objetivoCanvas.innerHTML = "";
    objetivoCanvas.classList.toggle("is-readonly", soloLectura);

    let maxY = 0;
    let hay = false;
    objetivoProyectos(o).forEach((e) => {
      const p = proyectos.find((x) => x.id === e.id);
      if (!p) return; // borrado (o aún sin cargar)
      hay = true;
      objetivoCanvas.appendChild(objetivoPostitEl(o, p, e));
      maxY = Math.max(maxY, (e.y || 0) + POSTIT_SIZE);
    });
    maxY = Math.max(maxY, pintarNotasLienzo(lienzoDeObjetivo(o)));

    // La selección sobrevive al repintado, menos lo que ya no está
    const vivos = new Set(
      [...objetivoCanvas.querySelectorAll(SEL_MARCABLES)].map(
        (n) => n.dataset.id
      )
    );
    objetivoSel.forEach((id) => {
      if (!vivos.has(id)) objetivoSel.delete(id);
    });
    updateObjetivoSel();

    // Vacío: una pista de por dónde empezar (no tapa el doble clic del fondo)
    if (!hay && !soloLectura) {
      const pista = document.createElement("p");
      pista.className = "objetivo-canvas-vacio";
      pista.textContent =
        "Añade los proyectos que forman este objetivo con «+ Añadir proyecto».";
      objetivoCanvas.appendChild(pista);
    }
    fitObjetivoCanvas(maxY);
    devolverScroll();
    pintarZoomObjetivo();
  }

  /* ---------- Zoom del diagrama de un objetivo ----------
     Solo aleja: del 100 % (el tamaño de siempre, que es el máximo) hasta lo
     justo para ver todo el diagrama sin scroll ("Ver todo", `zoomVerTodo`).
     El lienzo se escala con `transform` dentro de su marco
     (`objetivo-marco`), que toma el alto que ocupa ya escalado; las
     posiciones guardadas no cambian, y lo que se lee del puntero se pasa a
     las del lienzo con `zoomDe` (`puntoEnLienzo`, `moverGrupo`). Cada
     objetivo recuerda el suyo, solo en memoria. Se usa con los botones de la
     cabecera o pellizcando el trackpad (Ctrl + rueda). */
  function zoomObjetivo() {
    const o = getObjetivoOpen();
    return (o && objetivoZooms.get(o.id)) || 1;
  }

  function ponerZoomLienzo(z) {
    objetivoCanvas.dataset.zoom = String(z);
    objetivoCanvas.style.setProperty("--zoom", String(z));
    objetivoCanvas.style.transform = z < 1 ? "scale(" + z + ")" : "";
    // Más ancho por dentro, para que escalado siga ocupando todo el marco
    objetivoCanvas.style.width = z < 1 ? 100 / z + "%" : "";
  }

  // Lo justo para que quepa todo lo que hay en el lienzo: a lo ancho del
  // marco y a lo alto de lo que queda de pantalla. Nunca más del 100 %.
  function zoomVerTodo() {
    let ancho = 0;
    let alto = 0;
    [...objetivoCanvas.children].forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      if (n.matches(".lienzo-tope, .proyecto-marquee, .objetivo-canvas-vacio"))
        return;
      ancho = Math.max(ancho, n.offsetLeft + n.offsetWidth);
      alto = Math.max(alto, n.offsetTop + n.offsetHeight);
    });
    if (!ancho || !alto) return 1;
    // De margen, el relleno y el borde del lienzo (que con zoom se agranda
    // por dentro: siempre 1px en pantalla) y el aire que deja debajo
    const z = Math.min(
      1,
      (objetivoMarco.clientWidth - 2) / (ancho + 12),
      (altoDisponibleLienzo(objetivoMarco) - 2) / (alto + POSTIT_GAP + 8)
    );
    return Math.max(ZOOM_MIN, Math.floor(z * 1000) / 1000);
  }

  // `ancla`: el punto de la pantalla que no se mueve (el del puntero al
  // pellizcar). Sin ella, el lienzo se escala desde su esquina.
  function aplicarZoomObjetivo(z, ancla) {
    const o = getObjetivoOpen();
    if (!o || objetivoCanvas.hidden) return;
    z = Math.min(1, Math.max(ZOOM_MIN, z));
    const antes = ancla ? puntoEnLienzo(objetivoCanvas, ancla) : null;
    if (z >= 1) objetivoZooms.delete(o.id);
    else objetivoZooms.set(o.id, z);
    ponerZoomLienzo(z);
    // Con otro zoom, el lienzo se vuelve a medir desde cero: fuera el tope y
    // el alto que lo sostenían (`conservarScrollLienzo`), que con lo ya
    // movido hacia dentro pedirían scroll
    objetivoCanvas.querySelectorAll(".lienzo-tope").forEach((n) => n.remove());
    delete objetivoCanvas.dataset.altoDe;
    fitObjetivoCanvas(lienzoExtremo(objetivoCanvas).alto);
    if (antes) {
      const r = objetivoCanvas.getBoundingClientRect();
      objetivoCanvas.scrollLeft =
        antes.x + objetivoCanvas.clientLeft - (ancla.clientX - r.left) / z;
      const y =
        r.top +
        (antes.y + objetivoCanvas.clientTop - objetivoCanvas.scrollTop) * z;
      window.scrollBy(0, y - ancla.clientY);
    }
    pintarZoomObjetivo();
  }

  function pintarZoomObjetivo() {
    const z = zoomObjetivo();
    const todo = zoomVerTodo();
    objetivoZoomNivel.textContent = Math.round(z * 100) + " %";
    objetivoZoomNivel.disabled = z >= 1;
    objetivoZoomIn.disabled = z >= 1;
    // Más allá de "Ver todo" no hace falta alejarse
    objetivoZoomOut.disabled = z <= todo + 0.001;
    objetivoZoomTodo.disabled = Math.abs(z - todo) < 0.005;
  }

  objetivoZoomOut.addEventListener("click", () => {
    const todo = zoomVerTodo();
    let z = zoomObjetivo() / ZOOM_PASO;
    if (z < todo * 1.05) z = todo; // sin quedarse a un pelo de "Ver todo"
    aplicarZoomObjetivo(z);
  });

  objetivoZoomIn.addEventListener("click", () => {
    let z = zoomObjetivo() * ZOOM_PASO;
    if (z > 0.95) z = 1;
    aplicarZoomObjetivo(z);
  });

  objetivoZoomNivel.addEventListener("click", () => aplicarZoomObjetivo(1));

  objetivoZoomTodo.addEventListener("click", () => {
    aplicarZoomObjetivo(zoomVerTodo());
    // "Ver todo" cuenta con la página arriba y el lienzo en su esquina
    objetivoCanvas.scrollLeft = 0;
    window.scrollTo(0, 0);
  });

  // Pellizco del trackpad (llega como Ctrl + rueda) o Ctrl/Cmd + rueda. Sin
  // eso, la rueda hace el scroll de siempre. No aleja más allá de "Ver todo"
  // (salvo que ya se estuviera más lejos) ni acerca más del 100 %.
  objetivoMarco.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const z = zoomObjetivo();
      const suelo = Math.min(z, zoomVerTodo());
      aplicarZoomObjetivo(Math.max(suelo, z * Math.exp(-e.deltaY * 0.01)), e);
    },
    { passive: false }
  );

  // Safari pellizca con sus propios eventos (`gesture*`), también en el móvil
  let zoomAlEmpezarGesto = 1;
  let sueloGesto = ZOOM_MIN;
  objetivoMarco.addEventListener("gesturestart", (e) => {
    e.preventDefault();
    zoomAlEmpezarGesto = zoomObjetivo();
    sueloGesto = Math.min(zoomAlEmpezarGesto, zoomVerTodo());
  });
  objetivoMarco.addEventListener("gesturechange", (e) => {
    e.preventDefault();
    aplicarZoomObjetivo(Math.max(sueloGesto, zoomAlEmpezarGesto * e.scale), e);
  });
  objetivoMarco.addEventListener("gestureend", (e) => e.preventDefault());

  function objetivoPostitEl(o, p, e) {
    const estado = OBJ_POSTIT_ESTADO[proyectoEstadoBloque(p)];
    const nota = document.createElement("div");
    nota.className = "postit" + (estado && estado.clase ? " " + estado.clase : "");
    nota.dataset.id = p.id;
    nota.style.left = (e.x || 0) + "px";
    nota.style.top = (e.y || 0) + "px";
    nota.title = p.text;

    const texto = document.createElement("span");
    texto.className = "postit-text";
    texto.textContent = p.text;
    // Arriba, encima del nombre: su categoría (o subcategoría), en su color
    const cat = document.createElement("span");
    cat.className = "postit-origin postit-cat-arriba";
    const catObj = proyectoCatDe(p.category);
    const colores = proyectoCatColores(p.category);
    cat.textContent = catObj ? catObj.name : "";
    if (colores) cat.style.color = colores.text;
    // Pie: las chips de sus tareas a la izquierda y el icono del estado a la
    // derecha
    const pie = document.createElement("div");
    pie.className = "postit-foot";
    // Dos chips (solo si el proyecto tiene tareas): "✅ N", las pendientes que
    // ya están en una lista con tipo (no las sin tipo ni las del Inbox), y
    // "hechas/total", el progreso del índice
    // Un proyecto completado no las lleva: solo categoría, nombre y estado
    const prog = proyectoProgreso(p.id);
    if (prog.total && proyectoEstado(p) !== "completado") {
      // Sin las bloqueadas por otra tarea en el diagrama del proyecto
      const bloqueadas = proyectoBlockedIds(p);
      const enListas = [tasks, digital, desarrollos, compras, recados, conFer].reduce(
        (n, arr) =>
          n +
          arr.filter(
            (t) =>
              t.projectId === p.id &&
              !t.done &&
              t.projectState !== "descartada" &&
              !bloqueadas.has(t.id)
          ).length,
        0
      );
      const chips = document.createElement("div");
      chips.className = "postit-chips";
      const chip = (txt, title) => {
        const c = document.createElement("span");
        c.className = "postit-chip";
        c.textContent = txt;
        c.title = title;
        chips.appendChild(c);
      };
      // A 0 no sale
      if (enListas) chip("✅ " + enListas, "Pendientes en una lista con tipo");
      chip(prog.done + "/" + prog.total, "Tareas completadas");
      pie.appendChild(chips);
    }
    if (estado) {
      const nombre =
        bloque === "espera" ? "En espera" : proyectoEstadoNombre(bloque);
      const icono = document.createElement("span");
      icono.className = "postit-check";
      icono.textContent = estado.icono;
      icono.title = nombre;
      icono.setAttribute("aria-label", nombre);
      pie.appendChild(icono);
    }
    if (catObj) nota.appendChild(cat);
    nota.append(texto, pie);

    // Arriba a la derecha: los ajustes del proyecto, sin salir del diagrama.
    // No en solo lectura.
    if (!grafoSoloLectura()) {
      const ajustes = document.createElement("button");
      ajustes.type = "button";
      ajustes.className = "postit-link postit-ajustes";
      ajustes.textContent = "⚙️";
      ajustes.title = "Ajustes del proyecto";
      ajustes.setAttribute("aria-label", "Ajustes del proyecto");
      ajustes.addEventListener("pointerdown", (ev) => ev.stopPropagation());
      ajustes.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openProyectoDetail(p.id);
      });
      nota.append(ajustes);
    }

    enableObjetivoPostitDrag(nota, o.id, p.id);
    return nota;
  }

  // Desde el diagrama de un objetivo: entra en el proyecto, y su "‹" vuelve
  // a este objetivo
  function abrirProyectoDeObjetivo(proyectoId) {
    openProyectoTasks(proyectoId, objetivoOpenId);
  }

  /* ---------- Selección múltiple en el diagrama de un objetivo ----------
     Como la del diagrama de un proyecto: Ctrl/Cmd (o Mayús) + clic va
     marcando post-it, o se encierra un grupo con un rectángulo sobre el fondo
     del lienzo (`enableProyectoMarquee`). Arrastrar cualquiera de los
     marcados mueve todos. Entran los post-it, los textos y los comentarios.
     En móvil no aplica: el diagrama es de solo lectura. */
  let objetivoSel = new Set(); // ids de lo marcado

  function updateObjetivoSel() {
    objetivoCanvas.querySelectorAll(SEL_MARCABLES).forEach((n) => {
      n.classList.toggle("is-selected", objetivoSel.has(n.dataset.id));
    });
    pintarObjetivoSelStats();
  }

  // Con más de un proyecto marcado, una barra abajo de la pantalla con
  // cuántos hay de cada estado, con las pintas del post-it: Completado,
  // En curso (🔄), Empezado (⏸️) y Sin
  // empezar. Los textos y comentarios marcados no cuentan, y los apartados
  // "En espera" tampoco entran en ninguno de los cuatro.
  // (Todo dentro de la función: se la puede llamar al pintar antes de que
  // este bloque se haya ejecutado)
  function pintarObjetivoSelStats() {
    const objetivoSelStats = document.getElementById("objetivo-sel-stats");
    if (!objetivoSelStats) return;
    const OBJ_SEL_STATS = [
      { id: "completado", icono: "✅", uno: "completado", varios: "completados" },
      { id: "encurso", icono: "🔄", uno: "en curso", varios: "en curso" },
      { id: "curso", icono: "⏸️", uno: "empezado", varios: "empezados" },
      { id: "sinempezar", icono: "", uno: "sin empezar", varios: "sin empezar" },
    ];
    const sel = objetivoMarco.hidden
      ? []
      : proyectos.filter((p) => objetivoSel.has(p.id));
    objetivoSelStats.hidden = sel.length < 2;
    if (objetivoSelStats.hidden) return;
    const n = {};
    sel.forEach((p) => {
      const k = proyectoEstadoBloque(p);
      n[k] = (n[k] || 0) + 1;
    });
    objetivoSelStats.innerHTML = "";
    const total = document.createElement("span");
    total.className = "obj-sel-stats-total";
    total.textContent = sel.length + " proyectos";
    objetivoSelStats.appendChild(total);
    OBJ_SEL_STATS.forEach((s) => {
      const c = n[s.id] || 0;
      const item = document.createElement("span");
      item.className = "obj-sel-stats-item" + (c ? "" : " is-cero");
      item.textContent =
        (s.icono ? s.icono + " " : "") + c + " " + (c === 1 ? s.uno : s.varios);
      objetivoSelStats.appendChild(item);
    });
    const main = document.querySelector(".app-main");
    if (main) {
      const r = main.getBoundingClientRect();
      objetivoSelStats.style.left = r.left + r.width / 2 + "px";
    }
  }
  window.addEventListener("resize", pintarObjetivoSelStats);

  function clearObjetivoSel() {
    if (!objetivoSel.size) return;
    objetivoSel.clear();
    updateObjetivoSel();
  }

  function toggleObjetivoSel(id) {
    if (objetivoSel.has(id)) objetivoSel.delete(id);
    else objetivoSel.add(id);
    updateObjetivoSel();
  }

  const selObjetivo = {
    get: () => objetivoSel,
    set: (s) => {
      objetivoSel = s;
    },
    clear: clearObjetivoSel,
    update: updateObjetivoSel,
    toggle: toggleObjetivoSel,
    movido: false,
  };
  enableProyectoMarquee(objetivoCanvas, selObjetivo);

  // Escape, o tocar el fondo del lienzo, deshace la selección
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") clearObjetivoSel();
  });
  objetivoCanvas.addEventListener("click", (e) => {
    // Si el gesto fue dibujar un rectángulo de selección, este clic no cuenta
    if (selObjetivo.movido) {
      selObjetivo.movido = false;
      return;
    }
    if (e.target === objetivoCanvas) clearObjetivoSel();
  });

  // Mismo gesto que un post-it de tarea: se arrastra por el lienzo (con los
  // demás marcados, si es uno de ellos) y, si no se ha movido, el toque abre
  // el proyecto.
  function enableObjetivoPostitDrag(nota, objetivoId, proyectoId) {
    if (grafoSoloLectura()) {
      nota.addEventListener("click", () => abrirProyectoDeObjetivo(proyectoId));
      return;
    }
    let dragging = false;
    let moved = false;
    let offX = 0;
    let offY = 0;
    let startX = 0;
    let startY = 0;
    // Cuando se arrastra una selección: posición de salida de cada cosa marcada
    let grupo = null;

    nota.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      // Con Ctrl/Cmd/Mayús el clic solo marca o desmarca: ni mueve ni abre
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();
        toggleObjetivoSel(proyectoId);
        return;
      }
      // Con varios marcados se mueven todos (textos y comentarios incluidos).
      // Agarrar algo que no está marcado deshace la selección anterior.
      grupo = empezarGrupo(objetivoCanvas, selObjetivo, proyectoId);
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const ag = agarreEn(objetivoCanvas, nota, e);
      offX = ag.x;
      offY = ag.y;
      nota.classList.add("is-dragging");
      try {
        nota.setPointerCapture(e.pointerId);
      } catch (err) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
      e.preventDefault();
    });

    nota.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      // Un temblor al tocar no es un arrastre: sigue siendo un clic
      if (
        !moved &&
        Math.abs(e.clientX - startX) < 3 &&
        Math.abs(e.clientY - startY) < 3
      )
        return;
      moved = true;
      if (grupo) {
        moverGrupo(grupo, e.clientX - startX, e.clientY - startY);
        return;
      }
      const p = puntoEnLienzo(objetivoCanvas, e);
      nota.style.left = Math.max(0, p.x - offX) + "px";
      nota.style.top = Math.max(0, p.y - offY) + "px";
    });

    function soltar() {
      if (!dragging) return;
      dragging = false;
      nota.classList.remove("is-dragging");
      const g = grupo;
      grupo = null;
      if (!moved) {
        clearObjetivoSel();
        abrirProyectoDeObjetivo(proyectoId);
        return;
      }
      const o = objetivos.find((n) => n.id === objetivoId);
      if (!o) return;
      // Se apuntan todas las posiciones (la suya o las del grupo) y se guarda
      // una vez; el lienzo sigue dando de sí hacia abajo
      const lz = lienzoDeObjetivo(o);
      soltarGrupo(lz, g || [{ nota: nota }], lz.apuntarPostit);
    }

    nota.addEventListener("pointerup", soltar);
    nota.addEventListener("pointercancel", soltar);
  }

  function quitarProyectoDeObjetivo(objetivoId, proyectoId) {
    const o = objetivos.find((n) => n.id === objetivoId);
    if (!o) return;
    setObjetivoProyectos(
      o,
      objetivoProyectos(o).filter((e) => e.id !== proyectoId)
    );
    saveObjetivos();
    renderObjetivoPagina();
  }

  // Primer hueco de la rejilla del lienzo (de izquierda a derecha y de arriba
  // abajo) que no pisa ningún post-it del objetivo: ahí cae el que se añade
  function huecoLibreObjetivo(o) {
    const paso = POSTIT_SIZE + POSTIT_GAP;
    const ancho = objetivoCanvas.clientWidth || POSTIT_SIZE;
    const columnas = Math.max(1, Math.floor((ancho + POSTIT_GAP) / paso));
    const ocupados = objetivoProyectos(o).filter((e) =>
      proyectos.some((p) => p.id === e.id)
    );
    for (let i = 0; ; i++) {
      const x = (i % columnas) * paso;
      const y = Math.floor(i / columnas) * paso;
      const pisa = ocupados.some(
        (e) =>
          Math.abs((e.x || 0) - x) < POSTIT_SIZE &&
          Math.abs((e.y || 0) - y) < POSTIT_SIZE
      );
      if (!pisa) return { x: x, y: y };
    }
  }

  // Al diagrama: en `sitio` ({ x, y }) o, sin él, en el primer hueco libre. Si
  // estaba en "Pendientes", sale de ahí.
  function addProyectoAObjetivo(objetivoId, proyectoId, sitio) {
    const o = objetivos.find((n) => n.id === objetivoId);
    if (!o) return;
    const pend = objetivoPendientes(o);
    if (pend.indexOf(proyectoId) !== -1)
      setObjetivoPendientes(o, pend.filter((id) => id !== proyectoId));
    const lista = objetivoProyectos(o);
    if (!lista.some((e) => e.id === proyectoId)) {
      const hueco = sitio || huecoLibreObjetivo(o);
      setObjetivoProyectos(
        o,
        lista.concat([{ id: proyectoId, x: hueco.x, y: hueco.y }])
      );
    }
    saveObjetivos();
    renderObjetivoPagina();
  }

  /* ---------- Modal "Añadir proyecto" (al diagrama de un objetivo) ----------
     Lista los proyectos que aún no están en el objetivo, con un buscador.
     Tocar uno cierra el modal y lo deja en el cursor, para colocarlo. */
  const objetivoPickOverlay = document.getElementById("objetivo-pick-overlay");
  const objetivoPickSearch = document.getElementById("objetivo-pick-search");
  const objetivoPickList = document.getElementById("objetivo-pick-list");
  const objetivoPickEmpty = document.getElementById("objetivo-pick-empty");
  const objetivoPickClose = document.getElementById("objetivo-pick-close");

  // Sin mayúsculas ni tildes, para buscar
  function textoBuscable(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
  }

  /* ---------- Búsqueda (sección 🔍 del rail) ----------
     Busca en los títulos de los objetivos, los proyectos y las tareas de
     todas las listas (también el Inbox, las sin tipo y las repeticiones de
     las rutinas), sin lo completado, sin mayúsculas ni tildes (`textoBuscable`). Con varias
     palabras, tienen que estar todas, en cualquier orden. Los resultados van
     en tres bloques, con las filas de siempre (`objetivoItemEl`, la de un
     proyecto y `createTaskItem`), así que se abren, se completan y se
     destacan igual que en su sitio. Lo buscado vive en memoria. */
  const busquedaInput = document.getElementById("busqueda-input");
  const busquedaResultados = document.getElementById("busqueda-resultados");
  const busquedaEmpty = document.getElementById("busqueda-empty");
  const busquedaSummary = document.getElementById("busqueda-summary");
  let busquedaTexto = "";
  // Bloques con más de BUSQUEDA_MAX resultados enseñan solo esos, con un
  // botón para ver el resto; `busquedaVerTodos` apunta los ya abiertos (se
  // vacía al cambiar lo buscado)
  const BUSQUEDA_MAX = 30;
  const busquedaVerTodos = new Set();

  function busquedaPalabras() {
    return textoBuscable(busquedaTexto).split(/\s+/).filter(Boolean);
  }
  function busquedaCoincide(texto, palabras) {
    const t = textoBuscable(texto);
    return palabras.every((p) => t.indexOf(p) !== -1);
  }

  // Todas las tareas, con su procedencia para el byline
  function busquedaTareas() {
    const out = [];
    const add = (lista, origen) =>
      lista.forEach((t) =>
        out.push({ t, origen: typeof origen === "function" ? origen(t) : origen })
      );
    add(inbox, ORIGEN.inbox);
    add(tasks, (t) => (t.sourcePlannedId ? ORIGEN.rutinas : ORIGEN.tareas));
    add(digital, ORIGEN.digital);
    add(desarrollos, ORIGEN.desarrollos);
    add(compras, ORIGEN.compras);
    add(recados, ORIGEN.recados);
    add(conFer, ORIGEN.confer);
    add(sinTipo, "Sin tipo");
    return out;
  }

  // La fila de un proyecto en la búsqueda: nombre y, debajo, su categoría
  // (u hoja) en su color, su tipo y su estado; el ⚙️ abre sus ajustes
  function busquedaProyectoEl(p) {
    const li = document.createElement("li");
    li.className = "proyecto-item";
    li.dataset.id = p.id;
    const main = document.createElement("div");
    main.className = "proyecto-main";
    main.addEventListener("click", () => goToProyecto(p.id));
    const text = document.createElement("span");
    text.className = "proyecto-text";
    text.textContent = p.text;
    main.appendChild(text);
    const partes = [];
    const cat = proyectoCatDe(p.category);
    if (cat) {
      const catEl = document.createElement("span");
      catEl.className = "proyecto-cat";
      catEl.textContent = cat.name;
      const col = proyectoCatColores(cat.id);
      if (col) catEl.style.color = col.text;
      partes.push(catEl);
    }
    const tipoNombre = proyectoTipoNombre(proyectoTipo(p));
    if (tipoNombre) {
      const tipoEl = document.createElement("span");
      tipoEl.className = "proyecto-tipo";
      tipoEl.textContent = tipoNombre;
      partes.push(tipoEl);
    }
    const estadoEl = document.createElement("span");
    estadoEl.className = "proyecto-estado";
    estadoEl.textContent = proyectoEnEspera(p)
      ? "🕑 En espera"
      : proyectoEstadoTexto(p);
    partes.push(estadoEl);
    const byline = document.createElement("span");
    byline.className = "proyecto-byline";
    partes.forEach((el, i) => {
      if (i) {
        const sep = document.createElement("span");
        sep.className = "proyecto-byline-sep";
        sep.textContent = "·";
        sep.setAttribute("aria-hidden", "true");
        byline.appendChild(sep);
      }
      byline.appendChild(el);
    });
    main.appendChild(byline);
    li.appendChild(main);
    const ajustes = document.createElement("button");
    ajustes.type = "button";
    ajustes.className = "proyecto-ajustes";
    ajustes.textContent = "⚙️";
    ajustes.title = "Ajustes del proyecto";
    ajustes.setAttribute("aria-label", "Ajustes de " + p.text);
    ajustes.addEventListener("click", (e) => {
      e.stopPropagation();
      openProyectoDetail(p.id);
    });
    li.appendChild(ajustes);
    return li;
  }

  function busquedaBloqueEl(id, titulo, items, listClass, pintarItem) {
    const sec = document.createElement("section");
    sec.className = "busqueda-bloque";
    const h = document.createElement("h2");
    h.className = "busqueda-bloque-title";
    h.textContent = titulo;
    const n = document.createElement("span");
    n.className = "busqueda-bloque-count";
    n.textContent = items.length;
    h.appendChild(n);
    sec.appendChild(h);
    const ul = document.createElement("ul");
    ul.className = listClass;
    const todos = busquedaVerTodos.has(id) || items.length <= BUSQUEDA_MAX;
    (todos ? items : items.slice(0, BUSQUEDA_MAX)).forEach((it) =>
      ul.appendChild(pintarItem(it))
    );
    sec.appendChild(ul);
    if (!todos) {
      const mas = document.createElement("button");
      mas.type = "button";
      mas.className = "busqueda-mas";
      mas.textContent = "Mostrar todos (" + items.length + ")";
      mas.addEventListener("click", () => {
        busquedaVerTodos.add(id);
        renderBusqueda();
      });
      sec.appendChild(mas);
    }
    return sec;
  }

  function renderBusqueda() {
    if (currentView !== "busqueda" || !busquedaResultados) return;
    const palabras = busquedaPalabras();
    busquedaResultados.innerHTML = "";
    if (!palabras.length) {
      busquedaSummary.hidden = true;
      busquedaEmpty.hidden = false;
      busquedaEmpty.textContent =
        "Escribe para buscar en los títulos de objetivos, proyectos y tareas.";
      return;
    }
    // Lo completado no sale. Objetivos en el orden de su pestaña
    const objs = objetivosEnOrden().filter(
      (o) =>
        objetivoEstado(o) !== "completado" && busquedaCoincide(o.text, palabras)
    );
    const pros = proyectos.filter(
      (p) =>
        proyectoEstado(p) !== "completado" && busquedaCoincide(p.text, palabras)
    );
    const tars = busquedaTareas().filter(
      (e) => !e.t.done && busquedaCoincide(e.t.text, palabras)
    );
    const total = objs.length + pros.length + tars.length;
    busquedaSummary.hidden = false;
    busquedaSummary.textContent =
      total === 1 ? "1 resultado" : total + " resultados";
    busquedaEmpty.hidden = total > 0;
    if (!total) {
      busquedaEmpty.textContent = "Sin resultados para «" + busquedaTexto.trim() + "».";
      return;
    }
    if (objs.length)
      busquedaResultados.appendChild(
        busquedaBloqueEl("objetivos", "Objetivos", objs, "proyecto-list", (o) =>
          objetivoItemEl(o, false, false)
        )
      );
    if (pros.length)
      busquedaResultados.appendChild(
        busquedaBloqueEl("proyectos", "Proyectos", pros, "proyecto-list", busquedaProyectoEl)
      );
    if (tars.length)
      busquedaResultados.appendChild(
        busquedaBloqueEl("tareas", "Tareas", tars, "task-list", (e) =>
          createTaskItem(e.t, e.origen, {})
        )
      );
  }

  if (busquedaInput)
    busquedaInput.addEventListener("input", () => {
      busquedaTexto = busquedaInput.value;
      busquedaVerTodos.clear();
      renderBusqueda();
    });

  function openObjetivoPick() {
    if (!getObjetivoOpen() || grafoSoloLectura()) return;
    objetivoPickSearch.value = "";
    renderObjetivoPick();
    objetivoPickOverlay.hidden = false;
    objetivoPickSearch.focus();
  }

  function closeObjetivoPick() {
    if (objetivoPickOverlay.hidden) return;
    objetivoPickOverlay.hidden = true;
  }

  // Una fila de la lista: el punto de su categoría, el nombre y su estado. La
  // comparten "Añadir proyecto" y "Pendientes".
  function objetivoPickItemEl(p, alTocar) {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "objetivo-pick-item";
    const punto = document.createElement("span");
    punto.className = "objetivo-pick-punto";
    const colores = proyectoCatColores(p.category);
    if (colores) punto.style.background = colores.text;
    else punto.classList.add("is-vacio");
    const nombre = document.createElement("span");
    nombre.className = "objetivo-pick-nombre";
    nombre.textContent = p.text;
    const estado = document.createElement("span");
    estado.className = "objetivo-pick-estado";
    const bloque = proyectoEstadoBloque(p);
    estado.textContent =
      bloque === "espera" ? "En espera" : proyectoEstadoNombre(bloque);
    b.append(punto, nombre, estado);
    b.addEventListener("click", alTocar);
    li.appendChild(b);
    return li;
  }

  function renderObjetivoPick() {
    const o = getObjetivoOpen();
    objetivoPickList.innerHTML = "";
    if (!o) return;
    const ya = new Set(objetivoProyectos(o).map((e) => e.id));
    const q = textoBuscable(objetivoPickSearch.value.trim());
    const libres = proyectos.filter(
      (p) =>
        !ya.has(p.id) && (!q || textoBuscable(p.text).indexOf(q) !== -1)
    );
    // Los completados, al final
    const completado = (p) => proyectoEstado(p) === "completado";
    const orden = libres
      .filter((p) => !completado(p))
      .concat(libres.filter(completado));

    orden.forEach((p) =>
      objetivoPickList.appendChild(
        objetivoPickItemEl(p, () => {
          closeObjetivoPick();
          empezarColocarProyecto(o, p);
        })
      )
    );

    objetivoPickEmpty.hidden = orden.length !== 0;
    objetivoPickEmpty.textContent = q
      ? "Ningún proyecto coincide."
      : proyectos.length
      ? "Ya están todos los proyectos."
      : "Todavía no hay proyectos.";
  }

  objetivoPickSearch.addEventListener("input", renderObjetivoPick);
  objetivoPickClose.addEventListener("click", closeObjetivoPick);
  objetivoPickOverlay.addEventListener("click", (e) => {
    if (e.target === objetivoPickOverlay) closeObjetivoPick();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !objetivoPickOverlay.hidden) closeObjetivoPick();
  });

  /* ---------- "Pendientes" de un objetivo ----------
     Los proyectos asignados desde sus ajustes que aún no están en el
     diagrama. Tocar uno cierra el modal y lo deja en el cursor, para
     colocarlo; "Añadir todos", de una vez, cada uno en el primer hueco libre.
     Al no quedar ninguno, se cierra solo. */
  // (sus elementos, junto a los de la página del objetivo)

  // Los pendientes que siguen existiendo, como proyectos
  function objetivoPendientesVivos(o) {
    return objetivoPendientes(o)
      .map((id) => proyectos.find((p) => p.id === id))
      .filter(Boolean);
  }

  function openObjetivoPend() {
    if (!getObjetivoOpen() || grafoSoloLectura()) return;
    objetivoPendOverlay.hidden = false;
    renderObjetivoPend();
  }

  function closeObjetivoPend() {
    if (objetivoPendOverlay.hidden) return;
    objetivoPendOverlay.hidden = true;
  }

  function renderObjetivoPend() {
    const o = getObjetivoOpen();
    const lista = o ? objetivoPendientesVivos(o) : [];
    if (!lista.length) {
      closeObjetivoPend();
      return;
    }
    objetivoPendList.innerHTML = "";
    lista.forEach((p) =>
      objetivoPendList.appendChild(
        objetivoPickItemEl(p, () => {
          closeObjetivoPend();
          empezarColocarProyecto(o, p);
        })
      )
    );
  }

  objetivoPendTodos.addEventListener("click", () => {
    const o = getObjetivoOpen();
    if (!o) return;
    objetivoPendientesVivos(o).forEach((p) => addProyectoAObjetivo(o.id, p.id));
  });
  objetivoPendClose.addEventListener("click", closeObjetivoPend);
  objetivoPendOverlay.addEventListener("click", (e) => {
    if (e.target === objetivoPendOverlay) closeObjetivoPend();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !objetivoPendOverlay.hidden) closeObjetivoPend();
  });

  objetivoBack.addEventListener("click", closeObjetivoPagina);
  objetivoPendientesBtn.addEventListener("click", openObjetivoPend);
  objetivoProyectoAddBtn.addEventListener("click", openObjetivoPick);
  // Crear uno que aún no existe: "Nuevo proyecto", y al crearlo entra en el
  // diagrama de este objetivo
  objetivoProyectoNewBtn.addEventListener("click", () => {
    if (objetivoOpenId)
      openProyectoNew(undefined, undefined, { objetivoId: objetivoOpenId });
  });
  objetivoSettingsBtn.addEventListener("click", () => {
    if (objetivoOpenId) openObjetivoEdit(objetivoOpenId);
  });
  // Comentarios y textos: los modales del diagrama de un proyecto, que van al
  // lienzo que se está viendo. Desde la cabecera, el comentario cae arriba a
  // la izquierda y el texto, ya escrito, se coloca con el cursor.
  objetivoCommentAddBtn.addEventListener("click", () =>
    openComentarioNew(16, 16)
  );
  objetivoTextoAddBtn.addEventListener("click", () => openTextoNew(null, null));
  // Doble clic en un hueco del lienzo: el comentario nace justo ahí
  objetivoCanvas.addEventListener("dblclick", (e) => {
    if (e.target !== objetivoCanvas) return;
    const p = puntoEnLienzo(objetivoCanvas, e);
    openComentarioNew(p.x, p.y);
  });

  proyectoTasksBack.addEventListener("click", closeProyectoTasks);
  proyectoSettingsBtn.addEventListener("click", () => {
    const item = getProyectoOpen();
    if (item) openProyectoDetail(item.id);
  });

  /* ---------- Arrastrar proyectos: entre bloques y dentro de uno ----------
     Mismo gesto que el board de tareas: con el dedo hay que mantener pulsado
     (mover sería scroll) y con ratón basta con arrastrar un poco. Al soltar se
     reescribe el array `proyectos` con el orden del DOM y cada uno se queda con
     el valor del bloque en el que ha caído: su tipo si los bloques son tipos,
     su estado si son estados, o su sección en la pestaña "En curso". */
  const PRO_MOVE_PX = 8; // con ratón, se arrastra al pasar de este margen

  function enableProyectoDrag(container) {
    let dragEl = null;
    let dragging = false;
    let moved = false; // sin movimiento no hay nada que guardar
    let pressTimer = null;
    let startX = 0;
    let startY = 0;
    let origenSec = null; // bloque del que sale el proyecto arrastrado

    function cancelPress() {
      clearTimeout(pressTimer);
      pressTimer = null;
    }

    // Bloque bajo el puntero. Los bloques están siempre apilados, así que
    // manda la y: el que lo contiene o, fuera de todos, el más cercano.
    // Desde un bloque cerrado (los destacados), siempre el suyo.
    function sectionAt(y) {
      if (origenSec && origenSec.dataset.cerrada) return origenSec;
      let best = null;
      let bestDist = Infinity;
      container.querySelectorAll(".proyecto-sec").forEach((sec) => {
        // El resto sin tipo solo se vacía: el tipo es obligatorio
        if (sec.dataset.nodrop) return;
        const r = sec.getBoundingClientRect();
        if (!r.height) return;
        const dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
        if (dy < bestDist) {
          bestDist = dy;
          best = sec;
        }
      });
      return best;
    }

    // Proyecto de ese bloque ante el que hay que soltar (el primero cuyo centro
    // queda por debajo del puntero), o null para dejarlo el último.
    function itemAfter(ul, y) {
      const items = [...ul.querySelectorAll(".proyecto-item:not(.dragging)")];
      let closest = { offset: Number.NEGATIVE_INFINITY, element: null };
      items.forEach((child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
          closest = { offset: offset, element: child };
        }
      });
      return closest.element;
    }

    function startDrag(pointerId) {
      if (!dragEl || dragging) return;
      dragging = true;
      moved = false;
      reorderDragging = true;
      dragEl.classList.add("dragging");
      container.classList.add("is-dragging");
      try {
        if (pointerId != null) dragEl.setPointerCapture(pointerId);
      } catch (e) {
        /* algunos navegadores no lo permiten; no es crítico */
      }
    }

    function consumeClick(e) {
      e.stopPropagation();
      e.preventDefault();
    }

    // Reescribe `proyectos` con lo que se ve: recorre los bloques en orden y,
    // dentro de cada uno, sus filas. Cada proyecto se queda con el valor del
    // bloque donde ha caído (el campo depende del eje por el que se agrupa; en
    // los dos, el valor por defecto no se guarda).
    function commitOrder() {
      const orden = [];
      const enLaCola = []; // los de la sección "En la cola", en su orden
      container.querySelectorAll(".proyecto-sec").forEach((sec) => {
        // Sin eje (la pestaña plana) solo se reordena: no hay bloque al que
        // pertenecer, así que no se le cambia nada al proyecto
        const eje = sec.dataset.eje;
        const valor = sec.dataset.valor || "";
        sec.querySelectorAll(".proyecto-item").forEach((li) => {
          const item = proyectos.find((p) => p.id === li.dataset.id);
          if (!item) return;
          if (!eje) {
            orden.push(item);
            return;
          }
          if (eje === "cola") {
            enLaCola.push(item);
            return;
          }
          if (eje === "estado" && valor === "espera") {
            // El bloque "En espera" es el interruptor, no un estado: lo pone
            // y deja el estado como estaba
            item.enEspera = true;
          } else if (eje === "estado") {
            // Sacarlo de "En espera" le quita la espera (y su motivo)
            delete item.enEspera;
            delete item.esperaMotivo;
            setProyectoEstado(item, valor);
          } else if (eje === "categoria") {
            // Solo si cambia de bloque: dentro del suyo, reordenar no puede
            // llevarse por delante la subcategoría que tenga puesta
            if (proyectoCatGrupo(item) !== valor) item.category = valor;
          } else if (eje === "plazo") {
            // El de por defecto no se guarda
            if (valor === PROYECTO_PLAZO_DEF) delete item.plazo;
            else item.plazo = valor;
          } else if (valor) item.tipo = valor;
          else delete item.tipo;
          orden.push(item);
        });
      });
      // En la lista de un objetivo (y en una personalizada) solo se ven los
      // suyos: se recolocan en los huecos que ya ocupaban, y el resto de
      // proyectos no se mueve de sitio
      if (enLaCola.length) ordenarCola(enLaCola);
      if (
        enListaObjetivo() ||
        proyectosSel.eje === "personal" ||
        proyectosEnPestanaEnCurso()
      ) {
        const mios = new Set(orden);
        let i = 0;
        proyectos = proyectos.map((p) => (mios.has(p) ? orden[i++] : p));
        saveProyectos();
        return;
      }
      // Por si algún proyecto no estuviera en el DOM: no se pierde
      proyectos.forEach((p) => {
        if (orden.indexOf(p) === -1) orden.push(p);
      });
      proyectos = orden;
      saveProyectos();
    }

    function endDrag() {
      cancelPress();
      if (dragging) {
        dragging = false;
        reorderDragging = false;
        if (dragEl) dragEl.classList.remove("dragging");
        container.classList.remove("is-dragging");
        // Anula el "click" que el navegador dispara al soltar (abriría el
        // proyecto). Se auto-elimina al primer click o tras un breve margen.
        container.addEventListener("click", consumeClick, {
          capture: true,
          once: true,
        });
        setTimeout(() => {
          container.removeEventListener("click", consumeClick, true);
        }, 350);
        dragEl = null;
        origenSec = null;
        if (moved) {
          commitOrder();
          renderProyectosIndex(); // repinta contadores y bloques vacíos
          // Soltarlo en otro estado cambia qué tareas se ven en las listas (las
          // de un proyecto que no está en curso no salen)
          renderAllLists();
        }
        return;
      }
      dragEl = null;
    }

    container.addEventListener("pointerdown", (e) => {
      if (container.dataset.sinArrastre) return; // "Todos" por objetivo
      if (e.button && e.button !== 0) return; // solo botón principal
      // El ⚙️, el de abrir en una pestaña y el 🤔 no empiezan un arrastre
      if (e.target.closest(".proyecto-ajustes, .piensos-btn, .cola-btn")) return;
      const li = e.target.closest(".proyecto-item");
      if (!li) return;
      dragEl = li;
      origenSec = li.closest(".proyecto-sec");
      startX = e.clientX;
      startY = e.clientY;
      cancelPress();
      if (e.pointerType === "touch") {
        pressTimer = setTimeout(() => startDrag(e.pointerId), LONG_PRESS_MS);
      }
    });

    container.addEventListener("pointermove", (e) => {
      if (!dragEl) return;
      if (!dragging) {
        // Se soltó fuera de la lista: ese pointerdown ya no cuenta
        if (!e.buttons) {
          cancelPress();
          dragEl = null;
          return;
        }
        const lejos =
          Math.abs(e.clientY - startY) > PRO_MOVE_PX ||
          Math.abs(e.clientX - startX) > PRO_MOVE_PX;
        if (!lejos) return;
        // Con el dedo, moverse antes del long-press es scroll, no arrastre
        if (e.pointerType === "touch") {
          cancelPress();
          dragEl = null;
          return;
        }
        startDrag(e.pointerId);
      }
      e.preventDefault();
      const sec = sectionAt(e.clientY);
      if (!sec) return;
      const ul = sec.querySelector(".proyecto-list");
      if (!ul) return;
      const after = itemAfter(ul, e.clientY);
      if (after == null) {
        if (ul.lastElementChild !== dragEl) {
          ul.appendChild(dragEl);
          moved = true;
        }
      } else if (after !== dragEl && dragEl.nextElementSibling !== after) {
        ul.insertBefore(dragEl, after);
        moved = true;
      }
    });

    container.addEventListener("pointerup", endDrag);
    container.addEventListener("pointercancel", endDrag);
  }

  enableProyectoDrag(proyectosListEl);

  /* ---------- Categorías de los proyectos (botón ⚙️ de su barra) ----------
     Se crean, renombran, recolorean y eliminan aquí. Son solo de los
     proyectos: las de Hoy, tareas y rutinas siguen siendo las fijas. */
  const proCatsBtn = document.getElementById("pro-cats-btn");
  const proCatsOverlay = document.getElementById("pro-cats-overlay");
  const proCatsList = document.getElementById("pro-cats-list");
  const proCatsEmpty = document.getElementById("pro-cats-empty");
  const proCatsForm = document.getElementById("pro-cats-form");
  const proCatsNew = document.getElementById("pro-cats-new");
  // Bloque cuyo campo "Nueva subcategoría" recupera el cursor tras repintar
  let proCatsFoco = "";
  const proCatsClose = document.getElementById("pro-cats-close");

  function proyectoCatsChanged() {
    saveProyectoCategorias();
    renderProyectoCatsEditor(true);
    renderProyectos();
    renderAllLists(); // su color sale en el byline de sus tareas
  }

  // Eliminar una categoría se lleva también sus subcategorías; los proyectos
  // que apunten a cualquiera de ellas quedan sin categoría.
  function borrarCat(cat, esHija) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "secciones-btn is-danger";
    b.textContent = "🗑";
    const que = esHija ? "la subcategoría " : "la categoría ";
    b.title = "Eliminar " + que + cat.name;
    b.setAttribute("aria-label", "Eliminar " + que + cat.name);
    b.addEventListener("click", () => {
      const hijas = esHija ? [] : proyectoCatsHijas(cat.id);
      const fuera = [cat.id].concat(hijas.map((h) => h.id));
      const n = proyectos.filter((p) => fuera.indexOf(p.category) !== -1).length;
      const nObj = objetivos.filter(
        (o) => fuera.indexOf(o.category) !== -1
      ).length;
      let aviso = "¿Eliminar " + que + '"' + cat.name + '"?';
      if (hijas.length)
        aviso +=
          " Se eliminan también sus " + hijas.length + " subcategoría(s).";
      if (n) aviso += " Sus " + n + " proyecto(s) quedan sin categoría.";
      if (nObj) aviso += " Sus " + nObj + " objetivo(s) quedan sin categoría.";
      if (!confirm(aviso)) return;
      proyectoCategorias = proyectoCategorias.filter(
        (c) => fuera.indexOf(c.id) === -1
      );
      // Que no quede ningún proyecto apuntando a algo que ya no está
      proyectos.forEach((p) => {
        if (fuera.indexOf(p.category) !== -1) delete p.category;
      });
      saveProyectos();
      // Los objetivos usan las mismas categorías
      if (nObj) {
        objetivos.forEach((o) => {
          if (fuera.indexOf(o.category) !== -1) delete o.category;
        });
        saveObjetivos();
      }
      proyectoCatsChanged();
    });
    return b;
  }

  // El campo del nombre de una categoría o subcategoría, en los colores de su
  // categoría (la subcategoría, en los de la suya)
  function campoNombreCat(cat) {
    const name = document.createElement("input");
    name.type = "text";
    name.className = "task-input secciones-name";
    name.maxLength = 80;
    name.value = cat.name;
    name.setAttribute(
      "aria-label",
      cat.parent ? "Nombre de la subcategoría" : "Nombre de la categoría"
    );
    const col = proyectoCatColores(cat.id);
    if (col) {
      name.style.background = col.bg;
      name.style.color = col.text;
    }
    name.addEventListener("change", () => {
      const v = name.value.trim();
      if (!v) {
        name.value = cat.name;
        return;
      }
      if (v === cat.name) return;
      cat.name = v;
      proyectoCatsChanged();
    });
    name.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        name.blur();
      }
    });
    return name;
  }

  // El color, solo en la categoría: la subcategoría hereda el suyo. Cada
  // opción en su propio tono.
  function selectorColorCat(cat) {
    const color = document.createElement("select");
    color.className = "date-mode pro-cats-color";
    color.setAttribute("aria-label", "Color de " + cat.name);
    CAT_PALETA.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      opt.style.color = c.text;
      color.appendChild(opt);
    });
    color.value = cat.color || CAT_PALETA[0].id;
    pintarSelectElegido(color);
    color.addEventListener("change", () => {
      cat.color = color.value;
      proyectoCatsChanged();
    });
    return color;
  }

  // El formulario de subcategorías que lleva dentro cada categoría
  function formSubcat(padre) {
    const f = document.createElement("form");
    f.className = "pro-cat-sub";
    f.autocomplete = "off";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "task-input";
    input.maxLength = 80;
    input.placeholder = "Nueva subcategoría…";
    input.setAttribute("aria-label", "Nueva subcategoría en " + padre.name);
    const btn = document.createElement("button");
    btn.type = "submit";
    btn.className = "secciones-add-btn";
    btn.textContent = "Añadir";
    f.append(input, btn);
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = input.value.trim();
      if (!nombre) return;
      // Sin color: hereda el de su categoría
      proyectoCategorias.push({ id: newId(), name: nombre, parent: padre.id });
      input.value = "";
      proCatsFoco = padre.id; // que el cursor se quede aquí tras repintar
      proyectoCatsChanged();
    });
    return f;
  }

  // Un bloque por categoría: su cabecera (nombre, color, eliminar), sus
  // subcategorías y el formulario para añadir otra.
  // `force` es un cambio hecho aquí, que se pinta siempre; el que llega de la
  // nube espera si se está escribiendo un nombre (perdería el cursor).
  function renderProyectoCatsEditor(force) {
    if (!proCatsList || proCatsOverlay.hidden) return;
    const enFoco = document.activeElement;
    if (
      !force &&
      enFoco &&
      proCatsList.contains(enFoco) &&
      enFoco.tagName === "INPUT"
    )
      return;
    proCatsList.innerHTML = "";
    const padres = proyectoCatsPadre();
    proCatsEmpty.hidden = padres.length !== 0;
    let aFoco = null;
    padres.forEach((padre) => {
      const li = document.createElement("li");
      li.className = "pro-cat-bloque";

      const head = document.createElement("div");
      head.className = "pro-cat-head";
      head.append(
        campoNombreCat(padre),
        selectorColorCat(padre),
        borrarCat(padre, false)
      );
      li.appendChild(head);

      const hijas = proyectoCatsHijas(padre.id);
      if (hijas.length) {
        const ul = document.createElement("ul");
        ul.className = "pro-cat-hijas";
        hijas.forEach((hija) => {
          const fila = document.createElement("li");
          fila.className = "pro-cat-hija";
          fila.append(campoNombreCat(hija), borrarCat(hija, true));
          ul.appendChild(fila);
        });
        li.appendChild(ul);
      }

      const f = formSubcat(padre);
      li.appendChild(f);
      if (proCatsFoco === padre.id) aFoco = f.querySelector("input");

      proCatsList.appendChild(li);
    });
    proCatsFoco = "";
    if (aFoco) aFoco.focus();
  }

  function openProyectoCats() {
    proCatsOverlay.hidden = false;
    proCatsNew.value = "";
    renderProyectoCatsEditor();
    proCatsNew.focus();
  }

  function closeProyectoCats() {
    if (proCatsOverlay.hidden) return;
    proCatsOverlay.hidden = true;
  }

  if (proCatsBtn) proCatsBtn.addEventListener("click", openProyectoCats);
  proCatsClose.addEventListener("click", closeProyectoCats);
  proCatsOverlay.addEventListener("click", (e) => {
    if (e.target === proCatsOverlay) closeProyectoCats();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proCatsOverlay.hidden) closeProyectoCats();
  });

  proCatsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = proCatsNew.value.trim();
    if (!nombre) return;
    // El primer color de la paleta que no esté en uso (y si están todos, el
    // siguiente en la rueda)
    const usados = proyectoCategorias.map((c) => c.color);
    const libre =
      CAT_PALETA.find((c) => usados.indexOf(c.id) === -1) ||
      CAT_PALETA[proyectoCategorias.length % CAT_PALETA.length];
    proyectoCategorias.push({ id: newId(), name: nombre, color: libre.id });
    proCatsNew.value = "";
    proyectoCatsChanged();
    proCatsNew.focus();
  });

  /* ---------- Nuevo proyecto (botón + de la cabecera o de un tipo) ---------- */
  const proyectoNewOverlay = document.getElementById("proyecto-new-overlay");
  const proyectoNewForm = document.getElementById("proyecto-new-form");
  const proyectoNewName = document.getElementById("proyecto-new-name");
  const proyectoNewCancel = document.getElementById("proyecto-new-cancel");
  const proyectoNewCat = document.getElementById("proyecto-new-cat");
  const proyectoNewSubcat = document.getElementById("proyecto-new-subcat");
  const proyectoNewSubcatWrap = document.getElementById(
    "proyecto-new-subcat-wrap"
  );
  const proyectoNewTipo = document.getElementById("proyecto-new-tipo");
  const proyectoNewStatus = document.getElementById("proyecto-new-status");
  PROYECTO_ESTADOS.forEach((estado) => {
    const opt = document.createElement("option");
    opt.value = estado.id;
    opt.textContent = estado.name;
    proyectoNewStatus.appendChild(opt);
  });
  const proyectoNewPlazo = document.getElementById("proyecto-new-plazo");
  const proyectoNewDesorden = document.getElementById("proyecto-new-desorden");
  const proyectoNewCola = document.getElementById("proyecto-new-cola");
  const proyectoNewColaWrap = document.getElementById("proyecto-new-cola-wrap");
  // "Añadir a la cola" no se ofrece con los estados que no pueden estar en ella
  function pintarProyectoNewCola() {
    proyectoNewColaWrap.hidden = !proyectoPuedeCola({
      status: proyectoNewStatus.value,
    });
  }
  proyectoNewStatus.addEventListener("change", pintarProyectoNewCola);
  // Como en los ajustes: con su círculo de color delante de cada opción
  colorSelect(proyectoNewCat);
  colorSelect(proyectoNewSubcat);
  let proyectoNewPlazoSel = PROYECTO_PLAZO_DEF; // la pastilla elegida

  // El tipo es obligatorio: no hay opción vacía, así que un proyecto nuevo
  // siempre nace con uno (el primero, si no se entra por el "+" de un tipo).
  // Los tipos no tienen color.
  function fillTipoSelect(sel) {
    sel.innerHTML = "";
    PROYECTO_TIPOS.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.name;
      sel.appendChild(opt);
    });
  }

  // Objetivo en cuyo diagrama entra el proyecto al crearlo (desde "+ Crear
  // proyecto" de un objetivo, o desde su "Lista de proyectos"), o null
  let proyectoNewObjetivoId = null;

  // El `desde` de `openProyectoNew` en la lista de un objetivo (si no, nada)
  function desdeListaObjetivo() {
    return enListaObjetivo() ? { objetivoId: objetivoOpenId } : undefined;
  }

  // `tipo` (opcional): con qué tipo viene prerrellenado el formulario
  // `cat` (opcional): con qué categoría (de primer nivel) viene prerrellenado
  // `desde` (opcional): { objetivoId, nombre }, si se crea desde un objetivo;
  // { cola: true }, desde la sección "En la cola" (viene ya marcado)
  function openProyectoNew(tipo, cat, desde) {
    proyectoNewForm.reset();
    proyectoNewObjetivoId = (desde && desde.objetivoId) || null;
    if (desde && desde.nombre) proyectoNewName.value = desde.nombre;
    // Desde una pestaña personalizada, con lo que su filtro fija
    const pre = proPersonalPrefill();
    if (!tipo) tipo = pre.tipo;
    if (cat === undefined) cat = pre.cat;
    if (pre.desorden) proyectoNewDesorden.checked = true;
    fillTipoSelect(proyectoNewTipo);
    // Sin tipo de entrada, "Quiero" (el de siempre, aunque ya no sea el primero)
    proyectoNewTipo.value = tipo || "quiero";
    // Siempre "Sin empezar". Si la pestaña de ahora no lo va a enseñar
    // (Empezados), al crearlo se pasa a la de su tipo (ver el submit).
    proyectoNewStatus.value = "sinempezar";
    proyectoNewCola.checked = !!(desde && desde.cola);
    pintarProyectoNewCola();
    // Las categorías de los proyectos, que se editan: al día cada vez
    fillProyectoCatSelect(proyectoNewCat);
    proyectoNewCat.value = proyectoCatDe(cat) ? cat : "";
    pintarSelectElegido(proyectoNewCat);
    fillSubcatSelect(
      proyectoNewSubcat,
      proyectoNewSubcatWrap,
      proyectoNewCat.value,
      pre.subcat || ""
    );
    // En "Empezados", el plazo que se está viendo, para que el proyecto salga
    // ahí mismo; en el resto, el de por defecto
    proyectoNewPlazoSel = proyectosConPlazos()
      ? plazoVista()
      : pre.plazo || PROYECTO_PLAZO_DEF;
    pintarPlazoTabs(proyectoNewPlazo, proyectoNewPlazoSel);
    proyectoNewOverlay.hidden = false;
    proyectoNewName.focus();
  }

  // Otra categoría: sus subcategorías son otras, así que se empieza sin una
  proyectoNewCat.addEventListener("change", () =>
    fillSubcatSelect(
      proyectoNewSubcat,
      proyectoNewSubcatWrap,
      proyectoNewCat.value,
      ""
    )
  );

  proyectoNewPlazo.addEventListener("click", (e) => {
    const b = e.target.closest(".task-tab");
    if (!b) return;
    proyectoNewPlazoSel = b.dataset.plazo;
    pintarPlazoTabs(proyectoNewPlazo, proyectoNewPlazoSel);
  });

  function closeProyectoNew() {
    if (proyectoNewOverlay.hidden) return;
    proyectoNewOverlay.hidden = true;
    proyectoNewObjetivoId = null;
  }

  // "Agrupar por:" de "Todos": la misma elección que las pestañas de las de tipo
  if (proyectosAgruparSelect)
    proyectosAgruparSelect.addEventListener("change", () => {
      // La lista de un objetivo tiene su propia elección
      if (enListaObjetivo()) objetivoListaAgrupar = proyectosAgruparSelect.value;
      else if (proyectosSel.eje === "personal")
        setProPersonalAgrupar(proyectosAgruparSelect.value);
      else proyectosTodosAgrupar = proyectosAgruparSelect.value;
      renderProyectosIndex();
    });

  // En "Objetivos", el + de la cabecera crea un objetivo; en la lista de un
  // objetivo, un proyecto que ya entra en él
  proyectosAddBtn.addEventListener("click", () => {
    if (enListaObjetivo())
      openProyectoNew(undefined, undefined, desdeListaObjetivo());
    // En En curso / En espera, ya con ese estado
    else if (proyectosSel.eje === "objetivos")
      openObjetivoNew(
        // (solo si es un estado del objetivo: Sin planificar no lo es)
        OBJETIVO_ESTADOS.some((x) => x.id === OBJETIVOS_VISTA_ESTADO[currentView])
          ? OBJETIVOS_VISTA_ESTADO[currentView]
          : ""
      );
    else openProyectoNew();
  });
  proyectoNewCancel.addEventListener("click", closeProyectoNew);
  proyectoNewOverlay.addEventListener("click", (e) => {
    if (e.target === proyectoNewOverlay) closeProyectoNew();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proyectoNewOverlay.hidden) closeProyectoNew();
  });

  proyectoNewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = proyectoNewName.value.trim();
    if (!name) {
      proyectoNewName.focus();
      return;
    }
    // Si la pestaña de ahora no lo va a mostrar, se cambia para no perderlo de
    // vista: a "Empezados" si nace empezado y, si no, a la de su tipo, donde
    // sale con cualquier estado. "Todos" los enseña todos: ahí no hace falta
    // moverse.
    const tipoNuevo = proyectoNewTipo.value;
    const estadoNuevo = proyectoNewStatus.value;
    const colaNuevo =
      proyectoNewCola.checked && proyectoPuedeCola({ status: estadoNuevo });
    // Desde un objetivo, se sigue en su página y el proyecto entra en él (ver
    // abajo)
    const objetivoId = proyectoNewObjetivoId;
    const loVe =
      !!objetivoId ||
      proyectosSel.eje === "todos" ||
      proyectosSel.eje === "personal" || // depende de su filtro: ver abajo
      (proyectosSel.eje === "tipo" && proyectosSel.id === tipoNuevo) ||
      (proyectosEnPestanaEnCurso() &&
        (estadoNuevo === "encurso" || colaNuevo)) ||
      (proyectosConPlazos() && estadoEnMarcha(estadoNuevo));
    const dondeSale =
      estadoEnMarcha(estadoNuevo)
        ? { eje: "estado", id: "empezados" }
        : { eje: "tipo", id: tipoNuevo };
    if (!loVe) proyectosSel = dondeSale;
    // Y en "En curso", que solo enseña un tipo, al suyo
    if (!objetivoId && proyectosEnPestanaEnCurso()) enCursoTipo = tipoNuevo;
    // Y en "Empezados", que filtra por plazo, se pasa al suyo
    if (!objetivoId && proyectosConPlazos())
      proyectosPlazoVista = proyectoNewPlazoSel;
    const nuevoId = addProyecto(
      name,
      // La hoja: la subcategoría si se eligió una y, si no, la categoría
      proyectoNewSubcat.value || proyectoNewCat.value,
      proyectoNewTipo.value,
      {
        estado: estadoNuevo,
        plazo: proyectoNewPlazoSel,
        desorden: proyectoNewDesorden.checked,
        cola: colaNuevo,
      }
    );
    // En una personalizada, si su filtro lo deja fuera, también se cambia
    const pt = proPersonalActual();
    if (
      pt &&
      nuevoId &&
      !proPersonalProyectos(pt).some((p) => p.id === nuevoId)
    ) {
      proyectosSel = dondeSale;
      if (proyectosConPlazos()) proyectosPlazoVista = proyectoNewPlazoSel;
      renderProyectosIndex();
    }
    if (objetivoId && nuevoId) {
      // Con el diagrama a la vista, se coloca con el cursor. Mientras tanto
      // queda en "Pendientes": si se descarta, el proyecto sigue en el
      // objetivo. Sin diagrama delante (su "Lista de proyectos"), al primer
      // hueco libre.
      const nuevo = proyectos.find((p) => p.id === nuevoId);
      const objetivo = objetivos.find((o) => o.id === objetivoId);
      const aLaVista =
        objetivoOpenId === objetivoId &&
        objetivoCanvas.offsetParent !== null &&
        !grafoSoloLectura();
      if (aLaVista && nuevo && objetivo) {
        asignarProyectoAObjetivo(objetivoId, nuevoId);
        empezarColocarProyecto(objetivo, nuevo);
      } else addProyectoAObjetivo(objetivoId, nuevoId);
      renderProyectos(); // que salga también en su "Lista de proyectos"
    }
    closeProyectoNew();
  });

  /* ---------- Ajustes de un proyecto ---------- */
  const proyectoDetailOverlay = document.getElementById(
    "proyecto-detail-overlay"
  );
  const proyectoDetailClose = document.getElementById("proyecto-detail-close");
  const proyectoDetailTitle = document.getElementById("proyecto-detail-title");
  const proyectoDetailDelete = document.getElementById(
    "proyecto-detail-delete"
  );
  const proyectoDetailCat = document.getElementById("proyecto-detail-cat");
  const proyectoDetailSubcat = document.getElementById(
    "proyecto-detail-subcat"
  );
  const proyectoDetailSubcatWrap = document.getElementById(
    "proyecto-detail-subcat-wrap"
  );
  // Con su círculo de color delante de cada opción
  colorSelect(proyectoDetailCat);
  colorSelect(proyectoDetailSubcat);
  const proyectoDetailDiagram = document.getElementById(
    "proyecto-detail-diagram"
  );
  const proyectoDetailPlazo = document.getElementById("proyecto-detail-plazo");
  const proyectoDetailObjetivos = document.getElementById(
    "proyecto-detail-objetivos"
  );
  const proyectoDetailObjetivoAdd = document.getElementById(
    "proyecto-detail-objetivo-add"
  );
  const proyectoDetailDesorden = document.getElementById(
    "proyecto-detail-desorden"
  );
  const proyectoDetailStarred = document.getElementById(
    "proyecto-detail-starred"
  );
  const proyectoDetailCola = document.getElementById("proyecto-detail-cola");
  const proyectoDetailColaWrap = document.getElementById(
    "proyecto-detail-cola-wrap"
  );
  const proyectoDetailEspera = document.getElementById("proyecto-detail-espera");
  const proyectoDetailEsperaMotivo = document.getElementById(
    "proyecto-detail-espera-motivo"
  );
  const proyectoDetailEsperaMotivoWrap = document.getElementById(
    "proyecto-detail-espera-motivo-wrap"
  );

  // El interruptor "En espera" y, con él puesto, su motivo
  function renderProyectoEspera(item) {
    proyectoDetailEspera.checked = proyectoEnEspera(item);
    proyectoDetailEsperaMotivoWrap.hidden = !proyectoDetailEspera.checked;
    // Sin pisar lo que se está escribiendo (se guarda recortado)
    const motivo = (item && item.esperaMotivo) || "";
    if (proyectoDetailEsperaMotivo.value.trim() !== motivo)
      proyectoDetailEsperaMotivo.value = motivo;
  }
  const proyectoDetailStatus = document.getElementById(
    "proyecto-detail-status"
  );
  const proyectoDetailTipo = document.getElementById("proyecto-detail-tipo");
  PROYECTO_ESTADOS.forEach((estado) => {
    const opt = document.createElement("option");
    opt.value = estado.id;
    opt.textContent = estado.name;
    proyectoDetailStatus.appendChild(opt);
  });
  // Las tres pastillas del plazo, con la del proyecto abierto activa
  function renderProyectoPlazo(item) {
    pintarPlazoTabs(proyectoDetailPlazo, proyectoPlazo(item));
  }

  // Las tres pastillas del plazo en `cont`, con `actual` activa. Las comparten
  // los ajustes de un proyecto y el modal de crear uno.
  function pintarPlazoTabs(cont, actual) {
    if (!cont) return;
    cont.innerHTML = "";
    PROYECTO_PLAZOS.forEach((plazo) => {
      const on = plazo.id === actual;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "task-tab" + (on ? " is-active" : "");
      b.dataset.plazo = plazo.id;
      b.textContent = plazo.name;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", on ? "true" : "false");
      cont.appendChild(b);
    });
  }
  let proyectoDetailId = null;

  function getProyectoDetailItem() {
    return proyectoDetailId
      ? proyectos.find((p) => p.id === proyectoDetailId)
      : null;
  }

  /* El campo Categoría ofrece las de primer nivel; debajo, si la elegida tiene
     subcategorías, aparece el campo Subcategoría con las suyas. El proyecto
     guarda en `category` la hoja: el id de la subcategoría si está en una, y
     si no, el de la categoría. */

  // Las subcategorías de la categoría elegida. Sin ninguna, el campo no sale.
  function fillProyectoSubcatSelect(idPadre, elegido) {
    fillSubcatSelect(
      proyectoDetailSubcat,
      proyectoDetailSubcatWrap,
      idPadre,
      elegido
    );
  }

  // Lo mismo para cualquier par campo + envoltorio (también el modal de crear)
  function fillSubcatSelect(select, wrap, idPadre, elegido) {
    const hijas = idPadre ? proyectoCatsHijas(idPadre) : [];
    wrap.hidden = !hijas.length;
    select.innerHTML = "";
    if (!hijas.length) {
      select.value = "";
      return;
    }
    const none = document.createElement("option");
    none.value = "";
    none.textContent = "Sin subcategoría";
    select.appendChild(none);
    // Todas en el color de su categoría, que es el que heredan
    const col = proyectoCatColores(idPadre);
    hijas.forEach((h) => {
      const opt = document.createElement("option");
      opt.value = h.id;
      opt.textContent = h.name;
      if (col) {
        opt.style.color = col.text;
        opt.dataset.punto = col.text;
      }
      select.appendChild(opt);
    });
    select.value = elegido || "";
    pintarSelectElegido(select);
  }

  // Coloca los dos campos a partir de la hoja guardada en el proyecto
  function renderProyectoCatFields(cual) {
    const cat = proyectoCatDe(cual);
    const padre = cat ? (cat.parent ? cat.parent : cat.id) : "";
    proyectoDetailCat.value = padre;
    pintarSelectElegido(proyectoDetailCat);
    fillProyectoSubcatSelect(padre, cat && cat.parent ? cat.id : "");
  }

  // 🤔 Pensamientos en los ajustes: − N + para corregir, como en una tarea
  const proyectoPiensosMenos = document.getElementById("proyecto-piensos-menos");
  const proyectoPiensosMas = document.getElementById("proyecto-piensos-mas");
  // "Añadir a la cola": no se ofrece en uno En curso ni en uno Completado
  function renderProyectoCola(item) {
    proyectoDetailColaWrap.hidden = !proyectoPuedeCola(item);
    proyectoDetailCola.checked = proyectoEnCola(item);
  }

  function renderProyectoPiensos(item) {
    const n = item.pensamientos || 0;
    document.getElementById("proyecto-piensos-num").textContent = "🤔 " + n;
    proyectoPiensosMenos.disabled = n === 0;
  }
  proyectoPiensosMas.addEventListener("click", () => {
    if (proyectoDetailId) sumarPensamientoProyecto(proyectoDetailId, 1);
  });
  proyectoPiensosMenos.addEventListener("click", () => {
    if (proyectoDetailId) sumarPensamientoProyecto(proyectoDetailId, -1);
  });

  function openProyectoDetail(id) {
    const item = proyectos.find((p) => p.id === id);
    if (!item) return;
    proyectoDetailId = id;
    proyectoDetailTitle.value = item.text;
    fillProyectoCatSelect(proyectoDetailCat); // la lista se edita: al día
    renderProyectoCatFields(item.category);
    proyectoDetailStatus.value = proyectoEstado(item);
    renderProyectoPlazo(item);
    proyectoDetailDesorden.checked = !!item.desorden;
    proyectoDetailStarred.checked = proyectoDestacado(item);
    renderProyectoPiensos(item);
    renderProyectoCola(item);
    renderProyectoEspera(item);
    // El tipo es obligatorio, así que no hay opción vacía. Se añade solo si este
    // proyecto todavía no tiene (los de antes): así el selector no aparenta un
    // tipo que no está puesto, pero una vez elegido ya no se puede volver atrás.
    fillTipoSelect(proyectoDetailTipo);
    if (!proyectoTipo(item)) {
      const aun = document.createElement("option");
      aun.value = "";
      aun.textContent = "Sin tipo";
      proyectoDetailTipo.insertBefore(aun, proyectoDetailTipo.firstChild);
    }
    proyectoDetailTipo.value = proyectoTipo(item);
    pintarSelectElegido(proyectoDetailTipo);
    proyectoDetailDiagram.checked = proyectoConDiagrama(item);
    renderProyectoObjetivos(item);
    proyectoDetailOverlay.hidden = false;
    document.body.classList.add("no-scroll");
    autoGrow(proyectoDetailTitle); // con el panel visible (si no, scrollHeight es 0)
  }

  /* Campo Objetivos: los objetivos a los que está asignado el proyecto (en su
     diagrama o pendiente de entrar en él), en el orden de su pestaña, cada uno
     en una chip con su × para sacarlo. Debajo, un selector con los que faltan
     para asignarlo a otro: no entra en el diagrama, se queda en sus
     "Pendientes" hasta que se añada desde la página del objetivo. */
  function renderProyectoObjetivos(item) {
    const orden = objetivosEnOrden();
    const esta = (o) => objetivoTieneProyecto(o, item.id);
    const suyos = orden.filter(esta);
    const faltan = orden.filter((o) => !esta(o));

    proyectoDetailObjetivos.innerHTML = "";
    proyectoDetailObjetivos.hidden = !suyos.length;
    suyos.forEach((o) => {
      const chip = document.createElement("span");
      chip.className = "proyecto-objetivo-chip";
      const txt = document.createElement("span");
      txt.className = "proyecto-objetivo-chip-text";
      txt.textContent = "🎯 " + objetivoNombre(o);
      chip.appendChild(txt);
      // Aún sin colocar en el diagrama
      if (objetivoPendientes(o).indexOf(item.id) !== -1) {
        chip.classList.add("is-pendiente");
        const pend = document.createElement("span");
        pend.className = "proyecto-objetivo-chip-pend";
        pend.textContent = "Pendiente";
        pend.title = "Falta añadirlo al diagrama del objetivo";
        chip.appendChild(pend);
      }
      const quitar = document.createElement("button");
      quitar.type = "button";
      quitar.className = "proyecto-objetivo-chip-quitar";
      quitar.textContent = "×";
      quitar.title = "Quitar de este objetivo";
      quitar.setAttribute("aria-label", "Quitar de " + o.text);
      quitar.addEventListener("click", () => {
        desasignarProyectoDeObjetivo(o.id, item.id);
        alCambiarObjetivosDe(item);
      });
      chip.appendChild(quitar);
      proyectoDetailObjetivos.appendChild(chip);
    });

    proyectoDetailObjetivoAdd.innerHTML = "";
    const primera = document.createElement("option");
    primera.value = "";
    primera.textContent = faltan.length
      ? "Añadir a un objetivo…"
      : objetivos.length
      ? "Ya está en todos los objetivos"
      : "Todavía no hay objetivos";
    proyectoDetailObjetivoAdd.appendChild(primera);
    faltan.forEach((o) => {
      const opt = document.createElement("option");
      opt.value = o.id;
      opt.textContent = objetivoNombre(o);
      proyectoDetailObjetivoAdd.appendChild(opt);
    });
    proyectoDetailObjetivoAdd.disabled = !faltan.length;
    proyectoDetailObjetivoAdd.value = "";
  }

  // Tras meterlo en un objetivo o sacarlo: el campo, y lo que enseña sus
  // objetivos (la chip "🎯 N", "Por objetivo", el byline de su página…)
  function alCambiarObjetivosDe(item) {
    renderProyectoObjetivos(item);
    renderProyectos();
  }

  proyectoDetailObjetivoAdd.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    const id = proyectoDetailObjetivoAdd.value;
    if (!item || !id) return;
    asignarProyectoAObjetivo(id, item.id);
    alCambiarObjetivosDe(item);
  });

  function closeProyectoDetail() {
    if (proyectoDetailOverlay.hidden) return;
    proyectoDetailOverlay.hidden = true;
    proyectoDetailId = null;
    document.body.classList.remove("no-scroll");
  }

  proyectoDetailClose.addEventListener("click", closeProyectoDetail);
  proyectoDetailOverlay.addEventListener("click", (e) => {
    if (e.target === proyectoDetailOverlay) closeProyectoDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !proyectoDetailOverlay.hidden)
      closeProyectoDetail();
  });

  // Título: en memoria mientras se escribe; se persiste al salir del campo.
  proyectoDetailTitle.addEventListener("input", () => {
    autoGrow(proyectoDetailTitle);
    const item = getProyectoDetailItem();
    const v = proyectoDetailTitle.value.trim();
    if (!item || !v) return;
    item.text = v;
    const el = proyectosListEl.querySelector(
      '.proyecto-item[data-id="' + item.id + '"] .proyecto-text'
    );
    if (el) el.textContent = v;
  });
  proyectoDetailTitle.addEventListener("blur", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    const v = proyectoDetailTitle.value.trim();
    if (v) {
      item.text = v;
      saveProyectos();
      renderProyectos();
      renderAllLists(); // el nombre sale en el byline de sus tareas
    } else {
      proyectoDetailTitle.value = item.text; // sin título no se guarda
    }
  });

  proyectoDetailCat.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    item.category = proyectoDetailCat.value;
    pintarSelectElegido(proyectoDetailCat);
    // Otra categoría: sus subcategorías son otras, así que se empieza sin una
    fillProyectoSubcatSelect(item.category, "");
    guardarProyectoCat();
  });

  // La subcategoría, o la categoría a secas si se quita
  proyectoDetailSubcat.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    item.category = proyectoDetailSubcat.value || proyectoDetailCat.value;
    pintarSelectElegido(proyectoDetailSubcat);
    guardarProyectoCat();
  });

  function guardarProyectoCat() {
    saveProyectos();
    renderProyectos();
    renderAllLists(); // el color va en el byline de sus tareas
  }

  // Tipo (obligatorio): elegir uno quita la opción "Sin tipo" de los de antes
  proyectoDetailTipo.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    const valor = proyectoDetailTipo.value;
    if (!valor) return; // "Sin tipo" no se elige, solo se abandona
    item.tipo = valor;
    const aun = proyectoDetailTipo.querySelector('option[value=""]');
    if (aun) aun.remove();
    pintarSelectElegido(proyectoDetailTipo);
    // Si el índice está filtrando por tipo, se sigue al proyecto a su nueva
    // pestaña. Filtrando por estado no hace falta: no se mueve de sitio.
    if (proyectosSel.eje === "tipo")
      proyectosSel = { eje: "tipo", id: proyectoTipo(item) };
    saveProyectos();
    renderProyectos();
  });

  // Apagar el diagrama deja el proyecto como si nunca lo hubiera tenido: se
  // borran las flechas (y con ellas el estado "Bloqueada": esas tareas pasan a
  // "Sin empezar") y también la colocación de los post-it. Volver a encenderlo
  // es empezar de cero, con las tarjetas otra vez en rejilla.
  proyectoDetailDiagram.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) {
      proyectoDetailDiagram.checked = true;
      return;
    }
    if (proyectoDetailDiagram.checked) {
      delete item.diagram; // encendido es lo normal: no hace falta guardarlo
    } else {
      const n = proyectoLinks(item).length;
      const aviso = n
        ? "Al desactivar el diagrama se borran sus " +
          n +
          " flecha(s) y la colocación de las tarjetas. Las tareas bloqueadas" +
          " pasarán a Sin empezar. ¿Continuar?"
        : "Al desactivar el diagrama se borra la colocación de las tarjetas." +
          " ¿Continuar?";
      if (!confirm(aviso)) {
        proyectoDetailDiagram.checked = true; // se deja como estaba
        return;
      }
      item.diagram = false;
      delete item.links;
      delete item.graph; // las posiciones de los post-it
    }
    saveProyectos();
    clearProyectoSel();
    renderProyectos();
    renderAllLists(); // las que estaban bloqueadas vuelven a sus listas
  });

  // Estado: mueve el proyecto a otra pestaña del índice. "En curso" es lo
  // normal y no se guarda. Al volver al índice se ve la pestaña de su estado
  // nuevo, para no perderle la pista.
  // Desorden en casa: marca el proyecto con su chip en el listado
  // En espera: el proyecto sale de su pestaña y se va a "En espera" (y sus
  // tareas, de las listas) hasta que se desmarque
  proyectoDetailEspera.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    if (proyectoDetailEspera.checked) item.enEspera = true;
    else {
      delete item.enEspera;
      // El motivo es de esta espera: no debe reaparecer en la siguiente
      delete item.esperaMotivo;
    }
    saveProyectos();
    renderProyectoEspera(item);
    renderProyectos();
    renderAllLists();
    if (proyectoDetailEspera.checked) proyectoDetailEsperaMotivo.focus();
  });

  proyectoDetailEsperaMotivo.addEventListener("input", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    const motivo = proyectoDetailEsperaMotivo.value.trim();
    if (motivo) item.esperaMotivo = motivo;
    else delete item.esperaMotivo;
    saveProyectos();
    renderProyectosIndex(); // sale en su byline
  });

  proyectoDetailDesorden.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    if (proyectoDetailDesorden.checked) item.desorden = true;
    else delete item.desorden;
    saveProyectos();
    renderProyectos();
    renderAllLists(); // el 🔥 de sus tareas
  });

  // Añadir a la cola: lo mismo que el ⏭️ de su fila en el índice
  proyectoDetailCola.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    setProyectoCola(item, proyectoDetailCola.checked);
    saveProyectos();
    renderProyectos();
  });

  // Destacado: el mismo `starred` que la ☆/★ de su fila en el índice
  proyectoDetailStarred.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    if (proyectoDetailStarred.checked) item.starred = true;
    else delete item.starred;
    saveProyectos();
    renderProyectos(); // índice, página del proyecto y post-it de sus objetivos
    renderAllLists(); // sus tareas salen (o dejan de salir) destacadas
  });

  // Plazo: el de por defecto ("Corto plazo") no se guarda
  proyectoDetailPlazo.addEventListener("click", (e) => {
    const b = e.target.closest(".task-tab");
    if (!b) return;
    const item = getProyectoDetailItem();
    if (!item) return;
    const valor = b.dataset.plazo;
    if (valor === proyectoPlazo(item)) return;
    if (valor === PROYECTO_PLAZO_DEF) delete item.plazo;
    else item.plazo = valor;
    saveProyectos();
    renderProyectoPlazo(item);
    renderProyectos();
  });

  proyectoDetailStatus.addEventListener("change", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    const valor = proyectoDetailStatus.value;
    setProyectoEstado(item, valor);
    renderProyectoCola(item);
    // Si el índice está filtrando por estado, se sigue al proyecto para no
    // perderlo de vista: a la pestaña de su estado nuevo si la tiene y, si no
    // (sin empezar / en espera / completado), a la de su tipo, donde sí sale.
    // Entre En curso y Empezado no se mueve: "Empezados" enseña los dos.
    if (
      proyectosSel.eje === "estado" &&
      !proyectoEnEstadoTab(item, proyectosEstadoSel())
    ) {
      const nuevo = { eje: "estado", id: proyectoEstado(item) };
      proyectosSel = proyectosTabExiste(nuevo)
        ? nuevo
        : { eje: "tipo", id: proyectoTipo(item) };
    }
    saveProyectos();
    renderProyectos();
    renderAllLists(); // el selector de proyecto de las tareas cambia
  });

  proyectoDetailDelete.addEventListener("click", () => {
    const item = getProyectoDetailItem();
    if (!item) return;
    const id = item.id;
    closeProyectoDetail();
    deleteProyecto(id);
  });

  /* ---------- Arranque tras iniciar sesión ---------- */
  function loadLegacy() {
    // Migración: importa las tareas de la antigua versión con localStorage.
    try {
      const raw = localStorage.getItem(LEGACY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  async function initLocal() {
    try {
      db = await openDB();
    } catch (e) {
      db = null;
    }
    let local = [];
    if (db) local = await idbGet(IDB_KEY);
    if (!local || !local.length) {
      const legacy = loadLegacy();
      if (legacy.length) {
        local = legacy;
        if (db) idbSet(IDB_KEY, local).catch(() => {});
      }
    }
    tasks = Array.isArray(local) ? local : [];
    if (backfillCompletedDates() && db) idbSet(IDB_KEY, tasks).catch(() => {});

    let localRecados = [];
    if (db) localRecados = await idbGet(IDB_KEY_RECADOS);
    recados = Array.isArray(localRecados) ? localRecados : [];

    // Pendientes ya no es una lista de la app: lo que quede guardado del
    // respaldo local se une a Tareas (ver `migrarPendientes`). La nube se
    // revisa aparte, en su listener, por si otro dispositivo aún no ha migrado.
    let localPendientes = [];
    if (db) localPendientes = await idbGet(IDB_KEY_PENDIENTES);
    pendientes = Array.isArray(localPendientes) ? localPendientes : [];
    migrarPendientes();

    let localCompras = [];
    if (db) localCompras = await idbGet(IDB_KEY_COMPRAS);
    compras = Array.isArray(localCompras) ? localCompras : [];

    let localDigital = [];
    if (db) localDigital = await idbGet(IDB_KEY_DIGITAL);
    digital = Array.isArray(localDigital) ? localDigital : [];

    let localDesarrollos = [];
    if (db) localDesarrollos = await idbGet(IDB_KEY_DESARROLLOS);
    desarrollos = Array.isArray(localDesarrollos) ? localDesarrollos : [];

    let localConFer = [];
    if (db) localConFer = await idbGet(IDB_KEY_CONFER);
    conFer = Array.isArray(localConFer) ? localConFer : [];

    let localSinTipo = [];
    if (db) localSinTipo = await idbGet(IDB_KEY_SIN_TIPO);
    sinTipo = Array.isArray(localSinTipo) ? localSinTipo : [];

    let localInbox = [];
    if (db) localInbox = await idbGet(IDB_KEY_INBOX);
    inbox = Array.isArray(localInbox) ? localInbox : [];

    let localProyectos = [];
    if (db) localProyectos = await idbGet(IDB_KEY_PROYECTOS);
    proyectos = Array.isArray(localProyectos) ? localProyectos : [];
    if (migrarProyectos(proyectos) && db)
      idbSet(IDB_KEY_PROYECTOS, proyectos).catch(() => {});

    // Las secciones las sustituyó el tipo: se limpia lo que quedara guardado
    if (db) idbSet(IDB_KEY_PRO_SECCIONES, null).catch(() => {});

    let localSecciones = [];
    if (db) localSecciones = await idbGet(IDB_KEY_SECCIONES_CURSO);
    seccionesCurso = Array.isArray(localSecciones) ? localSecciones : [];

    let localTl = [];
    if (db) localTl = await idbGet(IDB_KEY_TL_WIDGETS);
    tiempoLibreWidgets = Array.isArray(localTl) ? localTl : [];

    let localTlSec = [];
    if (db) localTlSec = await idbGet(IDB_KEY_TL_SECCIONES);
    tiempoLibreSecciones = Array.isArray(localTlSec) ? localTlSec : [];

    let localPersonales = [];
    if (db) localPersonales = await idbGet(IDB_KEY_PERSONALES);
    pestanasPersonales = Array.isArray(localPersonales) ? localPersonales : [];
    pintarNavPersonales();
    renderPersonal();

    let localProPersonales = [];
    if (db) localProPersonales = await idbGet(IDB_KEY_PRO_PERSONALES);
    proyectosPersonales = Array.isArray(localProPersonales)
      ? localProPersonales
      : [];
    proyectosPersonalesCargadas = true;

    if (db) {
      const localCal = await idbGet(IDB_KEY_CAL_IOS);
      if (localCal) calIOS = calIOSLeer(localCal);
    }
    let localOrden = [];
    if (db) localOrden = await idbGet(IDB_KEY_ORDEN_LISTAS);
    ordenListas = Array.isArray(localOrden) ? localOrden : [];
    aplicarOrdenListas();

    // Horarios de la Semana. Sin ninguno guardado aún, el primero, con las
    // horas del horario único de antes (si las había)
    let localHorarios = [];
    if (db) localHorarios = await idbGet(IDB_KEY_PLAN_HORARIOS);
    planHorarios = Array.isArray(localHorarios)
      ? localHorarios.map(planHorarioNorm).filter(Boolean)
      : [];
    if (!planHorarios.length) {
      let legado = null;
      if (db) legado = await idbGet(IDB_KEY_PLAN_HORARIO);
      planHorarios = [planHorarioPrincipal(legado)];
    }
    let localSel = null;
    if (db) localSel = await idbGet(IDB_KEY_PLAN_HORARIO_SEL);
    if (typeof localSel === "string") planHorarioSel = localSel;

    let localBloques = [];
    if (db) localBloques = await idbGet(IDB_KEY_PLAN_BLOQUES);
    planBloques = Array.isArray(localBloques)
      ? localBloques.filter(planBloqueValido)
      : [];

    let localObjetivos = [];
    if (db) localObjetivos = await idbGet(IDB_KEY_OBJETIVOS);
    objetivos = Array.isArray(localObjetivos) ? localObjetivos : [];
    let localObjSecciones = [];
    if (db) localObjSecciones = await idbGet(IDB_KEY_OBJ_SECCIONES);
    objetivoSecciones = Array.isArray(localObjSecciones)
      ? localObjSecciones
      : [];

    // Las categorías de los proyectos: lo guardado o, la primera vez, las de
    // siempre (así aparecen ya creadas las que se venían usando)
    let localCats = [];
    if (db) localCats = await idbGet(IDB_KEY_PRO_CATEGORIAS);
    proyectoCategorias =
      Array.isArray(localCats) && localCats.length
        ? localCats.filter((c) => c && c.id)
        : PRO_CATEGORIAS_DEF.map((c) => ({ ...c }));

    // Los tonos cambiados de la paleta (Sistema de diseño)
    let localPaleta = null;
    if (db) localPaleta = await idbGet(IDB_KEY_CAT_PALETA);
    catPaletaCambios =
      localPaleta && typeof localPaleta === "object" ? localPaleta : {};
    aplicarCatPaleta();

    let localPlegadas = [];
    if (db) localPlegadas = await idbGet(IDB_KEY_SECCIONES_PLEGADAS);
    seccionesPlegadas = new Set(
      Array.isArray(localPlegadas) ? localPlegadas : []
    );

    // La pestaña de Proyectos en la que se dejó la app
    // (con pestañas abiertas, la de la que está delante)
    const pestana = proPestanaDelante("proyectos");
    if (pestana)
      restaurarProyectosTab(pestana.sel.eje + ":" + pestana.sel.id);
    else if (db) restaurarProyectosTab(await idbGet(IDB_KEY_PROYECTOS_TAB));

    // Y el último "Agrupar por:" de la pestaña Tareas de un objetivo
    if (db) {
      const agrupar = await idbGet(IDB_KEY_OBJ_TAREAS_AGRUPAR);
      if (agrupar === "proyecto" || agrupar === "tipo")
        objetivoTareasAgruparPor = agrupar;
    }

    // Y el de Objetivos > Todos. Si se ha recargado sobre ella, ya está
    // pintada con el de por defecto: se repinta
    if (db) {
      const agruparObj = await idbGet(IDB_KEY_OBJETIVOS_AGRUPAR);
      if (
        (agruparObj === "categoria" || agruparObj === "estado") &&
        agruparObj !== objetivosAgrupar
      ) {
        objetivosAgrupar = agruparObj;
        if (enSeccionObjetivos()) renderProyectos();
      }
    }

    // Y la pestaña de Planificación en la que se estaba. Si se ha recargado
    // sobre ella, ya está pintada con la de por defecto: se repinta
    if (db) {
      const vista = await idbGet(IDB_KEY_PLAN_VISTA);
      if (
        (vista === "agenda" ||
          vista === "semana" ||
          vista === "calendario" ||
          vista === "listado") &&
        vista !== planVista
      ) {
        planVista = vista;
        renderPlanObjetivos();
      }
    }

    let localFijadas = [];
    if (db) localFijadas = await idbGet(IDB_KEY_HOY_FIJADAS);
    hoyFijadas = normalizeFijadas(localFijadas);

    let rawHoy;
    if (db) rawHoy = await idbGet(IDB_KEY_HOY);
    const parsedHoy = parseHoy(rawHoy);
    hoy = parsedHoy.items;
    hoyDay = parsedHoy.day;
    hoySections = parsedHoy.sections;

    let localAgenda = [];
    if (db) localAgenda = await idbGet(IDB_KEY_AGENDA);
    agenda = Array.isArray(localAgenda) ? localAgenda : [];

    let localDayOrder;
    if (db) localDayOrder = await idbGet(IDB_KEY_DAY_ORDER);
    dayOrder = parseDayOrder(localDayOrder);

    // El registro de borrados va antes de los listeners de la nube: en cuanto
    // llegue la primera lista hay que poder limpiarla.
    let localDeleted = [];
    if (db) localDeleted = await idbGet(IDB_KEY_DELETED);
    deletedIds = Array.isArray(localDeleted) ? localDeleted : [];
    if (pruneDeleted()) saveDeleted();

    // Cambios en tareas de lactancia que quedaron sin subir (sin conexión)
    let localLactOutbox = [];
    if (db) localLactOutbox = await idbGet(IDB_KEY_LACT_OUTBOX);
    lactOutbox = Array.isArray(localLactOutbox) ? localLactOutbox : [];

    let localPlanned = [];
    if (db) localPlanned = await idbGet(IDB_KEY_PLANNED);
    planned = Array.isArray(localPlanned) ? localPlanned : [];
    if (backfillPlannedCategory() && db)
      idbSet(IDB_KEY_PLANNED, planned).catch(() => {});

    renderTasksViews(); // pinta Tareas + Rutinas con el respaldo local
    renderRecados();
    renderCompras();
    renderDigital();
    renderDesarrollos();
    renderConFer();
    renderInbox();
    renderProyectos();
    renderHoy();
    renderAgenda();
    renderPlanned();
  }

  function startFirebaseSync() {
    fbReady = true;

    // Las secciones de Proyectos las sustituyó el tipo: su nodo ya no se lee ni
    // se escribe, así que se borra lo que quedara ahí de antes.
    fdb
      .ref(FB_ROOT + "/" + FB_KEY_PRO_SECCIONES)
      .remove()
      .catch(() => {});

    // Estado real de la conexión: `fbReady` seguía a true con el websocket
    // caído, y entonces se escribía en lactancia a partir de datos viejos.
    fdb.ref(".info/connected").on("value", (snap) => {
      fbOnline = !!snap.val();
      if (fbOnline) flushLactOutbox();
    });

    // La materialización de planificadas corre una sola vez por carga, cuando
    // ya han llegado los primeros datos de la nube de tasks Y planned (y otra
    // vez en cada cambio de día, desde el reloj de `startApp`).
    let tasksSynced = false;
    let plannedSynced = false;
    function maybeMaterialize() {
      if (tasksSynced && plannedSynced && !materializationDone) {
        materializationDone = true;
        runPlannedMaterialization();
      }
    }

    /* Migración de una sola vez: las tareas de Tareas con Formato "Digital"
       pasan a la lista Digital (como al cambiarles el Tipo a mano: mismo
       objeto, mismo id, y conservan su `formato`). Espera a tener delante lo
       de la nube de las dos listas, y la marca `migraciones/formatoDigital`
       de la nube hace que corra en un solo dispositivo y una sola vez: las que
       se marquen como Digital después se quedan en Tareas. */
    let digitalSynced = false;
    let formatoDigitalHecho = false;
    function maybeMigrarFormatoDigital() {
      if (!tasksSynced || !digitalSynced || formatoDigitalHecho) return;
      formatoDigitalHecho = true;
      const marca = fdb.ref(FB_ROOT + "/migraciones/formatoDigital");
      marca
        .once("value")
        .then((snap) => {
          if (snap.val()) return;
          const mover = tasks.filter(
            (t) => t.formato === "digital" && !t.sourcePlannedId
          );
          if (mover.length) {
            const ids = new Set(mover.map((t) => t.id));
            tasks = tasks.filter((t) => !ids.has(t.id));
            digital = mover.concat(digital);
            save();
            saveDigital();
            renderAllLists();
          }
          return marca.set(true);
        })
        .catch((e) =>
          showError("Al migrar: " + (e && e.message ? e.message : e))
        );
    }

    /* Migración de una sola vez, al llegar el estado "En curso": los proyectos
       Empezados y destacados (los que el diagrama de un objetivo ya enseñaba
       como En curso) pasan a él, y conservan la estrella. Las pestañas
       personalizadas que filtraban por Empezado pasan a pedir los dos, para
       seguir enseñando lo mismo. Espera a la nube de los dos, y la marca
       `migraciones/estadoEnCurso` hace que corra en un solo dispositivo. */
    let proyectosSynced = false;
    let proPersonalesSynced = false;
    let estadoEnCursoHecho = false;
    function maybeMigrarEstadoEnCurso() {
      if (!proyectosSynced || !proPersonalesSynced || estadoEnCursoHecho) return;
      estadoEnCursoHecho = true;
      const marca = fdb.ref(FB_ROOT + "/migraciones/estadoEnCurso");
      marca
        .once("value")
        .then((snap) => {
          if (snap.val()) return;
          const pasan = proyectos.filter(
            (p) => p.starred && proyectoEstado(p) === "curso"
          );
          pasan.forEach((p) => setProyectoEstado(p, "encurso"));
          if (pasan.length) saveProyectos();
          const pestanas = proyectosPersonales.filter((pt) => {
            const e = proPersonalFiltroDe(pt).estados;
            return e.indexOf("curso") !== -1 && e.indexOf("encurso") === -1;
          });
          pestanas.forEach((pt) => {
            pt.filtro.estados = ["encurso"].concat(
              proPersonalFiltroDe(pt).estados
            );
          });
          if (pestanas.length) saveProyectosPersonales();
          if (pasan.length || pestanas.length) renderProyectos();
          return marca.set(true);
        })
        .catch((e) =>
          showError("Al migrar: " + (e && e.message ? e.message : e))
        );
    }

    let first = true;
    const ref = fdb.ref(FB_ROOT + "/" + FB_KEY);
    ref.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw)
          ? raw
          : raw
          ? Object.values(raw)
          : [];
        // La nube puede traer de vuelta algo que ya se borró en este
        // dispositivo (ver "Borrados definitivos"): se quita antes de nada.
        const remote = applyDeleted(llegan);
        const revividas = remote !== llegan;
        // Si la nube está vacía pero este dispositivo ya tiene datos, súbelos
        // para no perderlos (primera sincronización).
        if (first && remote.length === 0 && tasks.length > 0) {
          first = false;
          ref.set(tasks).catch(() => {});
          return;
        }
        first = false;
        tasks = remote;
        const migrated = backfillCompletedDates();
        if (db) idbSet(IDB_KEY, tasks).catch(() => {}); // respaldo local al día
        // Sube la migración y, si la nube traía borrados, la lista ya limpia
        if (migrated || revividas) save();
        clearError();
        renderTasksViews();
        // Agenda y "Durante el día" también pintan tareas (con fecha de hoy o
        // de rutinas con "Añadir a Hoy"): hay que repintarlas.
        renderAgenda();
        renderHoyView();
        renderProyectos(); // cambia el número de tareas por proyecto
        tasksSynced = true;
        maybeMaterialize();
        maybeMigrarFormatoDigital();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Segundo listener: tareas planificadas
    let firstP = true;
    const refP = fdb.ref(FB_ROOT + "/" + FB_KEY_PLANNED);
    refP.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan); // ver "Borrados definitivos"
        const revividas = remote !== llegan;
        if (firstP && remote.length === 0 && planned.length > 0) {
          firstP = false;
          refP.set(planned).catch(() => {});
          return;
        }
        firstP = false;
        planned = remote;
        const migratedP = backfillPlannedCategory();
        if (db) idbSet(IDB_KEY_PLANNED, planned).catch(() => {});
        // Sube la migración y, si la nube traía borrados, la lista ya limpia
        if (migratedP || revividas) savePlanned();
        clearError();
        renderPlanned();
        renderHoyView(); // la sección de Hoy de una copia puede venir de su rutina
        plannedSynced = true;
        maybeMaterialize();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Tercer listener: recados (segunda lista, sin materialización)
    let firstR = true;
    const refR = fdb.ref(FB_ROOT + "/" + FB_KEY_RECADOS);
    refR.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan); // ver "Borrados definitivos"
        if (firstR && remote.length === 0 && recados.length > 0) {
          firstR = false;
          refR.set(recados).catch(() => {});
          return;
        }
        firstR = false;
        recados = remote;
        if (db) idbSet(IDB_KEY_RECADOS, recados).catch(() => {});
        if (remote !== llegan) saveRecados(); // sube la lista ya sin lo borrado
        clearError();
        renderRecados();
        renderProyectos(); // cambia el número de tareas por proyecto
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Pendientes ya no es una lista de la app: su nodo solo se lee para vaciarlo
    // en Tareas. Se queda escuchando (no `once`) porque un dispositivo que
    // todavía no se haya actualizado puede volver a escribir ahí.
    const refPen = fdb.ref(FB_ROOT + "/" + FB_KEY_PENDIENTES);
    refPen.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        pendientes = applyDeleted(llegan); // ver "Borrados definitivos"
        if (!migrarPendientes()) return;
        clearError();
        renderTasksViews(); // las migradas ya salen en Tareas
        renderProyectos(); // cambia el número de tareas por proyecto
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: compras (cuarta lista)
    let firstCom = true;
    const refCom = fdb.ref(FB_ROOT + "/" + FB_KEY_COMPRAS);
    refCom.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan); // ver "Borrados definitivos"
        if (firstCom && remote.length === 0 && compras.length > 0) {
          firstCom = false;
          refCom.set(compras).catch(() => {});
          return;
        }
        firstCom = false;
        compras = remote;
        if (db) idbSet(IDB_KEY_COMPRAS, compras).catch(() => {});
        if (remote !== llegan) saveCompras(); // ya sin lo borrado
        clearError();
        renderCompras();
        renderProyectos(); // cambia el número de tareas por proyecto
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listeners: Digital, Desarrollos y Con Fer (iguales que el de compras)
    [
      {
        key: FB_KEY_DIGITAL,
        idb: IDB_KEY_DIGITAL,
        get: () => digital,
        set: (v) => (digital = v),
        save: saveDigital,
        render: renderDigital,
        // La migración del Formato "Digital" espera a esta lista
        alSincronizar: () => {
          digitalSynced = true;
          maybeMigrarFormatoDigital();
        },
      },
      {
        key: FB_KEY_DESARROLLOS,
        idb: IDB_KEY_DESARROLLOS,
        get: () => desarrollos,
        set: (v) => (desarrollos = v),
        save: saveDesarrollos,
        render: renderDesarrollos,
      },
      {
        key: FB_KEY_CONFER,
        idb: IDB_KEY_CONFER,
        get: () => conFer,
        set: (v) => (conFer = v),
        save: saveConFer,
        render: renderConFer,
      },
    ].forEach((l) => {
      let first = true;
      const ref = fdb.ref(FB_ROOT + "/" + l.key);
      ref.on(
        "value",
        (snap) => {
          const raw = snap.val();
          const llegan = Array.isArray(raw)
            ? raw
            : raw
            ? Object.values(raw)
            : [];
          const remote = applyDeleted(llegan); // ver "Borrados definitivos"
          if (first && remote.length === 0 && l.get().length > 0) {
            first = false;
            ref.set(l.get()).catch(() => {});
            return;
          }
          first = false;
          l.set(remote);
          if (db) idbSet(l.idb, remote).catch(() => {});
          if (remote !== llegan) l.save(); // ya sin lo borrado
          clearError();
          l.render();
          renderProyectos(); // cambia el número de tareas por proyecto
          if (l.alSincronizar) l.alSincronizar();
        },
        (err) =>
          showError(
            "Al leer la nube: " + (err && err.message ? err.message : err)
          )
      );
    });

    // Listener: tareas sin tipo (solo se ven dentro de su proyecto)
    let firstSt = true;
    const refSt = fdb.ref(FB_ROOT + "/" + FB_KEY_SIN_TIPO);
    refSt.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan); // ver "Borrados definitivos"
        if (firstSt && remote.length === 0 && sinTipo.length > 0) {
          firstSt = false;
          refSt.set(sinTipo).catch(() => {});
          return;
        }
        firstSt = false;
        sinTipo = remote;
        if (db) idbSet(IDB_KEY_SIN_TIPO, sinTipo).catch(() => {});
        if (remote !== llegan) saveSinTipo(); // ya sin lo borrado
        clearError();
        renderProyectos(); // su única vista es la página del proyecto
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: Inbox (tareas aún sin tipo)
    let firstInb = true;
    const refInb = fdb.ref(FB_ROOT + "/" + FB_KEY_INBOX);
    refInb.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan); // ver "Borrados definitivos"
        if (firstInb && remote.length === 0 && inbox.length > 0) {
          firstInb = false;
          refInb.set(inbox).catch(() => {});
          return;
        }
        firstInb = false;
        inbox = remote;
        if (db) idbSet(IDB_KEY_INBOX, inbox).catch(() => {});
        if (remote !== llegan) saveInbox(); // ya sin lo borrado
        clearError();
        renderInbox();
        renderProyectos(); // cambia el número de tareas por proyecto
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: proyectos (título, enlaces en `apps`)
    let firstPro = true;
    const refPro = fdb.ref(FB_ROOT + "/" + FB_KEY_PROYECTOS);
    refPro.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan); // ver "Borrados definitivos"
        if (firstPro && remote.length === 0 && proyectos.length > 0) {
          firstPro = false;
          refPro.set(proyectos).catch(() => {});
          proyectosSynced = true;
          maybeMigrarEstadoEnCurso();
          return;
        }
        firstPro = false;
        proyectos = remote;
        // Lo archivado de antes pasa a "Completado", y se sube ya migrado
        const migrados = migrarProyectos(proyectos);
        if (db) idbSet(IDB_KEY_PROYECTOS, proyectos).catch(() => {});
        if (remote !== llegan || migrados) saveProyectos(); // ya limpio
        clearError();
        renderProyectos();
        renderAllLists(); // sus nombres salen en el byline de las tareas
        proyectosSynced = true;
        maybeMigrarEstadoEnCurso();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: eventos del calendario de iOS (los escribe el atajo)
    fdb.ref(FB_ROOT + "/" + FB_KEY_CAL_IOS).on(
      "value",
      (snap) => {
        const raw = snap.val();
        calIOS = calIOSLeer(raw);
        if (db) idbSet(IDB_KEY_CAL_IOS, raw || {}).catch(() => {});
        renderAgenda();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: orden de las listas. Sin nada en la nube, sube el de aquí
    let firstOrden = true;
    const refOrden = fdb.ref(FB_ROOT + "/" + FB_KEY_ORDEN_LISTAS);
    refOrden.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const remote = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        if (firstOrden && remote.length === 0 && ordenListas.length > 0) {
          firstOrden = false;
          refOrden.set(ordenListas).catch(() => {});
          return;
        }
        firstOrden = false;
        ordenListas = remote.filter((v) => typeof v === "string");
        if (db) idbSet(IDB_KEY_ORDEN_LISTAS, ordenListas).catch(() => {});
        aplicarOrdenListas();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: horarios de Planificación > Semana (con tumbas). Sin nada en
    // la nube, sube los de aquí; si aquí solo está el primero sin tocar, lo
    // siembra antes con las horas del horario único de antes, que pudo
    // llegar a la nube desde otro dispositivo.
    let firstHorarios = true;
    const refHorarios = fdb.ref(FB_ROOT + "/" + FB_KEY_PLAN_HORARIOS);
    refHorarios.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan);
        if (firstHorarios && remote.length === 0) {
          firstHorarios = false;
          const soloPrincipal =
            planHorarios.length === 1 &&
            planHorarios[0].id === PLAN_HORARIO_PRINCIPAL &&
            !planBloques.length;
          if (!soloPrincipal) {
            savePlanHorarios();
            return;
          }
          fdb
            .ref(FB_ROOT + "/" + FB_KEY_PLAN_HORARIO)
            .once("value")
            .then((legado) => {
              if (planHorarioValido(legado.val()))
                planHorarios = [planHorarioPrincipal(legado.val())];
            })
            .catch(() => {})
            .then(() => {
              savePlanHorarios();
              renderPlanObjetivos();
            });
          return;
        }
        firstHorarios = false;
        planHorarios = remote.map(planHorarioNorm).filter(Boolean);
        if (!planHorarios.length) planHorarios = [planHorarioPrincipal(null)];
        if (db) idbSet(IDB_KEY_PLAN_HORARIOS, planHorarios).catch(() => {});
        if (remote !== llegan) savePlanHorarios(); // ya sin lo quitado
        renderPlanObjetivos();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: bloques de Planificación > Semana (con tumbas, como los
    // widgets de Tiempo libre)
    let firstBloques = true;
    const refBloques = fdb.ref(FB_ROOT + "/" + FB_KEY_PLAN_BLOQUES);
    refBloques.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan);
        if (firstBloques && remote.length === 0 && planBloques.length > 0) {
          firstBloques = false;
          refBloques.set(planBloques).catch(() => {});
          return;
        }
        firstBloques = false;
        planBloques = remote.filter(planBloqueValido);
        if (db) idbSet(IDB_KEY_PLAN_BLOQUES, planBloques).catch(() => {});
        if (remote !== llegan) savePlanBloques(); // ya sin lo quitado
        renderPlanObjetivos();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: widgets de "Tiempo libre". Quitar uno apunta su tumba, así
    // que un widget quitado sin conexión no vuelve.
    let firstTl = true;
    const refTl = fdb.ref(FB_ROOT + "/" + FB_KEY_TL_WIDGETS);
    refTl.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan);
        if (firstTl && remote.length === 0 && tiempoLibreWidgets.length > 0) {
          firstTl = false;
          refTl.set(tiempoLibreWidgets).catch(() => {});
          return;
        }
        firstTl = false;
        tiempoLibreWidgets = remote.filter((w) => w && w.id && w.lista);
        if (db) idbSet(IDB_KEY_TL_WIDGETS, tiempoLibreWidgets).catch(() => {});
        if (remote !== llegan) saveTiempoLibre(); // ya sin lo quitado
        renderTiempoLibre();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: pestañas personalizadas de Proyectos (ídem)
    let firstProPersonales = true;
    const refProPersonales = fdb.ref(FB_ROOT + "/" + FB_KEY_PRO_PERSONALES);
    refProPersonales.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan);
        if (
          firstProPersonales &&
          remote.length === 0 &&
          proyectosPersonales.length > 0
        ) {
          firstProPersonales = false;
          refProPersonales.set(proyectosPersonales).catch(() => {});
          proPersonalesSynced = true;
          maybeMigrarEstadoEnCurso();
          return;
        }
        firstProPersonales = false;
        proyectosPersonales = remote.filter((x) => x && x.id);
        if (db)
          idbSet(IDB_KEY_PRO_PERSONALES, proyectosPersonales).catch(() => {});
        if (remote !== llegan) saveProyectosPersonales(); // ya sin lo borrado
        renderProyectosIndex();
        proPersonalesSynced = true;
        maybeMigrarEstadoEnCurso();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: pestañas personalizadas de Tareas (con tumbas, como los
    // widgets de Tiempo libre)
    let firstPersonales = true;
    const refPersonales = fdb.ref(FB_ROOT + "/" + FB_KEY_PERSONALES);
    refPersonales.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan);
        if (firstPersonales && remote.length === 0 && pestanasPersonales.length > 0) {
          firstPersonales = false;
          personalesSync = true;
          refPersonales.set(pestanasPersonales).catch(() => {});
          return;
        }
        firstPersonales = false;
        personalesSync = true;
        pestanasPersonales = remote.filter((x) => x && x.id);
        if (db) idbSet(IDB_KEY_PERSONALES, pestanasPersonales).catch(() => {});
        if (remote !== llegan) savePersonales(); // ya sin lo borrado
        pintarNavPersonales();
        renderPersonal();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: secciones de "Tiempo libre" (con tumbas, como los widgets)
    let firstTlSec = true;
    const refTlSec = fdb.ref(FB_ROOT + "/" + FB_KEY_TL_SECCIONES);
    refTlSec.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan);
        if (firstTlSec && remote.length === 0 && tiempoLibreSecciones.length > 0) {
          firstTlSec = false;
          refTlSec.set(tiempoLibreSecciones).catch(() => {});
          return;
        }
        firstTlSec = false;
        tiempoLibreSecciones = remote.filter((s) => s && s.id);
        if (db)
          idbSet(IDB_KEY_TL_SECCIONES, tiempoLibreSecciones).catch(() => {});
        if (remote !== llegan) saveTlSecciones();
        renderTiempoLibre();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: secciones de la antigua pestaña "En curso" de Proyectos. Ya no
    // se ven ni se editan, pero sus datos se conservan (y van en la copia).
    let firstSec = true;
    const refSec = fdb.ref(FB_ROOT + "/" + FB_KEY_SECCIONES_CURSO);
    refSec.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const remote = Array.isArray(raw)
          ? raw
          : raw
          ? Object.values(raw)
          : [];
        if (firstSec && remote.length === 0 && seccionesCurso.length > 0) {
          firstSec = false;
          refSec.set(seccionesCurso).catch(() => {});
          return;
        }
        firstSec = false;
        seccionesCurso = remote.filter((s) => s && s.id);
        if (db) idbSet(IDB_KEY_SECCIONES_CURSO, seccionesCurso).catch(() => {});
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listeners: objetivos y sus secciones (pestaña "Objetivos" de Proyectos)
    [
      {
        key: FB_KEY_OBJETIVOS,
        get: () => objetivos,
        set: (v) => (objetivos = v),
        idb: IDB_KEY_OBJETIVOS,
        save: saveObjetivos,
      },
      {
        key: FB_KEY_OBJ_SECCIONES,
        get: () => objetivoSecciones,
        set: (v) => (objetivoSecciones = v),
        idb: IDB_KEY_OBJ_SECCIONES,
        save: saveObjetivoSecciones,
      },
    ].forEach((nodo) => {
      let primera = true;
      const ref = fdb.ref(FB_ROOT + "/" + nodo.key);
      ref.on(
        "value",
        (snap) => {
          const raw = snap.val();
          const llegan = (
            Array.isArray(raw) ? raw : raw ? Object.values(raw) : []
          ).filter((x) => x && x.id);
          const remote = applyDeleted(llegan); // ver "Borrados definitivos"
          if (primera && remote.length === 0 && nodo.get().length > 0) {
            primera = false;
            ref.set(nodo.get()).catch(() => {});
            return;
          }
          primera = false;
          nodo.set(remote);
          if (db) idbSet(nodo.idb, remote).catch(() => {});
          if (remote !== llegan) nodo.save(); // ya limpio
          renderProyectos(); // también la página de un objetivo abierto
          repintarListasPorObjetivos();
          // Y el campo Objetivos de los ajustes de un proyecto, si están abiertos
          const enAjustes = getProyectoDetailItem();
          if (enAjustes) renderProyectoObjetivos(enAjustes);
        },
        (err) =>
          showError(
            "Al leer la nube: " + (err && err.message ? err.message : err)
          )
      );
    });

    // Listener: categorías de los proyectos
    let firstCat = true;
    const refCat = fdb.ref(FB_ROOT + "/" + FB_KEY_PRO_CATEGORIAS);
    refCat.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const remote = (
          Array.isArray(raw) ? raw : raw ? Object.values(raw) : []
        ).filter((c) => c && c.id);
        // Nube vacía: se sube lo que haya aquí (la primera vez, la semilla)
        if (firstCat && !remote.length && proyectoCategorias.length) {
          firstCat = false;
          refCat.set(proyectoCategorias).catch(() => {});
          return;
        }
        firstCat = false;
        proyectoCategorias = remote;
        if (db)
          idbSet(IDB_KEY_PRO_CATEGORIAS, proyectoCategorias).catch(() => {});
        renderProyectos();
        renderProyectoCatsEditor();
        renderAllLists(); // su color sale en el byline de sus tareas
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: tonos de la paleta de categorías (los edita el Sistema de
    // diseño; aquí solo se leen)
    fdb.ref(FB_ROOT + "/" + FB_KEY_CAT_PALETA).on(
      "value",
      (snap) => {
        const raw = snap.val();
        catPaletaCambios = raw && typeof raw === "object" ? raw : {};
        if (db) idbSet(IDB_KEY_CAT_PALETA, catPaletaCambios).catch(() => {});
        aplicarCatPaleta();
        renderProyectos();
        renderProyectoCatsEditor();
        renderAllLists();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: agenda (tareas por día de la semana)
    let firstAg = true;
    const refAg = fdb.ref(FB_ROOT + "/" + FB_KEY_AGENDA);
    refAg.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const llegan = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        const remote = applyDeleted(llegan); // ver "Borrados definitivos"
        if (firstAg && remote.length === 0 && agenda.length > 0) {
          firstAg = false;
          refAg.set(agenda).catch(() => {});
          return;
        }
        firstAg = false;
        agenda = remote;
        if (db) idbSet(IDB_KEY_AGENDA, agenda).catch(() => {});
        if (remote !== llegan) saveAgenda(); // sube la lista ya sin lo borrado
        clearError();
        renderAgenda();
        renderHoyView(); // "Durante el día" muestra estas tareas
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: orden manual de cada día (común a Agenda y "Durante el día")
    let firstDo = true;
    const refDo = fdb.ref(FB_ROOT + "/" + FB_KEY_DAY_ORDER);
    refDo.on(
      "value",
      (snap) => {
        const remote = parseDayOrder(snap.val());
        if (
          firstDo &&
          !Object.keys(remote).length &&
          Object.keys(dayOrder).length
        ) {
          firstDo = false;
          refDo.set(dayOrder).catch(() => {});
          return;
        }
        firstDo = false;
        dayOrder = remote;
        if (db) idbSet(IDB_KEY_DAY_ORDER, dayOrder).catch(() => {});
        clearError();
        renderAgenda();
        renderHoyView();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listener: tareas de otras apps fijadas a "Durante el día"
    let firstFij = true;
    const refFij = fdb.ref(FB_ROOT + "/" + FB_KEY_HOY_FIJADAS);
    refFij.on(
      "value",
      (snap) => {
        const raw = snap.val();
        const remote = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        if (firstFij && remote.length === 0 && hoyFijadas.length > 0) {
          firstFij = false;
          refFij.set(hoyFijadas).catch(() => {});
          return;
        }
        firstFij = false;
        hoyFijadas = normalizeFijadas(remote); // texto o {k,d}
        // Si la normalización tiró claves del formato viejo, sube la lista ya
        // limpia: si no, cada carga volvería a recibirlas y a filtrarlas.
        if (hoyFijadas.length !== remote.length) saveHoyFijadas();
        if (db) idbSet(IDB_KEY_HOY_FIJADAS, hoyFijadas).catch(() => {});
        clearError();
        renderHoyView(); // lo único que depende del fijado
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Quinto listener: tareas de "Hoy" (secciones mañana/tarde)
    let firstH = true;
    const refH = fdb.ref(FB_ROOT + "/" + FB_KEY_HOY);
    refH.on(
      "value",
      (snap) => {
        const parsed = parseHoy(snap.val());
        // Nube vacía pero este dispositivo tiene tareas o secciones propias → sube
        if (firstH && parsed.items.length === 0 && !hoyIsEmpty()) {
          firstH = false;
          saveHoy();
          return;
        }
        firstH = false;
        hoy = applyDeleted(parsed.items); // ver "Borrados definitivos"
        const revividasHoy = hoy !== parsed.items;
        hoyDay = parsed.day;
        hoySections = parsed.sections;
        renderPlanned(); // la pastilla de las rutinas lleva su sección
        if (db) idbSet(IDB_KEY_HOY, snap.val()).catch(() => {});
        clearError();
        hoyReady = true;
        if (revividasHoy) saveHoy(); // sube el nodo ya sin lo borrado
        // Una sola vez por carga y ya con los datos de la nube delante, para
        // no escribir sobre un estado a medio sincronizar.
        if (!doneLogsLimpios) {
          doneLogsLimpios = true;
          if (limpiarDoneLogs()) saveHoy();
        }
        resetHoyIfNewDay(); // resetea "done" si ha cambiado el día
        renderHoy();
      },
      (err) =>
        showError("Al leer la nube: " + (err && err.message ? err.message : err))
    );

    // Listeners de App lactancia (solo lectura salvo cuando el usuario actúa).
    // No hacen "first empty upload": esos nodos no son nuestros.
    LACT_NODES.forEach((node) => {
      fdb.ref(LACT_ROOT + "/" + node).on(
        "value",
        (snap) => {
          const raw = snap.val();
          const remote = Array.isArray(raw)
            ? raw
            : raw
            ? Object.values(raw)
            : [];
          lactRemoto[node] = remote; // lo que hay en la nube, tal cual
          lactSynced[node] = true;
          // Encima, los cambios locales que aún no han podido subir, para que
          // no parpadeen mientras esperan a la reconexión.
          lactRaw[node] = aplicarLactOutbox(node, remote);
          flushLactOutbox();
          clearError();
          renderRutinas(); // "durante el día" de lactancia vive en Cuanto antes
          renderHoyView(); // las de la extracción, en su sección de Hoy
        },
        (err) =>
          showError(
            "Al leer lactancia: " + (err && err.message ? err.message : err)
          )
      );
    });

    // Listener de App tareas (raíz `tasks`): sus tareas de Cristina van a Rutinas.
    fdb.ref(AT_ROOT).on(
      "value",
      (snap) => {
        const raw = snap.val();
        atRaw = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        clearError();
        reconcileFijadasDone(); // pone al día el "completada" de las fijadas
        renderRutinas();
        // También Hoy: sus tareas fijadas se pintan en "Durante el día", y
        // hasta que llega este snapshot `atareasPending()` está vacío.
        renderHoyView();
        atGenListo.tasks = true;
        maybeGenerarAppTareas();
      },
      (err) =>
        showError(
          "Al leer App tareas: " + (err && err.message ? err.message : err)
        )
    );

    // Plantillas de App tareas: solo para la previsión semanal de Planificadas
    fdb.ref(AT_DETAIL_ROOT).on(
      "value",
      (snap) => {
        const raw = snap.val();
        atDetailRaw = Array.isArray(raw) ? raw : raw ? Object.values(raw) : [];
        atDetailKeys = Array.isArray(raw)
          ? raw.map((_, i) => String(i))
          : raw
          ? Object.keys(raw)
          : [];
        if (plannedTab === "semana") renderPlannedWeek();
        renderAgenda(); // los días futuros enseñan estas plantillas
        // Su "Añadir a Hoy" decide qué tareas suyas van a "Durante el día"
        reconcileFijadasDone();
        renderRutinas();
        renderHoyView();
        atGenListo.detail = true;
        maybeGenerarAppTareas();
      },
      (err) =>
        showError(
          "Al leer App tareas: " + (err && err.message ? err.message : err)
        )
    );

    // Registro de App tareas de las ocurrencias ya creadas: lo necesita la
    // generación de sus tareas del día (`maybeGenerarAppTareas`).
    fdb.ref("daily-log").on(
      "value",
      (snap) => {
        const raw = snap.val();
        atLogRaw = raw && typeof raw === "object" ? raw : {};
        atGenListo.log = true;
        maybeGenerarAppTareas();
      },
      (err) =>
        showError(
          "Al leer el registro de App tareas: " +
            (err && err.message ? err.message : err)
        )
    );
  }

  async function startApp() {
    if (appStarted) return;
    appStarted = true;
    await initLocal(); // respaldo local → pinta ya
    startFirebaseSync(); // engancha la nube
    // Reloj: comprueba cada minuto por si se cruza la medianoche con la app
    // abierta (en el móvil puede llevar días sin recargarse).
    let ultimoDia = todayISO();
    setInterval(() => {
      // Reseteo de "Hoy". Va aparte porque puede llegar tarde: si la nube tardó
      // en sincronizar, el día ya había cambiado cuando `hoyReady` se puso.
      if (resetHoyIfNewDay()) renderHoy();
      // App tareas cambia de día en UTC, no a la medianoche local: se mira
      // cada minuto (no hace nada si hoy ya se generó).
      maybeGenerarAppTareas();
      const dia = todayISO();
      if (dia === ultimoDia) return;
      ultimoDia = dia;
      // Día nuevo: nacen las copias de las rutinas que tocan hoy y se repinta
      // todo lo que depende de la fecha. La Agenda, además, pasa sola a la
      // semana del calendario en curso: al cruzar de domingo a lunes entran las
      // rutinas de la semana nueva y se van las de la anterior.
      if (materializationDone) runPlannedMaterialization();
      renderTasksViews();
      renderHoyView();
      renderAgenda();
    }, 60000);
  }

  /* ---------- Autenticación ---------- */
  fauth.onAuthStateChanged((user) => {
    const loading = document.getElementById("auth-loading");
    const loginOverlay = document.getElementById("login-overlay");
    const appRoot = document.getElementById("app-root");
    if (loading) loading.hidden = true;
    if (user) {
      if (loginOverlay) loginOverlay.hidden = true;
      if (appRoot) appRoot.hidden = false;
      const emailEl = document.getElementById("session-email");
      if (emailEl) emailEl.textContent = user.email || "";
      startApp();
    } else {
      if (loginOverlay) loginOverlay.hidden = false;
      if (appRoot) appRoot.hidden = true;
    }
  });

  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    const errorEl = document.getElementById("login-error");
    errorEl.textContent = "";
    try {
      await fauth.signInWithEmailAndPassword(email, password);
    } catch (err) {
      errorEl.textContent = "Email o contraseña incorrectos";
    }
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    fauth.signOut().then(() => location.reload());
  });

  // Vista inicial según el hash de la URL (#hoy, #tareas, …). Va al final, con
  // todas las constantes ya inicializadas (evita el error de TDZ al pintar Hoy).
  applyHash();
})();
