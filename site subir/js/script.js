document.getElementById('formulario-contato').addEventListener('submit', function(event) {
    
    event.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim(); 
    
    let validacaoOk = true;

    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos obrigatórios.');
        validacaoOk = false;
    }
    
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (validacaoOk && !regexEmail.test(email)) {
        alert('Por favor, insira um endereço de e-mail válido.');
        validacaoOk = false;
    }
    if (validacaoOk) {
        this.submit(); 
    }
});