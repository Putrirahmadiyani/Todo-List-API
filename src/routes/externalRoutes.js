const express = require("express");
const router = express.Router();

const externalController = require("../controllers/externalController");
const apiKeyMiddleware = require("../middleware/apiKeyMiddleware");

/**
 * @swagger
 * tags:
 *   - name: External API
 *     description: Endpoint untuk akses data Todo dari pihak eksternal
 */

/**
 * @swagger
 * /api/external/summary:
 *   get:
 *     summary: Mendapatkan statistik Todo
 *     description: Mengambil ringkasan statistik Todo menggunakan API Key.
 *     tags: [External API]
 *     parameters:
 *       - in: header
 *         name: x-api-key
 *         required: true
 *         schema:
 *           type: string
 *         description: API Key untuk akses endpoint eksternal
 *     responses:
 *       200:
 *         description: Statistik Todo berhasil ditampilkan
 *       401:
 *         description: API Key tidak valid atau tidak tersedia
 *       500:
 *         description: Kesalahan server
 */

// Endpoint statistik Todo untuk akses eksternal
router.get(
    "/summary",
    apiKeyMiddleware,
    externalController.getTodoSummary
);

module.exports = router;