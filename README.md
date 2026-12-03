# Web Development Lab

Practical web projects built with **HTML, CSS, JavaScript, PHP, React and Node.js**. Start with a complete example below, then explore the recovered coursework.

## Start here

| Project | What it demonstrates | Run it |
|---|---|---|
| [Taskboard](proyectos/taskboard-react-node/) | React interface, Node.js API, JSON persistence and automated tests | Node.js + pnpm |
| [TaskFlow](proyectos/taskflow-local/) | Three-column Kanban board, priorities and browser storage | Static HTTP server |
| [Profile Studio](proyectos/profile-studio/) | Authentication, profile cards and a private gallery | PHP + MySQL |

### Taskboard preview

![Taskboard interface with sample tasks](proyectos/taskboard-react-node/docs/preview.png)

The screenshot uses synthetic demonstration tasks. This is the local learning application, not a hosted production service.

## Quick start: Taskboard

Run these commands from the repository root:

```powershell
cd proyectos/taskboard-react-node
pnpm install --frozen-lockfile
pnpm test
pnpm run build
pnpm start
```

Open http://localhost:3000. The server binds to localhost; saved tasks remain in the ignored local data folder. See the [project guide](proyectos/taskboard-react-node/README.md) for the API contract and limitations.

## Collection checks

From the collection root, 'pnpm install --frozen-lockfile' and 'pnpm test' run the TaskFlow DOM checks. Taskboard has its own package, build and tests. PHP/MySQL projects require a separate local database; frontend checks do not validate database behavior.

## Recovered coursework

These are academic snapshots and variants, not 24 independent production applications. Each folder describes the available source and what is missing. Original attribution is retained where present.

| Recovered practice | Files | Status |
|---|---:|---|
| [Tarjetas de perfil · 184931](proyectos/tarjetas-perfil-184931/) | 7 | Recovered source |
| [index · 19e700](proyectos/index-19e700/) | 4 | Recovered source |
| [index · 19f873](proyectos/index-19f873/) | 4 | Recovered source |
| [interfaz · 1b86b3](proyectos/interfaz-1b86b3/) | 3 | Recovered source |
| [index · 1e5207](proyectos/index-1e5207/) | 3 | Recovered source |
| [Autenticación de usuarios · 40bdf2](proyectos/autenticacion-usuarios-40bdf2/) | 6 | Recovered source |
| [Control de gastos · 58bdfd](proyectos/control-gastos-58bdfd/) | 17 | Recovered source |
| [Autenticación de usuarios · 5a37e8](proyectos/autenticacion-usuarios-5a37e8/) | 2 | Recovered source |
| [index (3) · 60e746](proyectos/index-3-60e746/) | 1 | Recovered source |
| [Actividad 3.1 Dorian Rivera · a14cde](proyectos/actividad-3-1-dorian-rivera-a14cde/) | 13 | Recovered source |
| [estilosForm · a6d0c9](proyectos/estilosform-a6d0c9/) | 1 | Recovered source |
| [index · a72704](proyectos/index-a72704/) | 3 | Recovered source |
| [Autenticación de usuarios · b2866d](proyectos/autenticacion-usuarios-b2866d/) | 10 | Recovered source |
| [Tarjetas de perfil · ba331d](proyectos/tarjetas-perfil-ba331d/) | 4 | Recovered source |
| [index · bda4cb](proyectos/index-bda4cb/) | 2 | Recovered source |
| [presentacion de lander · c96d04](proyectos/presentacion-de-lander-c96d04/) | 6 | Recovered source |
| [Autenticación de usuarios · ebc7b9](proyectos/autenticacion-usuarios-ebc7b9/) | 4 | Recovered source |
| [interfaz · ec30c4](proyectos/interfaz-ec30c4/) | 3 | Recovered source |
| [Autenticación de usuarios · f97191](proyectos/autenticacion-usuarios-f97191/) | 7 | Recovered source |
| [Control de gastos · fb844d](proyectos/control-gastos-fb844d/) | 5 | Recovered source |
| [agregar · fdf32e](proyectos/agregar-fdf32e/) | 2 | Recovered source |
| [Tarjetas de perfil · fdf439](proyectos/tarjetas-perfil-fdf439/) | 4 | Recovered source |



## Development approach

- Keep secrets and real user data outside source control.
- Read the project-specific requirements before running an example.
- Distinguish verified examples from incomplete recovered variants.
- Use synthetic data when trying forms, APIs and database scripts.
