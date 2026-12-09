document.addEventListener('DOMContentLoaded', function () {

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

});