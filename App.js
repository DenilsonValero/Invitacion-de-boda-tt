const express = require('express');
const dotenv= require("dotenv")
const  loggesrs  = require('./src/middleware/loggers');
const morgan = require("morgan")
const cors = require("cors")
const ratelimit = require("express-rate-limit")
const compress = require("compression") 
const security = require("helmet")
const routertest = require('./src/routers/health.js');

dotenv.config()

const App = express();
const PORT = process.env.PORT || 8080;

App.use(loggesrs);
App.use(morgan("dev"));
App.use('/health', routertest);
App.use(security());
App.use(cors({ origin: process.env.FRONT_URL }));
App.use(compress());
/* App.use(ratelimit({ windowMs: 15 * 60 * 1000, max: 100 })); */
App.use(ratelimit({ windowMs: 15 * 1000, max: 3 }));
App.use(express.json());

App.get('/', (req, res) => {
  res.send('Servidor iniciado');
});

App.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`);
});