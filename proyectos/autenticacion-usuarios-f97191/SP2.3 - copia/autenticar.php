<?php
// autenticar.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once 'dataBase.php';
require_once 'classUser.php';
require_once 'UserDAO.php';

$database = new Database();
$db = $database->getConnection();
$userDAO = new UserDAO($db);

if (isset($_POST['nickname']) && isset($_POST['REPLACE_WITH_LOCAL_VALUE'])) {

    // Buscamos al usuario en la base de datos
    $loggedUser = $userDAO->validateUser($_POST['nickname'], $_POST['REPLACE_WITH_LOCAL_VALUE']);

    if ($loggedUser != null) {
        // Si las credenciales coinciden, devolvemos éxito
        echo json_encode("Correcto");
    } else {
        // Si el usuario no existe o la clave es incorrecta, disparamos el else del JS
        echo json_encode("Usuario no reconocido");
    }
} else {
    // Si dejaron campos vacíos, podemos mandar el Error1 de tu validación
    echo json_encode("Error1");
}
?>
