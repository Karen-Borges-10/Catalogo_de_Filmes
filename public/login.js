
const formulario = document.querySelector('#login');

formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    const dados = {
        usuario: document.querySelector('#usuario').value.trim(),
        senha: document.querySelector('#senha').value
    };

    try {
        const resposta = await fetch('login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok || !resultado.sucesso) {
            alert(resultado.mensagem || 'Não foi possível realizar o login.');
            return;
        }

        window.location.href = 'index.html';

    } catch (erro) {
        console.error('Erro ao realizar login:', erro);
        alert('Não foi possível conectar ao servidor.');
    }
});
