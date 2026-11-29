const { body, query, validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }

    next();
};

// Validasi Create Todo
const createTodoValidator = [
    body("category_id")
        .optional()
        .isMongoId()
        .withMessage("ID kategori tidak valid"),

    body("title")
        .isString()
        .withMessage("Judul harus berupa teks")
        .trim()
        .notEmpty()
        .withMessage("Judul tugas wajib diisi")
        .isLength({ max: 100 })
        .withMessage("Judul maksimal 100 karakter"),

    body("description")
        .optional()
        .isString()
        .withMessage("Deskripsi harus berupa teks"),

    body("status")
        .optional()
        .isIn(["pending", "in_progress", "completed"])
        .withMessage("Status Todo tidak valid"),

    body("priority")
        .optional()
        .isIn(["low", "medium", "high"])
        .withMessage("Prioritas Todo tidak valid"),

    body("due_date")
        .optional({ values: "null" })
        .isISO8601()
        .withMessage("Format tanggal tidak valid"),

    validateRequest
];

// Validasi Update Todo
const updateTodoValidator = [
    body("title")
        .optional()
        .isString()
        .withMessage("Judul harus berupa teks")
        .trim()
        .notEmpty()
        .withMessage("Judul tugas tidak boleh kosong")
        .isLength({ max: 100 })
        .withMessage("Judul maksimal 100 karakter"),

    body("description")
        .optional()
        .isString()
        .withMessage("Deskripsi harus berupa teks"),

    body("status")
        .optional()
        .isIn(["pending", "in_progress", "completed"])
        .withMessage("Status Todo tidak valid"),

    body("priority")
        .optional()
        .isIn(["low", "medium", "high"])
        .withMessage("Prioritas Todo tidak valid"),

    body("category_id")
        .optional()
        .isMongoId()
        .withMessage("ID kategori tidak valid"),

    body("due_date")
        .optional({ values: "null" })
        .isISO8601()
        .withMessage("Format tanggal tidak valid"),

    validateRequest
];

// Validasi Pagination, Filter, Sorting dan Search
const todoQueryValidator = [
    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page harus berupa angka minimal 1"),

    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("Limit harus antara 1 sampai 100"),

    query("status")
        .optional()
        .isIn(["pending", "in_progress", "completed"])
        .withMessage("Status filter tidak valid"),

    query("category_id")
        .optional()
        .isMongoId()
        .withMessage("ID kategori tidak valid"),

    query("sort")
        .optional()
        .isIn([
            "newest",
            "oldest",
            "deadline_soon",
            "title_az",
            "title_za"
        ])
        .withMessage("Sorting tidak valid"),

    query("search")
        .optional()
        .isString()
        .withMessage("Search harus berupa teks")
        .trim()
        .isLength({ max: 100 })
        .withMessage("Search maksimal 100 karakter"),

    validateRequest
];

module.exports = {
    createTodoValidator,
    updateTodoValidator,
    todoQueryValidator
};