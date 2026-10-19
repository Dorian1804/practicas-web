<?php
    function verificarCaracteres($cadena, $caracteresProhibidos) {
        return strpbrk($cadena, $caracteresProhibidos);
    }
    $nombreUsr = $_POST['nombre'];
    $nacimientoUsr = $_POST['nacimiento'];
    $nivelEducUsr = $_POST['educacion'];
    $telefonoUsr = $_POST['telefono'];
    $numHorasUsr = $_POST['horas'];
    $correoUsr = $_POST['email'];
    $nickUsr = $_POST['nickname'];
    $REPLACE_WITH_LOCAL_VALUEUsr = $_POST['REPLACE_WITH_LOCAL_VALUE'];

    $caracteresProhibidos = "-\_$&'--;*=\"";

    if(!verificarCaracteres($nombreUsr, $caracteresProhibidos) && !verificarCaracteres($telefonoUsr, $caracteresProhibidos) &&
    !verificarCaracteres($nickUsr, $caracteresProhibidos) && !verificarCaracteres($correoUsr, $caracteresProhibidos) &&
    !verificarCaracteres($REPLACE_WITH_LOCAL_VALUEUsr, $caracteresProhibidos)){
        echo json_encode('Correcto');
    }
    else{
        echo json_encode('Error');
    }
?>