import { consultarAPI, URL_IMAGENS } from "./API.js";

const conteudo = document.querySelector('#conteudo');

const filme_salvo = sessionStorage.getItem('filme_selecionado');

if (!filme_salvo) {
    conteudo.innerHTML = `
        <p class="mensagem_erro">
            Nenhum filme foi selecionado.
        </p>
    `;
} else {
    try {
        const filme = JSON.parse(filme_salvo);
        carregar_detalhes(filme.id);
    } catch (erro) {
        console.error('Erro ao recuperar filme:', erro);

        conteudo.textContent = 'Não foi possível identificar o filme.';
    }
}

async function carregar_detalhes(id) {
    conteudo.innerHTML = `
        <p class="mensagem_carregando">
            Carregando informações do filme...
        </p>
    `;

    try {
        const [dados_filme, dados_elenco] = await Promise.all([
            consultarAPI(`/movie/${id}`),
            consultarAPI(`/movie/${id}/credits`)
        ]);

        mostrar_detalhes(dados_filme, dados_elenco);

    } catch (erro) {
        console.error('Erro ao carregar detalhes:', erro);

        conteudo.innerHTML = `
            <p class="mensagem_erro">
                Não foi possível carregar os detalhes deste filme.
            </p>
        `;
    }
}

function escaparHTML(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, caractere => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[caractere]);
}

function recuperar_lista(nome_lista) {
    try {
        const dados = JSON.parse(
            localStorage.getItem(nome_lista)
        );

        return Array.isArray(dados) ? dados : [];

    } catch (erro) {
        console.error(`Erro ao recuperar ${nome_lista}:`, erro);
        return [];
    }
}

function atualizar_botoes(filme) {
    const favoritos = recuperar_lista('filmes_favoritos');
    const para_assistir = recuperar_lista('filmes_para_assistir');
    const assistidos = recuperar_lista('filmes_assistidos');

    const botao_favorito = document.querySelector('#btn_favorito_detalhe');
    const botao_assistir = document.querySelector('#btn_assistir_detalhe');
    const botao_assistido = document.querySelector('#btn_assistido_detalhe');

    const esta_favoritado = favoritos.some(item => item.id === filme.id);
    const esta_para_assistir = para_assistir.some(item => item.id === filme.id);
    const ja_assistiu = assistidos.some(item => item.id === filme.id);

    botao_favorito.classList.toggle('ativo', esta_favoritado);
    botao_assistir.classList.toggle('ativo', esta_para_assistir);
    botao_assistido.classList.toggle('ativo', ja_assistiu);

    botao_favorito.innerHTML = esta_favoritado
        ? '<i class="fa-solid fa-heart"></i> Remover dos favoritos'
        : '<i class="fa-regular fa-heart"></i> Adicionar aos favoritos';

    botao_assistir.innerHTML = esta_para_assistir
        ? '<i class="fa-solid fa-bookmark"></i> Remover da lista'
        : '<i class="fa-regular fa-bookmark"></i> Quero assistir';

    botao_assistido.innerHTML = ja_assistiu
        ? '<i class="fa-solid fa-circle-check"></i> Remover dos assistidos'
        : '<i class="fa-regular fa-circle-check"></i> Já assisti';
}

function alternar_lista(nome_lista, filme) {
    let lista = recuperar_lista(nome_lista);

    const posicao = lista.findIndex(function(item) {
        return item.id === filme.id;
    });

    if (posicao === -1) {
        lista.push(filme);
    } else {
        lista.splice(posicao, 1);
    }

    localStorage.setItem(
        nome_lista,
        JSON.stringify(lista)
    );

    atualizar_botoes(filme);

    window.dispatchEvent(new Event('listasAtualizadas'));
}

function abrir_detalhes_ator(id) {
    sessionStorage.setItem('ator_selecionado', JSON.stringify({
        id: id
    }));

    window.location.href = 'ator.html';
}

function mostrar_detalhes(filme, elenco) {
    const titulo = escaparHTML(filme.title || 'Título indisponível');

    const poster = filme.poster_path
        ? URL_IMAGENS + 'w500' + filme.poster_path
        : 'foto_indisponivel.png';

    const fundo = filme.backdrop_path
        ? URL_IMAGENS + 'original' + filme.backdrop_path
        : '';

    const ano = filme.release_date
        ? filme.release_date.substring(0, 4)
        : 'Não informado';

    const duracao = filme.runtime
        ? `${filme.runtime} minutos`
        : 'Não informada';

    const avaliacao = filme.vote_average
        ? Number(filme.vote_average).toFixed(1)
        : 'Sem avaliação';

    const generos = filme.genres?.length
        ? filme.genres.map(genero =>
            `<span class="genero">${escaparHTML(genero.name)}</span>`
          ).join('')
        : '<span>Não informado</span>';

    const diretor = elenco.crew?.find(
        pessoa => pessoa.job === 'Director'
    );

    const nome_diretor = diretor
        ? escaparHTML(diretor.name)
        : 'Não informado';

    const atores = (elenco.cast || []).slice(0, 10);

    const lista_atores = atores.length
        ? atores.map(ator => {
            const foto = ator.profile_path
                ? URL_IMAGENS + 'w185' + ator.profile_path
                : 'foto_indisponivel.png';

            return `
                <article class="card_elenco"
                    data-ator-id="${ator.id}"
                    role="button"
                    tabindex="0">

                    <img
                        src="${foto}"
                        alt="${escaparHTML(ator.name)}"
                        onerror="this.src='foto_indisponivel.png'"
                    >

                    <h4>${escaparHTML(ator.name)}</h4>

                    <p>${escaparHTML(ator.character || 'Personagem não informado')}</p>
                </article>
            `;
        }).join('')
        : '<p>Elenco não disponível.</p>';

    conteudo.innerHTML = `
        <section class="apresentacao_filme"
            style="${fundo ? `background-image: linear-gradient(90deg, rgba(12, 8, 22, .98), rgba(12, 8, 22, .78), rgba(12, 8, 22, .5)), url('${fundo}')` : ''}">

            <div class="poster_filme">
                <img src="${poster}" alt="Pôster de ${titulo}">
            </div>

            <div class="informacoes_filme">
                <span class="identificacao">DETALHES DO FILME</span>

                <h2>${titulo}</h2>

                <div class="resumo_filme">
                    <span>${ano}</span>
                    <span>${duracao}</span>
                    <span class="nota_filme">
                        <i class="fa-solid fa-star"></i>
                        ${avaliacao}
                    </span>
                </div>

                <div class="generos_filme">
                    ${generos}
                </div>

                <h3>Sinopse</h3>

                <p class="sinopse">
                    ${escaparHTML(filme.overview || 'Sinopse não disponível.')}
                </p>

                <div class="diretor_filme">
                    <strong>Direção:</strong> ${nome_diretor}
                </div>
            </div>
        </section>

        <section class="acoes_filme">
            <h2>Minha coleção</h2>

            <p>Organize seus filmes do seu jeito.</p>

            <div class="botoes_acoes_filme">

                <button type="button" id="btn_favorito_detalhe">
                    <i class="fa-regular fa-heart"></i>
                    Adicionar aos favoritos
                </button>

                <button type="button" id="btn_assistir_detalhe">
                    <i class="fa-regular fa-bookmark"></i>
                    Quero assistir
                </button>

                <button type="button" id="btn_assistido_detalhe">
                    <i class="fa-regular fa-circle-check"></i>
                    Já assisti
                </button>

            </div>
        </section>

        <section class="secao_elenco">
            <h2>Elenco principal</h2>

            <div class="grade_elenco">
                ${lista_atores}
            </div>
        </section>

        <section class="informacoes_adicionais">
            <h2>Mais informações</h2>

            <div class="grade_informacoes">
                <div>
                    <span>Data de lançamento</span>
                    <strong>${filme.release_date ? escaparHTML(filme.release_date) : 'Não informada'}</strong>
                </div>

                <div>
                    <span>Idioma original</span>
                    <strong>${escaparHTML(filme.original_language || 'Não informado').toUpperCase()}</strong>
                </div>

                <div>
                    <span>Orçamento</span>
                    <strong>${filme.budget ? Number(filme.budget).toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) : 'Não informado'}</strong>
                </div>

                <div>
                    <span>Receita</span>
                    <strong>${filme.revenue ? Number(filme.revenue).toLocaleString('pt-BR', { style: 'currency', currency: 'USD' }) : 'Não informada'}</strong>
                </div>
            </div>
        </section>
    `;

    document.querySelectorAll('.card_elenco').forEach(card => {
        card.addEventListener('click', function() {
            const id_ator = this.dataset.atorId;

            abrir_detalhes_ator(id_ator);
        });

        card.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();

                const id_ator = this.dataset.atorId;

                abrir_detalhes_ator(id_ator);
            }
        });
    });

    document.querySelector('#btn_favorito_detalhe')
        .addEventListener('click', function() {
            alternar_lista('filmes_favoritos', filme);
        });

    document.querySelector('#btn_assistir_detalhe')
        .addEventListener('click', function() {
            alternar_lista('filmes_para_assistir', filme);
        });

    document.querySelector('#btn_assistido_detalhe')
        .addEventListener('click', function() {
            alternar_lista('filmes_assistidos', filme);
        });

    atualizar_botoes(filme);
}
