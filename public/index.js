import { consultarAPI, URL_IMAGENS } from "./API.js";

const slides = document.querySelector('#slides');
const anterior = document.querySelector('#anterior');
const proximo = document.querySelector('#proximo');
const indicadores = document.querySelector('#indicadores');

let filmes = [];
let indice_atual = 0;

function buscar_filmes_destaque(){
    consultarAPI('/movie/popular').then(function(dados){
        filmes = dados.results.slice(0, 5);

        criar_slides();
        criar_indicadores();
        mostrar_slide(0);
        
    }).catch(function(erro){
        console.error('Erro ao buscar filmes:', erro);

        slides.textContent = 'Não foi possível carregar os filmes.';

    });
}

function criar_slides(){
    slides.innerHTML = '';

    for(let i = 0; i < filmes.length; i++){
        let filme = filmes[i];

        let banner = document.createElement('div');
        banner.classList.add('slide');

        let imagem = document.createElement('img');
        imagem.src = URL_IMAGENS + 'original' + filme.backdrop_path;
        imagem.alt = filme.title;

        let conteudo = document.createElement('div');
        conteudo.classList.add('conteudo_slide');

        let titulo = document.createElement('h2');
        titulo.textContent = filme.title;

        let sinopse = document.createElement('p');
        sinopse.textContent = filme.overview || 'Sinopse indisponível.';

        conteudo.append(titulo, sinopse);
        banner.append(imagem, conteudo);

        slides.appendChild(banner);

    }
}

function criar_indicadores(){
    indicadores.innerHTML = '';

    for(let i = 0; i < filmes.length; i++){
        let indicador = document.createElement('button');

        indicador.type = 'button';
        indicador.classList.add('indicador');
        indicador.setAttribute('aria-label', `Ir para o filme ${i + 1}`);

        indicador.addEventListener('click', function(){
            mostrar_slide(i);
        });
        indicadores.appendChild(indicador);
    }
}

function mostrar_slide(indice){
    let todos_slides = slides.children;
    let todos_indicadores = indicadores.children;

    for(let i = 0; i < todos_slides.length; i++){
        todos_slides[i].style.display = 'none';
        todos_indicadores[i].classList.remove('ativo');
    }

    todos_slides[indice].style.display = 'block';
    todos_indicadores[indice].classList.add('ativo');

    indice_atual = indice;

}

function proximo_slide(){
    indice_atual++;

    if(indice_atual >= filmes.length){
        indice_atual = 0;
    }

    mostrar_slide(indice_atual);
}

function slide_anterior(){
    indice_atual--;

    if(indice_atual < 0){
        indice_atual = filmes.length - 1;
    }
    mostrar_slide(indice_atual);
}

proximo.addEventListener('click', proximo_slide);
anterior.addEventListener('click', slide_anterior);

buscar_filmes_destaque();

const lista_filmes = document.querySelector('#lista_filme');

function buscar_lancamentos(){
    consultarAPI('/movie/now_playing', {
        region: 'BR',
        page: 1
    }).then(function(dados){
        let lancamentos = dados.results.slice(0, 8);

        criar_catalogo(lancamentos);
    }).catch(function(erro){
        console.error('Erro ao buscar lançamentos:', erro);

        lista_filmes.textContent = 'Não foi possível carregar os lançamentos.';
    });
}

function recuperar_favoritos(){
    return JSON.parse(
        localStorage.getItem('filmes_favoritos')
    ) || [];
}

function criar_catalogo(lancamentos){
    lista_filmes.innerHTML = '';

    let favoritos = recuperar_favoritos();

    for(let i = 0; i < lancamentos.length; i++){
        let filme = lancamentos[i];

        let card = document.createElement('div');
        card.classList.add('card_filme');

        let area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_filme');

        if(filme.poster_path){
            let imagem = document.createElement('img');
            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        let favorito = document.createElement('button');
        favorito.classList.add('btn_favorito');
        favorito.type = 'button';
        favorito.setAttribute('aria-label', 'Adicionar aos favoritos');

        let coracao = document.createElement('i');
        coracao.classList.add('fi', 'fi-rr-heart');


        favorito.appendChild(coracao);

        let ja_favoritado = favoritos.some(function(item){
            return item.id === filme.id;
        });

        if(ja_favoritado){
            favorito.classList.add('favoritado');
        }

        favorito.addEventListener('click', function(){
            let favoritos = recuperar_favoritos();

            let posicao = favoritos.findIndex(function(item){
                return item.id === filme.id;
            });

            if(posicao === -1){
                favoritos.push(filme);

                favorito.classList.add('favoritado');
                favorito.setAttribute('ara-label', 'Remover dos favoritos');
            }else{
                favoritos.splice(posicao, 1);

                favorito.classList.remove('favoritado');
                favorito.setAttribute('aria-label', 'Adicionar aos favoritos');
            }

            localStorage.setItem(
                'filmes_favoritos',
                JSON.stringify(favoritos)
            );
        });

        area_imagem.appendChild(favorito);

        let titulo = document.createElement('h4');
        titulo.textContent = filme.title;

        card.append(area_imagem, titulo);
        lista_filmes.appendChild(card);
    }
}

buscar_lancamentos();