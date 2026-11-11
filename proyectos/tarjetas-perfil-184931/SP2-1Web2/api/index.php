<?php


error_reporting(E_ALL);
ini_set('display_errors', '0'); // no imprimir errores en el JSON; revísalos en el log de Apache/PHP
date_default_timezone_set("America/Mexico_City");
header('Content-Type: application/json; charset=utf-8');


//origen de los datos 
//se movio fuera de de la ruta publica directa 

define ('RUTA_DATOS', __DIR__ . '/data/tarjetas.json');
/**
 * ------------------------------------------------------------
 * utilidades de respuesta 
 * ------------------------------------------------------------
 */
function responder ($statusCode, $payload){
    http_response_code($statusCode);
    echo json_encode($payload);
    exit;
}

function responderExito($mensaje, $data = null){
    responder (200, [
        'success' => true,
        'message' => $mensaje,
        'data' => $data,
    ]);
}

function responderError($mensaje, $statusCode = 400 ){
    responder ($statusCode, [
        'success' => false,
        'message' => $mensaje,
    ]);
}

/**
 * -------------------------------------------------------------------------
 * Punto de extensión: autenticación (no usado todavía)
 * -------------------------------------------------------------------------
 * Cuando se implemente login, esta función deberá:
 *   1. Verificar $_SESSION['usuario_id'] (o el token que se elija).
 *   2. Si no hay sesión válida, responderError('No autenticado', 401).
 *   3. Devolver el id del usuario autenticado para usarlo en las
 *      acciones que lo requieran (por ejemplo, asociar tarjetas al
 *      usuario que las crea, o filtrar la galería por usuario).
 */
function requireAuth() {
    // session_start();
    // if (empty($_SESSION['usuario_id'])) {
    //     responderError('No autenticado.', 401);
    // }
    // return $_SESSION['usuario_id'];
}

function leerTarjetas() {
    if (!file_exists(RUTA_DATOS)) {
        return [];
    }
    $contenido = file_get_contents(RUTA_DATOS);
    $tarjetas = json_decode($contenido, true);
    return is_array($tarjetas) ? $tarjetas : [];
}

function guardarTarjetas($tarjetas) {
    $carpeta = dirname(RUTA_DATOS);
    if (!is_dir($carpeta)) {
        mkdir($carpeta, 0755, true);
    }
    return file_put_contents(RUTA_DATOS, json_encode($tarjetas, JSON_PRETTY_PRINT));
}
/**
 * ------------------------------------------------------------
 * acciones
 * ------------------------------------------------------------
 */

function accionCrearTarjeta() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        responderError('Método no permitido. Usa POST.', 405);
    }

    $inputJSON = $_POST['datos_tarjeta'] ?? file_get_contents('php://input');
    $nuevaTarjeta = json_decode($inputJSON, true);

    if (!$nuevaTarjeta || empty($nuevaTarjeta['name'])) {
        responderError('Datos inválidos o incompletos.', 400);
    }

    $nuevaTarjeta['id'] = uniqid('user_');
    $nuevaTarjeta['createdAt'] = date('Y-m-d H:i:s');

    // Campo reservado para cuando exista autenticación. Hoy no se
    // valida ni se rellena con un usuario real.
    $nuevaTarjeta['usuario_id'] = $nuevaTarjeta['usuario_id'] ?? null;

    $tarjetas = leerTarjetas();
    $tarjetas[] = $nuevaTarjeta;
    if (guardarTarjetas($tarjetas) === false) {
        responderError('Error de permisos. El servidor no permite escribir en api/data/.', 500);
    }

    responderExito('Tarjeta guardada correctamente en el servidor.', $nuevaTarjeta);
}

function accionListarTarjetas() {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        responderError('Método no permitido. Usa GET.', 405);
    }

    $tarjetas = leerTarjetas();

    // Cuando exista autenticación, aquí es donde se filtraría por
    // usuario (por ejemplo, mostrar solo las tarjetas del usuario en
    // sesión, o todas si la vista es pública). Por ahora se devuelven
    // todas tal cual.
    responderExito('Tarjetas obtenidas correctamente.', $tarjetas);
}

/**
 * ---------------------------------------------------------
 * Router
 * ---------------------------------------------------------
 */
$action = $_GET['action'] ?? $_POST['action'] ?? null;

switch ($action) {
    case 'crear_tarjeta':
        accionCrearTarjeta();
        break;

    case 'listar_tarjetas':
        accionListarTarjetas();
        break;

    default:
        responderError('Acción no reconocida o no especificada.', 404);
}
