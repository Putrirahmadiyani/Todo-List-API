const Category = require("../models/Category");
const AppError = require("../utils/AppError");

// Menambahkan kategori
const createCategory = async (userId, data) => {
    const category = await Category.create({
        user_id: userId,
        name: data.name,
        description: data.description || "",
        color: data.color || "#808080",
        created_by: userId,
        updated_by: userId
    });

    return category;
};

// Melihat semua kategori milik user
const getCategories = async (userId) => {
    return await Category.find({
        user_id: userId,
        archived: false
    });
};

// Melihat satu kategori
const getCategoryById = async (userId, categoryId) => {
    const category = await Category.findOne({
        _id: categoryId,
        user_id: userId,
        archived: false
    });

    if (!category) {
        throw new AppError("Kategori tidak ditemukan", 404);
    }

    return category;
};

// Mengubah kategori
const updateCategory = async (userId, categoryId, data) => {
    const category = await getCategoryById(userId, categoryId);

    category.name = data.name ?? category.name;
    category.description = data.description ?? category.description;
    category.color = data.color ?? category.color;
    category.updated_by = userId;

    await category.save();

    return category;
};

// Menghapus kategori (soft delete)
const deleteCategory = async (userId, categoryId) => {
    const category = await getCategoryById(userId, categoryId);

    category.archived = true;
    category.updated_by = userId;

    await category.save();

    return category;
};

module.exports = {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};