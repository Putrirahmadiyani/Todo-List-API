const express = require("express");
const router = express.Router();

const todoController = require("../controllers/todoController");

const {
    createTodoValidator,
    updateTodoValidator,
    todoQueryValidator
} = require("../validators/todoValidator");

const { protect } = require("../middleware/authMiddleware");

const { param, validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

// Validasi ID Todo
const validateId = [
    param("id")
        .isMongoId()
        .withMessage("ID Todo tidak valid"),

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
 *   - name: Todo
 *     description: Endpoint untuk mengelola Todo
 */

/**
 * @swagger
 * /api/todos:
 *   post:
 *     summary: Membuat Todo baru
 *     description: Membuat tugas baru untuk pengguna yang sedang login.
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Mengerjakan tugas sekolah
 *               description:
 *                 type: string
 *                 example: Menyelesaikan tugas Backend API
 *               status:
 *                 type: string
 *                 example: pending
 *               priority:
 *                 type: string
 *                 example: medium
 *               category:
 *                 type: string
 *                 example: Belajar
 *     responses:
 *       201:
 *         description: Todo berhasil dibuat
 *       400:
 *         description: Data Todo tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       500:
 *         description: Kesalahan server
 */
router.post(
    "/",
    protect,
    createTodoValidator,
    todoController.createTodo
);

/**
 * @swagger
 * /api/todos:
 *   get:
 *     summary: Mendapatkan daftar Todo
 *     description: Mengambil daftar Todo milik pengguna yang sedang login.
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Nomor halaman
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Jumlah data per halaman
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filter berdasarkan status Todo
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter berdasarkan kategori
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Mencari Todo berdasarkan kata kunci
 *     responses:
 *       200:
 *         description: Daftar Todo berhasil ditampilkan
 *       401:
 *         description: Belum melakukan autentikasi
 *       400:
 *         description: Parameter query tidak valid
 *       500:
 *         description: Kesalahan server
 */
router.get(
    "/",
    protect,
    todoQueryValidator,
    todoController.getTodos
);

/**
 * @swagger
 * /api/todos/{id}:
 *   get:
 *     summary: Mendapatkan Todo berdasarkan ID
 *     description: Mengambil detail Todo berdasarkan ID.
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID Todo
 *     responses:
 *       200:
 *         description: Detail Todo berhasil ditampilkan
 *       400:
 *         description: ID Todo tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       404:
 *         description: Todo tidak ditemukan
 *       500:
 *         description: Kesalahan server
 */
router.get(
    "/:id",
    protect,
    validateId,
    todoController.getTodoById
);

/**
 * @swagger
 * /api/todos/{id}:
 *   patch:
 *     summary: Mengubah Todo
 *     description: Memperbarui data Todo berdasarkan ID.
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID Todo yang akan diubah
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Mengerjakan tugas sekolah
 *               description:
 *                 type: string
 *                 example: Menyelesaikan tugas Backend API
 *               status:
 *                 type: string
 *                 example: completed
 *               priority:
 *                 type: string
 *                 example: high
 *               category:
 *                 type: string
 *                 example: Belajar
 *     responses:
 *       200:
 *         description: Todo berhasil diperbarui
 *       400:
 *         description: ID atau data Todo tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       404:
 *         description: Todo tidak ditemukan
 *       500:
 *         description: Kesalahan server
 */
router.patch(
    "/:id",
    protect,
    validateId,
    updateTodoValidator,
    todoController.updateTodo
);

/**
 * @swagger
 * /api/todos/{id}:
 *   delete:
 *     summary: Menghapus Todo
 *     description: Menghapus Todo berdasarkan ID.
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID Todo yang akan dihapus
 *     responses:
 *       200:
 *         description: Todo berhasil dihapus
 *       400:
 *         description: ID Todo tidak valid
 *       401:
 *         description: Belum melakukan autentikasi
 *       404:
 *         description: Todo tidak ditemukan
 *       500:
 *         description: Kesalahan server
 */
router.delete(
    "/:id",
    protect,
    validateId,
    todoController.deleteTodo
);

module.exports = router;