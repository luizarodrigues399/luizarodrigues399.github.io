$(function () {
    verificarQualPagina();

    let cards = $(".main > .belo-horizonte, .main > .sao-paulo, .main > .mundo, .main > .brasil");

    cards.on("mouseenter", function () {
        let elemento = $(this).find(".background");

        elemento.toggleClass("flip");

        elemento.css('filter', 'brightness(100%)');
    });

    cards.on("mouseleave", function () {
         $(this).find(".background").css('filter', 'brightness(40%)');
    });
});

function verificarQualPagina(){
    let url = window.location.pathname;

    if (url.includes("sobre")) {
        $(".sobre").hide();
    }
    if (url.includes("contato")) {
         $(".contato").hide();
    }
    if (url === '/paginas/') {
         $(".home").hide();
    }
}

function toggleSidebar() {

    document.querySelector('.sidebar').classList.toggle("abrir-sidebar");

    document.querySelector('.sidebar-botao button').classList.toggle("change-color");
}


function toggleDropDownMenu(){
    
    $(".drop-menu").toggleClass('animation');
}