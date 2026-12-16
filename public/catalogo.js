import { consultarAPI, URL_IMAGENS } from "./API.js";

const lista_catalogo = document.querySelector('#lista_catalogo');
const titulo_catalogo = document.querySelector('#titulo_catalogo');

let pagina_atual = 1;

let total_paginas = 1;

let carregando = false;

let filmes_catalogo = [];

function recuperar_favoritos(){
    return JSON.parse(
        localStorage.getItem('filmes_favoritos')
    ) || [];
}

function atualizar_coracoes(favoritos){
    let botoes = document.querySelectorAll('.btn_favorito');

    for(let i = 0; i < botoes.length; i++){
        let id_filme = Number(
            botoes[i].getAttribute('data-filme-id')
        );

        let esta_favoritado = favoritos.some(function(item){
            return item.id === id_filme;
        });

        if(esta_favoritado){
            botoes[i].classList.add('favoritado');
            botoes[i].setAttribute(
                'aria-label',
                'Remover dos favoritos'
            );

        }else{
            botoes[i].classList.remove('favoritado');
            botoes[i].setAttribute(
                'aria-label',
                'Adicionar aos favoritos'
            );
        }
    }
}

function criar_botao_favorito(filme, favoritos){
    let favorito = document.createElement('button');
    favorito.classList.add('btn_favorito');
    favorito.type = 'button';
    favorito.setAttribute('data-filme-id', filme.id);

    let coracao = document.createElement('i');
    coracao.classList.add('fi', 'fi-rr-heart');

    favorito.appendChild(coracao);

    let ja_favoritado = favoritos.some(function(item){
        return item.id === filme.id;
    });

    if(ja_favoritado){
        favorito.classList.add('favoritado');
        favorito.setAttribute(
            'aria-label',
            'Remover dos favoritos'
        );

    }else{
        favorito.setAttribute(
            'aria-label',
            'Adicionar aos favoritos'
        );
    }

    favorito.addEventListener('click', function(event){
        event.stopPropagation();
        
        let favoritos = recuperar_favoritos();

        let posicao = favoritos.findIndex(function(item){
            return item.id === filme.id;
        });

        if(posicao === -1){
            favoritos.push(filme);

        }else{
            favoritos.splice(posicao, 1);
        }

        localStorage.setItem(
            'filmes_favoritos',
            JSON.stringify(favoritos)
        );

        atualizar_coracoes(favoritos);
    });

    return favorito;
}

function criar_catalogo(filmes){

    let favoritos = recuperar_favoritos();

    filmes.forEach(function(filme){
        let card = document.createElement('div');
        card.classList.add('card_catalogo');

        let area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_catalogo');

        if(filme.poster_path){
            let imagem = document.createElement('img');
            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        let favorito = criar_botao_favorito(
            filme,
            favoritos
        );

        area_imagem.appendChild(favorito);

        let titulo = document.createElement('h4');
        titulo.classList.add('titulo_catalogo');
        titulo.textContent = filme.title;

        let avaliacao = document.createElement('p');

        avaliacao.classList.add('avaliacao_catalogo');

        avaliacao.textContent = '★ ' + (filme.vote_average || 0).toFixed(1);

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

        lista_catalogo.appendChild(card);
    });

}

function buscar_lancamentos(pagina){
    if(carregando || pagina > total_paginas){
        return;
    }

    carregando = true;

    consultarAPI('/movie/now_playing', {
        region: 'BR',
        page: pagina
    }).then(function(dados){
        total_paginas = dados.total_pages;

        pagina_atual = pagina;

        let novos_filmes = dados.results;

        filmes_catalogo = filmes_catalogo.concat(novos_filmes);

        criar_catalogo(novos_filmes);

        carregando = false;

        atualizar_mensagem();

    })
    .catch(function(erro){
        console.error('Erro ao buscar lançamentos:', erro);

        carregando = false;

        if(pagina_atual === 0){
            lista_catalogo.textContent = 'Não foi possível carregar os lançamentos.';
        }
    });
}

function atualizar_mensagem(){
    let mensagem = document.querySelector('#mensagem_catalogo');

    if(!mensagem){
        mensagem = document.createElement('p');
        mensagem.id = 'mensagem_catalogo';

        lista_catalogo.after(mensagem);
    }

    if(pagina_atual < total_paginas){
        mensagem.textContent = 'Role a página para carregar mais filmes.';

    }else{
        mensagem.textContent = 'Você chegou ao final dos lançamentos disponíveis.';
    }
}

window.addEventListener('scroll', function(){

    if(carregando || pagina_atual >= total_paginas){
        return;
    }

    let distancia_final =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);

    if(distancia_final < 500){
        buscar_lancamentos(pagina_atual + 1);
    }
});

function iniciar_catalogo(){
    if(!lista_catalogo){
        console.error('Elemento #lista_catalogo não encontrado.');
        return;
    }

    if(titulo_catalogo){
        titulo_catalogo.textContent = 'Lançamentos de filmes';
    }

    buscar_lancamentos(1);
}

iniciar_catalogo();