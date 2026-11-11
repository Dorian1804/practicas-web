<?php
error_reporting(E_ALL);
ini_set('display_errors', '0');
date_default_timezone_set('America/Mexico_City');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
session_set_cookie_params(['httponly' => true, 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off', 'samesite' => 'Lax', 'path' => '/']);
session_start();
require_once __DIR__ . '/conectdb.php';
function respond($status, $data) {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function fail($message, $status = 400) { respond($status, ['success' => false, 'error' => $message]); }
function ok($message, $data = null) { respond(200, ['success' => true, 'message' => $message, 'data' => $data]); }
function field($key) { return isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : ''; }
function auth() { if (empty($_SESSION['usuario'])) fail('Inicia sesión para continuar.', 401); return $_SESSION['usuario']['id']; }
$action = $_GET['action'] ?? $_POST['action'] ?? '';
$methods = ['registrar_usuario' => 'POST', 'iniciar_sesion' => 'POST', 'cerrar_sesion' => 'POST', 'sesion' => 'GET', 'crear_tarjeta' => 'POST', 'listar_tarjetas' => 'GET'];
if (!is_string($action) || !isset($methods[$action])) fail('Acción no reconocida.', 404);
if ($_SERVER['REQUEST_METHOD'] !== $methods[$action]) { header('Allow: ' . $methods[$action]); fail('Método no permitido.', 405); }
try {
    if ($action === 'sesion') ok('Estado de sesión.', $_SESSION['usuario'] ?? null);
    if ($action === 'cerrar_sesion') {
        $_SESSION = [];
        setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax']);
        session_destroy();
        ok('Sesión cerrada.');
    }
    if ($action === 'registrar_usuario') {
        $nombre = field('nombre'); $email = field('email'); $nick = field('nickname'); $pass = $_POST['password'] ?? '';
        $date = field('nacimiento'); $education = field('educacion'); $phone = field('telefono'); $hours = field('horas');
        if ($nombre === '' || strlen($nombre) > 150 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) fail('Revisa el nombre y el correo electrónico.');
        if (!preg_match('/^[a-zA-Z0-9_.-]{3,40}$/', $nick)) fail('El nickname debe tener de 3 a 40 letras, números, puntos, guiones o guiones bajos.');
        if (!is_string($pass) || strlen($pass) < 8 || strlen($pass) > 72) fail('La contraseña debe tener entre 8 y 72 bytes.');
        $birth = DateTime::createFromFormat('!Y-m-d', $date);
        if (!$birth || $birth->format('Y-m-d') !== $date || $birth > new DateTime('today')) fail('La fecha de nacimiento no es válida.');
        if (!in_array($education, ['preparatoria', 'ingenieria', 'maestria', 'doctorado'], true)) fail('Selecciona un nivel educativo.');
        if (!preg_match('/^[0-9+() .-]{7,25}$/', $phone) || !is_numeric($hours) || (float)$hours < 0 || (float)$hours > 24 || (float)$hours * 2 != floor((float)$hours * 2)) fail('Revisa el teléfono y las horas (de 0 a 24, en intervalos de media hora).');
        $db = getDB();
        $stmt = $db->prepare('INSERT INTO usuarios (nombre_completo,fecha_nacimiento,nivel_educativo,telefono,horas_programando,email,nickname,password_hash) VALUES (?,?,?,?,?,?,?,?)');
        $stmt->execute([$nombre,$date,$education,$phone,$hours,$email,$nick,password_hash($pass, PASSWORD_DEFAULT)]);
        ok('Usuario registrado. Ya puedes iniciar sesión.');
    }
    if ($action === 'iniciar_sesion') {
        $db = getDB();
        $stmt = $db->prepare('SELECT id,nombre_completo,email,nickname,password_hash FROM usuarios WHERE email = ?');
        $stmt->execute([field('email')]); $user = $stmt->fetch();
        $password = $_POST['password'] ?? '';
        if (!is_string($password) || !$user || !password_verify($password, $user['password_hash'])) fail('Correo o contraseña incorrectos.', 401);
        unset($user['password_hash']); session_regenerate_id(true); $_SESSION['usuario'] = $user;
        ok('Bienvenido.', $user);
    }
    $userId = auth();
    $db = getDB();
    if ($action === 'crear_tarjeta') {
        $input = $_POST['datos_tarjeta'] ?? file_get_contents('php://input');
        $card = is_string($input) ? json_decode($input, true) : null;
        if (!is_array($card)) fail('La tarjeta no es válida.');
        foreach (['name', 'bio', 'avatarUrl', 'color'] as $key) if (!isset($card[$key]) || !is_string($card[$key])) fail('Tarjeta incompleta.');
        $name = trim($card['name']);
        if ($name === '' || strlen($name) > 150 || strlen($card['bio']) > 2000) fail('Usa un nombre de hasta 150 bytes y una biografía de hasta 2000 bytes.');
        if (!preg_match('/^#[0-9a-fA-F]{6}$/', $card['color'])) fail('Color inválido.');
        if (!preg_match('~^src/assets/avatar-(?:[0-9]|1[01])\.svg$~', $card['avatarUrl']) && !preg_match('~^https://avatars\.githubusercontent\.com/u/[0-9]+(?:\?[^\s]*)?$~', $card['avatarUrl'])) fail('Selecciona un avatar de la colección o de GitHub.');
        $stmt = $db->prepare('INSERT INTO tarjetas (usuario_id,nombre,biografia,avatar_url,color) VALUES (?,?,?,?,?)');
        $stmt->execute([$userId,$name,$card['bio'],$card['avatarUrl'],$card['color']]);
        ok('Tarjeta guardada.', ['id' => $db->lastInsertId()]);
    }
    if ($action === 'listar_tarjetas') {
        $stmt = $db->prepare('SELECT id,nombre AS name,biografia AS bio,avatar_url AS avatarUrl,color,created_at AS createdAt FROM tarjetas WHERE usuario_id = ? ORDER BY id DESC');
        $stmt->execute([$userId]); ok('Tarjetas obtenidas.', $stmt->fetchAll());
    }
} catch (PDOException $e) {
    error_log($e->getMessage());
    if ($e->getCode() === '23000') fail('El correo o nickname ya están registrados.', 409);
    fail('No se pudo acceder a web2. Revisa MySQL, las credenciales y la importación de database/schema.sql.', 500);
} catch (Throwable $e) {
    error_log($e->getMessage()); fail('Ocurrió un error en el servidor.', 500);
}
