function calcularDigito(numeros) {
    let peso = numeros.length + 1;
    let soma = numeros.reduce((acc, curr) => acc + (curr * peso--), 0);
    let resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
}

function gerarNovoCpf() {
    // Gera 9 números aleatórios
    let cpf = Array.from({ length: 9 }, () => Math.floor(Math.random() * 9));
    
    // Calcula os dois dígitos verificadores (Algoritmo Oficial)
    cpf.push(calcularDigito(cpf));
    cpf.push(calcularDigito(cpf));

    const final = cpf.join('').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    document.getElementById('cpf-resultado').innerText = final;
}

function copiarCpf() {
    const texto = document.getElementById('cpf-resultado').innerText;
    if(texto.includes('-')) {
        navigator.clipboard.writeText(texto);
        const toast = document.getElementById('copy-toast');
        toast.className = "show";
        setTimeout(() => toast.className = toast.className.replace("show", ""), 2000);
    }
}