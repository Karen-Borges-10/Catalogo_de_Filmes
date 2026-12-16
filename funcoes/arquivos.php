<?php

    function ler_registros(string $caminho): array {
        if(!file_exists($caminho)){
            return [];
        }

        $conteudo = file_get_contents($caminho);

        if($conteudo === false || trim($conteudo) === ''){
            return [];
        }

        $registros = json_decode($conteudo, true);

        if(!is_array($registros)){
            return [];
        }

        return $registros;
    }

    function salvar_registros(string $caminho, array $registros): bool {
        $dados_json = json_encode(
            $registros,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
        );

        if($dados_json === false){
            return false;
        }

        return file_put_contents($caminho, $dados_json, LOCK_EX) !== false;

    }

?>