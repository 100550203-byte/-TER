const menuLateral = document.getElementById("menu-lateral");
const botonMenu = document.querySelector(".boton-menu");

// Abrir menú
function abrirMenu() {
    menuLateral.showModal();
    document.body.classList.add("menu-abierto");
    botonMenu.setAttribute("aria-expanded", "true");
}

// Cerrar menú
function cerrarMenu() {
    menuLateral.close();
}

// Restaurar la página al cerrar
menuLateral.addEventListener("close", function () {
    document.body.classList.remove("menu-abierto");
    botonMenu.setAttribute("aria-expanded", "false");
});

// Cerrar al pulsar fuera del menú
menuLateral.addEventListener("click", function (evento) {

    const rect = menuLateral.getBoundingClientRect();

    if (evento.clientX < rect.left ||
        evento.clientX > rect.right ||
        evento.clientY < rect.top ||
        evento.clientY > rect.bottom) {

        cerrarMenu();
    }
});