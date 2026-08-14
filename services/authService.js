const database = require('../models/database');

const DEMO_TOKEN = 'token-demo';

const cadastrar = ({ nome, email, senha }) => {
  const jaExiste = database.usuarios.find((usuario) => usuario.email === email);

  if (jaExiste) {
    return { error: 'usuario ja cadastrado' };
  }

  const usuario = {
    id: database.usuarios.length + 1,
    nome,
    email,
    senha
  };

  database.usuarios.push(usuario);

  return {
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email
    }
  };
};

const entrar = ({ email, senha }) => {
  const usuario = database.usuarios.find((item) => item.email === email && item.senha === senha);

  if (!usuario) {
    return { error: 'credenciais invalidas' };
  }

  return { token: DEMO_TOKEN };
};

module.exports = {
  DEMO_TOKEN,
  cadastrar,
  entrar
};
