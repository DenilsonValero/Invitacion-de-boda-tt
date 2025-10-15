const express = require('express');

const App = express();
const PORT = 8080;

App.use(express.json());

App.get('/', (req, res) => {
  res.send('Servidos iniciado');
});

App.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`);
});