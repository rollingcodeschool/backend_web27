# Backend Web27

API backend en desarrollo para la gestión de usuarios. Está construida con Node.js, Express y MongoDB mediante Mongoose.

## Tecnologías

- Node.js (ES modules)
- Express 5
- MongoDB y Mongoose
- bcryptjs para el hash y la comparación de contraseñas
- pnpm como gestor de paquetes

## Requisitos

- Node.js instalado
- pnpm 12.30.1
- Acceso a una instancia de MongoDB

## Instalación y ejecución

Desde la carpeta del proyecto:

```bash
pnpm install
node api/index.js
```

El servidor escucha en el puerto `4500`. Al iniciarse, intenta conectarse a MongoDB.

## Endpoints disponibles

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/auth` | Devuelve la lista de usuarios |
| `POST` | `/api/auth/register` | Ruta de registro definida, todavía pendiente de implementar |

La API recibe cuerpos JSON. Para el endpoint de registro, el controlador aún no procesa la solicitud.

## Estructura del proyecto

```text
.
├── api/
│   └── index.js                 # Conexión a la base de datos e inicio del servidor
├── src/
│   ├── config/
│   │   └── db.js                # Configuración de MongoDB
│   ├── controllers/
│   │   └── auth.controllers.js  # Controladores de autenticación
│   ├── models/
│   │   └── User.js              # Modelo de usuario y métodos de contraseña
│   └── routes/
│       └── auth.routes.js       # Rutas de autenticación
└── app.js                       # Configuración de Express y middleware
```

## Estado del proyecto

El proyecto está en desarrollo. El registro de usuarios está pendiente y el script de pruebas de `package.json` todavía es un marcador de posición.

## Seguridad antes de publicar

La configuración actual de MongoDB contiene una URI con credenciales en el código fuente, en `src/config/db.js`. Antes de subir el proyecto a un repositorio público, rota esas credenciales y reemplaza la URI fija por una variable de entorno. No publiques credenciales ni archivos `.env`.
