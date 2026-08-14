const estadoInicial = {
  usuarios: [
    {
      id: 1,
      nome: 'Nutricionista Demo',
      email: 'nutri@demo.com',
      senha: '123456'
    }
  ],
  pacientes: []
};

const database = {
  usuarios: [...estadoInicial.usuarios],
  pacientes: [...estadoInicial.pacientes],
  resetar() {
    this.usuarios = [...estadoInicial.usuarios];
    this.pacientes = [...estadoInicial.pacientes];
  }
};

module.exports = database;
