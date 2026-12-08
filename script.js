/* ==========================================================
   script.js - FaunaGrid
   JavaScript simples, com duas funções:
   1) Efeitos nos botões (mouse em cima e clique)
   2) Carrossel de imagens nos animais
   ========================================================== */

// Só começa a rodar depois que a página inteira foi carregada
document.addEventListener('DOMContentLoaded', function () {

    /* ---------- 1) EFEITOS NOS BOTÕES ---------- */

    // Pega todos os botões (.botao) e os links do menu de uma vez só
    const botoes = document.querySelectorAll('.botao, .menu-principal a');

    // Para cada botão, "escuta" o que o mouse faz
    botoes.forEach(function (botao) {

        // Mouse em cima: liga o efeito de "crescer" (classe criada no style.css)
        botao.addEventListener('mouseenter', function () {
            botao.classList.add('efeito-hover');
        });
const formulario = document.querySelector('#formulario-sugestao');
const mensagem = document.querySelector('#mensagem-sucesso');

if (formulario && mensagem) {

    formulario.addEventListener('submit', function(evento) {

        evento.preventDefault();

        mensagem.hidden = false;

        formulario.reset();

        mensagem.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

    });

}


const botoes = document.querySelectorAll('.botao, .menu-principal a');

botoes.forEach(function(botao) {

    botao.addEventListener('mouseenter', function() {
        botao.classList.add('efeito-hover');
    });

    botao.addEventListener('mouseleave', function() {
        botao.classList.remove('efeito-hover');
        botao.classList.remove('efeito-clique');
    });

    botao.addEventListener('mousedown', function() {
        botao.classList.add('efeito-clique');
    });

    botao.addEventListener('mouseup', function() {
        botao.classList.remove('efeito-clique');
    });

});


const figuras = document.querySelectorAll('.animal-foto');

figuras.forEach(function(figura) {

    const foto = figura.querySelector('img');

    const listaFotos = foto.dataset.fotos;

    if (!listaFotos) {
        return;
    }

    const fotos = listaFotos.split(',');

    if (fotos.length < 2) {
        return;
    }

    let posicao = 0;
    let tempo = null;

    function trocarFoto() {
        posicao = (posicao + 1) % fotos.length;
        foto.src = fotos[posicao];
    }

    figura.addEventListener('mouseenter', function() {
        tempo = setInterval(trocarFoto, 1500);
    });

    figura.addEventListener('mouseleave', function() {
        clearInterval(tempo);
        posicao = 0;
        foto.src = fotos[0];
    });

    figura.addEventListener('click', function() {
        trocarFoto();
    });

    foto.addEventListener('error', function() {
        if (foto.getAttribute('src') !== fotos[0]) {
            posicao = 0;
            foto.src = fotos[0];
        }
    });

});
        // Mouse saiu: desliga os efeitos
        botao.addEventListener('mouseleave', function () {
            botao.classList.remove('efeito-hover');
            botao.classList.remove('efeito-clique');
        });

        // Botão do mouse apertado: liga o efeito de "apertar"
        botao.addEventListener('mousedown', function () {
            botao.classList.add('efeito-clique');
        });

        // Botão do mouse solto: desliga o efeito de "apertar"
        botao.addEventListener('mouseup', function () {
            botao.classList.remove('efeito-clique');
        });
    });


    /* ---------- 2) CARROSSEL DE IMAGENS DOS ANIMAIS ---------- */

    // Pega a área da foto de cada animal (o <figure class="animal-foto">)
    const figuras = document.querySelectorAll('.animal-foto');

    figuras.forEach(function (figura) {

        const foto = figura.querySelector('img');

        // Lê a lista de fotos do atributo data-fotos do HTML
        // (os caminhos ficam separados por vírgula, sem espaços)
        const lista = foto.dataset.fotos;

        // Se o animal não tem lista de fotos, não faz carrossel
        if (!lista) {
            return;
        }

        const fotos = lista.split(',');

        // Se tiver só uma foto, também não precisa de carrossel
        if (fotos.length < 2) {
            return;
        }

        let posicao = 0;   // número da foto que está aparecendo (0 = primeira)
        let timer = null;  // guarda o temporizador do carrossel automático

        // Troca a imagem para a próxima da lista (e volta para a primeira no fim)
        function proximaFoto() {
            posicao = (posicao + 1) % fotos.length;
            foto.src = fotos[posicao];
        }

        // Mouse em cima da imagem: troca de foto sozinho a cada 1,5 segundo
        figura.addEventListener('mouseenter', function () {
            timer = setInterval(proximaFoto, 1500);
        });

        // Mouse saiu: para o carrossel e volta para a primeira foto
        figura.addEventListener('mouseleave', function () {
            clearInterval(timer);
            posicao = 0;
            foto.src = fotos[0];
        });

        // Clique na imagem: passa para a próxima foto na hora
        figura.addEventListener('click', function () {
            proximaFoto();
        });

        // Se alguma foto da lista não existir na pasta, volta para a primeira
        foto.addEventListener('error', function () {
            if (foto.getAttribute('src') !== fotos[0]) {
                posicao = 0;
                foto.src = fotos[0];
            }
        });
    });

});