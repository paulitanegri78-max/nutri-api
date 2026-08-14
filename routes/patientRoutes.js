const express = require('express');
const controladorPacientes = require('../controllers/patientController');
const middlewareAutenticacao = require('../middleware/authMiddleware');

const router = express.Router();

router.use(middlewareAutenticacao);
router.get('/', controladorPacientes.listarPacientes);
router.post('/calcular-imc', controladorPacientes.calcularImc);
router.post('/', controladorPacientes.criarPaciente);

module.exports = router;
