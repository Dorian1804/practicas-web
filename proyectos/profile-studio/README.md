# Profile Studio

Aplicación de perfiles y tarjetas personales con PHP, MySQL y JavaScript. Incluye registro, sesiones, galería privada y avatares SVG.

## Ejecutar

1. Instala PHP con PDO MySQL y MySQL/MariaDB.
2. Revisa e importa `database/schema.sql`.
3. Configura DB_HOST, DB_PORT, DB_NAME, DB_USER y DB_PASSWORD en el entorno del servidor. La aplicación no carga archivos .env automáticamente.
4. Ejecuta `php -S localhost:8000` y abre http://localhost:8000.

## Estructura

- `api/`: endpoints y conexión mediante variables de entorno.
- `js/`: interacción de la interfaz.
- `CSS/`: estilos.
- `src/assets/`: avatares locales.
- `database/`: esquema de base de datos.

## Validación pendiente

Probar registro, inicio y cierre de sesión, aislamiento de la galería y persistencia en una base local vacía.
