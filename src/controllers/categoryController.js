const categoryService = require("../services/categoryService");
const catchAsync = require("../utils/catchAsync");

// Menambahkan kategori
exports.createCategory = catchAsync(async (req, res) => {
    const category = await categoryService.createCategory(
        req.user._id,
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Kategori berhasil ditambahkan",
        data: category
    });
});

// Melihat semua kategori
exports.getCategories = catchAsync(async (req, res) => {
    const categories = await categoryService.getCategories(
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: "Berhasil mengambil data kategori",
        results: categories.length,
        data: categories
    });
});

// Melihat satu kategori
exports.getCategoryById = catchAsync(async (req, res) => {
    const category = await categoryService.getCategoryById(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Berhasil mengambil detail kategori",
        data: category
    });
});

// Mengubah kategori
exports.updateCategory = catchAsync(async (req, res) => {
    const category = await categoryService.updateCategory(
        req.user._id,
        req.params.id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Kategori berhasil diperbarui",
        data: category
    });
});

// Menghapus kategori
exports.deleteCategory = catchAsync(async (req, res) => {
    await categoryService.deleteCategory(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Kategori berhasil dihapus"
    });
});