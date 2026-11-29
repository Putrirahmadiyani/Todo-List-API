const authService = require("../services/authService");
const catchAsync = require("../utils/catchAsync");

exports.register = catchAsync(async (req, res) => {
    const result = await authService.register(req.body);

    res.status(201).json({
        success: true,
        message: "Registrasi berhasil",
        data: result
    });
});

exports.login = catchAsync(async (req, res) => {
    const { email, password } = req.body;

    const result = await authService.login(email, password);

    res.status(200).json({
        success: true,
        message: "Login berhasil",
        data: result
    });
});