
const API_KEY = 'ca9a59d6aa2f07211db62eb93c91b254';

const URL_BASE = 'https://api.themoviedb.org/3';

export const URL_IMAGENS = 'https://image.tmdb.org/t/p/';


export function consultarAPI(endereco, parametros = {}) {

    const consulta = new URLSearchParams({
        ...parametros,
        api_key: API_KEY,
        language: 'pt-BR'
    });

    return fetch(`${URL_BASE}${endereco}?${consulta}`)
        .then(function(resposta){

            if(!resposta.ok){
                throw new Error(`Erro HTTP: ${resposta.status}`);
            }

            return resposta.json();

        });

}
