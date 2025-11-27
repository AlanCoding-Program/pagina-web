

function cambiarVisibilidad(div1, div2) {

  var elementoOcultar = document.getElementById(div1);
  var elementoMostrar = document.getElementById(div2);

  elementoOcultar.style.display = 'none';
  elementoMostrar.style.display = 'block';
}

const BotonRegistro = document.querySelector(".registrate")

BotonRegistro.addEventListener('click', function(event) {
  event.preventDefault();

  const nombre = document.getElementById("user").value;
  const pass = document.getElementById("contra").value;
  const resultado = registrarUsuario(nombre, pass);

  alert(resultado.mensaje);

  if (resultado.ok) {

        cambiarVisibilidad('div1', 'div2')
  }
});

function registrarUsuario(nombre, contraseña) {
    if (!nombre || !contraseña) {
        return { ok: false, mensaje: "Completa todos los campos." };
    }

    const usuario = {
        nombre: nombre,
        contraseña: contraseña
    };

    localStorage.setItem("usuarioRegistrado", JSON.stringify(usuario));
    
    return { ok: true, mensaje: "Registro exitoso. Ahora inicia sesión." }
  };



const BotonLogin = document.querySelector(".logueate")

BotonLogin.addEventListener('click', function(event) {
  event.preventDefault();

  const nombre = document.getElementById("userlogin").value;
  const pass = document.getElementById("contralogin").value;
  
  const resultado = iniciarSesion(nombre, pass);
  
  alert(resultado.mensaje);
  
  if (resultado.ok) {
    
    window.location.href = "../principal/home.html";
    }
});

function iniciarSesion(nombre, contraseña) {
    const datosGuardados = localStorage.getItem("usuarioRegistrado");

    if (!datosGuardados) {
        return { ok: false, mensaje: "No hay usuarios registrados." };
    }

    const usuario = JSON.parse(datosGuardados);

    if (nombre === usuario.nombre && contraseña === usuario.contraseña) {
        return { ok: true, mensaje: "Inicio de sesión exitoso." };
    } else {
        return { ok: false, mensaje: "Nombre o contraseña incorrectos." };
    }
}
