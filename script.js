function geraDigito(base) {
    let soma = 0;
    let multiplicador = base.length + 1;

    for (let num of base) {
        soma += Number(num) * multiplicador--;
    }

    const resto = soma % 11;
    return resto < 2 ? "0" : (11 - resto).toString();
}

function gerarCPF() {
    // Gera 9 números aleatórios
    let noveDigitos = '';
    for (let i = 0; i < 9; i++) {
        noveDigitos += Math.floor(Math.random() * 10).toString();
    }

    // Calcula os dígitos verificadores
    const d1 = geraDigito(noveDigitos);
    const d2 = geraDigito(noveDigitos + d1);

    const cpfFinal = noveDigitos + d1 + d2;
    
    // Formatação com máscara
    return cpfFinal.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

const display = document.getElementById('cpf-display');
const btnGerar = document.getElementById('generate-btn');
const btnCopiar = document.getElementById('copy-btn');

btnGerar.addEventListener('click', () => {
    display.innerText = gerarCPF();
});

btnCopiar.addEventListener('click', () => {
    navigator.clipboard.writeText(display.innerText);
    alert('CPF copiado para a área de transferência!');
});