
const formulario = document.getElementById("sus-form");
const nombre = document.getElementById("sus-nombre");
const email = document.getElementById("sus-correo");
const aceptar = document.getElementById("sus-acepto");
//obtener errores
const errorNombre = document.getElementById("error-nombre");
const errorEmail = document.getElementById("error-email");
const errorAceptar = document.getElementById("error-aceptar");
const mensajes = document.getElementById("sus-mensaje");

// Obtener el idioma seleccionado por el usuario
const idioma = localStorage.getItem("eter_idioma") || "es";

//Seleciona el diccionario correspondiente
let diccionarioSuscripcion = {};
if (idioma === "en") {
    diccionarioSuscripcion = SUSCRIPCION_EN;
}
else if (idioma === "it") {
    diccionarioSuscripcion = SUSCRIPCION_IT;
}

// Función para traducir
function traducirSuscripcion(texto) {
    return diccionarioSuscripcion[texto] || texto;
}


// Comprueba el formulario al pulsar Suscribirme
formulario.addEventListener("submit", function(event) {
     //evita que el formulario lo envie automaticamente aunque haya fallos
    event.preventDefault();

    // Limpiar mensajes anteriores
    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorAceptar.textContent = "";
    mensajes.textContent = "";

     let correcto = true;

    //valido nombre
    if (nombre.value.trim()===""){
        errorNombre.textContent = traducirSuscripcion("El nombre no puede estar vacío.");
        correcto = false;    }
    else if (nombre.value.trim().length<3){
        errorNombre.textContent = traducirSuscripcion("El nombre debe tener al menos 3 caracteres.");
        correcto = false;
    }
    //valido email
const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim()===""){
        errorEmail.textContent = traducirSuscripcion("El email no puede estar vacío.");
        correcto = false;
    }
    else if (!patron.test(email.value.trim())){
        errorEmail.textContent = traducirSuscripcion("El email tiene un formato incorrecto.");
        correcto = false;
    }
    //Comprobar la aceptación de la política de privacidad
     if (!aceptar.checked){
         errorAceptar.textContent = traducirSuscripcion("Debe aceptar la política de privacidad.");
        correcto = false;
    }
    
    //Mostrar resultados
    if(!correcto){
            //enfocar el primer campo incorrecto
        if (errorNombre.textContent !==""){
            nombre.focus();
        } else  if (errorEmail.textContent !==""){
            email.focus();
        } else{
            aceptar.focus();
        }
    }

    else{
        mensajes.innerHTML=traducirSuscripcion("Suscripción completado correctamente");
        formulario.reset();
    }

});
