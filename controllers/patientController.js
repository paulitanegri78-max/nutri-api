const servicoPacientes = require('../services/patientService');

const listarPacientes = (req, res) => {
  const pacientes = servicoPacientes.listarPacientes();
  return res.status(200).json(pacientes);
};

const calcularImc = (req, res) => {
  const { peso, altura } = req.body;

  try {
    const imc = servicoPacientes.calcularImc({ peso, altura });
    const classificacao = servicoPacientes.classificarImc(imc);

    return res.status(200).json({
      imc,
      classificacao
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const criarPaciente = (req, res) => {
  const { nome, idade, objetivo } = req.body;

  if (!nome || !idade || !objetivo) {
    return res.status(400).json({ message: 'nome, idade e objetivo sao obrigatorios' });
  }

  const paciente = servicoPacientes.criarPaciente({
    nome,
    idade,
    objetivo
  });

  return res.status(201).json(paciente);
};

module.exports = {
  listarPacientes,
  calcularImc,
  criarPaciente
};
