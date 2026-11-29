const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

// Middleware untuk autentikasi
const protect = catchAsync(async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return next(
            new AppError("Silakan login terlebih dahulu", 401)
        );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const currentUser = await User.findById(decoded.id);

    if (!currentUser || currentUser.archived) {
        return next(
            new AppError("User tidak ditemukan atau akun tidak aktif", 401)
        );
    }

    req.user = currentUser;

    next();
});

// Middleware untuk otorisasi berdasarkan role
const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(
                new AppError("Silakan login terlebih dahulu", 401)
            );
        }

        if (!roles.includes(req.user.role)) {
            return next(
                new AppError("Kamu tidak memiliki izin untuk mengakses fitur ini", 403)
            );
        }

        next();
    };
};

module.exports = {
    protect,
    restrictTo
};