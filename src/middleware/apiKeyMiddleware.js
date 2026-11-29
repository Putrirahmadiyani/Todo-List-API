const AppError = require("../utils/AppError");

// Middleware untuk memeriksa API Key
const apiKeyMiddleware = (req, res, next) => {
    const apiKey = req.headers["x-api-key"];

    if (!apiKey) {
        return next(new AppError("API Key tidak ditemukan", 401));
    }

    if (apiKey !== process.env.API_KEY) {
        return next(new AppError("API Key tidak valid", 403));
    }

    next();
};

module.exports = apiKeyMiddleware;