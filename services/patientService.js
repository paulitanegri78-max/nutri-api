const database = require('../models/database');

const listarPacientes = () => database.pacientes;

const calcularImc = ({ peso, altura }) => {
  if (peso === undefined || altura === undefined) {
    throw new Error('peso e altura sao obrigatorios');
  }

  const pesoNumero = Number(peso);
  const alturaNumero = Number(altura);

  if (!Number.isFinite(pesoNumero) || !Number.isFinite(alturaNumero)) {
    throw new Error('peso e altura devem ser numeros validos');
  }

  if (pesoNumero <= 0 || alturaNumero <= 0) {
    throw new Error('peso e altura devem ser maiores que zero');
  }

  const imc = pesoNumero / (alturaNumero * alturaNumero);
  return Number(imc.toFixed(2));
};

const classificarImc = (imc) => {
  if (imc < 18.5) {
    return 'magreza';
  }

  if (imc < 25) {
    return 'normal';
  }

  if (imc < 30) {
    return 'sobrepeso';
  }

  if (imc < 35) {
    return 'obesidade grau I';
  }

  if (imc < 40) {
    return 'obesidade grau II';
  }

  return 'obesidade grau III';
};

const criarPaciente = ({ nome, idade, objetivo }) => {
  const paciente = {
    id: database.pacientes.length + 1,
    nome,
    idade,
    objetivo
  };

  database.pacientes.push(paciente);
  return paciente;
};

module.exports = {
  listarPacientes,
  calcularImc,
  classificarImc,
  criarPaciente
};
