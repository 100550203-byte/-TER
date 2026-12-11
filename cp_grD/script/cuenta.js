// ===== Elementos =====
const formulario = document.getElementById("cuenta-form");
const nombre = document.getElementById("cuenta-nombre");
const correo = document.getElementById("cuenta-correo");
const contrasena = document.getElementById("cuenta-contraseña");
const aceptar = document.getElementById("cuenta-acepto");

// Errores y mensajes
const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");
const errorContrasena = document.getElementById("error-contraseña");
const errorAceptar = document.getElementById("error-aceptar");
const mensajes = document.getElementById("cuenta-mensaje");
const estadoCuenta = document.getElementById("cuenta-estado");

// Vistas y cierre de sesión
const vistaFormulario = document.getElementById("cuenta-formulario");
const vistaPerfil = document.getElementById("cuenta-perfil");
const botonCerrar = document.getElementById("cuenta-cerrar");
const confirmar = document.getElementById("cuenta-confirmar");

const CLAVE_CUENTA = "eter_cuenta";
const NOMBRES_IDIOMA = { es: "Español", en: "English", it: "Italiano" };

// ===== Idioma y traducción =====
// Se lee cada vez que se traduce, así respeta los cambios sin recargar
function idiomaActual() {
    try { return localStorage.getItem("eter_idioma") || "es"; }
    catch (e) { return "es"; }
}

function traducirCuenta(texto) {
    const idioma = idiomaActual();
    let diccionario = {};
    if (idioma === "en") { diccionario = CUENTA_EN; }
    else if (idioma === "it") { diccionario = CUENTA_IT; }
    return diccionario[texto] || texto;
}

// ===== Lectura segura de localStorage =====
function leerDato(clave, defecto) {
    try {
        const v = localStorage.getItem(clave);
        return v === null ? defecto : v;
    } catch (e) { return defecto; }
}

function leerCuenta() {
    try { return JSON.parse(leerDato(CLAVE_CUENTA, "null")); }
    catch (e) { return null; }
}

// ===== Mostrar formulario o perfil =====
function mostrarVista() {
    const cuenta = leerCuenta();
    vistaFormulario.hidden = !!cuenta;
    vistaPerfil.hidden = !cuenta;
    if (!cuenta) { return; }

    let guardados = 0;
    try {
        const ids = JSON.parse(leerDato("eter_guardados", "[]"));
        guardados = Array.isArray(ids) ? ids.length : 0;
    } catch (e) { guardados = 0; }

    document.getElementById("perfil-nombre").textContent = cuenta.nombre;
    document.getElementById("perfil-correo").textContent = cuenta.correo;
    document.getElementById("perfil-guardados").textContent = guardados;
    document.getElementById("perfil-tema").textContent = traducirCuenta(leerDato("eter_tema", "claro"));
    document.getElementById("perfil-tam").textContent = traducirCuenta(leerDato("eter_tam", "mediano"));
    document.getElementById("perfil-idioma").textContent = NOMBRES_IDIOMA[idiomaActual()];
}

// ===== Limpiar errores =====
function limpiarErrores() {

}

// ===== Validar y crear la cuenta =====
formulario.addEventListener("submit", function (event) {
    // Evita el envío automático aunque haya fallos
    event.preventDefault();
    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorContrasena.textContent = "";
    errorAceptar.textContent = "";
    mensajes.textContent = "";
    nombre.classList.remove("campo-error");
    correo.classList.remove("campo-error");
    contrasena.classList.remove("campo-error");
    let correcto = true;

    // Nombre
    if (nombre.value.trim() === "") {
        errorNombre.textContent = traducirCuenta("El nombre no puede estar vacío.");
        nombre.classList.add("campo-error");
        correcto = false;
    } else if (nombre.value.trim().length < 3) {
        errorNombre.textContent = traducirCuenta("El nombre debe tener al menos 3 caracteres.");
        nombre.classList.add("campo-error");
        correcto = false;
    }

    // Correo
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (correo.value.trim() === "") {
        errorCorreo.textContent = traducirCuenta("El email no puede estar vacío.");
        correo.classList.add("campo-error");
        correcto = false;
    } else if (!patron.test(correo.value.trim())) {
        errorCorreo.textContent = traducirCuenta("El email tiene un formato incorrecto.");
        correo.classList.add("campo-error");
        correcto = false;
    }

    // Contraseña
    if (contrasena.value === "") {
        errorContrasena.textContent = traducirCuenta("La contraseña no puede estar vacía.");
        contrasena.classList.add("campo-error");
        correcto = false;
    } else if (contrasena.value.length < 8) {
        errorContrasena.textContent = traducirCuenta("La contraseña debe tener al menos 8 caracteres.");
        contrasena.classList.add("campo-error");
        correcto = false;
    }

    // Política de privacidad
    if (!aceptar.checked) {
        errorAceptar.textContent = traducirCuenta("Debe aceptar la política de privacidad.");
        correcto = false;
    }

    // Resultado
    if (!correcto) {
        // Enfocar el primer campo incorrecto
        if (errorNombre.textContent !== "") { nombre.focus(); }
        else if (errorCorreo.textContent !== "") { correo.focus(); }
        else if (errorContrasena.textContent !== "") { contrasena.focus(); }
        else { aceptar.focus(); }
        return;
    }

    // Guardar la cuenta simulada SIN la contraseña
    try {
        localStorage.setItem(CLAVE_CUENTA, JSON.stringify({
            nombre: nombre.value.trim(),
            correo: correo.value.trim()
        }));
    } catch (e) { /* sin almacenamiento */ }

    formulario.reset();
    mostrarVista();
    estadoCuenta.textContent = traducirCuenta("Cuenta creada correctamente.");
    document.getElementById("cuenta-titulo-perfil").focus();
});

// ===== Cerrar sesión con confirmación =====
botonCerrar.addEventListener("click", function () {
    confirmar.hidden = false;
    botonCerrar.setAttribute("aria-expanded", "true");
    document.getElementById("cuenta-confirmar-si").focus();
});

document.getElementById("cuenta-confirmar-no").addEventListener("click", function () {
    confirmar.hidden = true;
    botonCerrar.setAttribute("aria-expanded", "false");
    botonCerrar.focus();
});

document.getElementById("cuenta-confirmar-si").addEventListener("click", function () {
    try { localStorage.removeItem(CLAVE_CUENTA); } catch (e) { /* ignorar */ }
    confirmar.hidden = true;
    botonCerrar.setAttribute("aria-expanded", "false");
    mostrarVista();
    estadoCuenta.textContent = traducirCuenta("Sesión cerrada.");
    nombre.focus();
});

// ===== Repintar si cambian idioma, tema o tamaño desde el menú =====
function refrescar() {
    // setTimeout para que Funcionalidades.js guarde antes el nuevo valor
    setTimeout(function () {
        limpiarErrores();
        mostrarVista();
    }, 0);
}
document.addEventListener("change", function (e) {
    if (e.target.matches("select[data-idioma]")) { refrescar(); }
});
document.addEventListener("click", function (e) {
    if (e.target.closest("[data-tema], [data-tam]")) { refrescar(); }
});

// ===== Inicio =====
mostrarVista();