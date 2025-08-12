/*---------------- MixItUp Filter ------------------*/
let mixerProyectos = mixitup('.proyectos__container', {
    selectors: {
        target: '.proyecto__item',
    },
    animation: {  
        duration: 300,
    }
});

/* active work */
const linkProyectos = document.querySelectorAll('.category__btn');

function activeWork() { 
    linkProyectos.forEach(l => l.classList.remove('active-proyecto'));
    this.classList.add('active-proyecto');
}

linkProyectos.forEach(l => l.addEventListener('click', activeWork));

/*---------------- Testimonios Swiper ------------------*/
var testiSwiper = new Swiper('.testimonios__container', {
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
    },
    mousewheel: true,
    keyboard: true,
});