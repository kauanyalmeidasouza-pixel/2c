script.js
const avanca = document.querySelectorAll('.btn-proximo');

avanca.forEach(button => {
    button.addEventListener('click', function() {
        // 1. Localiza o passo que está visível no momento
        const atual = document.querySelector('.ativo');
        
        // 2. Monta o ID do próximo passo usando o atributo data-proximo do botão
        const proximoPassoId = 'passo-' + this.getAttribute('data-proximo');

        // 3. Remove a classe 'ativo' do passo atual para escondê-lo
        atual.classList.remove('ativo');

        // 4. Adiciona a classe 'ativo' ao novo passo para mostrá-lo
        document.getElementById(proximoPassoId).classList.add('ativo');
    });
});