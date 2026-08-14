const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../../app');
const database = require('../../models/database');

describe('Mocha - Autenticacao', () => {
  beforeEach(() => {
    database.resetar();
  });

  it('deve cadastrar usuario com sucesso', async () => {
    const resposta = await request(app)
      .post('/autenticacao/cadastro')
      .send({
        nome: 'Usuario Mocha',
        email: 'mocha@nutri.com',
        senha: '123456'
      });

    assert.equal(resposta.statusCode, 201);
    assert.equal(resposta.body.nome, 'Usuario Mocha');
  });

  it('deve falhar cadastro sem senha', async () => {
    const resposta = await request(app)
      .post('/autenticacao/cadastro')
      .send({
        nome: 'Usuario Sem Senha',
        email: 'sem-senha@nutri.com'
      });

    assert.equal(resposta.statusCode, 400);
  });

  it('deve fazer login com sucesso', async () => {
    const resposta = await request(app)
      .post('/autenticacao/entrar')
      .send({
        email: 'nutri@demo.com',
        senha: '123456'
      });

    assert.equal(resposta.statusCode, 200);
    assert.equal(resposta.body.token, 'token-demo');
  });

  it('deve falhar login com senha invalida', async () => {
    const resposta = await request(app)
      .post('/autenticacao/entrar')
      .send({
        email: 'nutri@demo.com',
        senha: 'senha-invalida'
      });

    assert.equal(resposta.statusCode, 401);
  });
});
