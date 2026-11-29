const { body, validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }

    next();
};

// Validasi Register
const registerValidator = [
    body("name")
        .isString()
        .withMessage("Nama harus berupa teks")
        .trim()
        .notEmpty()
        .withMessage("Nama wajib diisi")
        .isLength({ max: 50 })
        .withMessage("Nama maksimal 50 karakter"),

    body("email")
        .isEmail()
        .withMessage("Format email tidak valid")
        .normalizeEmail(),

    body("password")
        .isString()
        .withMessage("Password harus berupa teks")
        .isLength({ min: 6, max: 72 })
        .withMessage("Password harus 6 sampai 72 karakter"),

    validateRequest
];

// Validasi Login
const loginValidator = [
    body("email")
        .isEmail()
        .withMessage("Format email tidak valid")
        .normalizeEmail(),

    body("password")
        .isString()
        .withMessage("Password harus berupa teks")
        .notEmpty()
        .withMessage("Password wajib diisi"),

    validateRequest
];

module.exports = {
    registerValidator,
    loginValidator
};