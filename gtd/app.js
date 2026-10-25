// --- Navigation ---
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
// Recordar la sección activa entre recargas.
const ACTIVE_SECTION_KEY = 'gtd2r-active-section';

function activateSection(target) {
  const btn = document.querySelector(`.nav-btn[data-section="${target}"]`);
  if (!btn) return;
  navButtons.forEach(b => b.classList.remove('active'));
  sections.forEach(s => s.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(target).classList.add('active');
  localStorage.setItem(ACTIVE_SECTION_KEY, target);
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => activateSection(btn.dataset.section));
});

// Restaurar la última sección visitada al cargar.
const savedSection = localStorage.getItem(ACTIVE_SECTION_KEY);
if (savedSection && document.getElementById(savedSection)) {
  activateSection(savedSection);
}

// --- Applications ---
// Almacenamiento en IndexedDB (separado de localStorage y con mucha más
// capacidad), para poder guardar las imágenes de los iconos sin problema.
// Base propia de la copia de Recordatorios (no la `gtd2` de App GTD 2): es la
// caché local de lo que hay en Firebase, ver sync.js.
const DB_NAME = 'gtd2-recordatorios';
const STORE = 'apps';
const CAT_STORE = 'categories';
const TYPE_STORE = 'types';
const TASK_TYPE_STORE = 'taskTypes';
const UBI_STORE = 'ubicaciones';
const UBI_SECTION_STORE = 'ubiSections';
const DISP_STORE = 'dispositivos';
const DISP_SECTION_STORE = 'dispSections';
const PHYS_TYPE_STORE = 'physTypes';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 8);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(CAT_STORE)) {
        db.createObjectStore(CAT_STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(TYPE_STORE)) {
        db.createObjectStore(TYPE_STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(TASK_TYPE_STORE)) {
        db.createObjectStore(TASK_TYPE_STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(UBI_STORE)) {
        db.createObjectStore(UBI_STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(UBI_SECTION_STORE)) {
        db.createObjectStore(UBI_SECTION_STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(DISP_STORE)) {
        db.createObjectStore(DISP_STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(DISP_SECTION_STORE)) {
        db.createObjectStore(DISP_SECTION_STORE, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(PHYS_TYPE_STORE)) {
        db.createObjectStore(PHYS_TYPE_STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadApps() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(STORE, 'readonly').objectStore(STORE).getAll();
    req.onsuccess = () => {
      // Orden manual (campo `order`); las apps sin orden caen al final según
      // su id (así las nuevas aparecen las últimas).
      const apps = req.result;
      apps.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(apps);
    };
    req.onerror = () => reject(req.error);
  });
}

async function saveApp(app) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    // put() inserta si no hay id y actualiza si lo hay (keyPath: 'id').
    const req = db.transaction(STORE, 'readwrite').objectStore(STORE).put(app);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deleteApp(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(STORE, 'readwrite').objectStore(STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// --- Render ---
const appsGrid = document.getElementById('apps-grid');

// Icono real de la app o, si no tiene, un placeholder generado con su inicial.
function placeholderIcon(name) {
  const letter = (name || '?').trim().charAt(0).toUpperCase() || '?';
  const esc = letter.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">` +
    `<rect width="96" height="96" rx="20" fill="#e5e5e0"/>` +
    `<text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="44" font-weight="600" fill="#6c7086">${esc}</text>` +
    `</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function getAppIcon(app) {
  return app.icon || placeholderIcon(app.name);
}

// Áreas GTD como columnas de la tabla de Aplicaciones (relación inversa: qué
// tipos referencian cada app en cada área). `source` elige la colección de
// tipos ('types' = tipos normales, 'taskTypes' = tipos de Tareas); `appsKey`,
// el campo de enlaces.
const APP_GTD_AREAS = [
  { label: 'Bandeja de entrada', appsKey: 'apps', source: 'types' },
  { label: 'Tareas', appsKey: 'apps', source: 'taskTypes' },
  { label: 'Proyectos', appsKey: 'proyectosApps', source: 'types' },
  { label: 'Incubadora', appsKey: 'incubadoraApps', source: 'types' },
  { label: 'Archivador', appsKey: 'archivadorApps', source: 'types' },
  { label: 'Listas de control', appsKey: 'listasApps', source: 'types' },
];

// Mapa appId -> tipos que la referencian en el campo `appsKey`.
function buildTypesByApp(types, appsKey) {
  const m = new Map();
  types.forEach(type => {
    getTypeApps(type, appsKey).forEach(id => {
      if (!m.has(id)) m.set(id, []);
      m.get(id).push(type);
    });
  });
  return m;
}

// Celda con los tipos (chips) que referencian una app en un área, o «—».
function buildTypesChipCell(typesList) {
  const cell = document.createElement('td');
  if (!typesList || typesList.length === 0) {
    cell.innerHTML = '<span class="cell-empty">—</span>';
    return cell;
  }
  const wrap = document.createElement('div');
  wrap.className = 'cell-chips';
  typesList.forEach(type => {
    const chip = document.createElement('span');
    chip.className = 'app-card-type';
    chip.textContent = type.name;
    wrap.appendChild(chip);
  });
  cell.appendChild(wrap);
  return cell;
}

function renderApps(apps, types, taskTypes) {
  // Una columna por área GTD; cada una con su mapa app -> tipos.
  const sourceByKey = { types, taskTypes };
  const areaMaps = APP_GTD_AREAS.map(area => buildTypesByApp(sourceByKey[area.source], area.appsKey));

  appsGrid.innerHTML = '';

  if (apps.length === 0) {
    appsGrid.innerHTML = '<div class="apps-empty">No hay aplicaciones todavía. Añádelas con «+ Añadir aplicación».</div>';
    return;
  }

  const table = document.createElement('table');
  table.className = appsEdit ? 'apps-table' : 'apps-table readonly';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Aplicación', ...APP_GTD_AREAS.map(a => a.label)].forEach(label => {
    const th = document.createElement('th');
    th.textContent = label;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  const tbody = document.createElement('tbody');
  table.appendChild(thead);
  table.appendChild(tbody);

  apps.forEach(app => {
    const row = document.createElement('tr');
    row.className = 'app-row';
    row.draggable = appsEdit;
    row.dataset.appId = app.id;

    // Columna «Aplicación»: tirador (solo edición) + icono + nombre.
    const appCell = document.createElement('td');
    appCell.className = 'app-cell';
    const handleHtml = appsEdit ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    appCell.innerHTML = `<div class="app-cell-inner">${handleHtml}<img class="app-cell-icon" src="${getAppIcon(app)}" alt="" /><span class="app-cell-name"></span></div>`;
    appCell.querySelector('.app-cell-name').textContent = app.name;
    row.appendChild(appCell);

    // Una columna por área GTD con los tipos que referencian la app.
    areaMaps.forEach(map => row.appendChild(buildTypesChipCell(map.get(app.id))));

    // Editar/eliminar (modal) y reordenar solo en modo edición.
    if (appsEdit) {
      appCell.querySelector('.drag-handle').addEventListener('click', e => e.stopPropagation());
      row.addEventListener('click', () => openModal(app));

      // Reordenar filas: reposiciona en vivo al arrastrar y persiste al soltar.
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(app.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.appId));
        reorderApps(ids);
      });
    }

    tbody.appendChild(row);
  });

  appsGrid.appendChild(table);
}

async function refreshApps() {
  const [apps, types, taskTypes] = await Promise.all([loadApps(), loadTypes(), loadTaskTypes()]);
  renderApps(apps, types, taskTypes);
}

// Persiste el nuevo orden de las apps (reordenado por drag & drop).
async function reorderApps(orderedIds) {
  const byId = new Map((await loadApps()).map(a => [a.id, a]));
  for (let i = 0; i < orderedIds.length; i++) {
    const a = byId.get(orderedIds[i]);
    if (a && a.order !== i) await saveApp({ ...a, order: i });
  }
}

// Modo edición de la pestaña Aplicaciones: habilita añadir, reordenar y editar/
// eliminar (como en Bandejas de entrada). En lectura, la tabla es solo consulta.
let appsEdit = false;
const btnEditApps = document.getElementById('btn-edit-apps');
btnEditApps.addEventListener('click', () => {
  appsEdit = !appsEdit;
  btnEditApps.textContent = appsEdit ? 'Listo' : 'Editar';
  document.getElementById('btn-add-app').hidden = !appsEdit;
  refreshApps();
});

// --- Modal ---
const modalOverlay = document.getElementById('modal-overlay');
const btnAddApp = document.getElementById('btn-add-app');
const btnCancel = document.getElementById('btn-cancel');
const btnSave = document.getElementById('btn-save');
const appName = document.getElementById('app-name');
const appIcon = document.getElementById('app-icon');
const uploadArea = document.getElementById('upload-area');
const uploadPlaceholder = document.getElementById('upload-placeholder');
const uploadPreview = document.getElementById('upload-preview');
const appModalTitle = document.getElementById('app-modal-title');
const appBtnDelete = document.getElementById('app-btn-delete');

let iconDataUrl = null;
let editingAppId = null;
// Callback opcional al crear una app nueva (p. ej. desde el modal de bandeja),
// para seleccionarla automáticamente en el contexto desde el que se abrió.
let appCreatedCallback = null;

function openModal(app = null, opts = {}) {
  resetForm();
  appCreatedCallback = opts.onCreated || null;
  // Al abrirse sobre otro modal (p. ej. el de bandeja), se apila por encima.
  modalOverlay.classList.toggle('stacked', !!opts.stacked);
  if (app) {
    // Modo edición: precargar nombre e icono.
    editingAppId = app.id;
    appModalTitle.textContent = 'Editar aplicación';
    appBtnDelete.classList.remove('hidden');
    appName.value = app.name;
    // Solo mostrar la previsualización si la app tiene un icono real subido;
    // si no, se deja el área de subida vacía (el icono es opcional).
    if (app.icon) {
      iconDataUrl = app.icon;
      uploadPreview.src = app.icon;
      uploadPreview.classList.remove('hidden');
      uploadPlaceholder.classList.add('hidden');
    }
  } else {
    editingAppId = null;
    appModalTitle.textContent = 'Nueva aplicación';
    appBtnDelete.classList.add('hidden');
  }
  modalOverlay.classList.remove('hidden');
  appName.focus();
}

function closeModal() {
  modalOverlay.classList.add('hidden');
  modalOverlay.classList.remove('stacked');
  appCreatedCallback = null;
  resetForm();
}

function resetForm() {
  appName.value = '';
  appIcon.value = '';
  iconDataUrl = null;
  editingAppId = null;
  uploadPreview.src = '';
  uploadPreview.classList.add('hidden');
  uploadPlaceholder.classList.remove('hidden');
  appName.classList.remove('input-error');
  uploadArea.classList.remove('upload-error');
}

btnAddApp.addEventListener('click', () => openModal());
btnCancel.addEventListener('click', closeModal);
appBtnDelete.addEventListener('click', async () => {
  if (editingAppId == null) return;
  if (!confirm('¿Eliminar esta aplicación?')) return;
  await deleteApp(editingAppId);
  closeModal();
  refreshApps();
  refreshBandejas();
  refreshTareas();
  refreshTipos();
  refreshArchivador();
  refreshIncubadora();
  refreshProyectos();
  refreshListas();
  refreshPlanes();
});
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

appIcon.addEventListener('change', () => {
  const file = appIcon.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    iconDataUrl = reader.result;
    uploadPreview.src = iconDataUrl;
    uploadPreview.classList.remove('hidden');
    uploadPlaceholder.classList.add('hidden');
    uploadArea.classList.remove('upload-error');
  };
  reader.readAsDataURL(file);
});

btnSave.addEventListener('click', async () => {
  const name = appName.value.trim();
  if (!name) {
    appName.classList.add('input-error');
    return;
  }

  // El icono es opcional: si no se sube ninguno, se guarda null y al pintar
  // se genera un placeholder con la inicial del nombre (getAppIcon).
  const app = { name, icon: iconDataUrl };
  if (editingAppId != null) app.id = editingAppId;
  const isNew = editingAppId == null;
  const appId = await saveApp(app);
  // Capturar el callback antes de cerrar, que lo limpia.
  const onCreated = appCreatedCallback;
  closeModal();
  refreshApps();
  refreshBandejas();
  refreshTareas();
  refreshTipos();
  refreshArchivador();
  refreshIncubadora();
  refreshProyectos();
  refreshListas();
  refreshPlanes();
  if (isNew && onCreated) onCreated(appId);
});

// --- Types (Ajustes) ---
async function loadTypes() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(TYPE_STORE, 'readonly').objectStore(TYPE_STORE).getAll();
    req.onsuccess = () => {
      // Orden manual (campo `order`); los tipos sin orden asignado caen al
      // final según su id (así los nuevos aparecen los últimos).
      const types = req.result;
      types.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(types);
    };
    req.onerror = () => reject(req.error);
  });
}

async function saveType(type) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    // put() inserta si no hay id y actualiza si lo hay (keyPath: 'id').
    const req = db.transaction(TYPE_STORE, 'readwrite').objectStore(TYPE_STORE).put(type);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deleteType(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(TYPE_STORE, 'readwrite').objectStore(TYPE_STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// --- Task types (pestaña «Tareas» de Ajustes) ---
// Colección independiente de los tipos de Bandejas; misma funcionalidad, pero
// de momento no se usa en ningún otro sitio de la app.
async function loadTaskTypes() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(TASK_TYPE_STORE, 'readonly').objectStore(TASK_TYPE_STORE).getAll();
    req.onsuccess = () => {
      // Orden manual (campo `order`); los que no lo tengan caen al final por id.
      const types = req.result;
      types.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(types);
    };
    req.onerror = () => reject(req.error);
  });
}

async function saveTaskType(type) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(TASK_TYPE_STORE, 'readwrite').objectStore(TASK_TYPE_STORE).put(type);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deleteTaskType(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(TASK_TYPE_STORE, 'readwrite').objectStore(TASK_TYPE_STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// --- Tipos físicos (pestaña «Físicos» de Ajustes) ---
// Colección independiente; misma funcionalidad que Tipos/Tareas.
async function loadPhysTypes() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(PHYS_TYPE_STORE, 'readonly').objectStore(PHYS_TYPE_STORE).getAll();
    req.onsuccess = () => {
      const types = req.result;
      types.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(types);
    };
    req.onerror = () => reject(req.error);
  });
}

async function savePhysType(type) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(PHYS_TYPE_STORE, 'readwrite').objectStore(PHYS_TYPE_STORE).put(type);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deletePhysType(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(PHYS_TYPE_STORE, 'readwrite').objectStore(PHYS_TYPE_STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// --- Settings modal ---
const btnSettings = document.getElementById('btn-settings');
const settingsOverlay = document.getElementById('settings-modal-overlay');
const settingsBtnClose = document.getElementById('settings-btn-close');
const settingsNav = document.getElementById('settings-nav');

// Persiste el nuevo orden de los tipos físicos (reordenados por drag & drop).
async function reorderPhysTypes(orderedIds) {
  const byId = new Map((await loadPhysTypes()).map(t => [t.id, t]));
  for (let i = 0; i < orderedIds.length; i++) {
    const t = byId.get(orderedIds[i]);
    if (t && t.order !== i) await savePhysType({ ...t, order: i });
  }
  refreshFisicosOverview();
  refreshBandejasFisicas();
  refreshMaterialesFisicos();
  refreshIncubadoraFisicas();
  refreshArchivadorFisicas();
  refreshUbicaciones();
}

// Persiste el nuevo orden de los task types (reordenados por drag & drop en
// Ajustes › Tareas o en la propia pestaña Tareas).
async function reorderTaskTypes(orderedIds) {
  const byId = new Map((await loadTaskTypes()).map(t => [t.id, t]));
  for (let i = 0; i < orderedIds.length; i++) {
    const t = byId.get(orderedIds[i]);
    if (t && t.order !== i) await saveTaskType({ ...t, order: i });
  }
  refreshTareas();
  refreshTareasOverview();
}

function setSettingsPanel(panel) {
  settingsNav.querySelectorAll('.settings-nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.panel === panel);
  });
  document.querySelectorAll('.settings-panel').forEach(p => {
    p.classList.toggle('active', p.id === 'settings-panel-' + panel);
  });
}

function openSettings() {
  settingsOverlay.classList.remove('hidden');
  setSettingsPanel('datos');
}

function closeSettings() {
  settingsOverlay.classList.add('hidden');
}

btnSettings.addEventListener('click', openSettings);
settingsBtnClose.addEventListener('click', closeSettings);
settingsOverlay.addEventListener('click', e => {
  if (e.target === settingsOverlay) closeSettings();
});
settingsNav.addEventListener('click', e => {
  const btn = e.target.closest('.settings-nav-btn');
  if (btn) setSettingsPanel(btn.dataset.panel);
});

// --- Ajustes › Datos: exportar / importar todos los datos (IndexedDB) ---
// Exporta todos los object stores de la base de datos a un archivo JSON.
// Si el navegador soporta la File System Access API, deja elegir la ubicación
// (se pide el selector antes del volcado, para conservar la activación de usuario).
async function exportData() {
  const filename = `gtd2-datos-${new Date().toISOString().slice(0, 10)}.json`;

  let fileHandle = null;
  if (window.showSaveFilePicker) {
    try {
      fileHandle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{ description: 'Archivo JSON', accept: { 'application/json': ['.json'] } }],
      });
    } catch (e) {
      if (e && e.name === 'AbortError') return; // el usuario canceló el diálogo
      throw e;
    }
  }

  const db = await openDB();
  const storeNames = [...db.objectStoreNames];
  const stores = {};
  await Promise.all(storeNames.map(name => new Promise((resolve, reject) => {
    const req = db.transaction(name, 'readonly').objectStore(name).getAll();
    req.onsuccess = () => { stores[name] = req.result; resolve(); };
    req.onerror = () => reject(req.error);
  })));
  const json = JSON.stringify({ app: 'gtd2', version: 1, exportedAt: new Date().toISOString(), stores }, null, 2);

  // Con selector de ubicación: escribir en el archivo elegido.
  if (fileHandle) {
    const writable = await fileHandle.createWritable();
    await writable.write(json);
    await writable.close();
    return;
  }

  // Reserva (navegadores sin File System Access API): descarga clásica.
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Importa un archivo exportado: reemplaza el contenido de cada store y recarga.
async function importData(file) {
  let payload;
  try {
    payload = JSON.parse(await file.text());
  } catch {
    alert('El archivo no es un JSON válido.');
    return;
  }
  const stores = payload && payload.stores;
  if (!stores || typeof stores !== 'object') {
    alert('El archivo no contiene datos válidos.');
    return;
  }
  if (!confirm('Al importar se reemplazarán todos los datos actuales. ¿Continuar?')) return;

  const db = await openDB();
  const names = [...db.objectStoreNames];
  for (const name of names) {
    if (!Array.isArray(stores[name])) continue;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(name, 'readwrite');
      const os = tx.objectStore(name);
      os.clear();
      stores[name].forEach(item => os.put(item));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
  alert('Datos importados correctamente.');
  location.reload();
}

const btnExportData = document.getElementById('btn-export-data');
const btnImportData = document.getElementById('btn-import-data');
const importDataFile = document.getElementById('import-data-file');
btnExportData.addEventListener('click', () => { exportData().catch(() => alert('No se pudo exportar.')); });
btnImportData.addEventListener('click', () => importDataFile.click());
importDataFile.addEventListener('change', () => {
  const file = importDataFile.files[0];
  if (file) importData(file).catch(() => alert('No se pudo importar.'));
  importDataFile.value = '';
});

// --- Type editor modal ---
const typeModalOverlay = document.getElementById('type-modal-overlay');
const typeModalTitle = document.getElementById('type-modal-title');
const typeName = document.getElementById('type-name');
const typeBtnDelete = document.getElementById('type-btn-delete');
const typeBtnCancel = document.getElementById('type-btn-cancel');
const typeBtnSave = document.getElementById('type-btn-save');

let editingTypeId = null;

// Cada «target» encapsula sobre qué colección opera el editor y qué refrescar
// después. Así el mismo modal sirve para «Tipos» (Bandejas) y «Tareas».
const TYPE_TARGETS = {
  tipos: {
    load: loadTypes,
    save: saveType,
    del: deleteType,
    render: () => {},
    afterChange: () => { refreshBandejas(); refreshApps(); refreshTipos(); refreshPlanes(); refreshIncubadora(); refreshArchivador(); refreshListas(); refreshDispositivos(); },
  },
  tareas: {
    load: loadTaskTypes,
    save: saveTaskType,
    del: deleteTaskType,
    render: () => {},
    afterChange: () => { refreshTareas(); refreshTareasOverview(); refreshApps(); },
  },
  fisicos: {
    load: loadPhysTypes,
    save: savePhysType,
    del: deletePhysType,
    render: () => {},
    afterChange: () => { refreshFisicosOverview(); refreshBandejasFisicas(); refreshMaterialesFisicos(); refreshIncubadoraFisicas(); refreshArchivadorFisicas(); refreshUbicaciones(); },
  },
};
let currentTypeTarget = 'tipos';

function openTypeModal(type = null, targetKey = 'tipos') {
  currentTypeTarget = targetKey;
  resetTypeForm();
  if (type) {
    editingTypeId = type.id;
    typeModalTitle.textContent = 'Editar tipo';
    typeBtnDelete.classList.remove('hidden');
    typeName.value = type.name;
  } else {
    editingTypeId = null;
    typeModalTitle.textContent = 'Nuevo tipo';
    typeBtnDelete.classList.add('hidden');
  }
  typeModalOverlay.classList.remove('hidden');
  typeName.focus();
}

function closeTypeModal() {
  typeModalOverlay.classList.add('hidden');
  resetTypeForm();
}

function resetTypeForm() {
  typeName.value = '';
  editingTypeId = null;
  typeName.classList.remove('input-error');
}

typeBtnCancel.addEventListener('click', closeTypeModal);
typeBtnDelete.addEventListener('click', async () => {
  if (editingTypeId == null) return;
  if (!confirm('¿Eliminar este tipo?')) return;
  const target = TYPE_TARGETS[currentTypeTarget];
  await target.del(editingTypeId);
  closeTypeModal();
  target.render();
  target.afterChange();
});
typeModalOverlay.addEventListener('click', e => {
  if (e.target === typeModalOverlay) closeTypeModal();
});

typeBtnSave.addEventListener('click', async () => {
  const name = typeName.value.trim();
  if (!name) {
    typeName.classList.add('input-error');
    return;
  }

  const target = TYPE_TARGETS[currentTypeTarget];
  let type;
  if (editingTypeId != null) {
    // Preservar el resto de campos del tipo (p. ej. las apps asignadas).
    const existing = (await target.load()).find(t => t.id === editingTypeId) || {};
    type = { ...existing, id: editingTypeId, name };
  } else {
    type = { name };
  }
  await target.save(type);
  closeTypeModal();
  target.render();
  target.afterChange();
});

// --- Bandejas de entrada (una sección por Tipo) ---
const bandejasContainer = document.getElementById('bandejas-container');

// Apps enlazadas a un tipo (array de ids). `key` selecciona el campo, para
// que un mismo Tipo pueda tener enlaces independientes por área (p. ej. `apps`
// para Bandejas y `archivadorApps` para Archivador).
function getTypeApps(type, key = 'apps') {
  return Array.isArray(type[key]) ? type[key] : [];
}

// Estado (vista + modo edición) de las tablas «Por tipo» de cada pestaña.
// La vista alterna 'tipo' | 'app'; el modo edición muestra los botones de
// asignar y las «×» de las apps.
const typeTableUI = {
  bandejas:   { view: 'tipo', edit: false },
  tareas:     { view: 'tipo', edit: false },
  proyectos:  { view: 'tipo', edit: false },
  incubadora: { view: 'tipo', edit: false },
  archivador: { view: 'tipo', edit: false },
};

function renderBandejas(types, apps, dispositivos, ubicaciones) {
  renderBandejasByType(types, apps, dispositivos, ubicaciones);
}

// Los tres grupos de la columna «Ubicaciones» de Bandejas. Cada grupo tiene su
// propio campo de enlaces en el Tipo y su propio origen en el picker.
const BANDEJA_GROUPS = [
  { collectionKey: 'tipos',               appsKey: 'apps',                label: 'Aplicaciones', assignLabel: '+ Asignar aplicación', source: 'apps' },
  { collectionKey: 'bandejaDispositivos', appsKey: 'bandejaDispositivos', label: 'Dispositivos', assignLabel: '+ Asignar dispositivo', source: 'dispositivos' },
];

// Colecciones de tipos que usan la tabla «Tipo · Aplicaciones». Cada una
// define sobre qué store opera, cómo reordenar y qué refrescar tras cambios.
// `syncApps` indica si los cambios afectan a la pestaña Aplicaciones (los
// task types de «Tareas» no se muestran allí, así que no la refrescan).
const APP_TYPE_COLLECTIONS = {
  tipos: {
    load: loadTypes,
    save: saveType,
    appsKey: 'apps',
    reorder: reorderTypes,
    refresh: () => { refreshBandejas(); refreshTipos(); },
    syncApps: true,
  },
  // Grupos «Dispositivos» y «Espacios» de la columna de Bandejas. Mismos Tipos
  // (mismo store), pero con enlaces independientes en campos propios.
  bandejaDispositivos: {
    load: loadTypes,
    save: saveType,
    appsKey: 'bandejaDispositivos',
    reorder: reorderTypes,
    refresh: () => { refreshBandejas(); refreshTipos(); refreshDispositivos(); },
    syncApps: false,
  },
  bandejaEspacios: {
    load: loadTypes,
    save: saveType,
    appsKey: 'bandejaEspacios',
    reorder: reorderTypes,
    refresh: () => { refreshBandejas(); refreshTipos(); },
    syncApps: false,
  },
  tareas: {
    load: loadTaskTypes,
    save: saveTaskType,
    appsKey: 'apps',
    reorder: reorderTaskTypes,
    refresh: () => { refreshTareas(); refreshTareasOverview(); },
    syncApps: true,
  },
  // Mismos Tipos que «tipos» (mismo store), pero los enlaces se guardan en un
  // campo aparte (`archivadorApps`), independientes de los de Bandejas.
  archivador: {
    load: loadTypes,
    save: saveType,
    appsKey: 'archivadorApps',
    reorder: reorderTypes,
    refresh: () => { refreshArchivador(); refreshTipos(); },
    syncApps: true,
  },
  // Ídem para Incubadora, con enlaces independientes en `incubadoraApps`.
  incubadora: {
    load: loadTypes,
    save: saveType,
    appsKey: 'incubadoraApps',
    reorder: reorderTypes,
    refresh: () => { refreshIncubadora(); refreshTipos(); },
    syncApps: true,
  },
  // Ídem para Proyectos, con enlaces independientes en `proyectosApps`.
  proyectos: {
    load: loadTypes,
    save: saveType,
    appsKey: 'proyectosApps',
    reorder: reorderTypes,
    refresh: () => { refreshProyectos(); refreshTipos(); },
    syncApps: true,
  },
  // Columna «Listas de control» de la vista general «Digitales» (tipos
  // normales), con enlaces independientes en `listasApps`.
  tiposListas: {
    load: loadTypes,
    save: saveType,
    appsKey: 'listasApps',
    reorder: reorderTypes,
    refresh: () => { refreshTipos(); refreshListas(); },
    syncApps: true,
  },
  // Grupos «Dispositivos» de cada columna de «Digitales» (tipos normales), con
  // un campo de enlaces de dispositivos independiente por área. La «Bandeja de
  // entrada» reutiliza `bandejaDispositivos` (compartido con la pestaña Bandejas).
  proyectosDispositivos: {
    load: loadTypes,
    save: saveType,
    appsKey: 'proyectosDispositivos',
    reorder: reorderTypes,
    refresh: () => { refreshTipos(); refreshDispositivos(); },
    syncApps: false,
  },
  incubadoraDispositivos: {
    load: loadTypes,
    save: saveType,
    appsKey: 'incubadoraDispositivos',
    reorder: reorderTypes,
    refresh: () => { refreshTipos(); refreshIncubadora(); refreshDispositivos(); },
    syncApps: false,
  },
  archivadorDispositivos: {
    load: loadTypes,
    save: saveType,
    appsKey: 'archivadorDispositivos',
    reorder: reorderTypes,
    refresh: () => { refreshTipos(); refreshArchivador(); refreshDispositivos(); },
    syncApps: false,
  },
  listasDispositivos: {
    load: loadTypes,
    save: saveType,
    appsKey: 'listasDispositivos',
    reorder: reorderTypes,
    refresh: () => { refreshTipos(); refreshDispositivos(); },
    syncApps: false,
  },
  // Columnas de la vista general «Físicos»: operan sobre los tipos físicos
  // (store propio), con un campo de enlaces independiente por área.
  fisicosBandeja: {
    load: loadPhysTypes,
    save: savePhysType,
    appsKey: 'apps',
    reorder: reorderPhysTypes,
    refresh: () => { refreshFisicosOverview(); refreshBandejasFisicas(); refreshUbicaciones(); },
    syncApps: false,
  },
  fisicosProyectos: {
    load: loadPhysTypes,
    save: savePhysType,
    appsKey: 'proyectosApps',
    reorder: reorderPhysTypes,
    refresh: () => { refreshFisicosOverview(); refreshUbicaciones(); },
    syncApps: false,
  },
  fisicosIncubadora: {
    load: loadPhysTypes,
    save: savePhysType,
    appsKey: 'incubadoraApps',
    reorder: reorderPhysTypes,
    refresh: () => { refreshFisicosOverview(); refreshIncubadoraFisicas(); refreshUbicaciones(); },
    syncApps: false,
  },
  fisicosArchivador: {
    load: loadPhysTypes,
    save: savePhysType,
    appsKey: 'archivadorApps',
    reorder: reorderPhysTypes,
    refresh: () => { refreshFisicosOverview(); refreshArchivadorFisicas(); refreshUbicaciones(); },
    syncApps: false,
  },
  fisicosListas: {
    load: loadPhysTypes,
    save: savePhysType,
    appsKey: 'listasApps',
    reorder: reorderPhysTypes,
    refresh: () => { refreshFisicosOverview(); refreshUbicaciones(); },
    syncApps: false,
  },
  // «Planes de proyectos»: tipos Digitales (normales) × aplicaciones, en un
  // campo propio (`planesApps`), independiente de «Materiales digitales».
  planes: {
    load: loadTypes,
    save: saveType,
    appsKey: 'planesApps',
    reorder: reorderTypes,
    refresh: () => refreshPlanes(),
    syncApps: false,
  },
  // «Materiales de proyectos físicos»: tipos Físicos × espacios (ubicaciones),
  // en un campo propio (`materialesFisicosApps`).
  fisicosMateriales: {
    load: loadPhysTypes,
    save: savePhysType,
    appsKey: 'materialesFisicosApps',
    reorder: reorderPhysTypes,
    refresh: () => refreshMaterialesFisicos(),
    syncApps: false,
  },
};

// Chip (app) tras el cual insertar el arrastrado, según la posición X del
// cursor (contenedor flex con wrap; se ignora el propio chip arrastrado).
function getChipAfter(container, x) {
  let result = null;
  let closest = -Infinity;
  container.querySelectorAll('.bandeja-app:not(.chip-dragging)').forEach(chip => {
    const box = chip.getBoundingClientRect();
    const offset = x - (box.left + box.width / 2);
    if (offset < 0 && offset > closest) {
      closest = offset;
      result = chip;
    }
  });
  return result;
}

// Persiste el nuevo orden de las apps asignadas a un tipo.
async function reorderTypeApps(collectionKey, typeId, orderedAppIds) {
  const col = APP_TYPE_COLLECTIONS[collectionKey];
  const type = (await col.load()).find(t => t.id === typeId);
  if (!type) return;
  type[col.appsKey] = orderedAppIds;
  await col.save(type);
  col.refresh();
  if (col.syncApps) refreshApps();
}

// Tabla genérica «Tipo · Aplicaciones», reutilizada por Bandejas (vista «Por
// tipo») y por la pestaña Tareas. `collectionKey` selecciona la colección.
function renderTypeAppsTable(container, collectionKey, types, apps, emptyMsg, editMode, gateReorder = false, hideEmptyInRead = false, opts = {}) {
  const col = APP_TYPE_COLLECTIONS[collectionKey];
  const appsById = new Map(apps.map(a => [a.id, a]));
  // Personalización opcional del origen/etiquetas (por defecto, aplicaciones).
  const colLabel = opts.colLabel || 'Aplicaciones';
  const pickerSource = opts.source || 'apps';
  const assignLabel = opts.assignLabel || '+ Asignar aplicación';
  const emptyCellText = opts.emptyCellText || 'Sin aplicaciones asignadas';
  // Si `gateReorder`, el reordenar por drag & drop solo está activo en edición.
  const canReorder = !gateReorder || editMode;
  container.innerHTML = '';

  if (types.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = emptyMsg;
    container.appendChild(empty);
    return;
  }

  // En modo lectura, opcionalmente ocultar los tipos sin apps asignadas.
  const visibleTypes = (hideEmptyInRead && !editMode)
    ? types.filter(t => getTypeApps(t, col.appsKey).length > 0)
    : types;
  if (visibleTypes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Ningún tipo tiene aplicaciones asignadas. Pulsa «Editar» para asignarlas.';
    container.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Tipo</th>
        <th></th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  table.querySelectorAll('thead th')[1].textContent = colLabel;
  const tbody = table.querySelector('tbody');

  visibleTypes.forEach(type => {
    const row = document.createElement('tr');
    row.className = 'bandeja-row';
    row.draggable = canReorder;
    row.dataset.typeId = type.id;

    // Columna «Tipo». El tirador para reordenar solo se muestra si canReorder.
    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    const handleHtml = canReorder ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    typeCell.innerHTML = `<div class="bandeja-type-inner">${handleHtml}<span class="bandeja-type-name"></span></div>`;
    typeCell.querySelector('.bandeja-type-name').textContent = type.name;

    // Columna «Aplicaciones»: apps asignadas + botón para asignar.
    const appsCell = document.createElement('td');
    const cell = document.createElement('div');
    cell.className = 'bandeja-cell';

    const appsWrap = document.createElement('div');
    appsWrap.className = 'bandeja-cell-apps';
    const assigned = getTypeApps(type, col.appsKey).map(id => appsById.get(id)).filter(Boolean);
    if (assigned.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'cell-empty';
      empty.textContent = emptyCellText;
      appsWrap.appendChild(empty);
    } else {
      assigned.forEach(app => {
        const chip = document.createElement('div');
        chip.className = 'bandeja-app';
        chip.dataset.appId = app.id;
        // «×» para quitar solo en modo edición.
        const removeBtn = editMode
          ? '<button class="bandeja-app-remove" type="button" title="Quitar" aria-label="Quitar">×</button>'
          : '';
        // Tirador de arrastre (solo en edición) para indicar que se reordena.
        const handle = editMode
          ? '<span class="drag-handle" aria-hidden="true">⠿</span>'
          : '';
        // Subetiqueta opcional (p. ej. la sección de un espacio).
        const subHtml = app.sub ? '<span class="bandeja-app-sub"></span>' : '';
        // La imagen no arrastrable, para que el arrastre use el chip completo.
        chip.innerHTML = `${handle}<img class="bandeja-app-icon" src="" alt="" draggable="false" /><span class="bandeja-app-name"></span>${subHtml}${removeBtn}`;
        chip.querySelector('.bandeja-app-icon').src = getAppIcon(app);
        chip.querySelector('.bandeja-app-name').textContent = app.name;
        if (app.sub) chip.querySelector('.bandeja-app-sub').textContent = app.sub;
        if (editMode) {
          chip.querySelector('.bandeja-app-remove').addEventListener('click', () => removeAppFromType(collectionKey, type.id, app.id));
          // Reordenar las apps dentro del tipo por drag & drop.
          chip.draggable = true;
          chip.addEventListener('dragstart', e => {
            e.stopPropagation(); // no iniciar el arrastre de la fila (tipo)
            chip.classList.add('chip-dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(app.id));
          });
          chip.addEventListener('dragend', e => {
            e.stopPropagation();
            chip.classList.remove('chip-dragging');
            const ids = [...appsWrap.querySelectorAll('.bandeja-app')].map(c => Number(c.dataset.appId));
            reorderTypeApps(collectionKey, type.id, ids);
          });
        }
        appsWrap.appendChild(chip);
      });
      if (editMode) {
        appsWrap.addEventListener('dragover', e => {
          const dragging = appsWrap.querySelector('.chip-dragging');
          if (!dragging) return; // arrastre de fila (tipo): lo gestiona la fila
          e.preventDefault();
          e.stopPropagation();
          const after = getChipAfter(appsWrap, e.clientX);
          if (after == null) appsWrap.appendChild(dragging);
          else appsWrap.insertBefore(dragging, after);
        });
      }
    }

    cell.appendChild(appsWrap);

    // Botón de asignar solo en modo edición.
    if (editMode) {
      const btn = document.createElement('button');
      btn.className = 'btn-add-ghost';
      btn.textContent = assignLabel;
      btn.addEventListener('click', () => openBandejaModal(type, collectionKey, pickerSource));
      cell.appendChild(btn);
    }

    appsCell.appendChild(cell);

    row.appendChild(typeCell);
    row.appendChild(appsCell);

    // Reordenar filas: se reposiciona en vivo al arrastrar y se persiste al soltar.
    if (canReorder) {
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        col.reorder(ids);
      });
    }

    tbody.appendChild(row);
  });

  container.appendChild(table);
}

// Construye el bloque de un grupo (Aplicaciones/Dispositivos/Espacios) dentro
// de la celda «Ubicaciones» de un tipo: etiqueta, chips asignados y, en
// edición, botón para asignar. `itemsById` mapea los ids del origen del grupo.
function buildBandejaGroup(type, group, itemsById, editMode) {
  const block = document.createElement('div');
  block.className = 'bandeja-group';

  // Etiqueta del grupo (se omite si está vacía, p. ej. en una columna de un solo grupo).
  if (group.label) {
    const label = document.createElement('div');
    label.className = 'bandeja-group-label';
    label.textContent = group.label;
    block.appendChild(label);
  }

  const cell = document.createElement('div');
  cell.className = 'bandeja-cell';

  const appsWrap = document.createElement('div');
  appsWrap.className = 'bandeja-cell-apps';
  const assigned = getTypeApps(type, group.appsKey).map(id => itemsById.get(id)).filter(Boolean);
  if (assigned.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'cell-empty';
    empty.textContent = 'Sin asignar';
    appsWrap.appendChild(empty);
  } else {
    assigned.forEach(item => {
      const chip = document.createElement('div');
      chip.className = 'bandeja-app';
      chip.dataset.appId = item.id;
      const removeBtn = editMode
        ? '<button class="bandeja-app-remove" type="button" title="Quitar" aria-label="Quitar">×</button>'
        : '';
      const handle = editMode
        ? '<span class="drag-handle" aria-hidden="true">⠿</span>'
        : '';
      // Subetiqueta opcional (p. ej. la sección de un dispositivo), igual que en
      // las chips de espacios: en línea, con separador «·».
      const subHtml = item.sub ? '<span class="bandeja-app-sub"></span>' : '';
      chip.innerHTML = `${handle}<img class="bandeja-app-icon" src="" alt="" draggable="false" /><span class="bandeja-app-name"></span>${subHtml}${removeBtn}`;
      chip.querySelector('.bandeja-app-icon').src = getAppIcon(item);
      chip.querySelector('.bandeja-app-name').textContent = item.name;
      if (item.sub) chip.querySelector('.bandeja-app-sub').textContent = item.sub;
      if (editMode) {
        chip.querySelector('.bandeja-app-remove').addEventListener('click', () => removeAppFromType(group.collectionKey, type.id, item.id));
        // Reordenar dentro del grupo por drag & drop.
        chip.draggable = true;
        chip.addEventListener('dragstart', e => {
          e.stopPropagation();
          chip.classList.add('chip-dragging');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(item.id));
        });
        chip.addEventListener('dragend', e => {
          e.stopPropagation();
          chip.classList.remove('chip-dragging');
          const ids = [...appsWrap.querySelectorAll('.bandeja-app')].map(c => Number(c.dataset.appId));
          reorderTypeApps(group.collectionKey, type.id, ids);
        });
      }
      appsWrap.appendChild(chip);
    });
    if (editMode) {
      appsWrap.addEventListener('dragover', e => {
        const dragging = appsWrap.querySelector('.chip-dragging');
        if (!dragging) return;
        e.preventDefault();
        e.stopPropagation();
        const after = getChipAfter(appsWrap, e.clientX);
        if (after == null) appsWrap.appendChild(dragging);
        else appsWrap.insertBefore(dragging, after);
      });
    }
  }

  cell.appendChild(appsWrap);

  if (editMode) {
    const btn = document.createElement('button');
    btn.className = 'btn-add-ghost';
    btn.textContent = group.assignLabel;
    btn.addEventListener('click', () => openBandejaModal(type, group.collectionKey, group.source));
    cell.appendChild(btn);
  }

  block.appendChild(cell);
  return block;
}

// Vista «Por tipo» de Bandejas: una fila por Tipo. La columna «Ubicaciones»
// agrupa las asignaciones en Aplicaciones, Dispositivos y Espacios. En modo
// lectura se ocultan los tipos sin ninguna asignación.
// Formatea una fecha ISO 'YYYY-MM-DD' como «23 jun 2026» (para modo lectura).
const MESES_ABBR = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function formatFechaLectura(iso) {
  const [y, m, d] = iso.split('-');
  return `${Number(d)} ${MESES_ABBR[Number(m) - 1]} ${y}`;
}

// Guarda la fecha de «Última limpieza» de un tipo (campo `ultimaLimpieza`).
// No refresca: en edición el propio input ya muestra el valor y al pasar a
// lectura se relee al repintar.
async function setTypeUltimaLimpieza(typeId, value) {
  const t = (await loadTypes()).find(x => x.id === typeId);
  if (!t) return;
  t.ultimaLimpieza = value || '';
  await saveType(t);
}

// Marca con una chip «Más antigua» la(s) celda(s) de fecha con la fecha más
// antigua entre las tablas Digitales y Físicas de Bandejas de entrada. Una
// celda sin fecha cuenta como la más antigua. Si empatan, todas se marcan.
// La chip solo se muestra en las tablas en modo lectura (no en edición).
function markOldestCleaningChips() {
  // Limpiar chips previas de ambas tablas antes de recalcular.
  [bandejasContainer, bandejasFisicasContainer].forEach(container => {
    container.querySelectorAll('.date-oldest-chip').forEach(chip => chip.remove());
  });

  // Solo participan (y se marcan) las tablas que están en modo lectura.
  const cells = [];
  if (!typeTableUI.bandejas.edit) cells.push(...bandejasContainer.querySelectorAll('.bandeja-date-cell'));
  if (!bandejasFisicasEdit) cells.push(...bandejasFisicasContainer.querySelectorAll('.bandeja-date-cell'));
  if (cells.length === 0) return;

  // Si alguna celda no tiene fecha, esa es la más antigua; si no, la fecha
  // mínima (las cadenas ISO 'YYYY-MM-DD' se ordenan cronológicamente).
  const anyEmpty = cells.some(c => !c.dataset.date);
  const oldest = anyEmpty
    ? ''
    : cells.reduce((min, c) => (c.dataset.date < min ? c.dataset.date : min), cells[0].dataset.date);

  cells.forEach(c => {
    const val = c.dataset.date || '';
    if (val === oldest) {
      const chip = document.createElement('span');
      chip.className = 'date-oldest-chip';
      chip.textContent = 'Más antigua';
      c.appendChild(chip);
    }
  });
}

function renderBandejasByType(types, apps, dispositivos, ubicaciones) {
  const editMode = typeTableUI.bandejas.edit;
  const itemsBySource = {
    apps: new Map(apps.map(a => [a.id, a])),
    dispositivos: new Map((dispositivos || []).map(d => [d.id, d])),
    ubicaciones: new Map((ubicaciones || []).map(u => [u.id, u])),
  };
  bandejasContainer.innerHTML = '';

  if (types.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'No hay tipos todavía. Créalos en ⚙️ Ajustes y aparecerán aquí.';
    bandejasContainer.appendChild(empty);
    return;
  }

  const hasAny = t => BANDEJA_GROUPS.some(g => getTypeApps(t, g.appsKey).length > 0);
  const visibleTypes = editMode ? types : types.filter(hasAny);
  if (visibleTypes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Ningún tipo tiene asignaciones. Pulsa «Editar» para asignarlas.';
    bandejasContainer.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Tipo</th>
        <th>Ubicaciones</th>
        <th>Última limpieza</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');

  visibleTypes.forEach(type => {
    const row = document.createElement('tr');
    row.className = 'bandeja-row';
    row.draggable = editMode;
    row.dataset.typeId = type.id;

    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    typeCell.innerHTML = `<div class="bandeja-type-inner">${handleHtml}<span class="bandeja-type-name"></span></div>`;
    typeCell.querySelector('.bandeja-type-name').textContent = type.name;

    const groupsCell = document.createElement('td');
    const groupsWrap = document.createElement('div');
    groupsWrap.className = 'bandeja-groups';
    BANDEJA_GROUPS.forEach(group => {
      // En modo lectura, ocultar los grupos sin ninguna asignación.
      if (!editMode && getTypeApps(type, group.appsKey).length === 0) return;
      groupsWrap.appendChild(buildBandejaGroup(type, group, itemsBySource[group.source], editMode));
    });
    groupsCell.appendChild(groupsWrap);

    // Columna «Última limpieza»: input de fecha en edición, fecha en lectura.
    const dateCell = document.createElement('td');
    dateCell.className = 'bandeja-date-cell';
    dateCell.dataset.date = type.ultimaLimpieza || '';
    if (editMode) {
      const input = document.createElement('input');
      input.type = 'date';
      input.className = 'form-input bandeja-date-input';
      input.value = type.ultimaLimpieza || '';
      input.addEventListener('change', () => {
        setTypeUltimaLimpieza(type.id, input.value);
        dateCell.dataset.date = input.value || '';
        markOldestCleaningChips();
      });
      dateCell.appendChild(input);
    } else if (type.ultimaLimpieza) {
      const dateText = document.createElement('span');
      dateText.className = 'bandeja-date-value';
      dateText.textContent = formatFechaLectura(type.ultimaLimpieza);
      dateCell.appendChild(dateText);
    }
    // Sin fecha en lectura: la celda queda vacía; solo se verá la chip «Más
    // antigua» que añade markOldestCleaningChips (una celda sin fecha siempre
    // es la más antigua).

    row.appendChild(typeCell);
    row.appendChild(groupsCell);
    row.appendChild(dateCell);

    // Reordenar filas (tipos) solo en edición.
    if (editMode) {
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        reorderTypes(ids);
      });
    }

    tbody.appendChild(row);
  });

  bandejasContainer.appendChild(table);
}

// Tabla genérica «Aplicación · Tipos»: una fila por app que tenga algún tipo
// asignado. De solo lectura; reutilizada por Bandejas, Tareas y Archivador.
// `appsKey` selecciona el campo de enlaces de cada colección.
function renderTypesByAppTable(container, types, apps, appsKey, emptyMsg) {
  container.innerHTML = '';

  // Mapa app -> tipos asignados.
  const typesByApp = new Map();
  types.forEach(type => {
    getTypeApps(type, appsKey).forEach(id => {
      if (!typesByApp.has(id)) typesByApp.set(id, []);
      typesByApp.get(id).push(type);
    });
  });

  // Solo apps con al menos un tipo asignado, en el orden de la lista de apps.
  const rows = apps.filter(app => typesByApp.has(app.id));

  if (rows.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = emptyMsg;
    container.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Aplicación</th>
        <th>Tipos</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');

  rows.forEach(app => {
    const row = document.createElement('tr');

    // Columna «Aplicación».
    const appCell = document.createElement('td');
    appCell.className = 'app-cell';
    appCell.innerHTML = `<div class="app-cell-inner"><img class="app-cell-icon" src="${getAppIcon(app)}" alt="" /><span class="app-cell-name"></span></div>`;
    appCell.querySelector('.app-cell-name').textContent = app.name;

    // Columna «Tipos».
    const typesCell = document.createElement('td');
    const wrap = document.createElement('div');
    wrap.className = 'cell-chips';
    (typesByApp.get(app.id) || []).forEach(type => {
      const chip = document.createElement('span');
      chip.className = 'app-card-type';
      chip.textContent = type.name;
      wrap.appendChild(chip);
    });
    typesCell.appendChild(wrap);

    row.appendChild(appCell);
    row.appendChild(typesCell);
    tbody.appendChild(row);
  });

  container.appendChild(table);
}

async function refreshBandejas() {
  const [types, apps, dispositivos, ubicaciones, dispSections] = await Promise.all([
    loadTypes(), loadApps(), loadDispositivos(), loadUbicaciones(), loadDispSections(),
  ]);
  // Cada dispositivo lleva como subetiqueta (byline) el nombre de su sección.
  const dispSectionName = new Map(dispSections.map(s => [s.id, s.name]));
  const dispositivosConSub = dispositivos.map(d => ({ ...d, sub: dispSectionName.get(d.sectionId) || '' }));
  renderBandejas(types, apps, dispositivosConSub, ubicaciones);
  markOldestCleaningChips();
}

// --- Pestaña Tareas (tabla sobre los task types) ---
const tareasContainer = document.getElementById('tareas-container');

async function refreshTareas() {
  const [types, apps] = await Promise.all([loadTaskTypes(), loadApps()]);
  if (typeTableUI.tareas.view === 'app') {
    renderTypesByAppTable(tareasContainer, types, apps, 'apps',
      'Ninguna aplicación tiene un tipo asignado todavía.');
  } else {
    renderTypeAppsTable(tareasContainer, 'tareas', types, apps,
      'No hay tipos de tareas todavía. Créalos en la pestaña Tipos › Tareas.',
      typeTableUI.tareas.edit, true, false, { colLabel: 'Ubicaciones' });
  }
}

// --- Pestaña Tipos (vista general: un Tipo por fila, una columna por área) ---
const tiposContainer = document.getElementById('tipos-container');
const btnEditTipos = document.getElementById('btn-edit-tipos');
const btnAddTiposType = document.getElementById('btn-add-tipos-type');

// Modo edición: muestra los botones de asignar y las «×» de las apps.
let tiposEditMode = false;

btnAddTiposType.addEventListener('click', () => openTypeModal(null, 'tipos'));

btnEditTipos.addEventListener('click', () => {
  tiposEditMode = !tiposEditMode;
  btnEditTipos.textContent = tiposEditMode ? 'Listo' : 'Editar';
  btnAddTiposType.hidden = !tiposEditMode;
  refreshTipos();
});

// Áreas mostradas como columnas de la vista general. Cada columna asignable
// define uno o varios `groups`; sin `groups` la columna muestra «—». En
// «Digitales» cada columna tiene dos grupos: Aplicaciones y Dispositivos (como
// en la pestaña Bandejas de entrada). La «Bandeja de entrada» comparte campos
// con esa pestaña (`apps` y `bandejaDispositivos`).
const appsGroup = (appsKey, collection) => ({
  source: 'apps', appsKey, collection, label: 'Aplicaciones', assignLabel: '+ Asignar aplicación',
});
const dispGroup = (appsKey, collection) => ({
  source: 'dispositivos', appsKey, collection, label: 'Dispositivos', assignLabel: '+ Asignar dispositivo',
});
const TIPOS_AREAS = [
  { label: 'Bandeja de entrada', groups: [appsGroup('apps', 'tipos'), dispGroup('bandejaDispositivos', 'bandejaDispositivos')] },
  { label: 'Proyectos', groups: [appsGroup('proyectosApps', 'proyectos'), dispGroup('proyectosDispositivos', 'proyectosDispositivos')] },
  { label: 'Incubadora', groups: [appsGroup('incubadoraApps', 'incubadora'), dispGroup('incubadoraDispositivos', 'incubadoraDispositivos')] },
  { label: 'Archivador', groups: [appsGroup('archivadorApps', 'archivador'), dispGroup('archivadorDispositivos', 'archivadorDispositivos')] },
  { label: 'Listas de control', groups: [appsGroup('listasApps', 'tiposListas'), dispGroup('listasDispositivos', 'listasDispositivos')] },
];

// Construye un grupo dentro de una celda de la vista general: chips asignados y,
// en edición, botón para asignar. `group` define el origen (apps/dispositivos/
// ubicaciones), el campo de enlaces y la colección. `showLabel` añade el título
// del grupo (p. ej. «Aplicaciones»/«Dispositivos») cuando hay varios. En edición
// los chips se pueden quitar («×») y reordenar por arrastre.
function buildOverviewGroup(type, group, itemsById, editMode, showLabel) {
  const block = document.createElement('div');
  block.className = 'bandeja-cell';
  if (showLabel) {
    const label = document.createElement('div');
    label.className = 'bandeja-group-label';
    label.textContent = group.label;
    block.appendChild(label);
  }

  const appsWrap = document.createElement('div');
  appsWrap.className = 'bandeja-cell-apps';
  const assigned = getTypeApps(type, group.appsKey).map(id => itemsById.get(id)).filter(Boolean);
  if (assigned.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'cell-empty';
    empty.textContent = '—';
    appsWrap.appendChild(empty);
  } else {
    assigned.forEach(item => {
      const chip = document.createElement('div');
      chip.className = 'bandeja-app';
      chip.dataset.appId = item.id;
      const removeBtn = editMode
        ? '<button class="bandeja-app-remove" type="button" title="Quitar" aria-label="Quitar">×</button>'
        : '';
      const handle = editMode
        ? '<span class="drag-handle" aria-hidden="true">⠿</span>'
        : '';
      const subHtml = item.sub ? '<span class="bandeja-app-sub"></span>' : '';
      chip.innerHTML = `${handle}<img class="bandeja-app-icon" src="" alt="" draggable="false" /><span class="bandeja-app-name"></span>${subHtml}${removeBtn}`;
      chip.querySelector('.bandeja-app-icon').src = getAppIcon(item);
      chip.querySelector('.bandeja-app-name').textContent = item.name;
      if (item.sub) chip.querySelector('.bandeja-app-sub').textContent = item.sub;
      if (editMode) {
        chip.querySelector('.bandeja-app-remove').addEventListener('click', () => removeAppFromType(group.collection, type.id, item.id));
        // Reordenar los elementos dentro del tipo por drag & drop.
        chip.draggable = true;
        chip.addEventListener('dragstart', e => {
          e.stopPropagation(); // no iniciar el arrastre de la fila (tipo)
          chip.classList.add('chip-dragging');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(item.id));
        });
        chip.addEventListener('dragend', e => {
          e.stopPropagation();
          chip.classList.remove('chip-dragging');
          const ids = [...appsWrap.querySelectorAll('.bandeja-app')].map(c => Number(c.dataset.appId));
          reorderTypeApps(group.collection, type.id, ids);
        });
      }
      appsWrap.appendChild(chip);
    });
    if (editMode) {
      appsWrap.addEventListener('dragover', e => {
        const dragging = appsWrap.querySelector('.chip-dragging');
        if (!dragging) return;
        e.preventDefault();
        e.stopPropagation();
        const after = getChipAfter(appsWrap, e.clientX);
        if (after == null) appsWrap.appendChild(dragging);
        else appsWrap.insertBefore(dragging, after);
      });
    }
  }
  block.appendChild(appsWrap);

  if (editMode) {
    const btn = document.createElement('button');
    btn.className = 'btn-add-ghost';
    btn.textContent = group.assignLabel;
    btn.addEventListener('click', () => openBandejaModal(type, group.collection, group.source));
    block.appendChild(btn);
  }
  return block;
}

// Vista general genérica: una fila por «tipo» (de la entidad que se le pase) y
// una columna por área. Cada área define uno o varios `groups` (o ninguno, para
// mostrar «—»). `itemsBySource` mapea cada origen (apps/dispositivos/ubicaciones)
// a su Map de id→elemento. Reutilizada por «Digitales», «Tareas» y «Físicos».
function renderTypesOverview(container, types, itemsBySource, areas, editMode, emptyMsg, rowOpts = {}) {
  // Si `rowOpts.onEdit`, en edición la columna «Tipo» es clicable (editar el
  // tipo) y las filas se pueden reordenar (`rowOpts.onReorder`).
  const rowEditable = editMode && typeof rowOpts.onEdit === 'function';
  container.innerHTML = '';

  if (types.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = emptyMsg;
    container.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Tipo', ...areas.map(a => a.label)].forEach(label => {
    const th = document.createElement('th');
    th.textContent = label;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  const tbody = document.createElement('tbody');
  table.appendChild(thead);
  table.appendChild(tbody);

  types.forEach(type => {
    const row = document.createElement('tr');

    // Columna «Tipo». Clicable (editar) y con tirador si `rowEditable`; el
    // cursor, el hover y el tooltip indican que la fila se puede editar.
    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    if (rowEditable) {
      typeCell.classList.add('type-cell-editable');
      typeCell.innerHTML = '<div class="bandeja-type-inner"><span class="drag-handle" aria-hidden="true">⠿</span><span class="bandeja-type-name"></span></div>';
      typeCell.querySelector('.bandeja-type-name').textContent = type.name;
      typeCell.title = 'Editar tipo';
      typeCell.querySelector('.drag-handle').addEventListener('click', e => e.stopPropagation());
      typeCell.addEventListener('click', () => rowOpts.onEdit(type));
    } else {
      typeCell.textContent = type.name;
    }
    row.appendChild(typeCell);

    // Una columna por área. Cada área puede tener varios grupos (p. ej.
    // Aplicaciones + Dispositivos) o ninguno (se muestra «—»). En modo lectura,
    // los grupos vacíos no se muestran (como en Bandejas de entrada).
    areas.forEach(area => {
      const td = document.createElement('td');
      const allGroups = area.groups || [];
      const showLabels = allGroups.length > 1;
      const itemsFor = g => itemsBySource[g.source] || new Map();
      const visible = editMode
        ? allGroups
        : allGroups.filter(g => getTypeApps(type, g.appsKey).length > 0);
      if (visible.length === 0) {
        const empty = document.createElement('span');
        empty.className = 'cell-empty';
        empty.textContent = '—';
        td.appendChild(empty);
      } else if (!showLabels) {
        td.appendChild(buildOverviewGroup(type, visible[0], itemsFor(visible[0]), editMode, false));
      } else {
        const wrap = document.createElement('div');
        wrap.className = 'bandeja-groups';
        visible.forEach(g => wrap.appendChild(buildOverviewGroup(type, g, itemsFor(g), editMode, true)));
        td.appendChild(wrap);
      }
      row.appendChild(td);
    });

    // Reordenar filas (tipos) por arrastre, solo si `rowEditable`.
    if (rowEditable) {
      row.draggable = true;
      row.dataset.typeId = type.id;
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        rowOpts.onReorder(ids);
      });
    }

    tbody.appendChild(row);
  });

  container.appendChild(table);
}

async function refreshTipos() {
  const [types, apps, dispositivos, dispSections] = await Promise.all([
    loadTypes(), loadApps(), loadDispositivos(), loadDispSections(),
  ]);
  // Los dispositivos llevan como subetiqueta el nombre de su sección.
  const dispSectionName = new Map(dispSections.map(s => [s.id, s.name]));
  const itemsBySource = {
    apps: new Map(apps.map(a => [a.id, a])),
    dispositivos: new Map(dispositivos.map(d => [d.id, { ...d, sub: dispSectionName.get(d.sectionId) || '' }])),
  };
  // Los tipos digitales se crean/editan aquí (columna «Tipo» clicable en edición).
  renderTypesOverview(tiposContainer, types, itemsBySource, TIPOS_AREAS, tiposEditMode,
    'No hay tipos digitales todavía. Añádelos con «+ Añadir tipo digital».',
    { onEdit: type => openTypeModal(type, 'tipos'), onReorder: reorderTypes });
}

// --- Pestaña «Tareas» (vista general sobre los task types) ---
// Mismas columnas que «Digitales», pero las filas son los tipos de Ajustes ›
// Tareas. Solo la columna «Tareas» asigna apps (campo propio del task type);
// el resto de áreas no aplican a los task types y se muestran como «—».
const TAREAS_AREAS = [
  { label: 'Tareas', groups: [appsGroup('apps', 'tareas')] },
];

const tareasGeneralContainer = document.getElementById('tareas-general-container');
const btnEditTareasGeneral = document.getElementById('btn-edit-tareas-general');
let tareasGeneralEditMode = false;

const btnAddTareasType = document.getElementById('btn-add-tareas-type');
btnAddTareasType.addEventListener('click', () => openTypeModal(null, 'tareas'));

btnEditTareasGeneral.addEventListener('click', () => {
  tareasGeneralEditMode = !tareasGeneralEditMode;
  btnEditTareasGeneral.textContent = tareasGeneralEditMode ? 'Listo' : 'Editar';
  btnAddTareasType.hidden = !tareasGeneralEditMode;
  refreshTareasOverview();
});

async function refreshTareasOverview() {
  const [types, apps] = await Promise.all([loadTaskTypes(), loadApps()]);
  const itemsBySource = { apps: new Map(apps.map(a => [a.id, a])) };
  // Los tipos de tareas se crean/editan aquí (columna «Tipo» clicable en edición).
  renderTypesOverview(tareasGeneralContainer, types, itemsBySource, TAREAS_AREAS, tareasGeneralEditMode,
    'No hay tipos de tareas todavía. Añádelos con «+ Añadir tipo de tarea».',
    { onEdit: type => openTypeModal(type, 'tareas'), onReorder: reorderTaskTypes });
}

// --- Pestaña «Físicos» (vista general sobre los tipos físicos) ---
// Misma lógica y columnas que «Digitales», pero las filas son los tipos de
// Ajustes › Físicos, con enlaces guardados en su propio store.
const espGroup = (appsKey, collection) => ({
  source: 'ubicaciones', appsKey, collection, label: 'Espacios', assignLabel: '+ Asignar espacio',
});
const PHYS_AREAS = [
  { label: 'Bandeja de entrada', groups: [espGroup('apps', 'fisicosBandeja')] },
  { label: 'Proyectos', groups: [espGroup('proyectosApps', 'fisicosProyectos')] },
  { label: 'Incubadora', groups: [espGroup('incubadoraApps', 'fisicosIncubadora')] },
  { label: 'Archivador', groups: [espGroup('archivadorApps', 'fisicosArchivador')] },
  { label: 'Listas de control', groups: [espGroup('listasApps', 'fisicosListas')] },
];

const fisicosGeneralContainer = document.getElementById('fisicos-general-container');
const btnEditFisicosGeneral = document.getElementById('btn-edit-fisicos-general');
let fisicosGeneralEditMode = false;

const btnAddFisicosType = document.getElementById('btn-add-fisicos-type');
btnAddFisicosType.addEventListener('click', () => openTypeModal(null, 'fisicos'));

btnEditFisicosGeneral.addEventListener('click', () => {
  fisicosGeneralEditMode = !fisicosGeneralEditMode;
  btnEditFisicosGeneral.textContent = fisicosGeneralEditMode ? 'Listo' : 'Editar';
  btnAddFisicosType.hidden = !fisicosGeneralEditMode;
  refreshFisicosOverview();
});

async function refreshFisicosOverview() {
  // Las columnas de Físicos se rellenan con espacios (ubicaciones), no con apps.
  const [types, ubicaciones, ubiSections] = await Promise.all([
    loadPhysTypes(), loadUbicaciones(), loadUbiSections(),
  ]);
  // Cada espacio lleva su sección como byline en el chip.
  const secName = new Map(ubiSections.map(s => [s.id, s.name]));
  const itemsBySource = {
    ubicaciones: new Map(ubicaciones.map(u => [u.id, { ...u, sub: secName.get(u.sectionId) || '' }])),
  };
  // Los tipos físicos se crean/editan aquí (columna «Tipo» clicable en edición).
  renderTypesOverview(fisicosGeneralContainer, types, itemsBySource, PHYS_AREAS, fisicosGeneralEditMode,
    'No hay tipos físicos todavía. Añádelos con «+ Añadir tipo físico».',
    { onEdit: type => openTypeModal(type, 'fisicos'), onReorder: reorderPhysTypes });
}

// --- Pestaña Archivador (estructura como Bandejas: Digitales + Físicas) ---
const archivadorContainer = document.getElementById('archivador-container');
const archivadorFisicasContainer = document.getElementById('archivador-fisicas-container');
let archivadorFisicasEdit = false;

// Grupos de la columna «Ubicaciones» de Archivador › Digitales (tipos normales).
const ARCHIVADOR_GROUPS = [
  { collectionKey: 'archivador',            appsKey: 'archivadorApps',        label: 'Aplicaciones', assignLabel: '+ Asignar aplicación', source: 'apps' },
  { collectionKey: 'archivadorDispositivos', appsKey: 'archivadorDispositivos', label: 'Dispositivos', assignLabel: '+ Asignar dispositivo', source: 'dispositivos' },
];

function renderArchivadorByType(types, apps, dispositivos) {
  const editMode = typeTableUI.archivador.edit;
  const itemsBySource = {
    apps: new Map(apps.map(a => [a.id, a])),
    dispositivos: new Map((dispositivos || []).map(d => [d.id, d])),
  };
  archivadorContainer.innerHTML = '';

  if (types.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'No hay tipos todavía. Créalos en ⚙️ Ajustes › Tipos y aparecerán aquí.';
    archivadorContainer.appendChild(empty);
    return;
  }

  const hasAny = t => ARCHIVADOR_GROUPS.some(g => getTypeApps(t, g.appsKey).length > 0);
  const visibleTypes = editMode ? types : types.filter(hasAny);
  if (visibleTypes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Ningún tipo tiene asignaciones. Pulsa «Editar» para asignarlas.';
    archivadorContainer.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = '<thead><tr><th>Tipo</th><th>Ubicaciones</th></tr></thead><tbody></tbody>';
  const tbody = table.querySelector('tbody');

  visibleTypes.forEach(type => {
    const row = document.createElement('tr');
    row.className = 'bandeja-row';
    row.draggable = editMode;
    row.dataset.typeId = type.id;

    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    typeCell.innerHTML = `<div class="bandeja-type-inner">${handleHtml}<span class="bandeja-type-name"></span></div>`;
    typeCell.querySelector('.bandeja-type-name').textContent = type.name;

    const groupsCell = document.createElement('td');
    const groupsWrap = document.createElement('div');
    groupsWrap.className = 'bandeja-groups';
    ARCHIVADOR_GROUPS.forEach(group => {
      if (!editMode && getTypeApps(type, group.appsKey).length === 0) return;
      groupsWrap.appendChild(buildBandejaGroup(type, group, itemsBySource[group.source], editMode));
    });
    groupsCell.appendChild(groupsWrap);

    row.appendChild(typeCell);
    row.appendChild(groupsCell);

    if (editMode) {
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        reorderTypes(ids);
      });
    }

    tbody.appendChild(row);
  });

  archivadorContainer.appendChild(table);
}

async function refreshArchivador() {
  const [types, apps, dispositivos, dispSections] = await Promise.all([
    loadTypes(), loadApps(), loadDispositivos(), loadDispSections(),
  ]);
  const dispSecName = new Map(dispSections.map(s => [s.id, s.name]));
  const dispConSub = dispositivos.map(d => ({ ...d, sub: dispSecName.get(d.sectionId) || '' }));
  renderArchivadorByType(types, apps, dispConSub);
}

// Archivador › Físicas: tipos Físicos × espacios (campo `archivadorApps` de los
// tipos físicos; colección `fisicosArchivador`).
function renderArchivadorFisicas(physTypes, ubiById) {
  const editMode = archivadorFisicasEdit;
  archivadorFisicasContainer.innerHTML = '';

  if (physTypes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'No hay tipos físicos todavía. Créalos en ⚙️ Ajustes › Físicos.';
    archivadorFisicasContainer.appendChild(empty);
    return;
  }

  const visible = editMode ? physTypes : physTypes.filter(t => getTypeApps(t, 'archivadorApps').length > 0);
  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Ningún tipo tiene ubicaciones asignadas. Pulsa «Editar» para asignarlas.';
    archivadorFisicasContainer.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = '<thead><tr><th>Tipo</th><th>Ubicaciones</th></tr></thead><tbody></tbody>';
  const tbody = table.querySelector('tbody');

  visible.forEach(type => {
    const row = document.createElement('tr');
    row.className = 'bandeja-row';
    row.draggable = editMode;
    row.dataset.typeId = type.id;

    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    typeCell.innerHTML = `<div class="bandeja-type-inner">${handleHtml}<span class="bandeja-type-name"></span></div>`;
    typeCell.querySelector('.bandeja-type-name').textContent = type.name;

    const ubiCell = document.createElement('td');
    ubiCell.appendChild(buildBandejaGroup(type,
      { collectionKey: 'fisicosArchivador', appsKey: 'archivadorApps', label: '', assignLabel: '+ Asignar espacio', source: 'ubicaciones' },
      ubiById, editMode));

    row.appendChild(typeCell);
    row.appendChild(ubiCell);

    if (editMode) {
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        reorderPhysTypes(ids);
      });
    }

    tbody.appendChild(row);
  });

  archivadorFisicasContainer.appendChild(table);
}

async function refreshArchivadorFisicas() {
  const [physTypes, ubis, sections] = await Promise.all([
    loadPhysTypes(), loadUbicaciones(), loadUbiSections(),
  ]);
  const sectionName = new Map(sections.map(s => [s.id, s.name]));
  const ubiById = new Map(ubis.map(u => [u.id, { ...u, sub: sectionName.get(u.sectionId) || '' }]));
  renderArchivadorFisicas(physTypes, ubiById);
}

// --- Archivador · vista «Por ubicación» (inversa, solo lectura) ---
const archivadorUbicacionContainer = document.getElementById('archivador-ubicacion-container');

async function refreshArchivadorPorUbicacion() {
  const [types, physTypes, apps, dispositivos, ubicaciones, dispSections, ubiSections] = await Promise.all([
    loadTypes(), loadPhysTypes(), loadApps(), loadDispositivos(), loadUbicaciones(),
    loadDispSections(), loadUbiSections(),
  ]);
  const dispSecName = new Map(dispSections.map(s => [s.id, s.name]));
  const ubiSecName = new Map(ubiSections.map(s => [s.id, s.name]));
  const dispConSub = dispositivos.map(d => ({ ...d, sub: dispSecName.get(d.sectionId) || '' }));
  const ubiConSub = ubicaciones.map(u => ({ ...u, sub: ubiSecName.get(u.sectionId) || '' }));
  renderInverseUbicacionSections(archivadorUbicacionContainer, [
    { label: 'Aplicaciones', items: apps, typesByItem: buildTypesByApp(types, 'archivadorApps') },
    { label: 'Dispositivos', items: dispConSub, typesByItem: buildTypesByApp(types, 'archivadorDispositivos') },
    { label: 'Espacios', items: ubiConSub, typesByItem: buildTypesByApp(physTypes, 'archivadorApps') },
  ]);
}

// --- Pestaña Incubadora (estructura como Bandejas: Digitales + Físicas) ---
const incubadoraContainer = document.getElementById('incubadora-container');
const incubadoraFisicasContainer = document.getElementById('incubadora-fisicas-container');
let incubadoraFisicasEdit = false;

// Grupos de la columna «Ubicaciones» de Incubadora › Digitales (tipos normales).
const INCUBADORA_GROUPS = [
  { collectionKey: 'incubadora',            appsKey: 'incubadoraApps',        label: 'Aplicaciones', assignLabel: '+ Asignar aplicación', source: 'apps' },
  { collectionKey: 'incubadoraDispositivos', appsKey: 'incubadoraDispositivos', label: 'Dispositivos', assignLabel: '+ Asignar dispositivo', source: 'dispositivos' },
];

function renderIncubadoraByType(types, apps, dispositivos) {
  const editMode = typeTableUI.incubadora.edit;
  const itemsBySource = {
    apps: new Map(apps.map(a => [a.id, a])),
    dispositivos: new Map((dispositivos || []).map(d => [d.id, d])),
  };
  incubadoraContainer.innerHTML = '';

  if (types.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'No hay tipos todavía. Créalos en ⚙️ Ajustes › Tipos y aparecerán aquí.';
    incubadoraContainer.appendChild(empty);
    return;
  }

  const hasAny = t => INCUBADORA_GROUPS.some(g => getTypeApps(t, g.appsKey).length > 0);
  const visibleTypes = editMode ? types : types.filter(hasAny);
  if (visibleTypes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Ningún tipo tiene asignaciones. Pulsa «Editar» para asignarlas.';
    incubadoraContainer.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = '<thead><tr><th>Tipo</th><th>Ubicaciones</th></tr></thead><tbody></tbody>';
  const tbody = table.querySelector('tbody');

  visibleTypes.forEach(type => {
    const row = document.createElement('tr');
    row.className = 'bandeja-row';
    row.draggable = editMode;
    row.dataset.typeId = type.id;

    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    typeCell.innerHTML = `<div class="bandeja-type-inner">${handleHtml}<span class="bandeja-type-name"></span></div>`;
    typeCell.querySelector('.bandeja-type-name').textContent = type.name;

    const groupsCell = document.createElement('td');
    const groupsWrap = document.createElement('div');
    groupsWrap.className = 'bandeja-groups';
    INCUBADORA_GROUPS.forEach(group => {
      if (!editMode && getTypeApps(type, group.appsKey).length === 0) return;
      groupsWrap.appendChild(buildBandejaGroup(type, group, itemsBySource[group.source], editMode));
    });
    groupsCell.appendChild(groupsWrap);

    row.appendChild(typeCell);
    row.appendChild(groupsCell);

    if (editMode) {
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        reorderTypes(ids);
      });
    }

    tbody.appendChild(row);
  });

  incubadoraContainer.appendChild(table);
}

async function refreshIncubadora() {
  const [types, apps, dispositivos, dispSections] = await Promise.all([
    loadTypes(), loadApps(), loadDispositivos(), loadDispSections(),
  ]);
  const dispSecName = new Map(dispSections.map(s => [s.id, s.name]));
  const dispConSub = dispositivos.map(d => ({ ...d, sub: dispSecName.get(d.sectionId) || '' }));
  renderIncubadoraByType(types, apps, dispConSub);
}

// Incubadora › Físicas: tipos Físicos × espacios (campo `incubadoraApps` de los
// tipos físicos; colección `fisicosIncubadora`).
function renderIncubadoraFisicas(physTypes, ubiById) {
  const editMode = incubadoraFisicasEdit;
  incubadoraFisicasContainer.innerHTML = '';

  if (physTypes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'No hay tipos físicos todavía. Créalos en ⚙️ Ajustes › Físicos.';
    incubadoraFisicasContainer.appendChild(empty);
    return;
  }

  const visible = editMode ? physTypes : physTypes.filter(t => getTypeApps(t, 'incubadoraApps').length > 0);
  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Ningún tipo tiene ubicaciones asignadas. Pulsa «Editar» para asignarlas.';
    incubadoraFisicasContainer.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = '<thead><tr><th>Tipo</th><th>Ubicaciones</th></tr></thead><tbody></tbody>';
  const tbody = table.querySelector('tbody');

  visible.forEach(type => {
    const row = document.createElement('tr');
    row.className = 'bandeja-row';
    row.draggable = editMode;
    row.dataset.typeId = type.id;

    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    typeCell.innerHTML = `<div class="bandeja-type-inner">${handleHtml}<span class="bandeja-type-name"></span></div>`;
    typeCell.querySelector('.bandeja-type-name').textContent = type.name;

    const ubiCell = document.createElement('td');
    ubiCell.appendChild(buildBandejaGroup(type,
      { collectionKey: 'fisicosIncubadora', appsKey: 'incubadoraApps', label: '', assignLabel: '+ Asignar espacio', source: 'ubicaciones' },
      ubiById, editMode));

    row.appendChild(typeCell);
    row.appendChild(ubiCell);

    if (editMode) {
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        reorderPhysTypes(ids);
      });
    }

    tbody.appendChild(row);
  });

  incubadoraFisicasContainer.appendChild(table);
}

async function refreshIncubadoraFisicas() {
  const [physTypes, ubis, sections] = await Promise.all([
    loadPhysTypes(), loadUbicaciones(), loadUbiSections(),
  ]);
  const sectionName = new Map(sections.map(s => [s.id, s.name]));
  const ubiById = new Map(ubis.map(u => [u.id, { ...u, sub: sectionName.get(u.sectionId) || '' }]));
  renderIncubadoraFisicas(physTypes, ubiById);
}

// --- Incubadora · vista «Por ubicación» (inversa, solo lectura) ---
const incubadoraUbicacionContainer = document.getElementById('incubadora-ubicacion-container');

async function refreshIncubadoraPorUbicacion() {
  const [types, physTypes, apps, dispositivos, ubicaciones, dispSections, ubiSections] = await Promise.all([
    loadTypes(), loadPhysTypes(), loadApps(), loadDispositivos(), loadUbicaciones(),
    loadDispSections(), loadUbiSections(),
  ]);
  const dispSecName = new Map(dispSections.map(s => [s.id, s.name]));
  const ubiSecName = new Map(ubiSections.map(s => [s.id, s.name]));
  const dispConSub = dispositivos.map(d => ({ ...d, sub: dispSecName.get(d.sectionId) || '' }));
  const ubiConSub = ubicaciones.map(u => ({ ...u, sub: ubiSecName.get(u.sectionId) || '' }));
  renderInverseUbicacionSections(incubadoraUbicacionContainer, [
    { label: 'Aplicaciones', items: apps, typesByItem: buildTypesByApp(types, 'incubadoraApps') },
    { label: 'Dispositivos', items: dispConSub, typesByItem: buildTypesByApp(types, 'incubadoraDispositivos') },
    { label: 'Espacios', items: ubiConSub, typesByItem: buildTypesByApp(physTypes, 'incubadoraApps') },
  ]);
}

// --- Pestaña Proyectos (misma tabla; enlaces independientes) ---
const proyectosContainer = document.getElementById('proyectos-container');

async function refreshProyectos() {
  const [types, apps] = await Promise.all([loadTypes(), loadApps()]);
  renderTypeAppsTable(proyectosContainer, 'proyectos', types, apps,
    'No hay tipos todavía. Créalos en ⚙️ Ajustes › Tipos y aparecerán aquí.',
    typeTableUI.proyectos.edit, true, true, { colLabel: 'Ubicaciones' });
}

// --- Pestaña Listas de control (tabla Tipo Digitales · Aplicaciones) ---
const listasContainer = document.getElementById('listas-container');

// Modo edición (muestra asignar, «×», tirador y permite reordenar).
let listasEdit = false;

async function refreshListas() {
  const [types, apps] = await Promise.all([loadTypes(), loadApps()]);
  // Filas = tipos Digitales; columna editable = aplicaciones (campo `listasApps`,
  // compartido con la columna «Listas de control» de la vista Digitales).
  renderTypeAppsTable(listasContainer, 'tiposListas', types, apps,
    'No hay tipos todavía. Créalos en ⚙️ Ajustes › Tipos.', listasEdit, true, true,
    { colLabel: 'Ubicaciones' });
}

// --- Sección «Planes de proyectos» (tabla Tipo · Aplicaciones, en Proyectos) ---
// Filas = tipos Digitales; columna editable = aplicaciones (campo `planesApps`).
const planesContainer = document.getElementById('planes-container');
let planesEdit = false;

async function refreshPlanes() {
  const [types, apps] = await Promise.all([loadTypes(), loadApps()]);
  renderTypeAppsTable(planesContainer, 'planes', types, apps,
    'No hay tipos todavía. Créalos en ⚙️ Ajustes › Tipos.', planesEdit, true, true,
    { colLabel: 'Ubicaciones' });
}

// --- Sección «Materiales de proyectos físicos» (tabla Tipo · Ubicaciones) ---
// Filas = tipos Físicos; columna editable = espacios (campo `materialesFisicosApps`).
const materialesFisicosContainer = document.getElementById('materiales-fisicos-container');
let materialesFisicosEdit = false;

async function refreshMaterialesFisicos() {
  const [physTypes, ubis, sections] = await Promise.all([
    loadPhysTypes(), loadUbicaciones(), loadUbiSections(),
  ]);
  const sectionName = new Map(sections.map(s => [s.id, s.name]));
  // Cada espacio lleva como subetiqueta el nombre de su sección.
  const ubicaciones = ubis.map(u => ({ ...u, sub: sectionName.get(u.sectionId) || '' }));
  renderTypeAppsTable(materialesFisicosContainer, 'fisicosMateriales', physTypes, ubicaciones,
    'No hay tipos físicos todavía. Créalos en ⚙️ Ajustes › Físicos.', materialesFisicosEdit, true, true,
    { colLabel: 'Ubicaciones', source: 'ubicaciones', assignLabel: '+ Asignar espacio', emptyCellText: 'Sin ubicaciones asignadas' });
}

// --- Sección «Físicas» de Bandejas (tabla: tipo físico · espacios) ---
// Filas = tipos de Ajustes › Físicos; columna «Ubicaciones» = espacios
// asignados. Comparte el campo `apps` del tipo físico con la columna «Bandeja
// de entrada» de la pestaña Físicos (colección `fisicosBandeja`).
const bandejasFisicasContainer = document.getElementById('bandejas-fisicas-container');
let bandejasFisicasEdit = false;

// Guarda la fecha de «Última limpieza» de un tipo físico (campo `ultimaLimpieza`).
async function setPhysTypeUltimaLimpieza(typeId, value) {
  const t = (await loadPhysTypes()).find(x => x.id === typeId);
  if (!t) return;
  t.ultimaLimpieza = value || '';
  await savePhysType(t);
}

function renderBandejasFisicas(physTypes, ubiById) {
  const editMode = bandejasFisicasEdit;
  bandejasFisicasContainer.innerHTML = '';

  if (physTypes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'No hay tipos físicos todavía. Créalos en ⚙️ Ajustes › Físicos.';
    bandejasFisicasContainer.appendChild(empty);
    return;
  }

  // En lectura, ocultar los tipos sin espacios asignados.
  const visible = editMode ? physTypes : physTypes.filter(t => getTypeApps(t, 'apps').length > 0);
  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Ningún tipo tiene ubicaciones asignadas. Pulsa «Editar» para asignarlas.';
    bandejasFisicasContainer.appendChild(empty);
    return;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Tipo</th>
        <th>Ubicaciones</th>
        <th>Última limpieza</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');

  visible.forEach(type => {
    const row = document.createElement('tr');
    row.className = 'bandeja-row';
    row.draggable = editMode;
    row.dataset.typeId = type.id;

    // Columna «Tipo» (con tirador para reordenar filas en edición).
    const typeCell = document.createElement('td');
    typeCell.className = 'bandeja-type-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    typeCell.innerHTML = `<div class="bandeja-type-inner">${handleHtml}<span class="bandeja-type-name"></span></div>`;
    typeCell.querySelector('.bandeja-type-name').textContent = type.name;

    // Columna «Ubicaciones»: chips de espacios (reordenables en edición) + asignar.
    const ubiCell = document.createElement('td');
    const cell = document.createElement('div');
    cell.className = 'bandeja-cell';
    const appsWrap = document.createElement('div');
    appsWrap.className = 'bandeja-cell-apps';
    const assigned = getTypeApps(type, 'apps').map(id => ubiById.get(id)).filter(Boolean);
    if (assigned.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'cell-empty';
      empty.textContent = editMode ? 'Sin asignar' : '—';
      appsWrap.appendChild(empty);
    } else {
      assigned.forEach(item => {
        const chip = document.createElement('div');
        chip.className = 'bandeja-app';
        chip.dataset.appId = item.id;
        const removeBtn = editMode
          ? '<button class="bandeja-app-remove" type="button" title="Quitar" aria-label="Quitar">×</button>'
          : '';
        const handle = editMode
          ? '<span class="drag-handle" aria-hidden="true">⠿</span>'
          : '';
        const subHtml = item.sub ? '<span class="bandeja-app-sub"></span>' : '';
        chip.innerHTML = `${handle}<img class="bandeja-app-icon" src="" alt="" draggable="false" /><span class="bandeja-app-name"></span>${subHtml}${removeBtn}`;
        chip.querySelector('.bandeja-app-icon').src = getAppIcon(item);
        chip.querySelector('.bandeja-app-name').textContent = item.name;
        if (item.sub) chip.querySelector('.bandeja-app-sub').textContent = item.sub;
        if (editMode) {
          chip.querySelector('.bandeja-app-remove').addEventListener('click', () => removeAppFromType('fisicosBandeja', type.id, item.id));
          // Reordenar los espacios dentro del tipo por drag & drop.
          chip.draggable = true;
          chip.addEventListener('dragstart', e => {
            e.stopPropagation(); // no iniciar el arrastre de la fila
            chip.classList.add('chip-dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(item.id));
          });
          chip.addEventListener('dragend', e => {
            e.stopPropagation();
            chip.classList.remove('chip-dragging');
            const ids = [...appsWrap.querySelectorAll('.bandeja-app')].map(c => Number(c.dataset.appId));
            reorderTypeApps('fisicosBandeja', type.id, ids);
          });
        }
        appsWrap.appendChild(chip);
      });
      if (editMode) {
        appsWrap.addEventListener('dragover', e => {
          const dragging = appsWrap.querySelector('.chip-dragging');
          if (!dragging) return;
          e.preventDefault();
          e.stopPropagation();
          const after = getChipAfter(appsWrap, e.clientX);
          if (after == null) appsWrap.appendChild(dragging);
          else appsWrap.insertBefore(dragging, after);
        });
      }
    }
    cell.appendChild(appsWrap);
    if (editMode) {
      const btn = document.createElement('button');
      btn.className = 'btn-add-ghost';
      btn.textContent = '+ Asignar espacio';
      btn.addEventListener('click', () => openBandejaModal(type, 'fisicosBandeja', 'ubicaciones'));
      cell.appendChild(btn);
    }
    ubiCell.appendChild(cell);

    // Columna «Última limpieza»: input de fecha en edición, fecha en lectura.
    const dateCell = document.createElement('td');
    dateCell.className = 'bandeja-date-cell';
    dateCell.dataset.date = type.ultimaLimpieza || '';
    if (editMode) {
      const input = document.createElement('input');
      input.type = 'date';
      input.className = 'form-input bandeja-date-input';
      input.value = type.ultimaLimpieza || '';
      input.addEventListener('change', () => {
        setPhysTypeUltimaLimpieza(type.id, input.value);
        dateCell.dataset.date = input.value || '';
        markOldestCleaningChips();
      });
      dateCell.appendChild(input);
    } else if (type.ultimaLimpieza) {
      const dateText = document.createElement('span');
      dateText.className = 'bandeja-date-value';
      dateText.textContent = formatFechaLectura(type.ultimaLimpieza);
      dateCell.appendChild(dateText);
    }
    // Sin fecha en lectura: la celda queda vacía; solo se verá la chip «Más
    // antigua» que añade markOldestCleaningChips (una celda sin fecha siempre
    // es la más antigua).

    row.appendChild(typeCell);
    row.appendChild(ubiCell);
    row.appendChild(dateCell);

    // Reordenar filas (tipos físicos) solo en edición.
    if (editMode) {
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(type.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.typeId));
        reorderPhysTypes(ids);
      });
    }

    tbody.appendChild(row);
  });

  bandejasFisicasContainer.appendChild(table);
}

async function refreshBandejasFisicas() {
  const [physTypes, ubis, sections] = await Promise.all([
    loadPhysTypes(), loadUbicaciones(), loadUbiSections(),
  ]);
  const sectionName = new Map(sections.map(s => [s.id, s.name]));
  // Cada espacio lleva como subetiqueta el nombre de su sección.
  const ubiById = new Map(ubis.map(u => [u.id, { ...u, sub: sectionName.get(u.sectionId) || '' }]));
  renderBandejasFisicas(physTypes, ubiById);
  markOldestCleaningChips();
}

// --- Bandejas de entrada · vista «Por ubicaciones» (inversa, solo lectura) ---
const bandejasUbicacionContainer = document.getElementById('bandejas-ubicacion-container');

// Mapa itemId -> tipos que lo referencian en cualquiera de los campos `appsKeys`
// (sin duplicar un tipo aunque aparezca en varios campos).
function buildTypesByAppMulti(types, appsKeys) {
  const m = new Map();
  types.forEach(type => {
    const ids = new Set();
    appsKeys.forEach(k => getTypeApps(type, k).forEach(id => ids.add(id)));
    ids.forEach(id => {
      if (!m.has(id)) m.set(id, []);
      m.get(id).push(type);
    });
  });
  return m;
}

// Tabla inversa «Ubicación · Tipo»: una fila por elemento (app/dispositivo/
// espacio) presente en `typesByItem`, con los tipos que lo referencian como
// chips. Solo lectura.
function buildInverseUbicacionTable(items, typesByItem) {
  const rows = items.filter(it => typesByItem.has(it.id));

  if (rows.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bandejas-empty';
    empty.textContent = 'Sin relaciones todavía.';
    return empty;
  }

  const table = document.createElement('table');
  table.className = 'bandejas-table';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Ubicación</th>
        <th>Tipo</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector('tbody');

  rows.forEach(item => {
    const row = document.createElement('tr');

    const itemCell = document.createElement('td');
    itemCell.className = 'app-cell';
    // Byline opcional: la sección del elemento (dispositivo/espacio), bajo su nombre.
    const subHtml = item.sub ? '<span class="app-cell-sub"></span>' : '';
    itemCell.innerHTML = `<div class="app-cell-inner"><img class="app-cell-icon" src="${getAppIcon(item)}" alt="" /><span class="app-cell-text"><span class="app-cell-name"></span>${subHtml}</span></div>`;
    itemCell.querySelector('.app-cell-name').textContent = item.name;
    if (item.sub) itemCell.querySelector('.app-cell-sub').textContent = item.sub;

    const typesCell = document.createElement('td');
    const wrap = document.createElement('div');
    wrap.className = 'cell-chips';
    typesByItem.get(item.id).forEach(type => {
      const chip = document.createElement('span');
      chip.className = 'app-card-type';
      chip.textContent = type.name;
      wrap.appendChild(chip);
    });
    typesCell.appendChild(wrap);

    row.appendChild(itemCell);
    row.appendChild(typesCell);
    tbody.appendChild(row);
  });

  return table;
}

// Pinta las secciones (encabezado + tabla inversa) en un contenedor.
function renderInverseUbicacionSections(container, sections) {
  container.innerHTML = '';
  sections.forEach(sec => {
    // Ocultar la sección por completo si no hay ningún elemento con relaciones.
    const hasContent = sec.items.some(it => sec.typesByItem.has(it.id));
    if (!hasContent) return;
    const header = document.createElement('div');
    header.className = 'section-header';
    const h3 = document.createElement('h3');
    h3.className = 'section-subtitle';
    h3.textContent = sec.label;
    header.appendChild(h3);
    container.appendChild(header);
    container.appendChild(buildInverseUbicacionTable(sec.items, sec.typesByItem));
  });
}

async function refreshBandejasPorUbicacion() {
  const [types, physTypes, apps, dispositivos, ubicaciones, dispSections, ubiSections] = await Promise.all([
    loadTypes(), loadPhysTypes(), loadApps(), loadDispositivos(), loadUbicaciones(),
    loadDispSections(), loadUbiSections(),
  ]);
  // Cada dispositivo/espacio lleva su sección como byline bajo el nombre.
  const dispSecName = new Map(dispSections.map(s => [s.id, s.name]));
  const ubiSecName = new Map(ubiSections.map(s => [s.id, s.name]));
  const dispositivosConSub = dispositivos.map(d => ({ ...d, sub: dispSecName.get(d.sectionId) || '' }));
  const ubicacionesConSub = ubicaciones.map(u => ({ ...u, sub: ubiSecName.get(u.sectionId) || '' }));
  // Una sección por origen; refleja (invertidas) las relaciones de «Por tipo».
  renderInverseUbicacionSections(bandejasUbicacionContainer, [
    { label: 'Aplicaciones', items: apps, typesByItem: buildTypesByApp(types, 'apps') },
    { label: 'Dispositivos', items: dispositivosConSub, typesByItem: buildTypesByApp(types, 'bandejaDispositivos') },
    { label: 'Espacios', items: ubicacionesConSub, typesByItem: buildTypesByApp(physTypes, 'apps') },
  ]);
}

// Toggle «Por tipo» / «Por ubicaciones» de Bandejas.
const bandejasModeToggle = document.getElementById('bandejas-mode-toggle');
const bandejasPorTipo = document.getElementById('bandejas-por-tipo');
const bandejasPorUbicacion = document.getElementById('bandejas-por-ubicacion');
bandejasModeToggle.addEventListener('click', e => {
  const btn = e.target.closest('.view-btn');
  if (!btn) return;
  bandejasModeToggle.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b === btn));
  const porTipo = btn.dataset.mode === 'tipo';
  bandejasPorTipo.classList.toggle('hidden', !porTipo);
  bandejasPorUbicacion.classList.toggle('hidden', porTipo);
  if (!porTipo) refreshBandejasPorUbicacion();
});

// --- Proyectos · vista «Por ubicación» (inversa, solo lectura) ---
// Dos secciones: Aplicaciones (combinando Planes + Materiales digitales) y
// Espacios (Materiales físicos).
const proyectosUbicacionContainer = document.getElementById('proyectos-ubicacion-container');

async function refreshProyectosPorUbicacion() {
  const [types, physTypes, apps, ubicaciones, ubiSections] = await Promise.all([
    loadTypes(), loadPhysTypes(), loadApps(), loadUbicaciones(), loadUbiSections(),
  ]);
  // Cada espacio lleva su sección como byline bajo el nombre.
  const ubiSecName = new Map(ubiSections.map(s => [s.id, s.name]));
  const ubicacionesConSub = ubicaciones.map(u => ({ ...u, sub: ubiSecName.get(u.sectionId) || '' }));
  renderInverseUbicacionSections(proyectosUbicacionContainer, [
    { label: 'Aplicaciones', items: apps, typesByItem: buildTypesByAppMulti(types, ['planesApps', 'proyectosApps']) },
    { label: 'Espacios', items: ubicacionesConSub, typesByItem: buildTypesByApp(physTypes, 'materialesFisicosApps') },
  ]);
}

// Toggle «Por tipo» / «Por ubicación» de Proyectos.
const proyectosModeToggle = document.getElementById('proyectos-mode-toggle');
const proyectosPorTipo = document.getElementById('proyectos-por-tipo');
const proyectosPorUbicacion = document.getElementById('proyectos-por-ubicacion');
proyectosModeToggle.addEventListener('click', e => {
  const btn = e.target.closest('.view-btn');
  if (!btn) return;
  proyectosModeToggle.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b === btn));
  const porTipo = btn.dataset.mode === 'tipo';
  proyectosPorTipo.classList.toggle('hidden', !porTipo);
  proyectosPorUbicacion.classList.toggle('hidden', porTipo);
  if (!porTipo) refreshProyectosPorUbicacion();
});

// Persiste el nuevo orden de los tipos (reordenado por drag & drop).
async function reorderTypes(orderedIds) {
  const byId = new Map((await loadTypes()).map(t => [t.id, t]));
  for (let i = 0; i < orderedIds.length; i++) {
    const t = byId.get(orderedIds[i]);
    if (t && t.order !== i) await saveType({ ...t, order: i });
  }
  // Los Tipos (y su orden) son compartidos por Bandejas, Archivador,
  // Incubadora, Proyectos y la vista general de Tipos.
  refreshBandejas();
  refreshArchivador();
  refreshIncubadora();
  refreshProyectos();
  refreshTipos();
  refreshPlanes();
  refreshListas();
  refreshDispositivos();
}

// Quita la asignación de una app a un tipo de la colección indicada.
async function removeAppFromType(collectionKey, typeId, appId) {
  const col = APP_TYPE_COLLECTIONS[collectionKey];
  const type = (await col.load()).find(t => t.id === typeId);
  if (!type) return;
  type[col.appsKey] = getTypeApps(type, col.appsKey).filter(id => id !== appId);
  await col.save(type);
  col.refresh();
  if (col.syncApps) refreshApps();
}

// --- Bandeja: modal de asignación de apps ---
const bandejaModalOverlay = document.getElementById('bandeja-modal-overlay');
const bandejaModalTitle = document.getElementById('bandeja-modal-title');
const bandejaAppPicker = document.getElementById('bandeja-app-picker');
const bandejaBtnCancel = document.getElementById('bandeja-btn-cancel');
const bandejaBtnSave = document.getElementById('bandeja-btn-save');
const bandejaBtnNewApp = document.getElementById('bandeja-btn-new-app');

let bandejaEditingTypeId = null;
let bandejaEditingCollection = 'tipos';
let bandejaSelectedApps = new Set(); // appIds

// Origen de los elementos del picker: 'apps' | 'ubicaciones'.
let bandejaPickerSource = 'apps';

async function renderBandejaAppPicker() {
  bandejaAppPicker.innerHTML = '';
  // «+ Nueva aplicación» solo tiene sentido cuando se eligen apps.
  bandejaBtnNewApp.hidden = bandejaPickerSource !== 'apps';

  // Carga los elementos (apps, dispositivos o espacios con su sección) según el origen.
  let items;
  let subById = null;
  if (bandejaPickerSource === 'ubicaciones') {
    const [ubis, sections] = await Promise.all([loadUbicaciones(), loadUbiSections()]);
    const sectionName = new Map(sections.map(s => [s.id, s.name]));
    subById = new Map(ubis.map(u => [u.id, sectionName.get(u.sectionId) || '']));
    items = ubis;
    if (items.length === 0) {
      bandejaAppPicker.innerHTML = '<div class="app-picker-empty">No hay espacios todavía. Créalos en la pestaña «Espacios».</div>';
      return;
    }
  } else if (bandejaPickerSource === 'dispositivos') {
    const [disps, sections] = await Promise.all([loadDispositivos(), loadDispSections()]);
    const sectionName = new Map(sections.map(s => [s.id, s.name]));
    subById = new Map(disps.map(d => [d.id, sectionName.get(d.sectionId) || '']));
    items = disps;
    if (items.length === 0) {
      bandejaAppPicker.innerHTML = '<div class="app-picker-empty">No hay dispositivos todavía. Créalos en la pestaña «Dispositivos».</div>';
      return;
    }
  } else {
    items = await loadApps();
    if (items.length === 0) {
      bandejaAppPicker.innerHTML = '<div class="app-picker-empty">No hay aplicaciones todavía. Añádelas en la pestaña «Aplicaciones».</div>';
      return;
    }
  }

  items.forEach(el => {
    const item = document.createElement('div');
    item.className = 'app-pick';
    if (bandejaSelectedApps.has(el.id)) item.classList.add('selected');
    const sub = subById ? subById.get(el.id) : '';
    const subHtml = sub ? '<span class="app-pick-sub"></span>' : '';
    item.innerHTML = `
      <div class="app-pick-head">
        <img class="app-pick-icon" src="" alt="" />
        <span class="app-pick-name"></span>
        ${subHtml}
        <span class="app-pick-check">✓</span>
      </div>
    `;
    item.querySelector('.app-pick-icon').src = getAppIcon(el);
    item.querySelector('.app-pick-name').textContent = el.name;
    if (sub) item.querySelector('.app-pick-sub').textContent = sub;
    item.querySelector('.app-pick-head').addEventListener('click', () => {
      if (bandejaSelectedApps.has(el.id)) {
        bandejaSelectedApps.delete(el.id);
        item.classList.remove('selected');
      } else {
        bandejaSelectedApps.add(el.id);
        item.classList.add('selected');
      }
    });
    bandejaAppPicker.appendChild(item);
  });
}

// Si se define, el modal guarda de forma «plana» (llamando a esta función con
// los ids seleccionados) en vez de sobre un tipo. Lo usa Listas de control.
let bandejaFlatSave = null;

function openBandejaModal(type, collectionKey = 'tipos', source = 'apps') {
  bandejaFlatSave = null;
  bandejaPickerSource = source;
  bandejaEditingCollection = collectionKey;
  bandejaEditingTypeId = type.id;
  bandejaSelectedApps = new Set(getTypeApps(type, APP_TYPE_COLLECTIONS[collectionKey].appsKey));
  const titleWord = source === 'ubicaciones' ? 'Espacios'
    : source === 'dispositivos' ? 'Dispositivos'
    : 'Aplicaciones';
  bandejaModalTitle.textContent = titleWord + ' · ' + type.name;
  bandejaModalOverlay.classList.remove('hidden');
  renderBandejaAppPicker();
}

function closeBandejaModal() {
  bandejaModalOverlay.classList.add('hidden');
  bandejaEditingTypeId = null;
  bandejaFlatSave = null;
  bandejaPickerSource = 'apps';
  bandejaSelectedApps = new Set();
}

bandejaBtnCancel.addEventListener('click', closeBandejaModal);
bandejaModalOverlay.addEventListener('click', e => {
  if (e.target === bandejaModalOverlay) closeBandejaModal();
});

// Cablea el selector de vista (Por tipo / Por aplicación) y el botón «Editar»
// de una tabla. El botón «Editar» solo se muestra en la vista «Por tipo».
function setupTypeTableToolbar(key, refreshFn) {
  const ui = typeTableUI[key];
  const toggle = document.getElementById(`${key}-view-toggle`);
  const editBtn = document.getElementById(`${key}-edit-btn`);

  const syncEditBtn = () => { editBtn.hidden = ui.view !== 'tipo'; };
  syncEditBtn();

  toggle.addEventListener('click', e => {
    const btn = e.target.closest('.view-btn');
    if (!btn || btn.dataset.view === ui.view) return;
    ui.view = btn.dataset.view;
    toggle.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b === btn));
    syncEditBtn();
    refreshFn();
  });

  editBtn.addEventListener('click', () => {
    ui.edit = !ui.edit;
    editBtn.textContent = ui.edit ? 'Listo' : 'Editar';
    refreshFn();
  });
}

// Bandejas ya no tiene selector de vista; solo su botón «Editar».
const bandejasEditBtn = document.getElementById('bandejas-edit-btn');
bandejasEditBtn.addEventListener('click', () => {
  typeTableUI.bandejas.edit = !typeTableUI.bandejas.edit;
  bandejasEditBtn.textContent = typeTableUI.bandejas.edit ? 'Listo' : 'Editar';
  refreshBandejas();
});

setupTypeTableToolbar('tareas', refreshTareas);
// Archivador: botones «Editar» de Digitales y Físicas.
const archivadorEditBtn = document.getElementById('archivador-edit-btn');
archivadorEditBtn.addEventListener('click', () => {
  typeTableUI.archivador.edit = !typeTableUI.archivador.edit;
  archivadorEditBtn.textContent = typeTableUI.archivador.edit ? 'Listo' : 'Editar';
  refreshArchivador();
});
const archivadorFisicasEditBtn = document.getElementById('archivador-fisicas-edit-btn');
archivadorFisicasEditBtn.addEventListener('click', () => {
  archivadorFisicasEdit = !archivadorFisicasEdit;
  archivadorFisicasEditBtn.textContent = archivadorFisicasEdit ? 'Listo' : 'Editar';
  refreshArchivadorFisicas();
});

// Toggle «Por tipo» / «Por ubicaciones» de Archivador.
const archivadorModeToggle = document.getElementById('archivador-mode-toggle');
const archivadorPorTipo = document.getElementById('archivador-por-tipo');
const archivadorPorUbicacion = document.getElementById('archivador-por-ubicacion');
archivadorModeToggle.addEventListener('click', e => {
  const btn = e.target.closest('.view-btn');
  if (!btn) return;
  archivadorModeToggle.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b === btn));
  const porTipo = btn.dataset.mode === 'tipo';
  archivadorPorTipo.classList.toggle('hidden', !porTipo);
  archivadorPorUbicacion.classList.toggle('hidden', porTipo);
  if (!porTipo) refreshArchivadorPorUbicacion();
});
// Incubadora: botones «Editar» de Digitales y Físicas.
const incubadoraEditBtn = document.getElementById('incubadora-edit-btn');
incubadoraEditBtn.addEventListener('click', () => {
  typeTableUI.incubadora.edit = !typeTableUI.incubadora.edit;
  incubadoraEditBtn.textContent = typeTableUI.incubadora.edit ? 'Listo' : 'Editar';
  refreshIncubadora();
});
const incubadoraFisicasEditBtn = document.getElementById('incubadora-fisicas-edit-btn');
incubadoraFisicasEditBtn.addEventListener('click', () => {
  incubadoraFisicasEdit = !incubadoraFisicasEdit;
  incubadoraFisicasEditBtn.textContent = incubadoraFisicasEdit ? 'Listo' : 'Editar';
  refreshIncubadoraFisicas();
});

// Toggle «Por tipo» / «Por ubicaciones» de Incubadora.
const incubadoraModeToggle = document.getElementById('incubadora-mode-toggle');
const incubadoraPorTipo = document.getElementById('incubadora-por-tipo');
const incubadoraPorUbicacion = document.getElementById('incubadora-por-ubicacion');
incubadoraModeToggle.addEventListener('click', e => {
  const btn = e.target.closest('.view-btn');
  if (!btn) return;
  incubadoraModeToggle.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b === btn));
  const porTipo = btn.dataset.mode === 'tipo';
  incubadoraPorTipo.classList.toggle('hidden', !porTipo);
  incubadoraPorUbicacion.classList.toggle('hidden', porTipo);
  if (!porTipo) refreshIncubadoraPorUbicacion();
});
// Proyectos › «Materiales de proyectos digitales» ya no tiene selector de vista;
// solo su botón «Editar».
const proyectosEditBtn = document.getElementById('proyectos-edit-btn');
proyectosEditBtn.addEventListener('click', () => {
  typeTableUI.proyectos.edit = !typeTableUI.proyectos.edit;
  proyectosEditBtn.textContent = typeTableUI.proyectos.edit ? 'Listo' : 'Editar';
  refreshProyectos();
});

// Listas de control: botón «Editar» (misma lógica que el resto de pestañas).
const listasEditBtn = document.getElementById('listas-edit-btn');
listasEditBtn.addEventListener('click', () => {
  listasEdit = !listasEdit;
  listasEditBtn.textContent = listasEdit ? 'Listo' : 'Editar';
  refreshListas();
});

// Planes de proyectos: botón «Editar».
const planesEditBtn = document.getElementById('planes-edit-btn');
planesEditBtn.addEventListener('click', () => {
  planesEdit = !planesEdit;
  planesEditBtn.textContent = planesEdit ? 'Listo' : 'Editar';
  refreshPlanes();
});

// Materiales de proyectos físicos: botón «Editar».
const materialesFisicosEditBtn = document.getElementById('materiales-fisicos-edit-btn');
materialesFisicosEditBtn.addEventListener('click', () => {
  materialesFisicosEdit = !materialesFisicosEdit;
  materialesFisicosEditBtn.textContent = materialesFisicosEdit ? 'Listo' : 'Editar';
  refreshMaterialesFisicos();
});

// Bandejas · Físicas: botón «Editar».
const bandejasFisicasEditBtn = document.getElementById('bandejas-fisicas-edit-btn');
bandejasFisicasEditBtn.addEventListener('click', () => {
  bandejasFisicasEdit = !bandejasFisicasEdit;
  bandejasFisicasEditBtn.textContent = bandejasFisicasEdit ? 'Listo' : 'Editar';
  refreshBandejasFisicas();
});

// Crear una app nueva sin salir del modal de asignación: al guardarla, se
// añade a la selección y se repinta el selector con la nueva app marcada.
bandejaBtnNewApp.addEventListener('click', () => {
  openModal(null, {
    stacked: true,
    onCreated: (newId) => {
      bandejaSelectedApps.add(newId);
      renderBandejaAppPicker();
    },
  });
});

bandejaBtnSave.addEventListener('click', async () => {
  // Modo plano (Listas de control): guardar directamente los ids.
  if (bandejaFlatSave) {
    bandejaFlatSave([...bandejaSelectedApps]);
    closeBandejaModal();
    return;
  }
  if (bandejaEditingTypeId == null) return;
  const col = APP_TYPE_COLLECTIONS[bandejaEditingCollection];
  const existing = (await col.load()).find(t => t.id === bandejaEditingTypeId);
  if (!existing) { closeBandejaModal(); col.refresh(); return; }
  const type = { ...existing, [col.appsKey]: [...bandejaSelectedApps] };
  await col.save(type);
  closeBandejaModal();
  col.refresh();
  if (col.syncApps) refreshApps();
});

// --- Ubicaciones (entidad propia: nombre + icono, reordenable) ---
async function loadUbicaciones() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(UBI_STORE, 'readonly').objectStore(UBI_STORE).getAll();
    req.onsuccess = () => {
      const items = req.result;
      items.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(items);
    };
    req.onerror = () => reject(req.error);
  });
}

async function saveUbicacion(item) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(UBI_STORE, 'readwrite').objectStore(UBI_STORE).put(item);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deleteUbicacion(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(UBI_STORE, 'readwrite').objectStore(UBI_STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function reorderUbicaciones(orderedIds) {
  const byId = new Map((await loadUbicaciones()).map(u => [u.id, u]));
  for (let i = 0; i < orderedIds.length; i++) {
    const u = byId.get(orderedIds[i]);
    if (u && u.order !== i) await saveUbicacion({ ...u, order: i });
  }
}

// --- Secciones de Ubicaciones (creadas por el usuario) ---
async function loadUbiSections() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(UBI_SECTION_STORE, 'readonly').objectStore(UBI_SECTION_STORE).getAll();
    req.onsuccess = () => {
      const items = req.result;
      items.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(items);
    };
    req.onerror = () => reject(req.error);
  });
}

async function saveUbiSection(section) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(UBI_SECTION_STORE, 'readwrite').objectStore(UBI_SECTION_STORE).put(section);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Elimina una sección y todas las ubicaciones que contiene.
async function deleteUbiSection(id) {
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const req = db.transaction(UBI_SECTION_STORE, 'readwrite').objectStore(UBI_SECTION_STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
  const items = (await loadUbicaciones()).filter(u => u.sectionId === id);
  for (const it of items) await deleteUbicacion(it.id);
}

const ubicacionesContainer = document.getElementById('ubicaciones-container');

// Secciones de Espacios actualmente en modo edición (por id).
const ubiEditSections = new Set();

// Columnas por elemento GTD (tipos Físicos que referencian el espacio en cada
// área). Tareas no aplica a espacios.
const ESP_GTD_AREAS = [
  { label: 'Bandeja de entrada', appsKey: 'apps' },
  { label: 'Tareas', appsKey: null },
  { label: 'Proyectos', appsKey: 'proyectosApps' },
  { label: 'Incubadora', appsKey: 'incubadoraApps' },
  { label: 'Archivador', appsKey: 'archivadorApps' },
  { label: 'Listas de control', appsKey: 'listasApps' },
];

function renderUbicaciones(sections, items, areaMaps) {
  ubicacionesContainer.innerHTML = '';

  if (sections.length === 0) {
    ubicacionesContainer.innerHTML = '<div class="apps-empty">No hay secciones todavía. Crea una con «+ Nueva sección».</div>';
    return;
  }

  // Agrupar las ubicaciones por sección (respetando el orden global).
  const bySection = new Map();
  items.forEach(item => {
    if (!bySection.has(item.sectionId)) bySection.set(item.sectionId, []);
    bySection.get(item.sectionId).push(item);
  });

  sections.forEach(section => {
    const editMode = ubiEditSections.has(section.id);

    const header = document.createElement('div');
    header.className = 'section-header';
    const h3 = document.createElement('h3');
    h3.className = 'section-subtitle';
    h3.textContent = section.name;

    const actions = document.createElement('div');
    actions.className = 'ubi-section-actions';
    // En edición: editar la sección y añadir ubicaciones.
    if (editMode) {
      const editSecBtn = document.createElement('button');
      editSecBtn.className = 'btn-edit';
      editSecBtn.textContent = 'Editar sección';
      editSecBtn.addEventListener('click', () => openUbiSectionModal(section));
      actions.appendChild(editSecBtn);

      const addBtn = document.createElement('button');
      addBtn.className = 'btn-add';
      addBtn.textContent = '+ Añadir ubicación';
      addBtn.addEventListener('click', () => openUbiModal(null, section.id));
      actions.appendChild(addBtn);
    }
    // Toggle de modo edición de esta sección.
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'btn-edit';
    toggleBtn.textContent = editMode ? 'Listo' : 'Editar';
    toggleBtn.addEventListener('click', () => {
      if (editMode) ubiEditSections.delete(section.id);
      else ubiEditSections.add(section.id);
      refreshUbicaciones();
    });
    actions.appendChild(toggleBtn);

    header.appendChild(h3);
    header.appendChild(actions);
    ubicacionesContainer.appendChild(header);

    ubicacionesContainer.appendChild(buildUbicacionesTable(bySection.get(section.id) || [], editMode, areaMaps));
  });
}

// Tabla de ubicaciones de una sección. En edición: reordenar y editar filas.
// `areaMaps`: un mapa (id -> tipos) por columna de ESP_GTD_AREAS.
function buildUbicacionesTable(items, editMode, areaMaps) {
  const box = document.createElement('div');
  box.className = 'ubi-section-table';

  if (items.length === 0) {
    box.innerHTML = '<div class="apps-empty">Sin ubicaciones. Añádelas con «+ Añadir ubicación».</div>';
    return box;
  }

  const table = document.createElement('table');
  table.className = editMode ? 'apps-table' : 'apps-table readonly';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Ubicación', ...ESP_GTD_AREAS.map(a => a.label)].forEach(label => {
    const th = document.createElement('th');
    th.textContent = label;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  const tbody = document.createElement('tbody');
  table.appendChild(thead);
  table.appendChild(tbody);

  items.forEach(item => {
    const row = document.createElement('tr');
    row.className = 'app-row';
    row.draggable = editMode;
    row.dataset.ubiId = item.id;

    const cell = document.createElement('td');
    cell.className = 'app-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    cell.innerHTML = `<div class="app-cell-inner">${handleHtml}<img class="app-cell-icon" src="${getAppIcon(item)}" alt="" /><span class="app-cell-name"></span></div>`;
    cell.querySelector('.app-cell-name').textContent = item.name;
    row.appendChild(cell);

    // Una columna por área GTD con los tipos que referencian el espacio.
    areaMaps.forEach(map => row.appendChild(buildTypesChipCell(map.get(item.id))));

    // Editar/reordenar solo en modo edición.
    if (editMode) {
      cell.querySelector('.drag-handle').addEventListener('click', e => e.stopPropagation());
      row.addEventListener('click', () => openUbiModal(item));
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(item.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.ubiId));
        reorderUbicaciones(ids);
      });
    }

    tbody.appendChild(row);
  });

  box.appendChild(table);
  return box;
}

async function refreshUbicaciones() {
  const [sections, items, physTypes] = await Promise.all([
    loadUbiSections(), loadUbicaciones(), loadPhysTypes(),
  ]);
  const areaMaps = ESP_GTD_AREAS.map(a => a.appsKey ? buildTypesByApp(physTypes, a.appsKey) : new Map());
  renderUbicaciones(sections, items, areaMaps);
}

// --- Modal de ubicación (nombre + icono opcional) ---
const ubiModalOverlay = document.getElementById('ubi-modal-overlay');
const ubiBtnCancel = document.getElementById('ubi-btn-cancel');
const ubiBtnSave = document.getElementById('ubi-btn-save');
const ubiName = document.getElementById('ubi-name');
const ubiIcon = document.getElementById('ubi-icon');
const ubiUploadPlaceholder = document.getElementById('ubi-upload-placeholder');
const ubiUploadPreview = document.getElementById('ubi-upload-preview');
const ubiModalTitle = document.getElementById('ubi-modal-title');
const ubiBtnDelete = document.getElementById('ubi-btn-delete');

let ubiIconDataUrl = null;
let editingUbiItem = null;     // la ubicación en edición (null si es nueva)
let ubiEditingSectionId = null; // sección a la que pertenece

function openUbiModal(item = null, sectionId = null) {
  resetUbiForm();
  if (item) {
    editingUbiItem = item;
    ubiEditingSectionId = item.sectionId;
    ubiModalTitle.textContent = 'Editar ubicación';
    ubiBtnDelete.classList.remove('hidden');
    ubiName.value = item.name;
    if (item.icon) {
      ubiIconDataUrl = item.icon;
      ubiUploadPreview.src = item.icon;
      ubiUploadPreview.classList.remove('hidden');
      ubiUploadPlaceholder.classList.add('hidden');
    }
  } else {
    editingUbiItem = null;
    ubiEditingSectionId = sectionId;
    ubiModalTitle.textContent = 'Nueva ubicación';
    ubiBtnDelete.classList.add('hidden');
  }
  ubiModalOverlay.classList.remove('hidden');
  ubiName.focus();
}

function closeUbiModal() {
  ubiModalOverlay.classList.add('hidden');
  resetUbiForm();
}

function resetUbiForm() {
  ubiName.value = '';
  ubiIcon.value = '';
  ubiIconDataUrl = null;
  editingUbiItem = null;
  ubiEditingSectionId = null;
  ubiUploadPreview.src = '';
  ubiUploadPreview.classList.add('hidden');
  ubiUploadPlaceholder.classList.remove('hidden');
  ubiName.classList.remove('input-error');
}

ubiBtnCancel.addEventListener('click', closeUbiModal);
ubiModalOverlay.addEventListener('click', e => {
  if (e.target === ubiModalOverlay) closeUbiModal();
});
ubiBtnDelete.addEventListener('click', async () => {
  if (!editingUbiItem) return;
  if (!confirm('¿Eliminar esta ubicación?')) return;
  await deleteUbicacion(editingUbiItem.id);
  closeUbiModal();
  refreshUbicaciones();
  refreshMaterialesFisicos();
  refreshBandejasFisicas();
  refreshFisicosOverview();
  refreshIncubadoraFisicas();
  refreshArchivadorFisicas();
});

ubiIcon.addEventListener('change', () => {
  const file = ubiIcon.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    ubiIconDataUrl = reader.result;
    ubiUploadPreview.src = ubiIconDataUrl;
    ubiUploadPreview.classList.remove('hidden');
    ubiUploadPlaceholder.classList.add('hidden');
  };
  reader.readAsDataURL(file);
});

ubiBtnSave.addEventListener('click', async () => {
  const name = ubiName.value.trim();
  if (!name) {
    ubiName.classList.add('input-error');
    return;
  }
  // Preservar el resto de campos (id, order) al editar; asignar la sección.
  const item = editingUbiItem
    ? { ...editingUbiItem, name, icon: ubiIconDataUrl }
    : { name, icon: ubiIconDataUrl, sectionId: ubiEditingSectionId };
  await saveUbicacion(item);
  closeUbiModal();
  refreshUbicaciones();
  refreshMaterialesFisicos();
  refreshBandejasFisicas();
  refreshFisicosOverview();
  refreshIncubadoraFisicas();
  refreshArchivadorFisicas();
});

// --- Modal de sección de ubicaciones (crear/editar/eliminar) ---
const ubiSectionModalOverlay = document.getElementById('ubi-section-modal-overlay');
const btnAddUbiSection = document.getElementById('btn-add-ubi-section');
const ubiSectionName = document.getElementById('ubi-section-name');
const ubiSectionModalTitle = document.getElementById('ubi-section-modal-title');
const ubiSectionBtnDelete = document.getElementById('ubi-section-btn-delete');
const ubiSectionBtnCancel = document.getElementById('ubi-section-btn-cancel');
const ubiSectionBtnSave = document.getElementById('ubi-section-btn-save');

let editingUbiSection = null;

function openUbiSectionModal(section = null) {
  editingUbiSection = section;
  ubiSectionName.value = section ? section.name : '';
  ubiSectionName.classList.remove('input-error');
  ubiSectionModalTitle.textContent = section ? 'Editar sección' : 'Nueva sección';
  ubiSectionBtnDelete.classList.toggle('hidden', !section);
  ubiSectionModalOverlay.classList.remove('hidden');
  ubiSectionName.focus();
}

function closeUbiSectionModal() {
  ubiSectionModalOverlay.classList.add('hidden');
  editingUbiSection = null;
}

btnAddUbiSection.addEventListener('click', () => openUbiSectionModal());
ubiSectionBtnCancel.addEventListener('click', closeUbiSectionModal);
ubiSectionModalOverlay.addEventListener('click', e => {
  if (e.target === ubiSectionModalOverlay) closeUbiSectionModal();
});
ubiSectionBtnDelete.addEventListener('click', async () => {
  if (!editingUbiSection) return;
  if (!confirm('¿Eliminar esta sección y todas sus ubicaciones?')) return;
  await deleteUbiSection(editingUbiSection.id);
  closeUbiSectionModal();
  refreshUbicaciones();
  refreshMaterialesFisicos();
  refreshBandejasFisicas();
  refreshFisicosOverview();
  refreshIncubadoraFisicas();
  refreshArchivadorFisicas();
});
ubiSectionBtnSave.addEventListener('click', async () => {
  const name = ubiSectionName.value.trim();
  if (!name) {
    ubiSectionName.classList.add('input-error');
    return;
  }
  const section = editingUbiSection ? { ...editingUbiSection, name } : { name };
  await saveUbiSection(section);
  closeUbiSectionModal();
  refreshUbicaciones();
  refreshMaterialesFisicos();
  refreshBandejasFisicas();
  refreshFisicosOverview();
  refreshIncubadoraFisicas();
  refreshArchivadorFisicas();
});

// --- Dispositivos (entidad propia: nombre + icono, reordenable) ---
async function loadDispositivos() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(DISP_STORE, 'readonly').objectStore(DISP_STORE).getAll();
    req.onsuccess = () => {
      const items = req.result;
      items.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(items);
    };
    req.onerror = () => reject(req.error);
  });
}

async function saveDispositivo(item) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(DISP_STORE, 'readwrite').objectStore(DISP_STORE).put(item);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deleteDispositivo(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(DISP_STORE, 'readwrite').objectStore(DISP_STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function reorderDispositivos(orderedIds) {
  const byId = new Map((await loadDispositivos()).map(u => [u.id, u]));
  for (let i = 0; i < orderedIds.length; i++) {
    const u = byId.get(orderedIds[i]);
    if (u && u.order !== i) await saveDispositivo({ ...u, order: i });
  }
}

// --- Secciones de Dispositivos (creadas por el usuario) ---
async function loadDispSections() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(DISP_SECTION_STORE, 'readonly').objectStore(DISP_SECTION_STORE).getAll();
    req.onsuccess = () => {
      const items = req.result;
      items.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
      resolve(items);
    };
    req.onerror = () => reject(req.error);
  });
}

async function saveDispSection(section) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const req = db.transaction(DISP_SECTION_STORE, 'readwrite').objectStore(DISP_SECTION_STORE).put(section);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Elimina una sección y todos los dispositivos que contiene.
async function deleteDispSection(id) {
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const req = db.transaction(DISP_SECTION_STORE, 'readwrite').objectStore(DISP_SECTION_STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
  const items = (await loadDispositivos()).filter(u => u.sectionId === id);
  for (const it of items) await deleteDispositivo(it.id);
}

const dispositivosContainer = document.getElementById('dispositivos-container');

// Secciones de Dispositivos actualmente en modo edición (por id).
const dispEditSections = new Set();

// Columnas por elemento GTD (tipos Digitales que referencian el dispositivo en
// cada área, vía los campos `*Dispositivos`). Tareas no aplica a dispositivos.
const DISP_GTD_AREAS = [
  { label: 'Bandeja de entrada', appsKey: 'bandejaDispositivos' },
  { label: 'Tareas', appsKey: null },
  { label: 'Proyectos', appsKey: 'proyectosDispositivos' },
  { label: 'Incubadora', appsKey: 'incubadoraDispositivos' },
  { label: 'Archivador', appsKey: 'archivadorDispositivos' },
  { label: 'Listas de control', appsKey: 'listasDispositivos' },
];

function renderDispositivos(sections, items, areaMaps) {
  dispositivosContainer.innerHTML = '';

  if (sections.length === 0) {
    dispositivosContainer.innerHTML = '<div class="apps-empty">No hay secciones todavía. Crea una con «+ Nueva sección».</div>';
    return;
  }

  // Agrupar los dispositivos por sección (respetando el orden global).
  const bySection = new Map();
  items.forEach(item => {
    if (!bySection.has(item.sectionId)) bySection.set(item.sectionId, []);
    bySection.get(item.sectionId).push(item);
  });

  sections.forEach(section => {
    const editMode = dispEditSections.has(section.id);

    const header = document.createElement('div');
    header.className = 'section-header';
    const h3 = document.createElement('h3');
    h3.className = 'section-subtitle';
    h3.textContent = section.name;

    const actions = document.createElement('div');
    actions.className = 'ubi-section-actions';
    // En edición: editar la sección y añadir dispositivos.
    if (editMode) {
      const editSecBtn = document.createElement('button');
      editSecBtn.className = 'btn-edit';
      editSecBtn.textContent = 'Editar sección';
      editSecBtn.addEventListener('click', () => openDispSectionModal(section));
      actions.appendChild(editSecBtn);

      const addBtn = document.createElement('button');
      addBtn.className = 'btn-add';
      addBtn.textContent = '+ Añadir dispositivo';
      addBtn.addEventListener('click', () => openDispModal(null, section.id));
      actions.appendChild(addBtn);
    }
    // Toggle de modo edición de esta sección.
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'btn-edit';
    toggleBtn.textContent = editMode ? 'Listo' : 'Editar';
    toggleBtn.addEventListener('click', () => {
      if (editMode) dispEditSections.delete(section.id);
      else dispEditSections.add(section.id);
      refreshDispositivos();
    });
    actions.appendChild(toggleBtn);

    header.appendChild(h3);
    header.appendChild(actions);
    dispositivosContainer.appendChild(header);

    dispositivosContainer.appendChild(buildDispositivosTable(bySection.get(section.id) || [], editMode, areaMaps));
  });
}

// Tabla de dispositivos de una sección. En edición: reordenar y editar filas.
// `areaMaps`: un mapa (id -> tipos) por columna de DISP_GTD_AREAS.
function buildDispositivosTable(items, editMode, areaMaps) {
  const box = document.createElement('div');
  box.className = 'ubi-section-table';

  if (items.length === 0) {
    box.innerHTML = '<div class="apps-empty">Sin dispositivos. Añádelos con «+ Añadir dispositivo».</div>';
    return box;
  }

  const table = document.createElement('table');
  table.className = editMode ? 'apps-table' : 'apps-table readonly';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Ubicación', ...DISP_GTD_AREAS.map(a => a.label)].forEach(label => {
    const th = document.createElement('th');
    th.textContent = label;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  const tbody = document.createElement('tbody');
  table.appendChild(thead);
  table.appendChild(tbody);

  items.forEach(item => {
    const row = document.createElement('tr');
    row.className = 'app-row';
    row.draggable = editMode;
    row.dataset.dispId = item.id;

    const cell = document.createElement('td');
    cell.className = 'app-cell';
    const handleHtml = editMode ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : '';
    cell.innerHTML = `<div class="app-cell-inner">${handleHtml}<img class="app-cell-icon" src="${getAppIcon(item)}" alt="" /><span class="app-cell-name"></span></div>`;
    cell.querySelector('.app-cell-name').textContent = item.name;
    row.appendChild(cell);

    // Una columna por área GTD con los tipos que referencian el dispositivo.
    areaMaps.forEach(map => row.appendChild(buildTypesChipCell(map.get(item.id))));

    // Editar/reordenar solo en modo edición.
    if (editMode) {
      cell.querySelector('.drag-handle').addEventListener('click', e => e.stopPropagation());
      row.addEventListener('click', () => openDispModal(item));
      row.addEventListener('dragstart', e => {
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(item.id));
      });
      row.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = tbody.querySelector('.dragging');
        if (!dragging || dragging === row) return;
        const rect = row.getBoundingClientRect();
        const after = (e.clientY - rect.top) > rect.height / 2;
        if (after) row.after(dragging); else row.before(dragging);
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        const ids = [...tbody.querySelectorAll('tr')].map(r => Number(r.dataset.dispId));
        reorderDispositivos(ids);
      });
    }

    tbody.appendChild(row);
  });

  box.appendChild(table);
  return box;
}

async function refreshDispositivos() {
  const [sections, items, types] = await Promise.all([
    loadDispSections(), loadDispositivos(), loadTypes(),
  ]);
  const areaMaps = DISP_GTD_AREAS.map(a => a.appsKey ? buildTypesByApp(types, a.appsKey) : new Map());
  renderDispositivos(sections, items, areaMaps);
}

// --- Modal de dispositivo (nombre + icono opcional) ---
const dispModalOverlay = document.getElementById('disp-modal-overlay');
const dispBtnCancel = document.getElementById('disp-btn-cancel');
const dispBtnSave = document.getElementById('disp-btn-save');
const dispName = document.getElementById('disp-name');
const dispIcon = document.getElementById('disp-icon');
const dispUploadPlaceholder = document.getElementById('disp-upload-placeholder');
const dispUploadPreview = document.getElementById('disp-upload-preview');
const dispModalTitle = document.getElementById('disp-modal-title');
const dispBtnDelete = document.getElementById('disp-btn-delete');

let dispIconDataUrl = null;
let editingDispItem = null;     // el dispositivo en edición (null si es nuevo)
let dispEditingSectionId = null; // sección a la que pertenece

function openDispModal(item = null, sectionId = null) {
  resetDispForm();
  if (item) {
    editingDispItem = item;
    dispEditingSectionId = item.sectionId;
    dispModalTitle.textContent = 'Editar dispositivo';
    dispBtnDelete.classList.remove('hidden');
    dispName.value = item.name;
    if (item.icon) {
      dispIconDataUrl = item.icon;
      dispUploadPreview.src = item.icon;
      dispUploadPreview.classList.remove('hidden');
      dispUploadPlaceholder.classList.add('hidden');
    }
  } else {
    editingDispItem = null;
    dispEditingSectionId = sectionId;
    dispModalTitle.textContent = 'Nuevo dispositivo';
    dispBtnDelete.classList.add('hidden');
  }
  dispModalOverlay.classList.remove('hidden');
  dispName.focus();
}

function closeDispModal() {
  dispModalOverlay.classList.add('hidden');
  resetDispForm();
}

function resetDispForm() {
  dispName.value = '';
  dispIcon.value = '';
  dispIconDataUrl = null;
  editingDispItem = null;
  dispEditingSectionId = null;
  dispUploadPreview.src = '';
  dispUploadPreview.classList.add('hidden');
  dispUploadPlaceholder.classList.remove('hidden');
  dispName.classList.remove('input-error');
}

dispBtnCancel.addEventListener('click', closeDispModal);
dispModalOverlay.addEventListener('click', e => {
  if (e.target === dispModalOverlay) closeDispModal();
});
dispBtnDelete.addEventListener('click', async () => {
  if (!editingDispItem) return;
  if (!confirm('¿Eliminar este dispositivo?')) return;
  await deleteDispositivo(editingDispItem.id);
  closeDispModal();
  refreshDispositivos();
  refreshBandejas();
  refreshTipos();
  refreshIncubadora();
  refreshArchivador();
});

dispIcon.addEventListener('change', () => {
  const file = dispIcon.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    dispIconDataUrl = reader.result;
    dispUploadPreview.src = dispIconDataUrl;
    dispUploadPreview.classList.remove('hidden');
    dispUploadPlaceholder.classList.add('hidden');
  };
  reader.readAsDataURL(file);
});

dispBtnSave.addEventListener('click', async () => {
  const name = dispName.value.trim();
  if (!name) {
    dispName.classList.add('input-error');
    return;
  }
  // Preservar el resto de campos (id, order) al editar; asignar la sección.
  const item = editingDispItem
    ? { ...editingDispItem, name, icon: dispIconDataUrl }
    : { name, icon: dispIconDataUrl, sectionId: dispEditingSectionId };
  await saveDispositivo(item);
  closeDispModal();
  refreshDispositivos();
  refreshBandejas();
  refreshTipos();
  refreshIncubadora();
  refreshArchivador();
});

// --- Modal de sección de dispositivos (crear/editar/eliminar) ---
const dispSectionModalOverlay = document.getElementById('disp-section-modal-overlay');
const btnAddDispSection = document.getElementById('btn-add-disp-section');
const dispSectionName = document.getElementById('disp-section-name');
const dispSectionModalTitle = document.getElementById('disp-section-modal-title');
const dispSectionBtnDelete = document.getElementById('disp-section-btn-delete');
const dispSectionBtnCancel = document.getElementById('disp-section-btn-cancel');
const dispSectionBtnSave = document.getElementById('disp-section-btn-save');

let editingDispSection = null;

function openDispSectionModal(section = null) {
  editingDispSection = section;
  dispSectionName.value = section ? section.name : '';
  dispSectionName.classList.remove('input-error');
  dispSectionModalTitle.textContent = section ? 'Editar sección' : 'Nueva sección';
  dispSectionBtnDelete.classList.toggle('hidden', !section);
  dispSectionModalOverlay.classList.remove('hidden');
  dispSectionName.focus();
}

function closeDispSectionModal() {
  dispSectionModalOverlay.classList.add('hidden');
  editingDispSection = null;
}

btnAddDispSection.addEventListener('click', () => openDispSectionModal());
dispSectionBtnCancel.addEventListener('click', closeDispSectionModal);
dispSectionModalOverlay.addEventListener('click', e => {
  if (e.target === dispSectionModalOverlay) closeDispSectionModal();
});
dispSectionBtnDelete.addEventListener('click', async () => {
  if (!editingDispSection) return;
  if (!confirm('¿Eliminar esta sección y todos sus dispositivos?')) return;
  await deleteDispSection(editingDispSection.id);
  closeDispSectionModal();
  refreshDispositivos();
  refreshBandejas();
  refreshTipos();
  refreshIncubadora();
  refreshArchivador();
});
dispSectionBtnSave.addEventListener('click', async () => {
  const name = dispSectionName.value.trim();
  if (!name) {
    dispSectionName.classList.add('input-error');
    return;
  }
  const section = editingDispSection ? { ...editingDispSection, name } : { name };
  await saveDispSection(section);
  closeDispSectionModal();
  refreshDispositivos();
  refreshBandejas();
  refreshTipos();
  refreshIncubadora();
  refreshArchivador();
});

// --- Init ---
refreshApps();
refreshBandejas();
refreshTareas();
refreshTareasOverview();
refreshTipos();
refreshFisicosOverview();
refreshArchivador();
refreshArchivadorFisicas();
refreshIncubadora();
refreshIncubadoraFisicas();
refreshProyectos();
refreshListas();
refreshPlanes();
refreshUbicaciones();
refreshMaterialesFisicos();
refreshDispositivos();
refreshBandejasFisicas();
