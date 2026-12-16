
const nome = document.querySelector('#nome');
const usuario = document.querySelector('#usuario');
const email = document.querySelector('#email');
const data_nascimento = document.querySelector('#data-nascimento');

async function carregar_conta() {

    try {
        const resposta = await fetch('conta.php');

        const resultado = await resposta.json();

        if (!resposta.ok || !resultado.sucesso) {
            alert(resultado.mensagem || 'Não foi possível carregar os dados da conta.');
            window.location.href = 'login.html';
            return;
        }

        const dados = resultado.usuario;

        nome.textContent = dados.nome;
        usuario.textContent = dados.usuario;
        email.textContent = dados.email;

        data_nascimento.textContent = dados.data_nascimento
            ? dados.data_nascimento.split('-').reverse().join('/')
            : 'Não informado';

    } catch (erro) {
        console.error('Erro ao carregar a conta:', erro);
        alert('Não foi possível conectar ao servidor.');
    }
}

carregar_conta();
