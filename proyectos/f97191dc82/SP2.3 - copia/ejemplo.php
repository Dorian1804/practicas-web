<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once 'dataBase.php';
require_once 'classUser.php';
require_once 'UserDAO.php';

$database = new Database();
$db = $database->getConnection();
$userDAO = new UserDAO($db);

if (isset($_POST['email']) && isset($_POST['REPLACE_WITH_LOCAL_VALUE'])) {

    $newUser = new User(
        null,
        $_POST['nombre'] ?? '',
        $_POST['nacimiento'] ?? '',
        $_POST['nivel'] ?? '',
        $_POST['telefono'] ?? '',
        $_POST['horas'] ?? 0,
        $_POST['email'],
        $_POST['nickname'] ?? '',
        $_POST['REPLACE_WITH_LOCAL_VALUE']
    );

    if ($userDAO->create($newUser)) {
        echo json_encode("Correcto");
    } else {
        echo json_encode("Error");
    }
} else {
    echo json_encode("Datos incompletos");
}
?>