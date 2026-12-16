
const lista_favorito = document.querySelector('#lista_favorito');

// Recupera os filmes favoritos
function recuperar_favoritos(){

    return JSON.parse(
        localStorage.getItem('filmes_favoritos')
    ) || [];
}

// Exibe uma mensagem quando não existem favoritos
function mostrar_favoritos_vazios(){

    lista_favorito.innerHTML = '';

    let mensagem = document.createElement('div');

    mensagem.classList.add('mensagem_favoritos');

    let titulo = document.createElement('h3');

    titulo.textContent = 'Sua lista de favoritos está vazia!';

    let texto = document.createElement('p');

    texto.textContent =
        'Quando você adicionar filmes aos favoritos, eles aparecerão aqui.';

    mensagem.append(titulo, texto);

    lista_favorito.appendChild(mensagem);
}

// Cria os cards dos filmes favoritos
function criar_lista_favoritos(favoritos){

    lista_favorito.innerHTML = '';

    favoritos.forEach(function(filme){

        let card = document.createElement('div');

        card.classList.add('card_favorito');

        let area_imagem = document.createElement('div');

        area_imagem.classList.add('imagem_favorito');

        // Exibe o pôster
        if(filme.poster_path){

            let imagem = document.createElement('img');

            imagem.src =
                'https://image.tmdb.org/t/p/w500' + filme.poster_path;

            imagem.alt = 'Pôster do filme ' + filme.title;

            imagem.loading = 'lazy';

            area_imagem.appendChild(imagem);
        }

        // Cria o botão de remover dos favoritos
        let favorito = document.createElement('button');

        favorito.type = 'button';

        favorito.classList.add('btn_favorito', 'favoritado');

        favorito.setAttribute(
            'aria-label',
            'Remover dos favoritos'
        );

        let coracao = document.createElement('i');

        coracao.classList.add('fi', 'fi-rr-heart');

        favorito.appendChild(coracao);

        favorito.addEventListener('click', function(event){
            event.stopPropagation();

            remover_favorito(filme.id);
        });

        area_imagem.appendChild(favorito);

        // Título do filme
        let titulo = document.createElement('h4');

        titulo.classList.add('titulo_favorito');

        titulo.textContent = filme.title;

        let avaliacao = document.createElement('p');
        avaliacao.classList.add('avaliacao_favorito');
        avaliacao.textContent =
            '★ ' + (filme.vote_average || 0).toFixed(1);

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

        lista_favorito.appendChild(card);
    });
}

// Remove um filme dos favoritos
function remover_favorito(id_filme){

    let favoritos = recuperar_favoritos();

    favoritos = favoritos.filter(function(filme){

        return filme.id !== id_filme;
    });

    localStorage.setItem(
        'filmes_favoritos',
        JSON.stringify(favoritos)
    );

    window.dispatchEvent(new Event('listasAtualizadas'));

    carregar_favoritos();
}

// Carrega os favoritos na página
function carregar_favoritos(){

    let favoritos = recuperar_favoritos();

    if(favoritos.length === 0){

        mostrar_favoritos_vazios();

        return;
    }

    criar_lista_favoritos(favoritos);
}

// Inicia a página
carregar_favoritos();