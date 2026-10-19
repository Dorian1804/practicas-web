window.onload = cargareventos;

function cargareventos() {
    document.getElementById("formularioRegistro").addEventListener("submit", agregarUsuario, false);
    document.getElementById("formularioLogin").addEventListener("submit", autenticarUsuario, false);
}

function agregarUsuario(event) {
    event.preventDefault();
    var formularioAgregar = document.getElementById("formularioRegistro");
    var respuesta = document.getElementById("message");
    //Mandar petición Fetch a PHP
    var datos = new FormData(formularioAgregar);
    fetch("http://localhost/SP2-3/agregar.php", {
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
    //alert("Usuario registrado: " + datos.get('nombre') + "\nEmail: " + datos.get('email'));
}

function autenticarUsuario(event) {
    event.preventDefault();
    var formularioLogin = document.getElementById("formularioLogin");
    var datos = new FormData(formularioLogin);
    alert("Usuario intentando entrar: " + datos.get("nickname") + "\nCon una contraseña que tiene " + datos.get("REPLACE_WITH_LOCAL_VALUE").length + " caracteres.");
}
