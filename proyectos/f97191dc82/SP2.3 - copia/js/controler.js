window.onload = cargareventos;

function cargareventos(){
    document.getElementById('formularioRegistro')
        .addEventListener("submit", agregarUsuario, false);

    document.getElementById('formularioLogin')
        .addEventListener("submit", autenticarUsuario, false);
}

function agregarUsuario(event){
    event.preventDefault();

    var formularioAgregar = document.getElementById("formularioRegistro");
    var datos = new FormData(formularioAgregar);

    alert("Usuario registrado: " + datos.get('nombre') +
          "\nEmail: " + datos.get('email'));
          
    var respuesta = document.getElementById("message");

    fetch('http://localhost/SP2.3-copia/SP2.3%20-%20copia/agregar.php', {
        method: 'POST',
        body: datos
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);

        if(data == "Correcto"){
            respuesta.innerHTML = '<div>¡Datos Insertados con éxito!</div>';
            document.getElementById("formularioRegistro").reset();

            setTimeout(function(){
                respuesta.innerHTML = '';
            }, 5000);
        } else {
            respuesta.innerHTML = '<div>Ocurrió un error, verifica tu información</div>';

            setTimeout(function(){
                respuesta.innerHTML = '';
            }, 5000);
        }
    })
    //.catch(error => {
    //    console.error("Error en registro:", error);
    //    respuesta.innerHTML = '<div>Error de conexión con el servidor</div>';
    //});
}

function autenticarUsuario(event){
    event.preventDefault();

    var formularioAutenticar = document.getElementById("formularioLogin");
    var respuesta = document.getElementById("message");
    var datos = new FormData(formularioAutenticar);

    alert("Usuario intentando entrar: " + datos.get('nickname') +
        "\nContraseña con " + datos.get('REPLACE_WITH_LOCAL_VALUE').length + " caracteres.");

    fetch('http://localhost/SP2.3-copia/SP2.3%20-%20copia/autenticar.php', {
        method: 'POST',
        body: datos
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);

        if(data == "Correcto"){
            respuesta.innerHTML = '<div>¡Usuario aceptado!</div>';
            document.getElementById("formularioLogin").reset();

            setTimeout(function(){
                respuesta.innerHTML = '';
            }, 4000);
        }
        else if(data == "Error1"){
            respuesta.innerHTML = '<div>Ocurrió un error, verifica tu información</div>';
        }
        else{
            respuesta.innerHTML = '<div>Usuario no reconocido</div>';

            setTimeout(function(){
                respuesta.innerHTML = '';
            }, 4000);
        }
    })
    .catch(error => {
        console.error("Error en login:", error);
        respuesta.innerHTML = '<div>Error de conexión con el servidor</div>';
    });
}