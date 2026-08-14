const { DEMO_TOKEN } = require('../services/authService');

const authMiddleware = (req, res, next) => {
  const cabecalhoAutorizacao = req.headers.authorization;

  if (!cabecalhoAutorizacao) {
    return res.status(401).json({ message: 'token ausente' });
  }

  const [tipo, token] = cabecalhoAutorizacao.split(' ');

  if (tipo !== 'Bearer' || token !== DEMO_TOKEN) {
    return res.status(401).json({ message: 'token invalido' });
  }

  return next();
};

module.exports = authMiddleware;
