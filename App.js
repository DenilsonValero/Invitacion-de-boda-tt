const express = require('express');
const dotenv= require("dotenv")
const  loggesrs  = require('./src/middleware/loggers');

dotenv.config()

const App = express();
const PORT = process.env.PORT || 8080;

App.use(loggesrs.cors());
App.use(loggesrs.limit);
App.use(loggesrs.logger);
App.use(express.json());
App.use(loggesrs.compress);

App.get('/', (req, res) => {
  res.send('Servidor iniciado');
});

App.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`);
});