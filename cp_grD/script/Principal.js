// Menú lateral común a todas las páginas
const menuLateral = document.getElementById("menu-lateral");
const botonMenu = document.querySelector(".boton-menu");

//abrir y cerrar el menú lateral
function abrirMenu() {
    // Si el menú lateral no existe, el botón de menú no existe 
    // el menú ya está abierto, no hacer nada
    if (!menuLateral || !botonMenu || menuLateral.open) return;
    menuLateral.showModal();
    document.body.classList.add("menu-abierto");
    // Indica a las tecnologías de asistencia que el menú está abierto
    botonMenu.setAttribute("aria-expanded", "true");
}
// Cierra el menú lateral si está abierto
function cerrarMenu() {
    if (menuLateral && menuLateral.open) menuLateral.close();
}

if (menuLateral && botonMenu) {
    //restablece el estado de la pagina cuando se cierra el menú lateral
    menuLateral.addEventListener("close", function () {
        document.body.classList.remove("menu-abierto");
        botonMenu.setAttribute("aria-expanded", "false");
        //devuelve el foco al botón de menú para que el usuario pueda volver a abrirlo fácilmente
        botonMenu.focus();
    });
    //permiter cerrar el menú lateral al hacer clic fuera de él
    menuLateral.addEventListener("click", function (evento) {
        if (evento.target !== menuLateral) return;
        //obtiene la posición del menú lateral y comprueba si el clic se realizó fuera de él
        const rect = menuLateral.getBoundingClientRect();
        //comprueba si el clic se realizó fuera del menú lateral y cierra el menú si es así
        if (evento.clientX < rect.left || evento.clientX > rect.right ||
            evento.clientY < rect.top || evento.clientY > rect.bottom) cerrarMenu();
    });
}
