const express = require("express");
const router = express.Router();

const activityController = require("../controllers/activityController");
const { protect } = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   - name: Activity
 *     description: Endpoint untuk melihat riwayat aktivitas pengguna
 */

/**
 * @swagger
 * /api/activities:
 *   get:
 *     summary: Mendapatkan riwayat aktivitas
 *     description: Menampilkan riwayat aktivitas pengguna yang sedang login.
 *     tags: [Activity]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Riwayat aktivitas berhasil ditampilkan
 *       401:
 *         description: Belum melakukan autentikasi
 *       500:
 *         description: Kesalahan server
 */

// Melihat riwayat aktivitas
router.get("/", protect, activityController.getActivities);

module.exports = router;