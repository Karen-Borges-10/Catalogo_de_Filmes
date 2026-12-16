
import { consultarAPI, URL_IMAGENS } from "./API.js";

const formulario_busca = document.querySelector('#buscar');
const campo_busca = document.querySelector('#buscar_filmes');
const resultados_busca = document.querySelector('#resultados_busca');

let numero_busca = 0;
let temporizador_busca;

formulario_busca.addEventListener('submit', function(evento) {
    evento.preventDefault();
    pesquisar();
});

campo_busca.addEventListener('input', function() {
    clearTimeout(temporizador_busca);

    if (!campo_busca.value.trim()) {
        numero_busca++;
        resultados_busca.classList.remove('aberto');
        resultados_busca.innerHTML = '';
        return;
    }

    temporizador_busca = setTimeout(pesquisar, 400);
});

async function pesquisar() {
    const pesquisa = campo_busca.value.trim();

    if (!pesquisa) {
        resultados_busca.classList.remove('aberto');
        resultados_busca.innerHTML = '';
        return;
    }

    const busca_atual = ++numero_busca;

    resultados_busca.classList.add('aberto');
    resultados_busca.innerHTML =
        '<p class="mensagem_busca">Buscando...</p>';

    try {
        const [dados_filmes, dados_atores] = await Promise.all([
            consultarAPI('/search/movie', {
                query: pesquisa,
                page: 1
            }),

            consultarAPI('/search/person', {
                query: pesquisa,
                page: 1
            })
        ]);

        if (busca_atual !== numero_busca) return;

        const atores = (dados_atores.results || []).slice(0, 10);
        const filmes = (dados_filmes.results || [])
            .filter(filme => filme.poster_path)
            .slice(0, 10);

        mostrar_resultados(atores, filmes);

    } catch (erro) {
        console.error('Erro na pesquisa:', erro);

        if (busca_atual === numero_busca) {
            resultados_busca.innerHTML =
                '<p class="mensagem_busca">Não foi possível realizar a pesquisa.</p>';
        }
    }
}

function mostrar_resultados(atores, filmes) {
    resultados_busca.innerHTML = '';

    if (atores.length === 0 && filmes.length === 0) {
        resultados_busca.innerHTML =
            '<p class="mensagem_busca">Nenhum resultado encontrado.</p>';
        return;
    }

    if (atores.length > 0) {
        const secao = document.createElement('section');
        secao.classList.add('secao_resultado_busca');

        const titulo = document.createElement('h3');
        titulo.textContent = 'Atores';

        const lista = document.createElement('div');
        lista.classList.add('grade_atores_busca');

        atores.forEach(function(ator) {
            const card = document.createElement('div');
            card.classList.add('card_ator_busca');

            card.addEventListener('click', function() {
                sessionStorage.removeItem('filme_selecionado');

                sessionStorage.setItem('ator_selecionado', JSON.stringify({
                    id: ator.id
                }));

                window.location.href = 'detalhes.html';
            });

            const imagem = document.createElement('img');

            if (ator.profile_path) {
                imagem.src = URL_IMAGENS + 'w185' + ator.profile_path;
            } else {
                imagem.src = 'foto_indisponivel.png';
            }

            imagem.alt = ator.name || 'Foto do ator';

            const nome = document.createElement('h4');
            nome.textContent = ator.name || 'Nome não disponível';

            card.appendChild(imagem);
            card.appendChild(nome);
            lista.appendChild(card);
        });

        secao.appendChild(titulo);
        secao.appendChild(lista);
        resultados_busca.appendChild(secao);
    }

    if (filmes.length > 0) {
        const secao = document.createElement('section');
        secao.classList.add('secao_resultado_busca');

        const titulo = document.createElement('h3');
        titulo.textContent = 'Filmes';

        const lista = document.createElement('div');
        lista.classList.add('grade_filmes_busca');

        filmes.forEach(function(filme) {
            const card = document.createElement('div');
            card.classList.add('card_resultado_busca');

            card.addEventListener('click', function() {
                sessionStorage.removeItem('ator_selecionado');

                sessionStorage.setItem('filme_selecionado', JSON.stringify({
                    id: filme.id
                }));

                window.location.href = 'detalhes.html';
        });

            const imagem = document.createElement('img');
            imagem.src = URL_IMAGENS + 'w185' + filme.poster_path;
            imagem.alt = filme.title || 'Pôster do filme';

            const nome = document.createElement('h4');
            nome.textContent = filme.title || 'Título não disponível';

            card.appendChild(imagem);
            card.appendChild(nome);
            lista.appendChild(card);
        });

        secao.appendChild(titulo);
        secao.appendChild(lista);
        resultados_busca.appendChild(secao);
    }
}
