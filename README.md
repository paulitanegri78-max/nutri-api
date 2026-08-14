# Nutri API

API REST para autenticação de nutricionistas, gestão básica de pacientes e cálculo de IMC.

## Visão geral

Este projeto foi estruturado em camadas para manter separação de responsabilidades:

- routes: definição das rotas HTTP
- controllers: orquestração das requisições
- services: regras de negócio
- models: dados em memória
- middleware: autenticação e validações de acesso
- rsc: contrato Swagger/OpenAPI

## Requisitos

- Node.js 18+
- npm 9+

## Instalação

No diretório do projeto:

```bash
npm install
```

## Execução

Modo de desenvolvimento:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

A aplicação usa a porta 3000 por padrão. Se a porta estiver ocupada, você pode definir uma variável de ambiente:

```bash
$env:PORT=3001
npm run dev
```

## Documentação Swagger

Com a API em execução:

- UI Swagger: http://localhost:3000/documentacao
- JSON OpenAPI: http://localhost:3000/documentacao.json

## Endpoints principais

### Públicos

- GET /saude
- GET /documentacao
- GET /documentacao.json
- POST /autenticacao/cadastro
- POST /autenticacao/entrar

### Protegidos

- GET /pacientes
- POST /pacientes
- POST /pacientes/calcular-imc

## Exemplos de payload

### Login

```json
{
  "email": "nutri@demo.com",
  "senha": "123456"
}
```

### Cadastro de paciente

```json
{
  "nome": "Paciente 1",
  "idade": 30,
  "objetivo": "emagrecimento"
}
```

### Cálculo de IMC

```json
{
  "peso": 72,
  "altura": 1.75
}
```

Resposta esperada:

```json
{
  "imc": 23.51,
  "classificacao": "normal"
}
```

## Autenticação para testes

Usuário de exemplo:

- email: nutri@demo.com
- senha: 123456
- token: token-demo

Header usado em rotas protegidas:

```http
Authorization: Bearer token-demo
```

## Tipos de testes utilizados

O projeto combina diferentes níveis de validação para cobrir a aplicação de forma prática e segura:

### 1. Testes de unidade

Validação da regra de negócio do cálculo e classificação de IMC.

```bash
npm run test:unit
```

Foco: função de serviço isolada, comportamento puro e validação de entradas.

### 2. Testes de integração

Validação das rotas HTTP da API com requisições reais usando Supertest.

```bash
npm run test:integration
```

Foco: autenticação, criação e listagem de pacientes, e endpoints protegidos.

### 3. Testes gerais com Jest

Execução completa da suíte principal com cobertura de código.

```bash
npm test
```

Foco: conjunto completo de testes da aplicação e relatório de cobertura.

### 4. Testes com Mocha

Execução adicional de cenários de negócio em estilo de testes de cenário/automação.

```bash
npm run test:mocha
```

Foco: validação complementar de fluxos e cenários de uso.

### 5. Geração de relatório Mochawesome

Cria relatório HTML e JSON a partir dos testes executados com Mocha.

```bash
npm run test:relatorio
```

Arquivos gerados:

- tests/reports/relatorio-mochawesome.html
- tests/reports/relatorio-mochawesome.json

Limpeza do diretório de relatórios:

```bash
npm run test:relatorio:clean
```

## Estrutura do projeto

```text
nutri-api/
├── app.js
├── package.json
├── README.md
├── controllers/
├── middleware/
├── models/
├── routes/
├── rsc/
├── services/
├── tests/
└── node_modules/
```

## Boas práticas aplicadas

- validação explícita de entradas obrigatórias
- tratamento de erros com respostas HTTP consistentes
- separação por camadas
- testes de integração e regras de negócio
- uso de base em memória para ambiente de estudo

## Observações

- A API é voltada para ambiente de aprendizagem e baixa escala.
- Em cenários de crescimento, a principal melhoria seria paginação na listagem de pacientes.
