// Menú lateral común a todas las páginas
const menuLateral = document.getElementById("menu-lateral");
const botonMenu = document.querySelector(".boton-menu");

function abrirMenu() {
    if (!menuLateral || !botonMenu || menuLateral.open) return;
    menuLateral.showModal();
    document.body.classList.add("menu-abierto");
    botonMenu.setAttribute("aria-expanded", "true");
}

function cerrarMenu() {
    if (menuLateral && menuLateral.open) menuLateral.close();
}

if (menuLateral && botonMenu) {
    menuLateral.addEventListener("close", function () {
        document.body.classList.remove("menu-abierto");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.focus();
    });
    menuLateral.addEventListener("click", function (evento) {
        if (evento.target !== menuLateral) return;
        const rect = menuLateral.getBoundingClientRect();
        if (evento.clientX < rect.left || evento.clientX > rect.right ||
            evento.clientY < rect.top || evento.clientY > rect.bottom) cerrarMenu();
    });
}
