const express = require('express');
const controladorAutenticacao = require('../controllers/authController');

const router = express.Router();

router.post('/cadastro', controladorAutenticacao.cadastrar);
router.post('/entrar', controladorAutenticacao.entrar);

module.exports = router;
