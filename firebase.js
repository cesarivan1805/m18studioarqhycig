/* ============================================================
   firebase.js — M18 Studio
   Configuración de Firebase y funciones de base de datos.

   ¡IMPORTANTE!
   Las claves reales deben vivir en variables de entorno (.env).
   En el navegador se usan directamente porque son "públicas"
   por diseño de Firebase, pero nunca incluyas tu .env en Git.
   ============================================================ */

import { initializeApp }       from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore,
         collection,
         addDoc,
         serverTimestamp }     from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
import { getAnalytics }        from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js';

/* ──────────────────────────────────────────────
   CONFIGURACIÓN
   Reemplaza estos valores con los de tu proyecto
   en Firebase Console → Configuración del proyecto
   ────────────────────────────────────────────── */
const firebaseConfig = {
    apiKey:            import.meta.env?.VITE_FIREBASE_API_KEY            ?? "TU_API_KEY",
    authDomain:        import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN        ?? "tu-proyecto.firebaseapp.com",
    projectId:         import.meta.env?.VITE_FIREBASE_PROJECT_ID         ?? "tu-proyecto-id",
    storageBucket:     import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET     ?? "tu-proyecto.appspot.com",
    messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "000000000000",
    appId:             import.meta.env?.VITE_FIREBASE_APP_ID             ?? "1:000000000000:web:abc123",
    measurementId:     import.meta.env?.VITE_FIREBASE_MEASUREMENT_ID     ?? "G-XXXXXXXXXX",
};

/* ──────────────────────────────────────────────
   INICIALIZACIÓN
   ────────────────────────────────────────────── */
let app, db;

try {
    app = initializeApp(firebaseConfig);
    db  = getFirestore(app);
    getAnalytics(app); // opcional: telemetría de Google Analytics
    console.log('[M18 Studio] Firebase conectado correctamente ✓');
} catch (error) {
    console.error('[M18 Studio] Error al inicializar Firebase:', error);
}


/* ──────────────────────────────────────────────
   FUNCIÓN PRINCIPAL
   Guarda una solicitud de cotización en Firestore
   Colección: "cotizaciones"
   ────────────────────────────────────────────── */

/**
 * @param {Object} datos
 * @param {string} datos.nombre   - Nombre completo del cliente
 * @param {string} datos.email    - Correo electrónico
 * @param {string} datos.tipo     - Tipo de proyecto seleccionado
 * @param {string} datos.mensaje  - Descripción del proyecto
 * @returns {Promise<string>}     - ID del documento creado
 */
export async function guardarCotizacion(datos) {
    if (!db) throw new Error('Firestore no está inicializado.');

    const docRef = await addDoc(collection(db, 'cotizaciones'), {
        ...datos,
        creadoEn: serverTimestamp(), // marca de tiempo del servidor
        estado: 'pendiente',         // flujo de trabajo interno
    });

    console.log('[M18 Studio] Cotización guardada con ID:', docRef.id);
    return docRef.id;
}

/* Exponer la función globalmente para que script.js pueda llamarla
   sin necesidad de un bundler (módulos ES en el navegador) */
window.guardarCotizacion = guardarCotizacion;
