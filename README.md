# Catálogo Harry Potter — React

## Descrição

Aplicação frontend em React que consome a **PotterAPI** e exibe um catálogo dos livros de Harry Potter. O usuário clica em **Buscar Livros**, vê a lista (somente título e ano) e, ao selecionar um livro, abre um card com capa, sinopse e número de páginas. Projeto de revisão da disciplina **Coding**, cobrindo componentes, estado, eventos, listas, consumo de API, renderização condicional, testes, documentação e versionamento.

## Funcionalidades

- Botão **Buscar Livros** (a lista só é carregada após o clique).
- Requisição `GET` à API, conversão para JSON e armazenamento no estado do React.
- Listagem com **somente título e ano de publicação**.
- Card de detalhes ao clicar em um livro: título, ano, capa, descrição e número de páginas.
- Botão **Fechar detalhes** (volta à lista sem nova busca).
- Indicador de carregamento ("Buscando livros...").
- Tratamento de erro com mensagem clara e botão **Tentar novamente**.
- Layout responsivo (computador e celular) e navegação por teclado.

## Tecnologias utilizadas

- React 18 (componentes funcionais, `useState`, `useEffect`, `useRef`)
- JavaScript (ES Modules) e `fetch`
- Vite
- Vitest (testes da função que extrai o ano)
- CSS puro
- Git e GitHub

## API

- Repositório: <https://github.com/fedeperin/potterapi>
- Endpoint consumido: `https://potterapi-fedeperin.vercel.app/pt/books`

Campos utilizados: `title`, `releaseDate`, `description`, `pages`, `cover` e `index`. O ano é extraído de `releaseDate` por `src/utils/getYear.js`, que aceita formatos como `Jun 26, 1997`, `26 de junho de 1997` e `1997-06-26`.

## Pré-requisitos

- **Node.js 18 ou superior** e npm
- Git
- Conexão com a internet (para acessar a API)

## Como instalar

```bash
git clone URL_DO_REPOSITORIO
cd coding-potter-books
npm install
```

## Como executar

```bash
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

```bash
npm test         # testes automatizados
npm run build    # versão de produção em /dist
```

## Estrutura do projeto

```
src/
├── App.jsx                   # Estados: books, loading, error, selectedBook
├── main.jsx
├── styles.css
├── api/
│   └── potterApi.js          # fetchBooks(): GET + tratamento de resposta
├── components/
│   ├── BookList.jsx          # Renderização da lista (título + ano)
│   ├── BookDetails.jsx       # Card com capa e detalhes
│   ├── Loading.jsx           # Feedback de carregamento
│   └── ErrorMessage.jsx      # Erro + tentar novamente
└── utils/
    ├── getYear.js            # Extrai o ano de releaseDate
    └── getYear.test.js
```

## Equipe

> Preencher com os nomes reais da equipe (mínimo: 1 Scrum Master, 2 Desenvolvedores e 2 Testadores) e com as contribuições de cada um.

| Integrante | Papel | Contribuições |
|------------|-------|---------------|
| Daniel Rodrigues Borba Fraga (matrícula 01938613) | Desenvolvedor | _preencher_ |
| _Nome_ | Scrum Master | _preencher (repositório, Issues, acompanhamento)_ |
| _Nome_ | Desenvolvedor | _preencher_ |
| _Nome_ | Testador | _preencher_ |
| _Nome_ | Testador | _preencher_ |

As tarefas estão registradas como **Issues** do GitHub, cada uma com responsável.

## Processo de desenvolvimento com Git

- **`main`**: versão estável e pronta para entrega.
- Uma branch por tarefa (`feature/buscar-livros`, `feature/lista-livros`, `feature/card-detalhes`, `feature/loading-erro`, `fix/...`, `docs/...`).
- Commits pequenos e descritivos (ex.: `Cria componente de listagem de livros`).
- Integração por **Pull Request** revisado por outro integrante, vinculado à Issue correspondente.
- Os testadores executam o plano de testes antes do merge final; defeitos viram Issues.
- Ao final, a `main` é validada com `npm install && npm run dev`.

## Testes realizados

Preencher **Resultado** com ✅ Passou / ❌ Falhou:

| Teste | Cenário | Resultado esperado | Resultado | Observações |
|-------|---------|--------------------|-----------|-------------|
| T01 | Abrir a aplicação | Botão "Buscar Livros" é exibido | _preencher_ | |
| T02 | Clicar em "Buscar Livros" | A API é consultada e a lista é exibida | _preencher_ | |
| T03 | Verificar item da listagem | Cada item exibe título e ano, sem capa ou sinopse | _preencher_ | |
| T04 | Selecionar um livro | Card de detalhes aparece | _preencher_ | |
| T05 | Verificar detalhes | Título, ano, descrição e capa (e páginas) | _preencher_ | |
| T06 | Fechar card | Detalhes ocultados e lista permanece | _preencher_ | |
| T07 | Durante a consulta | "Buscando livros..." é exibido | _preencher_ | Dica: DevTools → Network → Slow 3G |
| T08 | Falha de API | Mensagem de erro e "Tentar novamente" | _preencher_ | Dica: DevTools → Network → Offline |
| T09 | Clicar novamente no botão | Nova busca sem quebrar a interface | _preencher_ | |
| T10 | Tela estreita | Conteúdo legível e utilizável no celular | _preencher_ | Dica: DevTools → modo dispositivo (≈375 px) |

Testes automatizados (`npm test`): 4 testes para `getYear`.

### Defeitos encontrados

| ID | Descrição | Passos para reproduzir | Esperado | Obtido | Status da correção |
|----|-----------|------------------------|----------|--------|--------------------|
| _—_ | _Nenhum registrado até o momento_ | | | | |

## Capturas de tela

> Adicionar em `docs/` e referenciar:
>
> `![Listagem](docs/listagem.png)`
> `![Card de detalhes](docs/card.png)`
