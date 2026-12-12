<div align="center">

[![Typing SVG](https://readme-typing-svg.herokuapp.com?font=google+sans+code&weight=500&size=50&pause=1000&color=FFB163&background=FFFFFF00&vCenter=true&repeat=false&width=435&lines=BMDLTech)](https://git.io/typing-svg)

</div>

**Tema:** Sistema de gerenciamento de estoque de uma loja de produtos de tecnologia.

## Integrantes

| Nome                   | Matrícula   | Papel        |
| ---------------------- | ----------- | ------------ |
| Márcia Vitória Abrantes Pinheiro | 202612010007 | Design e interface e protótipo no Figma|
| Bernardo Brasileiro Diniz | 202612010023 | Armazenamento e componentes |
| Denilson Santos Alves | 202612010031 | Desing e interface e eventos |
| Laerte Parnaíba Soares | 202522010010 | Componentes e armazenamento |

**Disciplina:** Linguagens de Script para a Web\
**Curso:** Análise e Desenvolvimento de Sistemas (ADS) - 2º período\
**Professor:** JOHN LENNON

## Protótipo no Figma

[Clique aqui para visualizar o protótipo](https://www.figma.com/design/j9USJ1se8SmO8j0llh910f/Projeto-de-LSW?t=svkaDt1fooSdGtIs-1)

## Sobre o projeto

Este projeto consiste na terceira avaliação da disciplina de Linguagens de Script para a Web e tem como objetivo o desenvolvimento de uma aplicação web utilizando HTML, CSS e JavaScript, com base em um protótipo elaborado no Figma. A proposta é colocar em prática os conceitos estudados ao longo da disciplina, explorando a manipulação do DOM, o tratamento de eventos e o armazenamento de dados.

## Funcionalidades

- Cadastro de novos itens por meio de formulário, com validação dos campos.
- Exibição dinâmica dos itens em cards.
- Busca por título, sem diferenciar letras maiúsculas e minúsculas.
- Filtro de itens por categoria.
- Contador da quantidade de itens encontrados.
- Marcação e remoção de itens.
- Armazenamento dos dados utilizando localStorage.
- Persistência do tema selecionado.
- Armazenamento da busca e do filtro durante a sessão com sessionStorage.
- Registro da última visita por meio de cookies.
- Mensagens de aviso, erro e confirmação para o usuário.

## Organização dos arquivos

```
projeto/
├── css/
│   └── style.css
├── js/
│   ├── api.js
│   ├── app.js
│   ├── armazenamento.js
│   ├── componentes.js
│   ├── dados.js
│   ├── elementos.js
│   ├── preferencias.js
│   ├── servidor.js
│   └── tempo.js
├── icone.png
├── index.html
└── README.md
```

### Responsabilidade dos arquivos JavaScript

| Arquivo            | Descrição                                                                            |
| ------------------ | ------------------------------------------------------------------------------------ |
| `elementos.js`     | Seleção e organização dos elementos HTML utilizados no sistema.                      |
| `dados.js`         | Definição dos dados iniciais e da variável de armazenamento dos itens.               |
| `armazenamento.js` | Salvamento e recuperação dos dados utilizando localStorage e JSON.                   |
| `componentes.js`   | Criação das mensagens, botões e cards, além do gerenciamento das ações da lista.     |
| `preferencias.js`  | Gerenciamento do tema, das preferências da sessão e dos cookies.                     |
| `app.js`           | Integração das funcionalidades, cadastro, busca, filtros e inicialização do sistema. |

### Como executar

O projeto pode ser acessado de duas maneiras:

1. GitHub Pages

    Acesse a aplicação diretamente pelo navegador, sem precisar baixar os arquivos:

    [Clique aqui para acessar o site](https://bernardobrasileiro.github.io/lsw-projeto3-bdmltech/)   
--
2. Live Server

* Para executar o projeto localmente, siga os passos:
* Baixe ou clone o repositório.
* Abra a pasta do projeto no Visual Studio Code.
* Instale a extensão Live Server, caso ainda não esteja instalada.
* Abra o arquivo index.html e clique em Open with Live Server.
* A aplicação será aberta automaticamente no navegador.

### Aplicações extras

Além das funcionalidades obrigatórias, foram implementados recursos extras para explorar conceitos de programação assíncrona, consumo de APIs e utilização do Node.js.

E1 — Temporizadores: Desaparecimento automático das mensagens após 3 segundos e relógio atualizado a cada segundo, utilizando setTimeout e setInterval.

E2 — Animação: Contador de itens com animação progressiva utilizando requestAnimationFrame.

E3 — API pública: Consulta e exibição da cotação do dólar (USD-BRL) utilizando fetch e async/await, com tratamento de erros.

E4 — Servidor Node.js: Criação de servidor com o módulo http para disponibilizar e fornecer os dados da aplicação.

---