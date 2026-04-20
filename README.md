# Autenticación Node.js + Supabase

![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Framework-Express-000000?style=flat&logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/DB-Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white)
![HTML5](https://img.shields.io/badge/Frontend-HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-En%20desarrollo-success?style=flat)

[Descripción](#autenticación-nodejs--supabase) • [Características](#características-principales) • [Estructura](#estructura-del-proyecto) • [Instalación](#instalación-y-uso) • [Notas](#notas) • [Autor](#autor)
# Login Node.js + Supabase

Este proyecto es una aplicación de autenticación de usuarios construida con Node.js, Express y Supabase como backend, y HTML, CSS y JavaScript puro en el frontend. Fue desarrollado como una tarea académica para aprender el manejo de autenticación, rutas protegidas, manejo de tokens JWT y la integración de Supabase como base de datos.

## Características principales

- Registro de usuarios con almacenamiento seguro de contraseñas (hashing con bcryptjs).
- Inicio de sesión con generación de token JWT.
- Acceso a rutas protegidas solo para usuarios autenticados.
- Validación de tokens JWT en el backend mediante middleware personalizado.
- Uso de Supabase como base de datos para almacenar usuarios.
- Frontend sencillo en HTML y JavaScript para interactuar con el backend.

## Estructura del proyecto

```
login-nodejs-supabase/
├── src/
│   ├── servidor.js
│   ├── middleware/
│   │   └── autenticacion_middleware.js
│   └── public/
│       ├── index.html
│       ├── app.js
│       └── ...
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Instalación y uso

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tuusuario/login-nodejs-supabase.git
   cd login-nodejs-supabase
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno en un archivo `.env`:
   ```env
   SUPABASE_URL=tu_url_supabase
   SUPABASE_ANON_KEY=tu_clave_anonima
   JWT_SECRET=tu_secreto_jwt
   ```
4. Inicia el servidor:
   ```bash
   node src/servidor.js
   ```
5. Abre `src/public/index.html` en tu navegador para probar la aplicación.

## Notas
- Este proyecto es solo para fines educativos y no debe usarse en producción sin mejoras de seguridad.
- Asegúrate de configurar correctamente las políticas de seguridad (RLS) en Supabase.
- El código puede ser extendido para agregar recuperación de contraseñas, validación de email, etc.

## Autor
- Desarrollado como parte de una tarea académica para aprender Node.js, Express, JWT y Supabase.
