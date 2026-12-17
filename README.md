
# Catálogo de Filmes

O **Catálogo de Filmes** é uma aplicação web desenvolvida para facilitar a pesquisa, visualização e organização de filmes. Com ela, o usuário pode explorar títulos disponíveis, pesquisar filmes e atores, consultar informações detalhadas e organizar seus interesses cinematográficos em listas pessoais.

A aplicação permite favoritar filmes, adicionar títulos à lista de filmes para assistir, registrar filmes já assistidos e receber recomendações com base nos gêneros favoritos. Os dados dos filmes e atores são obtidos por meio da API TMDB, enquanto as informações das contas são gerenciadas por meio de PHP e arquivos JSON.

## Funcionalidades

- **Cadastro de usuário:** permite criar uma conta para acessar a aplicação.
- **Login:** possibilita entrar na aplicação utilizando nome de usuário e senha.
- **Logout:** permite encerrar a sessão da conta.
- **Consulta de perfil:** apresenta os dados e informações da conta cadastrada.
- **Pesquisa de filmes:** permite buscar filmes pelo campo de pesquisa.
- **Pesquisa de atores:** possibilita pesquisar atores e consultar os resultados encontrados.
- **Visualização do catálogo:** apresenta filmes disponíveis para exploração.
- **Consulta de lançamentos:** exibe filmes lançados recentemente.
- **Detalhes de filmes e atores:** apresenta informações sobre os títulos e seus respectivos atores.
- **Filmes favoritos:** permite adicionar e remover filmes da lista de favoritos.
- **Lista para assistir:** possibilita guardar filmes que o usuário deseja assistir futuramente.
- **Lista de assistidos:** permite registrar os filmes que já foram assistidos.
- **Remoção de filmes das listas:** possibilita excluir títulos das listas pessoais.
- **Gêneros favoritos:** permite selecionar e salvar os gêneros cinematográficos de preferência.
- **Recomendações:** apresenta sugestões de filmes com base nos gêneros favoritos selecionados.
- **Navegação por carrosséis:** permite avançar e retornar entre os filmes apresentados na página inicial.

## API utilizada

O projeto utiliza a API do **The Movie Database (TMDB)** para consultar informações cinematográficas.

Por meio dela, a aplicação obtém dados como títulos, sinopses, datas de lançamento, imagens, informações sobre atores e outros detalhes das produções.

**Documentação:** https://developer.themoviedb.org/docs

## Organização dos arquivos

O projeto está organizado em pastas que separam as páginas, os estilos, os scripts e os arquivos responsáveis pelo processamento dos dados.

```text
Catalogo-de-Filmes/
│
├── config/
│
├── funcoes/
│
├── public/
│   ├── assets/
│   │
│   ├── arquivos HTML
│   ├── arquivos JavaScript
│   └── arquivos PHP
│
└── storage/
```

- **config/:** contém os arquivos de configuração utilizados pela aplicação.
- **funcoes/:** reúne os arquivos PHP responsáveis pelas funções de gerenciamento de arquivos e autenticação dos usuários.
- **public/:** contém os arquivos principais da aplicação, incluindo páginas HTML, scripts JavaScript e arquivos PHP.
  - **assets/:** armazena os arquivos CSS responsáveis pela estilização das páginas.
- **storage/:** armazena os dados dos usuários em arquivos JSON.

## Melhorias Futuras

O projeto poderá receber novas funcionalidades e aprimoramentos em versões futuras, com o objetivo de ampliar suas possibilidades de uso e interação entre os usuários.

- **Tornar o site público:** disponibilizar a plataforma na internet, permitindo o acesso de diferentes usuários.
- **Aprimoramento das contas individuais:** aprimorar o gerenciamento das contas, garantindo que cada usuário tenha seus próprios dados e listas de filmes, sem misturar suas informações com as de outras contas.
- **Comentários públicos:** implementar um espaço para que os usuários possam comentar e visualizar os comentários publicados por outras pessoas.
- **Cadastro manual de filmes:** permitir adicionar filmes que não estejam disponíveis no catálogo da API.
- **Busca por gênero e ano de lançamento:** ampliar as opções de pesquisa para facilitar a localização dos filmes.
- **Avaliação de filmes:** permitir que os usuários atribuam notas e registrem suas opiniões sobre os filmes.
