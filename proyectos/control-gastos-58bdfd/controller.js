window.onload = cargareventos;

function cargareventos() {
    document.getElementById("formularioRegistro").addEventListener("submit", agregarUsuario, false);
    document.getElementById("formularioLogin").addEventListener("submit", autenticarUsuario, false);
}

function agregarUsuario(event) {
    event.preventDefault();
    var formularioAgregar = document.getElementById("formularioRegistro");
    var respuesta = document.getElementById("message");

    var datos = new FormData(formularioAgregar);
    fetch("http://localhost/KevinRuiz_23300167/SP2-3_Dorian/agregar.php", {  // ← URL corregida
        method: "POST",
        body: datos,
    })
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
            if (data == "Correcto") {
                respuesta.innerHTML = "<div>¡Datos insertados con éxito!</div>";
                document.getElementById("formularioRegistro").reset();
                setTimeout(function () {
                    respuesta.innerHTML = "";
                }, 4000);
            } else {
                respuesta.innerHTML = "<div>Ocurrió un error, verifica tu información</div>";
                setTimeout(function () {
                    respuesta.innerHTML = "";
                }, 4000);
            }
        });
}

function autenticarUsuario(event) {   // ← "event" agregado como parámetro
    event.preventDefault();
    var respuesta = document.getElementById("message");
    var formularioLogin = document.getElementById("formularioLogin");  // ← var agregado
    var datos = new FormData(formularioLogin);

    fetch('http://localhost/KevinRuiz_23300167/SP2-3_Dorian/autenticar.php', {  // ← URL corregida
        method: 'POST',
        body: datos
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        if (data == "Correcto") {
            respuesta.innerHTML = '<div class="container">¡Acceso correcto!</div>';
            document.getElementById("formularioLogin").reset();
            setTimeout(function () { respuesta.innerHTML = ''; }, 4000);
        } else if (data == "Error1") {
            respuesta.innerHTML = '<div class="container">Hay caracteres prohibidos en los campos</div>';
            document.getElementById("formularioLogin").reset();
            setTimeout(function () { respuesta.innerHTML = ''; }, 4000);
        } else {
            respuesta.innerHTML = '<div class="container">Nickname o contraseña incorrectos</div>';
            setTimeout(function () { respuesta.innerHTML = ''; }, 4000);
        }
    });
}
