const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../../app');
const database = require('../../models/database');

describe('Mocha - Pacientes', () => {
  beforeEach(() => {
    database.resetar();
  });

  it('deve bloquear listagem sem token', async () => {
    const resposta = await request(app).get('/pacientes');

    assert.equal(resposta.statusCode, 401);
  });

  it('deve listar pacientes com token valido', async () => {
    const resposta = await request(app)
      .get('/pacientes')
      .set('Authorization', 'Bearer token-demo');

    assert.equal(resposta.statusCode, 200);
    assert.equal(Array.isArray(resposta.body), true);
  });

  it('deve criar paciente com token valido', async () => {
    const resposta = await request(app)
      .post('/pacientes')
      .set('Authorization', 'Bearer token-demo')
      .send({
        nome: 'Paciente Mocha',
        idade: 32,
        objetivo: 'definicao'
      });

    assert.equal(resposta.statusCode, 201);
    assert.equal(resposta.body.nome, 'Paciente Mocha');
  });

  it('deve falhar criacao sem objetivo', async () => {
    const resposta = await request(app)
      .post('/pacientes')
      .set('Authorization', 'Bearer token-demo')
      .send({
        nome: 'Paciente Incompleto',
        idade: 20
      });

    assert.equal(resposta.statusCode, 400);
  });

  it('deve calcular IMC com sucesso', async () => {
    const resposta = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 72,
        altura: 1.75
      });

    assert.equal(resposta.statusCode, 200);
    assert.equal(resposta.body.imc, 23.51);
    assert.equal(resposta.body.classificacao, 'normal');
  });

  it('deve falhar calculo de IMC quando faltar altura', async () => {
    const resposta = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 72
      });

    assert.equal(resposta.statusCode, 400);
    assert.equal(resposta.body.message, 'peso e altura sao obrigatorios');
  });

  it('deve falhar calculo de IMC para valores nao numericos', async () => {
    const resposta = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 'abc',
        altura: 1.75
      });


    assert.equal(resposta.statusCode, 400);
    assert.equal(resposta.body.message, 'peso e altura devem ser numeros validos');
  });

    it('deve falhar calculo de IMC para altura nao numerica', async () => {
    const resposta = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 50,
        altura: 'abc'
      });

      assert.equal(resposta.statusCode, 400);
      assert.equal(resposta.body.message, 'peso e altura devem ser numeros validos');
    
  });
});
