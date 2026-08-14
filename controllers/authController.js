const servicoAutenticacao = require('../services/authService');

const cadastrar = (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ message: 'nome, email e senha sao obrigatorios' });
  }

  const resultado = servicoAutenticacao.cadastrar({ nome, email, senha });

  if (resultado.error) {
    return res.status(409).json({ message: resultado.error });
  }

  return res.status(201).json(resultado.usuario);
};

const entrar = (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ message: 'email e senha sao obrigatorios' });
  }

  const resultado = servicoAutenticacao.entrar({ email, senha });

  if (resultado.error) {
    return res.status(401).json({ message: resultado.error });
  }

  return res.status(200).json({ token: resultado.token });
};

module.exports = {
  cadastrar,
  entrar
};
