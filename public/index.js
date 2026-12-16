import { consultarAPI, URL_IMAGENS } from "./API.js";

const slides = document.querySelector('#slides');
const anterior = document.querySelector('#anterior');
const proximo = document.querySelector('#proximo');
const indicadores = document.querySelector('#indicadores');

let filmes = [];
let indice_atual = 0;

function abrir_detalhes(filme){
    sessionStorage.removeItem('ator_selecionado');

    sessionStorage.setItem('filme_selecionado', JSON.stringify({
        id: filme.id
    }));

    window.location.href = 'detalhes.html';
}

function abrir_detalhes_ator(ator){
    sessionStorage.removeItem('filme_selecionado');

    sessionStorage.setItem('ator_selecionado', JSON.stringify({
        id: ator.id
    }));

    window.location.href = 'detalhes.html';
}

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
        if(filme.backdrop_path){
            imagem.src = URL_IMAGENS + 'original' + filme.backdrop_path;
        }

        imagem.alt = filme.title;

        let conteudo = document.createElement('div');
        conteudo.classList.add('conteudo_slide');

        let titulo = document.createElement('h2');
        titulo.textContent = filme.title;

        let sinopse = document.createElement('p');
        sinopse.textContent = filme.overview || 'Sinopse indisponível.';

        conteudo.append(titulo, sinopse);
        banner.append(imagem, conteudo);

        banner.addEventListener('click', function(){
            abrir_detalhes(filme);
            abrir_detalhes_ator(ator);

        });

        slides.appendChild(banner);
    }
}

function criar_indicadores(){
    indicadores.innerHTML = '';

    for(let i = 0; i < filmes.length; i++){
        let indicador = document.createElement('button');
        indicador.type = 'button';
        indicador.classList.add('indicador');
        indicador.setAttribute(
            'aria-label',
            `Ir para o filme ${i + 1}`
        );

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
        let lancamentos = dados.results.slice(0, 7);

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

function atualizar_coracoes(favoritos){
    let botoes = document.querySelectorAll('.btn_favorito');

    for(let i = 0; i < botoes.length; i++){
        let id_filme = Number(botoes[i].getAttribute('data-filme-id'));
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

        window.dispatchEvent(new Event('listasAtualizadas'));
    });
    return favorito;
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
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        let favorito = criar_botao_favorito(filme, favoritos);
        area_imagem.appendChild(favorito);

        let titulo = document.createElement('h4');
        titulo.textContent = filme.title;

        card.append(area_imagem, titulo);

       card.addEventListener('click', function(){
            abrir_detalhes(filme);
            abrir_detalhes_ator(ator);
        }); 

        lista_filmes.appendChild(card);
    }
}

buscar_lancamentos();



const filme_genero = document.querySelector('#filme_genero');

let filmes_recomendados_genero = [];

function mostrar_recomendacao_vazia(){

    filme_genero.innerHTML = '';

    let mensagem = document.createElement('div');
    mensagem.classList.add('mensagem_recomendacao');

    let titulo = document.createElement('h4');
    titulo.textContent = 'Vamos descobrir seu estilo!';

    let texto = document.createElement('p');
    texto.textContent = 'Você ainda não escolheu seus gêneros favoritos. Escolha seus gêneros para receber recomendações personalizadas.';

    let link = document.createElement('a');
    link.href = 'recomendacoes_genero.html';
    link.textContent = 'Escolher meus gêneros';

    mensagem.append(titulo, texto, link);
    filme_genero.appendChild(mensagem);
}

function criar_cards_recomendacao(filmes){

    filme_genero.innerHTML = '';

    let recomendacoes = filmes.slice(0, 3);

    let favoritos = recuperar_favoritos();

    recomendacoes.forEach(function(filme){

        let card = document.createElement('div');
        card.classList.add('card_recomendacao_genero');

        let area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_recomendacao_genero');

        if(filme.poster_path){

            let imagem = document.createElement('img');

            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        let favorito = criar_botao_favorito(filme, favoritos);
        
        area_imagem.appendChild(favorito);

        let titulo = document.createElement('h4');
        titulo.classList.add('titulo_recomendacao_genero');
        titulo.textContent = filme.title;

        card.append(area_imagem, titulo);

        card.addEventListener('click', function(){
            abrir_detalhes(filme);
            abrir_detalhes_ator(ator);
        });

        filme_genero.appendChild(card);
    });
}

function carregar_recomendacoes_genero(){

    let generos = JSON.parse(
        localStorage.getItem('generos_favoritos')
    ) || [];

    if(generos.length === 0){

        mostrar_recomendacao_vazia();

        return;
    }

    let ids_generos = generos.map(function(genero){
        return genero.id;
    });

    consultarAPI('/discover/movie', {
        with_genres: ids_generos.join('|'),
        sort_by: 'popularity.desc',
        page: 1
    })
    .then(function(dados){

        filmes_recomendados_genero = dados.results;

        if(filmes_recomendados_genero.length === 0){

            filme_genero.textContent =
                'Não encontramos filmes para os gêneros selecionados.';

            return;
        }

        criar_cards_recomendacao(filmes_recomendados_genero);

    })
    .catch(function(erro){

        console.error('Erro ao buscar recomendações por gênero:', erro);

        filme_genero.textContent =
            'Não foi possível carregar suas recomendações.';
    });
}

carregar_recomendacoes_genero();

const lista_assistidos = document.querySelector('#filmes_assistidos');
const anterior2 = document.querySelector('#anterior2');
const proximo2 = document.querySelector('#proximo2');

function buscar_filmes_assistidos(){

    let assistidos = JSON.parse(
        localStorage.getItem('filmes_assistidos')
    ) || [];

    if(assistidos.length === 0){
        mostrar_mensagem_vazia();
    }else{
        criar_lista_assistidos(assistidos);
    }
}


function mostrar_mensagem_vazia(){
    lista_assistidos.innerHTML = '';

    let mensagem = document.createElement('div');
    mensagem.classList.add('mensagem_vazia');

    let titulo = document.createElement('h4');
    titulo.textContent = 'Sua coleção ainda está vazia!';

    let texto = document.createElement('p');
    texto.textContent = 'Ainda não há filmes por aqui. Quando você marcar um filme como assistido, ele aparecerá aqui para você acompanhar sua coleção.';

    mensagem.append(titulo, texto);
    lista_assistidos.appendChild(mensagem);
}

function criar_lista_assistidos(assistidos){
    lista_assistidos.innerHTML = '';

    let favoritos = recuperar_favoritos();

    for(let i = 0; i < assistidos.length; i++){
        let filme = assistidos[i];

        let card = document.createElement('div');
        card.classList.add('card_popular');

        let area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_popular');

        if(filme.poster_path){
            let imagem = document.createElement('img');
            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        let favorito = criar_botao_favorito(filme, favoritos);
        
        area_imagem.appendChild(favorito);

        let titulo = document.createElement('h4');
        titulo.textContent = filme.title;

        card.append(area_imagem, titulo);

        card.addEventListener('click', function(){
            abrir_detalhes(filme);
            abrir_detalhes_ator(ator);
        });

        lista_assistidos.appendChild(card);
    }
}

proximo2.addEventListener('click', function(){
    lista_assistidos.scrollBy({
        left: lista_assistidos.clientWidth * 0.8,
        behavior: 'smooth'
    });
});

anterior2.addEventListener('click', function(){
    lista_assistidos.scrollBy({
        left: -lista_assistidos.clientWidth * 0.8,
        behavior: 'smooth'
    });
});

buscar_filmes_assistidos();

const lista_populares = document.querySelector('#filmes_populares');
const anterior3 = document.querySelector('#anterior3');
const proximo3 = document.querySelector('#proximo3');

function buscar_filmes_populares(){
    consultarAPI('/movie/popular').then(function(dados){
        criar_lista_populares(dados.results);
    }).catch(function(erro){
        console.error('Erro ao buscar filmes populares:', erro);

        lista_populares.textContent = 'Não foi possível carregar os filmes populares.';
    });
}

function criar_lista_populares(populares){
    lista_populares.innerHTML = '';

    let favoritos = recuperar_favoritos();

    for(let i = 0; i < populares.length; i++){
        let filme = populares[i];

        let card = document.createElement('div');
        card.classList.add('card_popular');

        let area_imagem = document.createElement('div');
        area_imagem.classList.add('imagem_popular');

        if(filme.poster_path){
            let imagem = document.createElement('img');
            imagem.src = URL_IMAGENS + 'w500' + filme.poster_path;
            imagem.alt = 'Pôster do filme ' + filme.title;
            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        let favorito = criar_botao_favorito(filme, favoritos);
        area_imagem.appendChild(favorito);

        let titulo = document.createElement('h4');
        titulo.textContent = filme.title;

        card.append(area_imagem, titulo);

        card.addEventListener('click', function(){
            abrir_detalhes(filme);
            abrir_detalhes_ator(ator);
        });


        lista_populares.appendChild(card);
    }
}

proximo3.addEventListener('click', function(){
    lista_populares.scrollBy({
        left: lista_populares.clientWidth * 0.8,
        behavior: 'smooth'
    });
});

anterior3.addEventListener('click', function(){
    lista_populares.scrollBy({
        left: -lista_populares.clientWidth * 0.8,
        behavior: 'smooth'
    });
});

buscar_filmes_populares();

async function carregar_perfil() {

    const nome_perfil = document.querySelector('#nome_perfil');
    const tempo_perfil = document.querySelector('#tempo_perfil');

    try {

        const resposta = await fetch('perfil.php');

        const resultado = await resposta.json();

        if (resposta.status === 401) {
            window.location.href = 'cadastro.html';
            return;
        }

        if (!resposta.ok || !resultado.sucesso) {
            nome_perfil.textContent = 'Visitante';
            tempo_perfil.textContent = '';
            return;
        }

        nome_perfil.textContent = resultado.nome;

        tempo_perfil.textContent =
            resultado.ano_criacao !== 'Não informado'
                ? 'Membro desde ' + resultado.ano_criacao
                : 'Data de criação não informada';

    } catch (erro) {

        console.error('Erro ao carregar perfil:', erro);

        nome_perfil.textContent = 'Visitante';
        tempo_perfil.textContent = '';

    }
}

carregar_perfil();
