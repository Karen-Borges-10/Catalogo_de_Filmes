
import { consultarAPI, URL_IMAGENS } from "./API.js";

const lista_recomendacoes = document.querySelector('#lista_recomendacoes');
const titulo_recomendacoes = document.querySelector('#titulo_recomendacoes');

function recuperar_generos() {
    return JSON.parse(localStorage.getItem('generos_favoritos')) || [];
}

function recuperar_favoritos() {
    return JSON.parse(localStorage.getItem('filmes_favoritos')) || [];
}

function atualizar_coracoes() {
    const botoes = document.querySelectorAll('.btn_favorito');

    botoes.forEach(function(botao) {
        const id_filme = Number(botao.getAttribute('data-filme-id'));

        const favoritos = recuperar_favoritos();

        const esta_favoritado = favoritos.some(function(filme) {
            return filme.id === id_filme;
        });

        const icone = botao.querySelector('i');

        if (esta_favoritado) {
            botao.classList.add('favoritado');
            botao.setAttribute('aria-label', 'Remover dos favoritos');
            icone.classList.remove('fi-rr-heart');
            icone.classList.add('fi-sr-heart');
        } else {
            botao.classList.remove('favoritado');
            botao.setAttribute('aria-label', 'Adicionar aos favoritos');
            icone.classList.remove('fi-sr-heart');
            icone.classList.add('fi-rr-heart');
        }
    });
}

function criar_botao_favorito(filme) {
    const favorito = document.createElement('button');
    favorito.classList.add('btn_favorito');
    favorito.type = 'button';
    favorito.setAttribute('data-filme-id', filme.id);

    const coracao = document.createElement('i');
    coracao.classList.add('fi', 'fi-rr-heart');

    favorito.appendChild(coracao);

    favorito.addEventListener('click', function(event) {
        event.stopPropagation();

        const favoritos = recuperar_favoritos();

        const posicao = favoritos.findIndex(function(item) {
            return item.id === filme.id;
        });

        if (posicao === -1) {
            favoritos.push(filme);
        } else {
            favoritos.splice(posicao, 1);
        }

        localStorage.setItem('filmes_favoritos', JSON.stringify(favoritos));

        atualizar_coracoes();
    });

    return favorito;
}

function criar_cards_recomendacoes(filmes) {
    lista_recomendacoes.innerHTML = '';

    filmes.forEach(function(filme) {
        const card = document.createElement('div');
        card.classList.add('card_recomendacao');

        const area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_recomendacao');

        if (filme.poster_path) {
            const imagem = document.createElement('img');

            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        const botao_favorito = criar_botao_favorito(filme);

        area_imagem.appendChild(botao_favorito);

        const titulo = document.createElement('h3');
        titulo.classList.add('titulo_recomendacao');
        titulo.textContent = filme.title;

        const avaliacao = document.createElement('p');
        avaliacao.classList.add('avaliacao_recomendacao');
        avaliacao.textContent = '★ ' + filme.vote_average.toFixed(1);

        card.append(area_imagem, titulo, avaliacao);

        card.addEventListener('click', function() {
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
        
        lista_recomendacoes.appendChild(card);
    });

    atualizar_coracoes();
}

function carregar_recomendacoes() {
    const generos = recuperar_generos();

    if (generos.length === 0) {
        titulo_recomendacoes.textContent = 'Você ainda não escolheu seus gêneros favoritos.';

        lista_recomendacoes.textContent = 'Escolha seus gêneros favoritos para receber recomendações.';

        return;
    }

    const ids_generos = generos.map(function(genero) {
        return genero.id;
    });

    consultarAPI('/discover/movie', {
        with_genres: ids_generos.join('|'),
        sort_by: 'popularity.desc',
        page: 1
    }).then(function(dados) {
        const filmes = dados.results;

        if (filmes.length === 0) {
            lista_recomendacoes.textContent =
                'Não encontramos filmes para os gêneros escolhidos.';

            return;
        }

        criar_cards_recomendacoes(filmes);
    }).catch(function(erro) {
        console.error('Erro ao carregar recomendações:', erro);

        lista_recomendacoes.textContent = 'Não foi possível carregar as recomendações. Tente novamente.';
    });
}

carregar_recomendacoes();
