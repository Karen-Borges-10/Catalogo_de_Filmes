<?php

require_once __DIR__ . '/../config/app.php';

header('Content-Type: application/json; charset=utf-8');

if (!usuario_autenticado()) {
    http_response_code(401);

    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Você precisa estar conectado.'
    ]);

    exit;
}

$id_usuario = $_SESSION['usuario']['id'];

$usuario = buscar_usuario_por_id($id_usuario);

if (!$usuario) {
    http_response_code(404);

    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Usuário não encontrado.'
    ]);

    exit;
}

$data_criacao = $usuario['data_criacao'] ?? null;

$ano_criacao = $data_criacao
    ? substr($data_criacao, 0, 4)
    : 'Não informado';


echo json_encode([
    'sucesso' => true,
    'nome' => $usuario['nome'],
    'ano_criacao' => $ano_criacao
]);

exit;

?>
