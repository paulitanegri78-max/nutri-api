const request = require('supertest');
const app = require('../app');
const database = require('../models/database');

describe('Rotas de pacientes', () => {
  beforeEach(() => {
    database.resetar();
  });

  it('deve bloquear acesso sem token', async () => {
    const response = await request(app).get('/pacientes');

    expect(response.statusCode).toBe(401);
  });

  it('deve bloquear acesso com token invalido', async () => {
    const response = await request(app)
      .get('/pacientes')
      .set('Authorization', 'Bearer token-invalido');

    expect(response.statusCode).toBe(401);
  });

  it('deve listar pacientes com token valido', async () => {
    const response = await request(app)
      .get('/pacientes')
      .set('Authorization', 'Bearer token-demo');

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('deve criar paciente com token valido', async () => {
    const response = await request(app)
      .post('/pacientes')
      .set('Authorization', 'Bearer token-demo')
      .send({
        nome: 'Paciente 1',
        idade: 30,
        objetivo: 'emagrecimento'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  it('deve retornar 400 ao criar paciente sem campos obrigatorios', async () => {
    const response = await request(app)
      .post('/pacientes')
      .set('Authorization', 'Bearer token-demo')
      .send({
        nome: 'Paciente sem dados'
      });

    expect(response.statusCode).toBe(400);
  });

  it('deve retornar lista com 1 paciente apos cadastro', async () => {
    await request(app)
      .post('/pacientes')
      .set('Authorization', 'Bearer token-demo')
      .send({
        nome: 'Paciente 2',
        idade: 25,
        objetivo: 'ganho de massa'
      });

    const response = await request(app)
      .get('/pacientes')
      .set('Authorization', 'Bearer token-demo');

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0]).toHaveProperty('nome', 'Paciente 2');
  });

  it('deve calcular IMC com sucesso para dados validos', async () => {
    const response = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 72,
        altura: 1.75
      });

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      imc: 23.51,
      classificacao: 'normal'
    });
  });

  it('deve retornar 400 ao calcular IMC sem altura', async () => {
    const response = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 72
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({ message: 'peso e altura sao obrigatorios' });
  });

  it('deve retornar 400 ao calcular IMC com peso invalido', async () => {
    const response = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 'abc',
        altura: 1.75
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({ message: 'peso e altura devem ser numeros validos' });
  });

  it('deve retornar 400 ao calcular IMC com altura igual a zero', async () => {
    const response = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 72,
        altura: 0
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({ message: 'peso e altura devem ser maiores que zero' });
  });

  
  it('deve retornar 400 ao calcular IMC com altura e peso <0', async () => {
    const response = await request(app)
      .post('/pacientes/calcular-imc')
      .set('Authorization', 'Bearer token-demo')
      .send({
        peso: 72,
        altura: -1
      });
    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({ message: 'peso e altura devem ser maiores que zero' });
  });
});
