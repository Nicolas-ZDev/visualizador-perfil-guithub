# Visualizador de Perfil do GitHub

Aplicação web que permite pesquisar um usuário do GitHub e visualizar suas principais informações públicas e repositórios.

## Funcionalidades

- Busca de usuários pelo nome de usuário do GitHub.
- Busca acionada pelo botão ou pela tecla Enter.
- Exibição da foto, nome, biografia, seguidores e usuários seguidos.
- Listagem dos repositórios encontrados.
- Exibição de estrelas, forks, watchers e linguagem principal de cada repositório.
- Mensagem de carregamento e tratamento de usuários não encontrados.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- GitHub API
- Devicon

## Como usar

1. Abra o arquivo `index.html` em um navegador ou utilize uma extensão de servidor local.
2. Digite o nome de usuário do GitHub no campo de busca.
3. Clique em **Buscar** ou pressione Enter.

Os dados são obtidos diretamente pela API pública do GitHub.

## Estrutura do projeto

```text
visualizador-perfil-guithub/
├── index.html
├── README.md
└── src/
    ├── css/
    │   ├── reset.css
    │   ├── styles.css
    │   ├── animations.css
    │   └── responsive.css
    └── js/
        ├── index.js
        ├── dom.js
        └── api.js
```