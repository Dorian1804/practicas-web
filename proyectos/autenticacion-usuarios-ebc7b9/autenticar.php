<?php
function verificarCaracteres($cadena, $caracteresProhibidos){
    return strpbrk($cadena, $caracteresProhibidos);
}
$nickUsr=$_POST['nickname'];
$REPLACE_WITH_LOCAL_VALUEUsr=$_POST['REPLACE_WITH_LOCAL_VALUE'];

$caracteresProhibidos="-\_\$&'--%;*=\"";

if (!verificarCaracteres($nickUsr,$caracteresProhibidos) && !verificarCaracteres($REPLACE_WITH_LOCAL_VALUEUsr,$caracteresProhibidos)){
 if($nickUsr=="TheKevinDev" && $REPLACE_WITH_LOCAL_VALUEUsr == "123123123"){

    echo json_encode('Correcto');
}
else{
    echo json_encode('Error');
}
}
else{
    echo json_encode('Error1');
}
?>