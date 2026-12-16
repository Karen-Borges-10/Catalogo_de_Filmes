<?php

require_once __DIR__ . '/../config/app.php';

encerrar_sessao_usuario();

header('Location: cadastro.html');

exit;
?>