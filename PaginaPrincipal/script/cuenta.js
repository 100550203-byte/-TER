/*
 * ÉTER - Cuenta de usuario (simulada)
 * Mismo estilo que suscripcion.js: se obtienen los elementos, se validan
 * los campos al enviar y se muestran los errores en texto junto a cada campo.
 * No hay servidor: la cuenta (nombre y correo) se guarda en localStorage.
 * La contraseña solo se valida, nunca se guarda.
 */

// ---------- Elementos del formulario ----------
const formulario = document.getElementById("cuenta-form");
const nombre = document.getElementById("cuenta-nombre");
const email = document.getElementById("cuenta-correo");
const contrasena = document.getElementById("cuenta-contraseña");
const aceptar = document.getElementById("cuenta-acepto");

// ---------- Errores y mensajes ----------
const errorNombre = document.getElementById("error-nombre");
const errorEmail = document.getElementById("error-correo");
const errorContrasena = document.getElementById("error-contraseña");
const errorAceptar = document.getElementById("error-aceptar");
const mensajes = document.getElementById("cuenta-mensaje");
const estado = document.getElementById("cuenta-estado");

// ---------- Vistas ----------
const vistaFormulario = document.getElementById("cuenta-formulario");
const vistaPerfil = document.getElementById("cuenta-perfil");

// ---------- Cierre de sesión ----------
const botonCerrar = document.getElementById("cuenta-cerrar");
const confirmacion = document.getElementById("cuenta-confirmar");
const botonSi = document.getElementById("cuenta-confirmar-si");
const botonNo = document.getElementById("cuenta-confirmar-no");

const CLAVE_CUENTA = "eter_cuenta";
const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------- Traducciones (ES se queda tal cual) ----------
const CUENTA_EN = {
    "El nombre no puede estar vacío.": "The name cannot be empty.",
    "El nombre debe tener al menos 3 caracteres.": "The name must have at least 3 characters.",
    "El email no puede estar vacío.": "The email cannot be empty.",
    "El email tiene un formato incorrecto.": "The email has an incorrect format.",
    "La contraseña debe tener al menos 8 caracteres.": "The password must have at least 8 characters.",
    "Debe aceptar la política de privacidad.": "You must accept the privacy policy.",
    "Cuenta creada correctamente.": "Account created successfully.",
    "Has cerrado la sesión.": "You have logged out.",
    "No se ha podido guardar la cuenta.": "The account could not be saved.",
    "claro": "Light", "oscuro": "Dark", "sepia": "Sepia",
    "pequeno": "Small", "mediano": "Medium", "grande": "Large"
};
const CUENTA_IT = {
    "El nombre no puede estar vacío.": "Il nome non può essere vuoto.",
    "El nombre debe tener al menos 3 caracteres.": "Il nome deve contenere almeno 3 caratteri.",
    "El email no puede estar vacío.": "L'email non può essere vuota.",
    "El email tiene un formato incorrecto.": "L'email ha un formato non corretto.",
    "La contraseña debe tener al menos 8 caracteres.": "La password deve contenere almeno 8 caratteri.",
    "Debe aceptar la política de privacidad.": "Devi accettare l'informativa sulla privacy.",
    "Cuenta creada correctamente.": "Account creato correttamente.",
    "Has cerrado la sesión.": "Sei uscito dal tuo account.",
    "No se ha podido guardar la cuenta.": "Impossibile salvare l'account.",
    "claro": "Chiaro", "oscuro": "Scuro", "sepia": "Seppia",
    "pequeno": "Piccolo", "mediano": "Medio", "grande": "Grande"
};
const NOMBRES_IDIOMA = { es: "Español", en: "English", it: "Italiano" };

// El idioma se lee cada vez, porque puede cambiarse desde el menú
function traducirCuenta(texto) {
    const idioma = localStorage.getItem("eter_idioma") || "es";
    if (idioma === "en") { return CUENTA_EN[texto] || texto; }
    if (idioma === "it") { return CUENTA_IT[texto] || texto; }
    return texto;
}

// ---------- Almacenamiento ----------
function leerCuenta() {
    try {
        const cuenta = JSON.parse(localStorage.getItem(CLAVE_CUENTA));
        return cuenta && cuenta.nombre && cuenta.correo ? cuenta : null;
    } catch (e) {
        return null;
    }
}

function contarGuardados() {
    try {
        const ids = JSON.parse(localStorage.getItem("eter_guardados") || "[]");
        if (!Array.isArray(ids)) { return 0; }
        if (typeof ARTICULOS === "undefined") { return ids.length; }
        return ids.filter(function (id) {
            return ARTICULOS.some(function (a) { return a.id === id; });
        }).length;
    } catch (e) {
        return 0;
    }
}

// ---------- Mostrar formulario o perfil ----------
function mostrarVista() {
    const cuenta = leerCuenta();
    vistaFormulario.hidden = !!cuenta;
    vistaPerfil.hidden = !cuenta;

    if (cuenta) {
        const tema = localStorage.getItem("eter_tema") || "claro";
        const tam = localStorage.getItem("eter_tam") || "mediano";
        const idioma = localStorage.getItem("eter_idioma") || "es";

        document.getElementById("perfil-nombre").textContent = cuenta.nombre;
        document.getElementById("perfil-correo").textContent = cuenta.correo;
        document.getElementById("perfil-guardados").textContent = contarGuardados();
        document.getElementById("perfil-tema").textContent = traducirCuenta(tema);
        document.getElementById("perfil-tam").textContent = traducirCuenta(tam);
        document.getElementById("perfil-idioma").textContent = NOMBRES_IDIOMA[idioma] || NOMBRES_IDIOMA.es;
    }
}

// ---------- Crear cuenta: comprueba el formulario al pulsar el botón ----------
formulario.addEventListener("submit", function (event) {
    // evita que el formulario se envíe automáticamente aunque haya fallos
    event.preventDefault();

    // Limpiar mensajes anteriores
    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorContrasena.textContent = "";
    errorAceptar.textContent = "";
    mensajes.textContent = "";
    estado.textContent = "";

    // eliminar bordes rojos
    nombre.classList.remove("campo-error");
    email.classList.remove("campo-error");
    contrasena.classList.remove("campo-error");

    let correcto = true;

    // valido nombre
    if (nombre.value.trim() === "") {
        errorNombre.textContent = traducirCuenta("El nombre no puede estar vacío.");
        nombre.classList.add("campo-error");
        correcto = false;
    } else if (nombre.value.trim().length < 3) {
        errorNombre.textContent = traducirCuenta("El nombre debe tener al menos 3 caracteres.");
        nombre.classList.add("campo-error");
        correcto = false;
    }

    // valido email
    if (email.value.trim() === "") {
        errorEmail.textContent = traducirCuenta("El email no puede estar vacío.");
        email.classList.add("campo-error");
        correcto = false;
    } else if (!patron.test(email.value.trim())) {
        errorEmail.textContent = traducirCuenta("El email tiene un formato incorrecto.");
        email.classList.add("campo-error");
        correcto = false;
    }

    // valido contraseña (no se recorta: los espacios también cuentan)
    if (contrasena.value.length < 8) {
        errorContrasena.textContent = traducirCuenta("La contraseña debe tener al menos 8 caracteres.");
        contrasena.classList.add("campo-error");
        correcto = false;
    }

    // comprobar la aceptación de la política de privacidad
    if (!aceptar.checked) {
        errorAceptar.textContent = traducirCuenta("Debe aceptar la política de privacidad.");
        correcto = false;
    }

    // mostrar resultados
    if (!correcto) {
        // enfocar el primer campo incorrecto
        if (errorNombre.textContent !== "") {
            nombre.focus();
        } else if (errorEmail.textContent !== "") {
            email.focus();
        } else if (errorContrasena.textContent !== "") {
            contrasena.focus();
        } else {
            aceptar.focus();
        }
    } else {
        const cuenta = { nombre: nombre.value.trim(), correo: email.value.trim() };
        try {
            localStorage.setItem(CLAVE_CUENTA, JSON.stringify(cuenta));
        } catch (e) {
            mensajes.textContent = traducirCuenta("No se ha podido guardar la cuenta.");
            return;
        }
        formulario.reset(); // vacía también la contraseña
        estado.textContent = traducirCuenta("Cuenta creada correctamente.");
        mostrarVista();
        document.getElementById("cuenta-titulo-perfil").focus();
    }
});

// ---------- Cerrar sesión (con confirmación en la página) ----------
function mostrarConfirmacion(visible) {
    confirmacion.hidden = !visible;
    botonCerrar.setAttribute("aria-expanded", String(visible));
}

botonCerrar.addEventListener("click", function () {
    mostrarConfirmacion(true);
    botonSi.focus();
});

botonNo.addEventListener("click", function () {
    mostrarConfirmacion(false);
    botonCerrar.focus();
});

botonSi.addEventListener("click", function () {
    // los guardados y las preferencias no se borran
    localStorage.removeItem(CLAVE_CUENTA);
    mostrarConfirmacion(false);
    mostrarVista();
    estado.textContent = traducirCuenta("Has cerrado la sesión.");
    document.getElementById("cuenta-titulo-formulario").focus();
});

// ---------- Actualizar al cambiar idioma, tema o tamaño desde el menú ----------
if ("MutationObserver" in window) {
    const observador = new MutationObserver(mostrarVista);
    observador.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "class"] });
    observador.observe(document.body, { attributes: true, attributeFilter: ["class"] });
}

mostrarVista();