# 🎓 LabSchool

Sistema web desenvolvido para gerenciamento de alunos, turmas e matrículas.

O projeto foi criado com foco no desenvolvimento Back-end, aplicando conceitos de construção de APIs REST, integração com banco de dados e organização da aplicação em camadas.

## 🚀 Funcionalidades

- Cadastro de alunos
- Cadastro de turmas
- Listagem de alunos
- Listagem de turmas
- Gerenciamento de matrículas
- Integração entre Front-end e API
- Persistência de dados em banco MySQL
- Tratamento de erros da aplicação

## 🛠️ Tecnologias utilizadas

### Back-end
- Node.js
- Express
- JavaScript
- MySQL
- MySQL2
- API REST

### Front-end
- HTML5
- CSS3
- JavaScript
- Bootstrap
- Axios

### Ferramentas
- Git
- GitHub
- VS Code

## 📁 Estrutura do projeto

```text
labschool/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── services/
│   │   ├── database.js
│   │   ├── routes.js
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── pages/
│
├── .gitignore
└── README.md
```

## 🧠 Organização do Back-end

O Back-end foi organizado separando as responsabilidades da aplicação.

- **Controllers:** recebem as requisições HTTP e retornam as respostas.
- **Services:** concentram a lógica relacionada às operações da aplicação.
- **Database:** realiza a comunicação com o banco de dados.
- **Routes:** define os endpoints disponibilizados pela API.
- **Middlewares:** responsáveis por comportamentos intermediários, como tratamento de erros.

O fluxo principal da aplicação segue:

```text
Requisição HTTP
      ↓
    Routes
      ↓
  Controller
      ↓
   Service
      ↓
   Database
      ↓
    MySQL
```

## 🗄️ Banco de dados

O projeto utiliza MySQL para persistência dos dados.

O sistema trabalha com informações relacionadas a:

- Alunos
- Turmas
- Matrículas

A aplicação realiza operações de criação, consulta, atualização e exclusão de dados por meio da API.

## ⚙️ Como executar o projeto

### Pré-requisitos

Para executar o projeto é necessário possuir:

- Node.js
- npm
- MySQL

### 1. Clone o repositório

```bash
git clone https://github.com/MarllonMarx/labshool.git
```

### 2. Entre na pasta do Back-end

```bash
cd labshool/backend
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure o banco de dados

Configure as variáveis necessárias para conexão com o MySQL utilizando seu arquivo de variáveis de ambiente.

> As credenciais do banco de dados não são versionadas no repositório.

### 5. Inicie o Back-end

```bash
npm start
```

## 🎯 Objetivo do projeto

O LabSchool foi desenvolvido como projeto de aprendizado e portfólio, com o objetivo de colocar em prática conhecimentos de desenvolvimento Back-end, APIs REST, banco de dados relacional e integração entre Front-end e Back-end.

## 👨‍💻 Autor

**Marllon Marx**

Estudante de Análise e Desenvolvimento de Sistemas, com foco em desenvolvimento Back-end.

[GitHub](https://github.com/MarllonMarx)