# titiStore API

Backend en Express que expone la API REST para catálogo, autenticación, carro y módulo administrativo. Este repositorio se puede trabajar de forma independiente del frontend.

## Requisitos

- Node.js ≥ 20
- PostgreSQL 15 (local o vía Docker)
- npm ≥ 10

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm install` | Instala dependencias. |
| `npm run dev` | Inicia servidor con nodemon (por defecto en `http://localhost:3000`). |
| `npm start` | Arranca servidor en modo producción. |
| `npm run db:migrate` | Ejecuta migraciones con `sequelize-cli`. |
| `npm run db:migrate:undo` | Revierte la última migración. |
| `npm run seed` | Sincroniza base y crea datos demo (borra tablas, sólo para desarrollo). |

## Variables de entorno

Crear un archivo `.env` usando el ejemplo:

```
PORT=3000
DB_NAME=titistore
DB_USER=postgres
DB_PASS=password
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=supersecretkey_change_me
```

## Estructura de carpetas

```
src/
├── app.js              # Configuración de middlewares y rutas
├── server.js           # Punto de entrada, inicializa Express + Sequelize
├── config/
│   └── database.js     # Configuración Sequelize para distintos entornos
├── controllers/        # Lógica de cada recurso (auth, products, orders, etc.)
├── middlewares/        # Autenticación JWT, manejo centralizado de errores
├── models/             # Definición Sequelize de Users, Products, Orders...
├── migrations/         # Versionado del esquema (sequelize-cli)
├── seeders/            # Semillas opcionales (estructura vacía)
├── routes/             # Agrupación de endpoints por entidad
├── scripts/            # Utilidades como `seed.js`
└── ...
```

### Descripción rápida

- `controllers/`: valida input, interactúa con modelos y envía respuestas.
- `models/`: define tablas y asociaciones (Users ↔ Orders, Categories ↔ Products, etc.).
- `middlewares/`: capas transversales (auth, error handler).
- `routes/`: define los endpoints expuestos y enlaza con su controlador.
- `migrations/`: permiten versionar el esquema de la base de datos.
- `scripts/seed.js`: resetea y rellena la base con usuarios/categorías/productos demo.

## Flujo típico de desarrollo

1. Duplicar `.env` con credenciales locales.
2. `npm install`
3. Levantar PostgreSQL y ejecutar `npm run db:migrate`.
4. Opcional: `npm run seed`.
5. `npm run dev` para iniciar el servidor y consumir desde Postman o el frontend.

## Testing de Postman

Todos los endpoints se documentaron en el README raíz del monorepo. Usa esa referencia u obtén las rutas desde `src/routes`.

---

Mantenedores: equipo fullstack titiStore.
