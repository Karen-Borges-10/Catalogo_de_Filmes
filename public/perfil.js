function recuperar_lista(chave){
    const dados = localStorage.getItem(chave);

    if(!dados){
        return [];
    }

    try{
        const lista = JSON.parse(dados);

        return Array.isArray(lista) ? lista : [];
    } catch(erro){
        console.error(`Erro ao recuperar ${chave}:`, erro);

        return [];
    }
}

function atualizar_contadores(){
    const favoritos = recuperar_lista('filmes_favoritos');

    const para_assistir = recuperar_lista('filmes_para_assistir');

    const assistidos = recuperar_lista('filmes_assistidos');

    const contador_favoritos = document.querySelector('#contador_favoritos');

    const contador_para_assistir = document.querySelector('#contador_para_assistir');
    
    const contador_assistidos = document.querySelector('#contador_assistidos');

    if(contador_favoritos){
        contador_favoritos.textContent = favoritos.length;
    }

    if(contador_para_assistir){
        contador_para_assistir.textContent = para_assistir.length;
    }

    if(contador_assistidos){
        contador_assistidos.textContent = assistidos.length;
    }
}

document.addEventListener('DOMContentLoaded', function(){
    atualizar_contadores();

    window.addEventListener('storage', atualizar_contadores);

    window.addEventListener('listasAtualizadas', atualizar_contadores);
});