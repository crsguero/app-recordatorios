// --- Sincronización con Firebase (solo en la copia de Recordatorios) ---
// app.js sigue guardando en IndexedDB, que aquí hace de caché local. Esta capa
// la refleja en Firebase (`recordatorios/gtd/<store>`) sin tocar app.js:
// - al arrancar, vuelca la nube en la caché y después carga app.js;
// - cada transacción de escritura de app.js se sube (solo lo que cambió);
// - lo que llega de otro dispositivo se vuelca en la caché y se recarga.
// Cada elemento se guarda como texto JSON con clave "i<id>": así vuelve
// exactamente igual (Firebase se come los null y los arrays vacíos, y unas
// claves numéricas las devolvería como array).
(function () {
  const DB_NAME = 'gtd2-recordatorios';
  const OLD_DB_NAME = 'gtd2'; // la de App GTD 2: solo se lee para la siembra
  // Mismos stores y versión que openDB() de app.js. Si allí se añade un store
  // o se sube la versión, hay que hacerlo también aquí.
  const DB_VERSION = 8;
  const STORES = ['apps', 'categories', 'types', 'taskTypes', 'ubicaciones',
    'ubiSections', 'dispositivos', 'dispSections', 'physTypes'];
  const FB_PATH = 'recordatorios/gtd';
  const PENDIENTES_KEY = 'gtd2r-pendientes'; // stores con cambios sin confirmar
  const CACHE_INICIADA_KEY = 'gtd2r-cache-iniciada';
  const ARRANQUE_MS = 6000; // sin respuesta de la nube, se arranca con la caché

  const origTransaction = IDBDatabase.prototype.transaction;
  const synced = {}; // store -> { "i<id>": json } tal como está en la nube
  let fref = null;

  // --- Firebase del padre (mismo origen; el iframe solo carga con sesión) ---
  function parentFirebase() {
    try {
      if (window.parent !== window && window.parent.firebase) return window.parent.firebase;
    } catch (e) { /* sin acceso al padre */ }
    return null;
  }

  function esperarSesion(fb) {
    const auth = fb.auth();
    if (auth.currentUser) return Promise.resolve(true);
    return new Promise(resolve => {
      const off = auth.onAuthStateChanged(u => { if (u) { off(); resolve(true); } });
      setTimeout(() => { off(); resolve(!!auth.currentUser); }, ARRANQUE_MS);
    });
  }

  // --- IndexedDB (con la transacción original: no se reenvía a la nube) ---
  function abrir(name, version) {
    return new Promise((resolve, reject) => {
      const req = version ? indexedDB.open(name, version) : indexedDB.open(name);
      req.onupgradeneeded = () => {
        const db = req.result;
        STORES.forEach(s => {
          if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: 'id', autoIncrement: true });
        });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function leerStore(db, store) {
    return new Promise((resolve, reject) => {
      const req = origTransaction.call(db, store, 'readonly').objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function escribirStore(db, store, items) {
    return new Promise((resolve, reject) => {
      const tx = origTransaction.call(db, store, 'readwrite');
      const os = tx.objectStore(store);
      os.clear();
      items.forEach(it => os.put(it));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  const aMapa = items => {
    const m = {};
    items.forEach(it => { m['i' + it.id] = JSON.stringify(it); });
    return m;
  };
  const deMapa = m => Object.values(m || {}).map(j => JSON.parse(j));
  const iguales = (a, b) => {
    const ka = Object.keys(a), kb = Object.keys(b || {});
    return ka.length === kb.length && ka.every(k => a[k] === b[k]);
  };

  // --- Pendientes de subir (la cola sin conexión del SDK vive en memoria) ---
  function pendientes() {
    try { return JSON.parse(localStorage.getItem(PENDIENTES_KEY)) || []; } catch (e) { return []; }
  }
  function marcar(store, on) {
    const set = new Set(pendientes());
    if (on) set.add(store); else set.delete(store);
    try { localStorage.setItem(PENDIENTES_KEY, JSON.stringify([...set])); } catch (e) { /* sin almacenamiento */ }
  }

  // Sube un store: solo lo cambiado, y null en lo borrado.
  async function subir(db, store) {
    if (!fref) return;
    const local = aMapa(await leerStore(db, store));
    const antes = synced[store] || {};
    const cambios = {};
    Object.keys(local).forEach(k => { if (local[k] !== antes[k]) cambios[k] = local[k]; });
    Object.keys(antes).forEach(k => { if (!(k in local)) cambios[k] = null; });
    synced[store] = local; // así el eco de esta escritura no cuenta como remoto
    if (!Object.keys(cambios).length) { marcar(store, false); return; }
    marcar(store, true);
    try {
      await fref.child(store).update(cambios);
      marcar(store, false);
    } catch (e) {
      console.error('GTD: no se pudo subir', store, e);
    }
  }

  // --- Escrituras de app.js: se apuntan y se suben al terminar ---
  let dbCola = null;
  const cola = new Set();
  let colaTimer = null;
  function encolar(db, stores) {
    dbCola = db;
    stores.forEach(s => cola.add(s));
    clearTimeout(colaTimer);
    colaTimer = setTimeout(() => {
      const lista = [...cola];
      cola.clear();
      lista.forEach(s => subir(dbCola, s));
    }, 300);
  }

  IDBDatabase.prototype.transaction = function (names, mode, ...rest) {
    const tx = origTransaction.call(this, names, mode, ...rest);
    if (mode === 'readwrite' && this.name === DB_NAME) {
      const stores = typeof names === 'string' ? [names] : [...names];
      tx.addEventListener('complete', () => encolar(this, stores));
    }
    return tx;
  };

  // --- Cambios de otro dispositivo ---
  function gtdVisible() {
    try {
      const view = window.frameElement && window.frameElement.closest('.view');
      return document.visibilityState === 'visible' && !(view && view.hidden);
    } catch (e) {
      return true;
    }
  }

  let aviso = null;
  function avisarCambios() {
    if (aviso) return;
    aviso = document.createElement('button');
    aviso.type = 'button';
    aviso.textContent = 'Cambios de otro dispositivo · Actualizar';
    aviso.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;padding:10px 16px;' +
      'border:none;border-radius:10px;background:#7d50ba;color:#fff;font:inherit;font-size:14px;' +
      'cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)';
    aviso.addEventListener('click', () => location.reload());
    document.body.appendChild(aviso);
  }

  async function alLlegar(db, val) {
    // Arrancó sin conexión la primera vez: la nube aún no tiene nada que volcar
    if (!val || !val._meta) { await sembrar(db); return; }
    const espera = new Set(pendientes());
    let cambio = false;
    for (const store of STORES) {
      if (cola.has(store)) continue; // está a punto de subirse
      const remoto = val[store] || {};
      if (espera.has(store)) {
        // Cambios hechos sin conexión: lo local manda, sobre lo que hay ahora
        synced[store] = { ...remoto };
        await subir(db, store);
        continue;
      }
      if (iguales(remoto, synced[store])) continue;
      synced[store] = { ...remoto };
      await escribirStore(db, store, deMapa(remoto));
      cambio = true;
    }
    if (!cambio) return;
    if (gtdVisible()) avisarCambios();
    else location.reload();
  }

  // --- Arranque ---
  function cargarApp() {
    const s = document.createElement('script');
    s.src = 'app.js';
    document.body.appendChild(s);
  }

  // Caché recién creada: parte de lo que tuviera App GTD 2 en este navegador
  // (así, sin conexión la primera vez, no arranca vacía). Solo una vez por
  // navegador: luego manda la nube, aunque se vacíe todo a propósito.
  async function copiarViejaSiVacia(db) {
    try {
      if (localStorage.getItem(CACHE_INICIADA_KEY)) return;
    } catch (e) { return; }
    for (const store of STORES) {
      if ((await leerStore(db, store)).length) {
        localStorage.setItem(CACHE_INICIADA_KEY, '1');
        return;
      }
    }
    let viejos = [];
    try {
      if (indexedDB.databases) viejos = await indexedDB.databases();
    } catch (e) { /* sin listado: se intenta abrir igual */ }
    const existe = !indexedDB.databases || viejos.some(d => d.name === OLD_DB_NAME);
    if (existe) {
      const old = await abrir(OLD_DB_NAME);
      for (const store of STORES) {
        if (!old.objectStoreNames.contains(store)) continue;
        await escribirStore(db, store, await leerStore(old, store));
      }
      old.close();
    }
    localStorage.setItem(CACHE_INICIADA_KEY, '1');
  }

  // Primera vez: se sube la caché entera (ya con lo de App GTD 2)
  async function sembrar(db) {
    const datos = { _meta: { sembrado: new Date().toISOString() } };
    for (const store of STORES) {
      synced[store] = aMapa(await leerStore(db, store));
      datos[store] = synced[store];
    }
    await fref.update(datos);
  }

  async function arrancar() {
    const db = await abrir(DB_NAME, DB_VERSION);
    await copiarViejaSiVacia(db);
    const fb = parentFirebase();
    if (!fb || !(await esperarSesion(fb))) return; // solo local
    fref = fb.database().ref(FB_PATH);
    const snap = await Promise.race([
      fref.once('value'),
      new Promise(resolve => setTimeout(() => resolve(null), ARRANQUE_MS)),
    ]);
    if (!snap) {
      // Sin conexión: se arranca con la caché y se engancha cuando llegue
      fref.on('value', s => alLlegar(db, s.val()));
      return;
    }
    const val = snap.val();
    if (!val || !val._meta) {
      await sembrar(db);
    } else {
      const espera = new Set(pendientes());
      for (const store of STORES) {
        synced[store] = { ...(val[store] || {}) };
        if (espera.has(store)) await subir(db, store); // cambios hechos sin conexión
        else await escribirStore(db, store, deMapa(synced[store]));
      }
    }
    fref.on('value', s => alLlegar(db, s.val()));
  }

  arrancar()
    .catch(e => console.error('GTD: error al sincronizar', e))
    .finally(cargarApp);
})();
