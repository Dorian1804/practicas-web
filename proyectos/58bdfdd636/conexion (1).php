<?php
/* ============================================================
   conexion.php — Gestor de Gastos
   Establece la conexión con la base de datos MySQL (curso_web)
   ============================================================ */

// ---- Configuración de conexión ----
// Ajusta estos valores según tu entorno local (XAMPP, WAMP, etc.)
define('DB_HOST', getenv('DB_HOST') ?: '');
define('DB_USER', getenv('DB_USER') ?: '');       // Usuario de tu MySQL
define('DB_PASS', getenv('DB_PASS') ?: '');           // Contraseña (vacía en XAMPP por defecto)
define('DB_NAME', getenv('DB_NAME') ?: '');
define('DB_CHARSET',  'utf8mb4');

// ---- Crear conexión con MySQLi ----
$conexion = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// ---- Verificar errores de conexión ----
if ($conexion->connect_error) {
    // Devolver error en formato JSON si algo falla
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);
    echo json_encode([
        'exito'   => false,
        'mensaje' => 'Error de conexión a la base de datos: ' . $conexion->connect_error
    ]);
    exit;
}

// ---- Establecer charset para evitar problemas con caracteres especiales ----
$conexion->set_charset(DB_CHARSET);
?>
