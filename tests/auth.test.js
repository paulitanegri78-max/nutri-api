const request = require('supertest');
const app = require('../app');
const database = require('../models/database');

describe('Rotas de autenticacao', () => {
  beforeEach(() => {
    database.resetar();
  });

  it('deve retornar saude da API', async () => {
    const response = await request(app).get('/saude');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('deve retornar documentacao da API', async () => {
    const response = await request(app).get('/documentacao.json');

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('openapi');
  });

  it('deve cadastrar novo usuario', async () => {
    const response = await request(app)
      .post('/autenticacao/cadastro')
      .send({
        nome: 'Novo Usuario',
        email: 'novo@nutri.com',
        senha: '123456'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('nome', 'Novo Usuario');
    expect(response.body).toHaveProperty('email', 'novo@nutri.com');
  });

  it('deve retornar 400 ao cadastrar sem campos obrigatorios', async () => {
    const response = await request(app)
      .post('/autenticacao/cadastro')
      .send({
        nome: 'Sem Email'
      });

    expect(response.statusCode).toBe(400);
  });

  it('deve retornar 409 ao cadastrar usuario duplicado', async () => {
    const response = await request(app)
      .post('/autenticacao/cadastro')
      .send({
        nome: 'Duplicado',
        email: 'nutri@demo.com',
        senha: '123456'
      });

    expect(response.statusCode).toBe(409);
  });

  it('deve fazer login com credenciais validas', async () => {
    const response = await request(app)
      .post('/autenticacao/entrar')
      .send({
        email: 'nutri@demo.com',
        senha: '123456'
      });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('token');
  });

  it('deve retornar 401 para credenciais invalidas', async () => {
    const response = await request(app)
      .post('/autenticacao/entrar')
      .send({
        email: 'nutri@demo.com',
        senha: 'senha_errada'
      });

    expect(response.statusCode).toBe(401);
  });

  it('deve retornar 400 quando faltar senha no login', async () => {
    const response = await request(app)
      .post('/autenticacao/entrar')
      .send({
        email: 'nutri@demo.com'
      });

    expect(response.statusCode).toBe(400);
  });
});
