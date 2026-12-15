import { consultarAPI } from "./API.js";

const lista_generos = document.querySelector('#lista_generos');
const quantidade_selecionada = document.querySelector('#quantidade_selecionada');
const salvar_generos = document.querySelector('#salvar_generos');

let generos_selecionados = JSON.parse(
    localStorage.getItem('generos_favoritos')
) || [];

function carregar_generos(){
    consultarAPI('/genre/movie/list').then(function(resposta){
        lista_generos.innerHTML = '';
        resposta.genres.forEach(function(genero){
            const botao = document.createElement('button');
            botao.classList.add('opcao_genero');
            botao.textContent = genero.name;

            const ja_selecionado = generos_selecionados.some(
                function(item){
                    return item.id === genero.id;
                }
            );

            if(ja_selecionado){
                botao.classList.add('selecionado');
            }

            botao.addEventListener('click', function(){
                const indice = generos_selecionados.findIndex(
                    function(item){
                        return item.id === genero.id;
                    }
                );

                if(indice === -1){
                    generos_selecionados.push({
                        id: genero.id,
                        nome: genero.name
                    });

                    botao.classList.add('selecionado');
                }else{
                    generos_selecionados.splice(indice, 1);

                    botao.classList.remove('selecionado');
                }

                atualizar_quantidade();
            });

            lista_generos.appendChild(botao);
        });

        atualizar_quantidade();
    }).catch(function(erro){
        console.error('Erro ao carregar os gêneros:', erro);

        lista_generos.textContent = 'Não foi possível carregar os gêneros. Tente novamente.';
    });
}

function atualizar_quantidade(){
    const quantidade = generos_selecionados.length;

    if (quantidade === 1) {
        quantidade_selecionada.textContent = '1 gênero selecionado';
    } else {
        quantidade_selecionada.textContent = `${quantidade} gêneros selecionados`;
    }
}

salvar_generos.addEventListener('click', function(){
    if(generos_selecionados.length === 0){
        alert('Selecione pelo menos um gênero antes de salvar.');

        return;
    }

    localStorage.setItem(
        'generos_favoritos',
        JSON.stringify(generos_selecionados)
    );

    alert('Seus gêneros favoritos foram salvos!');

    window.location.href = 'index.html';
});

carregar_generos();