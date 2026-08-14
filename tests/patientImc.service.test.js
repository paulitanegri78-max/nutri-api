const servicoPacientes = require('../services/patientService');

describe('Servico de IMC de pacientes', () => {
  it('deve calcular IMC com arredondamento para 2 casas', () => {
    const imc = servicoPacientes.calcularImc({ peso: 70, altura: 1.68 });

    expect(imc).toBe(24.8);
  });

  it('deve classificar IMC nos limites principais', () => {
    expect(servicoPacientes.classificarImc(18.49)).toBe('magreza');
    expect(servicoPacientes.classificarImc(18.5)).toBe('normal');
    expect(servicoPacientes.classificarImc(25)).toBe('sobrepeso');
    expect(servicoPacientes.classificarImc(30)).toBe('obesidade grau I');
    expect(servicoPacientes.classificarImc(35)).toBe('obesidade grau II');
    expect(servicoPacientes.classificarImc(40)).toBe('obesidade grau III');
  });

  it('deve falhar quando peso ou altura nao forem informados', () => {
    expect(() => servicoPacientes.calcularImc({ peso: 70 })).toThrow('peso e altura sao obrigatorios');
    expect(() => servicoPacientes.calcularImc({ altura: 1.68 })).toThrow('peso e altura sao obrigatorios');
  });

  it('deve falhar quando peso ou altura nao forem numeros validos', () => {
    expect(() => servicoPacientes.calcularImc({ peso: 'abc', altura: 1.68 })).toThrow('peso e altura devem ser numeros validos');
    expect(() => servicoPacientes.calcularImc({ peso: 70, altura: 'xyz' })).toThrow('peso e altura devem ser numeros validos');
  });

  it('deve falhar quando peso ou altura forem menores ou iguais a zero', () => {
    expect(() => servicoPacientes.calcularImc({ peso: 0, altura: 1.68 })).toThrow('peso e altura devem ser maiores que zero');
    expect(() => servicoPacientes.calcularImc({ peso: 70, altura: -1.68 })).toThrow('peso e altura devem ser maiores que zero');
  });
});
