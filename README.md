# MídiaGamer BR

## Sobre o Projeto

O **MídiaGamer BR** é um projeto acadêmico de desenvolvimento de uma loja virtual de games, voltado à comercialização de jogos digitais e mídias físicas.

A aplicação apresenta um catálogo de jogos com informações como nome, preço, estoque, plataformas disponíveis, gênero e formato de comercialização. Também possui funcionalidades de pesquisa e carrinho de compras.

O projeto conta com um Front-end desenvolvido com tecnologias web e um Back-end responsável pela disponibilização de uma API REST para consulta dos jogos.

## Tecnologias Utilizadas

**Front-end**
- HTML5
- CSS3
- JavaScript

**Back-end**
- Node.js
- TypeScript
- Express

## Estrutura do Projeto

```text
Loja_virtual_games/
├── backend/
│   ├── controller/
│   ├── model/
│   ├── node_modules/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── index.ts
│   ├── package-lock.json
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── LICENSE
└── README.md
```

## API REST

O Back-end utiliza o Express para disponibilizar uma API REST, responsável por fornecer os dados dos jogos ao Front-end.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/catalog` | Retorna todos os jogos disponíveis no catálogo. |

Os dados são armazenados temporariamente em arrays no próprio código, sem utilização de banco de dados.

## Como Executar o Projeto

### 1. Pré-requisitos

- Node.js e npm instalados.
- Visual Studio Code.
- Extensão Live Server ou Live Preview no VS Code.

### 2. Clonar o Repositório

```bash
git clone https://github.com/caio180/Loja_virtual_games.git

cd Loja_virtual_games
```

### 3. Configurar o Back-end

Acesse a pasta do backend e instale as dependências:

```bash
cd backend
npm install
```

Crie um arquivo chamado `.env` dentro da pasta `backend`, utilizando o arquivo `.env.example` como referência.

O exemplo abaixo corresponde ao conteúdo do `.env.example`:

```env
PORT=x
URL_ORIGIN=x
```

Copie essas variáveis para o arquivo `.env` e substitua os valores de `x` pelas configurações correspondentes ao seu ambiente de execução.

Inicie o servidor:

```bash
npm run dev
```

A API estará disponível no endereço e na porta configurados.

### 4. Executar o Front-end

O Front-end pode ser executado de duas maneiras pelo Visual Studio Code:

**Opção 1: Live Server**

1. Instale a extensão **Live Server** no VS Code.
2. Abra a pasta `frontend` no editor.
3. Localize o arquivo `index.html`.
4. Clique com o botão direito no arquivo.
5. Selecione **Open with Live Server**.

O projeto será aberto automaticamente no navegador, utilizando um servidor local.

**Opção 2: Live Preview**

1. Instale a extensão **Live Preview** no VS Code.
2. Abra a pasta `frontend` no editor.
3. Localize o arquivo `index.html`.
4. Clique com o botão direito no arquivo.
5. Selecione **Show Preview**.

O projeto será exibido em uma janela de visualização dentro do próprio VS Code. Também é possível abrir a visualização no navegador.

**Importante:** independentemente da opção escolhida, mantenha o Back-end em execução para que o Front-end consiga realizar as requisições à API. Configure a variável `URL_ORIGIN` de acordo com a origem utilizada pelo servidor local do Front-end.

**Dúvidas na execução?**

Se tiver alguma dificuldade ou dúvida durante a instalação ou execução do projeto, entre em contato conosco pelo LinkedIn, disponível logo abaixo, para que possamos ajudar e esclarecer suas dúvidas.

## Desenvolvedores

**Caio Lima Viana**

<a href="https://www.linkedin.com/in/caio-lima-viana-004759397/" target="_blank">
  <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>
<a href="https://github.com/caio180" target="_blank">
  <img src="https://img.shields.io/badge/GitHub-000000?style=for-the-badge&logo=github&logoColor=white"/>
</a>

**Murilo Ferreira Stresser**

<a href="https://www.linkedin.com/in/murilo-ferreira-stresser-9328b5384/" target="_blank">
  <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>
<a href="https://github.com/Murilo5660" target="_blank">
  <img src="https://img.shields.io/badge/GitHub-000000?style=for-the-badge&logo=github&logoColor=white"/>
</a>