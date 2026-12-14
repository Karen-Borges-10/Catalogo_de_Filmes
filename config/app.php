
<?php

declare(strict_types=1);

// Inicializa a sessão do usuário.
if (session_status() !== PHP_SESSION_ACTIVE) {

    ini_set('session.use_strict_mode', '1');

    $https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';

    session_start([
        'cookie_httponly' => true,
        'cookie_secure' => $https,
        'cookie_samesite' => 'Lax',
        'use_only_cookies' => true,
    ]);
}

// Carrega as funções necessárias.
require_once __DIR__ . '/../funcoes/arquivos.php';
require_once __DIR__ . '/../funcoes/autenticacao.php';

?>
