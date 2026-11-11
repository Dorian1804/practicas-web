<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// Traemos nuestras herramientas
require_once 'dataBase.php';
require_once 'classUser.php';
require_once 'UserDAO.php';

// Iniciamos la conexión a la base de datos
$database = new Database();
$db = $database->getConnection();
$userDAO = new UserDAO($db);

// Validamos que al menos el correo y el REPLACE_WITH_LOCAL_VALUE vengan en el POST
if (isset($_POST['email']) && isset($_POST['REPLACE_WITH_LOCAL_VALUE'])) {

    // Creamos el objeto User con los datos exactos que vienen del formulario (FormData)
    $newUser = new User(
        null,
        $_POST['nombre'] ?? '',
        $_POST['nacimiento'] ?? '',
        $_POST['nivel'] ?? '',
        $_POST['telefono'] ?? '',
        $_POST['horas'],
        $_POST['email'] ?? '',
        $_POST['nickname'],
        $_POST['REPLACE_WITH_LOCAL_VALUE']
    );

    $userDAO->create($newUser);

    echo json_encode("Correcto");
} else {
    echo json_encode("Error");
}

?>      