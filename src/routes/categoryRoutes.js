const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/categoryController");

const {
    createCategoryValidator,
    updateCategoryValidator
} = require("../validators/categoryValidator");

const { protect } = require("../middleware/authMiddleware");

const { param, validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

const validateId = [
    param("id")
        .isMongoId()
        .withMessage("ID kategori tidak valid"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return next(new AppError(errors.array()[0].msg, 400));
        }

        next();
    }
];

/**
 * @swagger
 * tags:
 *   - name: Category
 *     description: Endpoint untuk mengelola kategori Todo
 */

/**
 * @swagger
 * /api/categories:
 *   post:
 *     summary: Membuat kategori baru
 *     description: Menambahkan kategori baru untuk pengguna yang login.
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Belajar
 *               description:
 *                 type: string
 *                 example: Kategori untuk tugas sekolah
 *     responses:
 *       201:
 *         description: Kategori berhasil dibuat
 *       400:
 *         description: Data kategori tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       500:
 *         description: Kesalahan server
 */
router.post("/", protect, createCategoryValidator, categoryController.createCategory);

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Mendapatkan semua kategori
 *     description: Menampilkan daftar kategori milik pengguna yang login.
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar kategori berhasil ditampilkan
 *       401:
 *         description: Belum melakukan autentikasi
 *       500:
 *         description: Kesalahan server
 */
router.get("/", protect, categoryController.getCategories);

/**
 * @swagger
 * /api/categories/{id}:
 *   get:
 *     summary: Mendapatkan kategori berdasarkan ID
 *     description: Menampilkan detail kategori berdasarkan ID.
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID kategori
 *     responses:
 *       200:
 *         description: Detail kategori berhasil ditampilkan
 *       400:
 *         description: ID kategori tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       404:
 *         description: Kategori tidak ditemukan
 *       500:
 *         description: Kesalahan server
 */
router.get("/:id", protect, validateId, categoryController.getCategoryById);

/**
 * @swagger
 * /api/categories/{id}:
 *   patch:
 *     summary: Mengubah kategori
 *     description: Memperbarui kategori berdasarkan ID.
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID kategori yang akan diubah
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Belajar
 *               description:
 *                 type: string
 *                 example: Kategori tugas sekolah
 *     responses:
 *       200:
 *         description: Kategori berhasil diperbarui
 *       400:
 *         description: ID atau data kategori tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       404:
 *         description: Kategori tidak ditemukan
 *       500:
 *         description: Kesalahan server
 */
router.patch("/:id", protect, validateId, updateCategoryValidator, categoryController.updateCategory);

/**
 * @swagger
 * /api/categories/{id}:
 *   delete:
 *     summary: Menghapus kategori
 *     description: Menghapus kategori berdasarkan ID.
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID kategori yang akan dihapus
 *     responses:
 *       200:
 *         description: Kategori berhasil dihapus
 *       400:
 *         description: ID kategori tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       404:
 *         description: Kategori tidak ditemukan
 *       500:
 *         description: Kesalahan server
 */
router.delete("/:id", protect, validateId, categoryController.deleteCategory);

module.exports = router;