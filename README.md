# M18 Studio — Sitio Web Oficial

> Arquitectura Inteligente & Construcción de Lujo  
> Fundador: César Martínez Michel

---

## 📁 Estructura del proyecto

```
m18-studio/
├── index.html        ← Estructura HTML (limpia, sin CSS ni JS inline)
├── style.css         ← Todos los estilos del sitio
├── script.js         ← Lógica de interfaz (navbar, modal, formulario)
├── firebase.js       ← Conexión a base de datos en la nube
├── vercel.json       ← Configuración para despliegue en Vercel
├── .env.example      ← Plantilla de variables de entorno (segura)
├── .env              ← ⚠️ Claves reales — NUNCA subir a GitHub
└── .gitignore        ← Lista de archivos que Git ignora
```

---

## 🚀 Despliegue en Vercel desde GitHub

### Paso 1 — Preparar el repositorio en GitHub

1. Entra a [github.com](https://github.com) e inicia sesión.
2. Haz clic en **"New repository"** (botón verde).
3. Nombra el repositorio `m18-studio` y déjalo **público** o privado.
4. No inicialices con README (ya tienes uno).
5. Copia los comandos que GitHub te muestra y ejecútalos en tu terminal:

```bash
git init
git add .
git commit -m "feat: primer despliegue M18 Studio"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/m18-studio.git
git push -u origin main
```

> ⚠️ Antes de hacer `git add .` verifica que `.env` aparece en `.gitignore`.

---

### Paso 2 — Conectar GitHub con Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2. Haz clic en **"Add New → Project"**.
3. Selecciona el repositorio `m18-studio`.
4. Vercel detectará automáticamente que es un sitio estático.
5. **No cambies** la configuración de Build — déjala en blanco.
6. Haz clic en **"Deploy"**.

Tu sitio estará en línea en aproximadamente 30 segundos en una URL como:  
`https://m18-studio.vercel.app`

---

### Paso 3 — Agregar las variables de entorno en Vercel

Para que Firebase funcione en producción:

1. En el panel de Vercel → tu proyecto → **Settings → Environment Variables**.
2. Agrega cada variable que está en tu `.env.example`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - *(y las demás)*
3. En **Environment**, selecciona **Production**, **Preview** y **Development**.
4. Haz clic en **Save** y luego en **Redeploy**.

---

### Paso 4 — Configurar Firebase

1. Ve a [console.firebase.google.com](https://console.firebase.google.com).
2. Crea un nuevo proyecto o usa uno existente.
3. En **Firestore Database** → crea la base de datos en modo **producción**.
4. En **Reglas de seguridad**, usa estas reglas básicas para empezar:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cotizaciones/{doc} {
      allow create: if true;   // cualquiera puede enviar una cotización
      allow read, update, delete: if false; // solo tú la lees desde la consola
    }
  }
}
```

5. En **Configuración del proyecto** → copia tus credenciales al archivo `.env`.

---

## 🔒 Seguridad: por qué `.env` nunca va a GitHub

El archivo `.env` contiene las claves secretas de tu base de datos.  
Si alguien accede a ellas puede:

- **Leer** todos los formularios enviados por tus clientes.
- **Eliminar** toda la base de datos.
- **Generar cargos** en tu cuenta de Google Cloud.

Por eso `.gitignore` indica a Git que nunca lo incluya.  
La plantilla `.env.example` (sin valores reales) sí es segura para subir.

---

## 🛠️ Tecnologías usadas

| Tecnología | Uso |
|---|---|
| HTML5 + CSS3 | Estructura y estilos |
| Tailwind CSS (CDN) | Utilidades de diseño responsivo |
| Google Fonts | Tipografías Inter y Playfair Display |
| Vanilla JavaScript | Interactividad del cliente |
| Firebase / Firestore | Base de datos en tiempo real |
| Vercel | Hosting y despliegue continuo |

---

## 📬 Contacto

- **Email:** proyectos@m18studio.com  
- **WhatsApp:** [3327187601](https://wa.me/523327187601)  
- **Ubicación:** México | Internacional

---

*© 2024 M18 Studio. César Martínez Michel. Todos los derechos reservados.*
