<?php

require_once __DIR__ . '/../config/app.php';

// Encerra a sessão do usuário.
encerrar_sessao_usuario();

// Redireciona para a página de cadastro.
header('Location: cadastro.html');

exit;
?>