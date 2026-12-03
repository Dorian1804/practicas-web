# Taskboard · React + Node.js

Proyecto de aprendizaje creado para este portafolio en noviembre de 2026. Permite agregar, completar, filtrar y eliminar tareas desde una interfaz React conectada a una API Node.js.

## Requisitos y ejecución

Node.js 22 o posterior y pnpm. Desde esta carpeta:

```powershell
pnpm install --frozen-lockfile
pnpm test
pnpm run build
pnpm start
```

Abre http://localhost:3000. La variable `PORT` permite cambiar el puerto. El servidor escucha únicamente en la máquina local.

## Estructura

- `src/main.jsx`: componentes React, formularios, filtros y estados de error.
- `server.js`: API HTTP, validación y persistencia JSON.
- `public/`: página y estilos; el bundle se genera al compilar.
- `test/server.test.js`: CRUD, entradas inválidas, concurrencia y persistencia.

## API

| Método | Ruta | Cuerpo |
|---|---|---|
| GET | `/api/tasks` | Ninguno |
| POST | `/api/tasks` | `{"title":"Aprender React"}` |
| PATCH | `/api/tasks/:id` | `{"done":true}` |
| DELETE | `/api/tasks/:id` | Ninguno |

## Datos y límites

Las tareas se guardan en `data/tasks.json`, excluido de Git. No requiere contraseñas ni servicios externos. Es una aplicación local de un solo usuario: no tiene autenticación, colaboración ni base transaccional. La cola serializa cambios dentro de un proceso; no permite múltiples servidores sobre el mismo archivo. No la expongas como servicio público sin añadir controles adecuados.

## Preview

![Taskboard with synthetic tasks](docs/preview.png)

Captured locally with invented tasks. The persisted data file is excluded from Git.
