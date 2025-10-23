const express = require('express');
const dotenv = require("dotenv");
const loggers = require('./src/middleware/loggers');
const morgan = require("morgan");
const cors = require("cors");
const ratelimit = require("express-rate-limit");
const compress = require("compression");
const security = require("helmet");
const routertest = require('./src/routers/health.js');

dotenv.config();

const App = express();
const PORT = process.env.PORT || 8080;

// 🔹 Middlewares base primero
App.use(express.json());
App.use(express.urlencoded({ extended: true }));
App.use(cors({ origin: process.env.FRONT_URL }));
App.use(security());
App.use(compress());

// 🔹 Logging y rate limit
App.use(loggers);
App.use(morgan("dev"));
App.use(ratelimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// 🔹 Router después de los middlewares
App.use('/health', routertest);

App.get('/', (req, res) => {
  res.send('Servidor iniciado');
});

App.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`);
});
