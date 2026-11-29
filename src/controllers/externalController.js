const todoService = require("../services/todoService");
const catchAsync = require("../utils/catchAsync");

// Mengambil statistik Todo
exports.getTodoSummary = catchAsync(async (req, res) => {
    const summary = await todoService.getTodoSummary();

    res.status(200).json({
        success: true,
        message: "Berhasil mengambil statistik Todo",
        data: summary
    });
});