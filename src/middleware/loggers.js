const morgan = require("morgan")
const cors = require("cors")
const ratelimit = require("express-rate-limit")
const compress = require("compression") 
const security = require("helmet")


const logger = morgan("Dev")

/* const limit = ratelimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    standardHeaders: true, 
    legacyHeaders: false, 
}); */

const limit = ratelimit({   
    windowMs: 10 * 1000, // 10 seconds
    max: 3, // Limit each IP to 10 requests per `window` (here, per 10 seconds)
    message: "muchas peticiones",
});


module.exports = logger