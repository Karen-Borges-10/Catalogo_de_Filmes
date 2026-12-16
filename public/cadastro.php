
<?php

require_once __DIR__ . '/../config/app.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Método de requisição inválido.'
    ]);
    exit;
}

$dados = json_decode(file_get_contents('php://input'), true);

if (!is_array($dados)) {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Não foi possível receber os dados do formulário.'
    ]);
    exit;
}

$nome = trim($dados['nome'] ?? '');
$email = trim($dados['email'] ?? '');
$usuario = trim($dados['usuario'] ?? '');
$senha = $dados['senha'] ?? '';
$confirmar_senha = $dados['confirmar_senha'] ?? '';
$data_nascimento = $dados['data_nascimento'] ?? '';

if (
    $nome === '' ||
    $email === '' ||
    $usuario === '' ||
    $senha === '' ||
    $confirmar_senha === '' ||
    $data_nascimento === ''
) {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Preencha todos os campos.'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Digite um e-mail válido.'
    ]);
    exit;
}

if ($senha !== $confirmar_senha) {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'As senhas não são iguais.'
    ]);
    exit;
}

$data = DateTime::createFromFormat('!Y-m-d', $data_nascimento);

if (!$data || $data->format('Y-m-d') !== $data_nascimento) {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Digite uma data de nascimento válida.'
    ]);
    exit;
}

$arquivo = dirname(__DIR__) . '/storage/usuarios.json';

$usuarios = ler_registros($arquivo);

foreach ($usuarios as $usuario_cadastrado) {

    if (
        strtolower($usuario_cadastrado['email']) === strtolower($email) ||
        strtolower($usuario_cadastrado['usuario']) === strtolower($usuario)
    ) {
        echo json_encode([
            'sucesso' => false,
            'mensagem' => 'Este e-mail ou nome de usuário já está cadastrado.'
        ]);
        exit;
    }
}

$senha_criptografada = password_hash($senha, PASSWORD_DEFAULT);

$novo_usuario = [
    'id' => uniqid(),
    'nome' => $nome,
    'email' => $email,
    'usuario' => $usuario,
    'senha' => $senha_criptografada,
    'data_nascimento' => $data_nascimento,
    'data_criacao' => date('Y-m-d H:i:s')
];

$usuarios[] = $novo_usuario;

if (!salvar_registros($arquivo, $usuarios)) {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Não foi possível salvar o cadastro.'
    ]);
    exit;
}

iniciar_sessao_usuario($novo_usuario);

echo json_encode([
    'sucesso' => true,
    'mensagem' => 'Cadastro realizado com sucesso!'
]);

exit;

?>