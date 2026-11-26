"# sesi_pbe1_node_mariadb_residuos_2026" 

# Resíduos

## Sobre o projeto

O **Gestão de Resíduos** é um sistema desenvolvido para auxiliar no gerenciamento e acompanhamento de resíduos, permitindo o cadastro de usuários, autenticação e controle dos resíduos registrados e tratados.

O projeto busca facilitar a organização das informações e fornecer um resumo da quantidade total de resíduos tratados.

## Objetivo

Desenvolver uma aplicação que permita gerenciar usuários e resíduos de maneira organizada, facilitando o acompanhamento dos registros e a visualização das informações.

## Funcionalidades

- **[RF001] CRUD de usuários:** cadastrar, listar, atualizar e excluir usuários.
- **[RF002] Login:** permitir a autenticação dos usuários.
- **[RF003] CRUD de resíduos:** cadastrar, consultar, atualizar e excluir resíduos.
- **[RF004] Resumo:** apresentar a contagem total de resíduos tratados.

##  Tecnologias utilizadas

- JavaScript
- Node.js
- Express
- CORS
- HTML
- CSS

## 📁 Estrutura do projeto

```text
gestao-residuos/
│
├── docs/
│   └── diagrama-classes.png
│
├── src/
│   └── routes/
│
├── server.js
├── package.json
└── README.md
```

## Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado.
- Visual Studio Code.
- npm instalado.

### 2. Instalar as dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

Instale também as dependências utilizadas pelo servidor:

```bash
npm install express cors
```

### 3. Executar o servidor

```bash
node server.js
```

O servidor será iniciado na porta 3000.

Acesse:

```text
http://localhost:3000
```

## Configuração do servidor

O servidor utiliza Express para gerenciar as requisições HTTP, CORS para permitir a comunicação entre aplicações e os middlewares para interpretar dados enviados em JSON e formulários.

##  Requisitos funcionais

| Código | Descrição |
|---|---|
| RF001 | CRUD de usuários |
| RF002 | Login |
| RF003 | CRUD de resíduos |
| RF004 | Contagem total de resíduos tratados |

## 👩‍💻 Desenvolvimento

Projeto desenvolvido como atividade acadêmica, com o objetivo de aplicar conhecimentos de desenvolvimento web, JavaScript e construção de APIs.


**Projeto: Gestão de Resíduos**  
**Versão:** 1.0.0

