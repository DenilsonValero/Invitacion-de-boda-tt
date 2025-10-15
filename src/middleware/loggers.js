const morgan = require("morgan")
const cors = require("cors")
const ratelimit = require("express-rate-limit")
const compress = require("compression") 
const security = require("helmet")


const logger = morgan("Dev")

const limit = ratelimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    standardHeaders: true, 
    legacyHeaders: false, 
});

cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
});


module.exports = {
    logger,
    limit,
    cors,
    compress
}