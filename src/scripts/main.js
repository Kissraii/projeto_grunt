document.addEventListener('DOMContentLoaded', function() {
    const btnGerar = document.getElementById('btn-gerar');
    const displayNumero = document.getElementById('numero-sorte');

    function gerarNumeroSorte() {
        const numeroSorte = Math.floor(Math.random() * 100) + 1;
        displayNumero.textContent = numeroSorte;
        console.log("Seu número da sorte é: " + numeroSorte);
    }

    btnGerar.addEventListener('click', gerarNumeroSorte);
});
