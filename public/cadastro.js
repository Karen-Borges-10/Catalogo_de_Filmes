
const formulario = document.querySelector('#cadastro');

formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    const dados = {
        nome: document.querySelector('#nome').value.trim(),
        email: document.querySelector('#email').value.trim(),
        usuario: document.querySelector('#usuario').value.trim(),
        senha: document.querySelector('#senha').value,
        confirmar_senha: document.querySelector('#confirmar-senha').value,
        data_nascimento: document.querySelector('#data-nascimento').value
    };

    try {
        const resposta = await fetch('cadastro.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok || !resultado.sucesso) {
            alert(resultado.mensagem || 'Não foi possível realizar o cadastro.');
            return;
        }

        window.location.href = 'index.html';

    } catch (erro) {
        console.error('Erro ao realizar cadastro:', erro);
        alert('Não foi possível conectar ao servidor.');
    }
});
