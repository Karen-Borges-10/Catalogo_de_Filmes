import { URL_IMAGENS } from "./API.js";

const lista_assistidos = document.querySelector('#lista_assistidos');

function recuperar_assistidos(){
    try {
        return JSON.parse(
            localStorage.getItem('filmes_assistidos')
        ) || [];

    } catch(erro) {
        console.error('Erro ao recuperar filmes assistidos:', erro);
        return [];
    }
}

function buscar_filmes_assistidos(){
    let assistidos = recuperar_assistidos();

    if(assistidos.length === 0){
        mostrar_mensagem_vazia();
    }else{
        criar_lista_assistidos(assistidos);
    }
}

function mostrar_mensagem_vazia(){
    lista_assistidos.innerHTML = '';

    let mensagem = document.createElement('div');
    mensagem.classList.add('mensagem_assistidos');

    let titulo = document.createElement('h3');
    titulo.textContent = 'Sua coleção ainda está vazia!';

    let texto = document.createElement('p');
    texto.textContent = 'Quando você marcar um filme como assistido, ele aparecerá aqui para você acompanhar sua coleção.';

    mensagem.append(titulo, texto);
    lista_assistidos.appendChild(mensagem);
}

function criar_lista_assistidos(assistidos){
    lista_assistidos.innerHTML = '';

    for(let i = 0; i < assistidos.length; i++){
        let filme = assistidos[i];

        let card = document.createElement('div');
        card.classList.add('card_assistidos');

        let area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_assistidos');

        if(filme.poster_path){
            let imagem = document.createElement('img');
            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        let botao_remover = document.createElement('button');
        botao_remover.type = 'button';
        botao_remover.classList.add('btn_remover_assistidos');

        botao_remover.setAttribute(
            'aria-label',
            'Remover dos filmes assistidos'
        );

        let icone = document.createElement('i');
        icone.classList.add('fi', 'fi-rr-trash');
        botao_remover.appendChild(icone);
        botao_remover.addEventListener('click', function(event){
            event.stopPropagation();
            remover_filme(filme.id);
        });

        area_imagem.appendChild(botao_remover);

        let titulo = document.createElement('h4');
        titulo.classList.add('titulo_assistidos');
        titulo.textContent = filme.title;

        let avaliacao = document.createElement('p');
        avaliacao.classList.add('avaliacao_assistidos');
        avaliacao.textContent = filme.vote_average
            ? '★ ' + Number(filme.vote_average).toFixed(1)
            : 'Avaliação indisponível';

        card.append(area_imagem, titulo, avaliacao);

        card.addEventListener('click', function(){
            sessionStorage.removeItem('ator_selecionado');
            
            sessionStorage.setItem('filme_selecionado', JSON.stringify({
                id: filme.id
            }));

            window.location.href = 'detalhes.html';
        });

                card.addEventListener('click', function(){
            sessionStorage.removeItem('ator_selecionado');

            sessionStorage.setItem('filme_selecionado', JSON.stringify({
                id: filme.id
            }));

            window.location.href = 'detalhes.html';
        });

        card.addEventListener('click', function() {
            sessionStorage.removeItem('filme_selecionado');

            sessionStorage.setItem('ator_selecionado', JSON.stringify({
                id: ator.id
            }));

            window.location.href = 'detalhes.html';
        });

        lista_assistidos.appendChild(card);
    }
}

function remover_filme(id_filme){
    let assistidos = recuperar_assistidos();

    assistidos = assistidos.filter(function(filme){
        return filme.id !== id_filme;
    });

    localStorage.setItem(
        'filmes_assistidos',
        JSON.stringify(assistidos)
    );

    window.dispatchEvent(new Event('listasAtualizadas'));

    buscar_filmes_assistidos();
}

window.addEventListener('storage', function(event){

    if(event.key === 'filmes_assistidos'){
        buscar_filmes_assistidos();
    }

});

window.addEventListener('listasAtualizadas', function(){
    buscar_filmes_assistidos();
});

buscar_filmes_assistidos();
