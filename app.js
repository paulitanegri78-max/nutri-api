const express = require('express');
const swaggerUi = require('swagger-ui-express');

const rotasAutenticacao = require('./routes/authRoutes');
const rotasPacientes = require('./routes/patientRoutes');
const swaggerDoc = require('./rsc/swagger.json');

const app = express();

app.use(express.json());

app.get('/saude', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/documentacao.json', (req, res) => {
  res.status(200).json(swaggerDoc);
});

app.use('/documentacao', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

app.use('/autenticacao', rotasAutenticacao);
app.use('/pacientes', rotasPacientes);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Nutri API rodando na porta ${PORT}`);
  });
}

module.exports = app;
