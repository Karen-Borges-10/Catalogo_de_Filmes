import { URL_IMAGENS } from "./API.js";

const lista_assistir = document.querySelector('#lista_assistir');

function recuperar_filmes(){
    try {
        const dados = JSON.parse(
            localStorage.getItem('filmes_para_assistir')
        );

        return Array.isArray(dados) ? dados : [];

    } catch(erro) {
        console.error('Erro ao recuperar filmes:', erro);
        return [];
    }
}

function carregar_filmes(){
    const filmes = recuperar_filmes();

    lista_assistir.innerHTML = '';

    if(filmes.length === 0){
        const mensagem = document.createElement('div');
        mensagem.classList.add('mensagem_assistir');

        const titulo = document.createElement('h3');
        titulo.textContent = 'Sua lista está vazia!';

        const texto = document.createElement('p');
        texto.textContent = 'Os filmes que você escolher para assistir aparecerão aqui.';

        mensagem.append(titulo, texto);
        lista_assistir.appendChild(mensagem);

        return;
    }

    filmes.forEach(function(filme){
        const card = document.createElement('div');
        card.classList.add('card_assistir');

        const area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_assistir');

        if(filme.poster_path){
            const imagem = document.createElement('img');
            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        const botao_remover = document.createElement('button');
        botao_remover.type = 'button';
        botao_remover.classList.add('btn_remover_assistir');
        botao_remover.setAttribute('aria-label', 'Remover da lista');

        const icone = document.createElement('i');
        icone.classList.add('fi', 'fi-rr-trash');
        botao_remover.appendChild(icone);

        botao_remover.addEventListener('click', function(event){
            event.stopPropagation();
            remover_filme(filme.id);
        });

        area_imagem.appendChild(botao_remover);

        const titulo = document.createElement('h4');
        titulo.classList.add('titulo_assistir');
        titulo.textContent = filme.title;

        const avaliacao = document.createElement('p');
        avaliacao.classList.add('avaliacao_assistir');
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

        card.addEventListener('click', function() {
            sessionStorage.removeItem('filme_selecionado');

            sessionStorage.setItem('ator_selecionado', JSON.stringify({
                id: ator.id
            }));

            window.location.href = 'detalhes.html';
        });

        lista_assistir.appendChild(card);
    });
}

function remover_filme(id_filme){
    let filmes = recuperar_filmes();

    filmes = filmes.filter(function(filme){
        return filme.id !== id_filme;
    });

    localStorage.setItem(
        'filmes_para_assistir',
        JSON.stringify(filmes)
    );

    window.dispatchEvent(new Event('listasAtualizadas'));

    carregar_filmes();
}

carregar_filmes();