
<?php

require_once __DIR__ . '/arquivos.php';

// Busca usuário pelo e-mail ou nome de usuário.
function buscar_usuario_por_email_ou_usuario(string $identificador): ?array {

    $arquivo = dirname(__DIR__) . '/storage/usuarios.json';

    $usuarios = ler_registros($arquivo);

    foreach ($usuarios as $usuario_cadastrado) {

        if (
            strtolower($usuario_cadastrado['email']) === strtolower($identificador) ||
            strtolower($usuario_cadastrado['usuario']) === strtolower($identificador)
        ) {
            return $usuario_cadastrado;
        }
    }

    return null;
}

// Inicia a sessão do usuário.
function iniciar_sessao_usuario(array $usuario): void {

    session_regenerate_id(true);

    $_SESSION['usuario'] = [
        'id' => $usuario['id'],
        'nome' => $usuario['nome'],
    ];
}

// Verifica se existe usuário autenticado.
function usuario_autenticado(): bool {

    return isset($_SESSION['usuario']);
}

// Exige que o usuário esteja autenticado.
function exigir_login(): void {

    if (!usuario_autenticado()) {
        header('Location: /cadastro.html');
        exit;
    }
}

// Busca usuário pelo ID.
function buscar_usuario_por_id(string $id): ?array {

    $arquivo = dirname(__DIR__) . '/storage/usuarios.json';

    $usuarios = ler_registros($arquivo);

    foreach ($usuarios as $usuario_cadastrado) {

        if ($usuario_cadastrado['id'] === $id) {
            return $usuario_cadastrado;
        }
    }

    return null;
}

// Encerra a sessão do usuário.
function encerrar_sessao_usuario(): void {

    if (session_status() === PHP_SESSION_ACTIVE) {

        $_SESSION = [];

        $parametros = session_get_cookie_params();

        setcookie(
            session_name(),
            '',
            time() - 42000,
            $parametros['path'],
            $parametros['domain'],
            $parametros['secure'],
            $parametros['httponly']
        );

        session_destroy();
    }
}

?>
