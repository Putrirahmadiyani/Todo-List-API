const { body, validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }

    next();
};

// Validasi Create Category
const createCategoryValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Nama kategori wajib diisi")
        .isLength({ max: 50 })
        .withMessage("Nama kategori maksimal 50 karakter"),

    body("description")
        .optional()
        .isString()
        .withMessage("Deskripsi harus berupa teks")
        .isLength({ max: 500 })
        .withMessage("Deskripsi maksimal 500 karakter"),

    body("color")
        .optional()
        .isString()
        .withMessage("Warna harus berupa teks")
        .isLength({ max: 20 })
        .withMessage("Kode warna maksimal 20 karakter"),

    validateRequest
];

// Validasi Update Category
const updateCategoryValidator = [
    body("name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Nama kategori tidak boleh kosong")
        .isLength({ max: 50 })
        .withMessage("Nama kategori maksimal 50 karakter"),

    body("description")
        .optional()
        .isString()
        .withMessage("Deskripsi harus berupa teks")
        .isLength({ max: 500 })
        .withMessage("Deskripsi maksimal 500 karakter"),

    body("color")
        .optional()
        .isString()
        .withMessage("Warna harus berupa teks")
        .isLength({ max: 20 })
        .withMessage("Kode warna maksimal 20 karakter"),

    validateRequest
];

module.exports = {
    createCategoryValidator,
    updateCategoryValidator
};