const todoService = require("../services/todoService");
const catchAsync = require("../utils/catchAsync");

// Menambahkan Todo
exports.createTodo = catchAsync(async (req, res) => {
    const todo = await todoService.createTodo(
        req.user._id,
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Todo berhasil ditambahkan",
        data: todo
    });
});

// Melihat Todo dengan pagination, filtering, sorting, dan search
exports.getTodos = catchAsync(async (req, res) => {
    const page = Math.max(parseInt(req.query.page) || 1, 1);

    const limit = Math.min(
        Math.max(parseInt(req.query.limit) || 10, 1),
        100
    );

    const filters = {
        status: req.query.status,
        category_id: req.query.category_id,
        search: req.query.search
    };

    const sort = req.query.sort || "newest";

    const result = await todoService.getTodos(
        req.user._id,
        page,
        limit,
        filters,
        sort
    );

    res.status(200).json({
        success: true,
        message: "Berhasil mengambil data Todo",
        results: result.todos.length,
        pagination: result.pagination,
        data: result.todos
    });
});

// Melihat satu Todo
exports.getTodoById = catchAsync(async (req, res) => {
    const todo = await todoService.getTodoById(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Berhasil mengambil detail Todo",
        data: todo
    });
});

// Mengubah Todo
exports.updateTodo = catchAsync(async (req, res) => {
    const todo = await todoService.updateTodo(
        req.user._id,
        req.params.id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Todo berhasil diperbarui",
        data: todo
    });
});

// Menghapus Todo
exports.deleteTodo = catchAsync(async (req, res) => {
    await todoService.deleteTodo(
        req.user._id,
        req.params.id
    );

    res.status(200).json({
        success: true,
        message: "Todo berhasil dihapus"
    });
});