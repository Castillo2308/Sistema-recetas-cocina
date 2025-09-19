# Sistema de Recetas de Cocina

Aplicación completa para gestionar recetas e ingredientes, con autenticación JWT, subida de imágenes, y una interfaz web en HTML/CSS/JS que consume una API REST construida con Node.js, Express y MongoDB/Mongoose.

## ✨ Características

- Autenticación de usuarios (registro/login) con JWT y contraseñas hasheadas con bcrypt
- CRUD de ingredientes con categorías, búsqueda y filtrado
- CRUD de recetas con ingredientes asociados, tiempos, dificultad, categoría e imagen opcional (Multer)
- Listado público de recetas con filtros (categoría, dificultad) y búsqueda
- Vistas HTML estáticas con JS (fetch) y estilos modernos (dashboard.css)
- Notificaciones tipo toast, modales accesibles y UI responsive
- Seguridad: Helmet (CSP, cabeceras seguras) y rate limiting

## 🗂️ Estructura del proyecto

```
project/
├─ server.js                 # App Express (CSP, CORS, rutas, estáticos)
├─ package.json              # Scripts y dependencias
├─ config/
│  └─ database.js            # Conexión a MongoDB (Mongoose)
├─ middleware/
│  ├─ auth.js                # JWT middleware (privado/opcional)
│  └─ upload.js              # Multer (subida de imágenes) + errores
├─ models/
│  ├─ User.js                # Usuario (bcrypt, virtual fullName)
│  ├─ Ingredient.js          # Ingrediente (enums, índices)
│  ├─ Recipe.js              # Receta (refs, virtual totalTime, índices)
│  └─ Vote.js                # Voto (índice compuesto único)
├─ routes/
│  ├─ auth.js                # Registro/login/verify/profile
│  ├─ ingredients.js         # CRUD de ingredientes
│  ├─ recipes.js             # CRUD de recetas (imagen opcional)
│  └─ votes.js               # Votos y rating
├─ public/                   # Frontend estático
│  ├─ *.html                 # Páginas (login, dashboard, ingredients, recipes)
│  ├─ *.js                   # Lógica de páginas (fetch a API, modales, toasts)
│  └─ *.css                  # Estilos (dashboard.css)
└─ uploads/                  # Imágenes subidas (servidas en /uploads)
```

## 🛠️ Requisitos

- Node.js 18+ (recomendado)
- Cuenta/proyecto de MongoDB (Atlas o local)

## ⚙️ Configuración

1) Clona e instala dependencias

```powershell
# Windows PowerShell
npm install
```

2) Variables de entorno (.env)

Crea un archivo `.env` en la raíz con:

```
# URI de Mongo con nombre de base de datos explícito
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<DB_NAME>?retryWrites=true&w=majority&appName=<APP>

# Clave secreta larga/aleatoria para JWT
JWT_SECRET=pon_aqui_una_clave_aleatoria_larga

# Puerto opcional
PORT=3000
```

3) Ajusta la conexión a MongoDB

- En `config/database.js`, usa `process.env.MONGODB_URI`.
- Si el proyecto aún tiene credenciales hardcodeadas, sustitúyelas por variables de entorno.

## ▶️ Ejecución

- Desarrollo (con recarga):

```powershell
npm run dev
```

- Producción:

```powershell
npm start
```

La app sirve la UI estática desde `public/` y la API bajo `/api/*`. Accede en http://localhost:3000.

## 🔐 Seguridad

- Contraseñas hasheadas con bcrypt (salt 12)
- JWT con expiración y middleware para rutas privadas (`authenticateToken`)
- Helmet con CSP estricta (sin handlers inline) y cabeceras seguras
- Rate limiting de peticiones (global) y recomendado un limitador específico para `/api/auth/login`
- Sugerido: mover tokens a cookie HttpOnly + Secure + SameSite (requiere ajustes de frontend y middleware)

## 📦 Subida de archivos (Multer)

- Ruta de recetas acepta `image` (opcional) en `POST /api/recipes` y `PUT /api/recipes/:id`
- Validación de tipos MIME (JPEG, PNG, GIF, WebP) y límite 5MB
- Archivos se guardan en `uploads/` y se sirven en `/uploads/*`

## 📘 API (vista general)

- Auth
  - POST `/api/auth/register` → registro
  - POST `/api/auth/login` → login (devuelve token y user)
  - GET `/api/auth/verify` → valida token (privado)
  - GET `/api/auth/profile` → perfil (privado)

- Ingredientes
  - GET `/api/ingredients` → lista con filtros y paginación
  - POST `/api/ingredients` → crear (privado)
  - PUT `/api/ingredients/:id` → actualizar (privado)
  - DELETE `/api/ingredients/:id` → “soft delete” (privado)
  - GET `/api/ingredients/categories/list` → categorías
  - GET `/api/ingredients/search/:term` → autocompletar

- Recetas
  - GET `/api/recipes` → lista pública con filtros y paginación
  - GET `/api/recipes/:id` → detalle (pública si isPublic, si no, solo autor)
  - POST `/api/recipes` → crear (privado, FormData + image opcional)
  - PUT `/api/recipes/:id` → actualizar (privado/autor)
  - DELETE `/api/recipes/:id` → eliminar (privado/autor)
  - GET `/api/recipes/my/recipes` → recetas del usuario (privado)

- Votos
  - (ver `routes/votes.js` según implementación; índice único evita votos duplicados)

## 🖥️ Frontend

- Páginas en `public/` con JS vanilla usando `fetch` para consumir la API
- Modales accesibles (escape, overlay), toasts sin `onclick` inline (CSP friendly)
- Búsqueda y filtros, render dinámico de listas, formularios con validación nativa

## 🧪 Pruebas rápidas

- Regístrate o inicia sesión
- Crea ingredientes
- Crea una receta seleccionando ingredientes y (opcional) sube una imagen
- Filtra/busca recetas e inspecciona los detalles (modal)

## 🚀 Despliegue

- Usa variables de entorno para `MONGODB_URI` y `JWT_SECRET`
- Sirve por HTTPS (recomendado), activa cookies `Secure` si usas HttpOnly
- Ajusta CORS/Helmet según tu dominio
- Configura logs y monitoreo

## 📄 Licencia

ISC — ver `package.json`.

## 👤 Autor

Sistema de Recetas
