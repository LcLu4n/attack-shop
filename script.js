const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberindicator = document.querySelector('.numbers');
const list = document.querySelector('.list');

//variaveis do tipo let sao unicas para serem alteradas
//variaveis do tipo const sao fixas
let active = 0;
const total = items.length;
let timer;

//função de atualização do slider
function update(direction) {

    //remover a classe active do item e dot atual
    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.dot.active').classList.remove('active');

    //atualizar items e dots( aumentando e diminuindo o active)
    if (direction > 0) {
        active = active + 1
        if (active === total) {
            active = 0;
        }

    } else if (direction < 0) {
        active = active - 1
        if (active < 0) {
            active = total - 1;
        }

    }

    //adicionar a classe active no item e dot atual
    items[active].classList.add('active');
    dots[active].classList.add('active');

    numberindicator.textContent = String(active + 1).padStart(2, '0');

};

function goToSlide() {
    //iniciar o timer do slider
    clearInterval(timer);
    timer = setInterval(() => {
        update(1)
    }, 10000);
}

function resetTimer() {
    clearInterval(timer);
}


//eventos de atualização de clicks nos botões
prevButton.addEventListener('click', () => {
    resetTimer();
    update(-1)
    goToSlide();
});

nextButton.addEventListener('click', () => {
    resetTimer();
    update(1)
    goToSlide();
});

function abrirWhats() {
    const numero = "554396057043";
    const msg = "Olá! Vim pelo site.";
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
}