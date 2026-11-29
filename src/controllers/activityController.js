const activityService = require("../services/activityService");
const catchAsync = require("../utils/catchAsync");

// Melihat riwayat aktivitas
exports.getActivities = catchAsync(async (req, res) => {
    const activities = await activityService.getActivities(
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: "Berhasil mengambil riwayat aktivitas",
        results: activities.length,
        data: activities
    });
});