const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Terjadi kesalahan pada server";

    // Mongoose Validation Error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Invalid MongoDB ID
    if (err.name === "CastError") {
        statusCode = 400;
        message = "ID atau format data tidak valid";
    }

    // Duplicate data
    if (err.code === 11000) {
        statusCode = 409;
        message = "Data sudah terdaftar";
    }

    // JWT Error
    if (
        err.name === "JsonWebTokenError" ||
        err.name === "TokenExpiredError"
    ) {
        statusCode = 401;
        message = "Token tidak valid atau sudah kedaluwarsa";
    }

    // Server Error
    if (statusCode === 500) {
        message = "Terjadi kesalahan pada server";
    }

    res.status(statusCode).json({
        success: false,
        status: statusCode >= 500 ? "error" : "fail",
        message: message
    });
};

module.exports = errorHandler;