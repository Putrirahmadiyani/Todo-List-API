const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

const {
    registerValidator,
    loginValidator
} = require("../validators/authValidator");

/**
 * @swagger
 * tags:
 *   - name: Authentication
 *     description: Endpoint untuk registrasi dan login pengguna
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrasi pengguna baru
 *     description: Membuat akun pengguna baru.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Putri
 *               email:
 *                 type: string
 *                 format: email
 *                 example: putri@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password123
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 *       400:
 *         description: Data registrasi tidak valid
 *       409:
 *         description: Email sudah terdaftar
 *       500:
 *         description: Kesalahan server
 */
router.post(
    "/register",
    registerValidator,
    authController.register
);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login pengguna
 *     description: Melakukan login dan mendapatkan JWT token.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: putri@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login berhasil
 *       400:
 *         description: Data login tidak valid
 *       401:
 *         description: Email atau password salah
 *       500:
 *         description: Kesalahan server
 */
router.post(
    "/login",
    loginValidator,
    authController.login
);

module.exports = router;