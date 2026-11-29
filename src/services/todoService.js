const Todo = require("../models/Todo");
const Category = require("../models/Category");
const AppError = require("../utils/AppError");
const activityService = require("./activityService");

// Menambahkan Todo
const createTodo = async (userId, data) => {
    let category = null;

    // Kategori hanya dicek jika category_id diisi
    if (data.category_id) {
        category = await Category.findOne({
            _id: data.category_id,
            user_id: userId,
            archived: false
        });

        if (!category) {
            throw new AppError("Kategori tidak ditemukan", 404);
        }
    }

    const todo = await Todo.create({
        user_id: userId,
        category_id: data.category_id || null,
        title: data.title,
        description: data.description || "",
        status: data.status || "pending",
        priority: data.priority || "medium",
        due_date: data.due_date || null,
        created_by: userId,
        updated_by: userId
    });

    // Mencatat aktivitas Create
    await activityService.createActivity(
        userId,
        todo._id,
        "create",
        `Todo "${todo.title}" berhasil ditambahkan`
    );

    return todo;
};

// Melihat Todo dengan pagination, filtering, sorting, dan search
const getTodos = async (
    userId,
    page = 1,
    limit = 10,
    filters = {},
    sort = "newest"
) => {
    const skip = (page - 1) * limit;

    const filter = {
        user_id: userId,
        archived: false
    };

    // Filtering berdasarkan status
    if (filters.status) {
        filter.status = filters.status;
    }

    // Filtering berdasarkan kategori
    if (filters.category_id) {
        filter.category_id = filters.category_id;
    }

    // Search berdasarkan judul Todo
    if (filters.search) {
        const searchText = filters.search.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        filter.title = {
            $regex: searchText,
            $options: "i"
        };
    }

    // Sorting
    const sortOptions = {
        newest: { created_at: -1 },
        oldest: { created_at: 1 },
        deadline_soon: { due_date: 1 },
        title_az: { title: 1 },
        title_za: { title: -1 }
    };

    const sortBy = sortOptions[sort] || sortOptions.newest;

    const todos = await Todo.find(filter)
        .populate("category_id", "name color")
        .sort(sortBy)
        .skip(skip)
        .limit(limit);

    const totalTodos = await Todo.countDocuments(filter);

    return {
        todos,
        pagination: {
            totalTodos,
            currentPage: page,
            totalPages: Math.ceil(totalTodos / limit),
            limit
        }
    };
};

// Melihat satu Todo
const getTodoById = async (userId, todoId) => {
    const todo = await Todo.findOne({
        _id: todoId,
        user_id: userId,
        archived: false
    }).populate("category_id", "name color");

    if (!todo) {
        throw new AppError("Todo tidak ditemukan", 404);
    }

    return todo;
};

// Mengubah Todo
const updateTodo = async (userId, todoId, data) => {
    const todo = await getTodoById(userId, todoId);

    if (data.category_id) {
        const category = await Category.findOne({
            _id: data.category_id,
            user_id: userId,
            archived: false
        });

        if (!category) {
            throw new AppError("Kategori tidak ditemukan", 404);
        }

        todo.category_id = data.category_id;
    }

    todo.title = data.title ?? todo.title;
    todo.description = data.description ?? todo.description;
    todo.status = data.status ?? todo.status;
    todo.priority = data.priority ?? todo.priority;
    todo.due_date = data.due_date ?? todo.due_date;
    todo.updated_by = userId;

    await todo.save();

    // Mencatat aktivitas Update
    await activityService.createActivity(
        userId,
        todo._id,
        "update",
        `Todo "${todo.title}" berhasil diperbarui`
    );

    return todo;
};

// Menghapus Todo (soft delete)
const deleteTodo = async (userId, todoId) => {
    const todo = await getTodoById(userId, todoId);

    todo.archived = true;
    todo.updated_by = userId;

    await todo.save();

    // Mencatat aktivitas Delete
    await activityService.createActivity(
        userId,
        todo._id,
        "delete",
        `Todo "${todo.title}" berhasil dihapus`
    );

    return todo;
};

// Mengambil statistik Todo
const getTodoSummary = async () => {
    const totalTodos = await Todo.countDocuments({
        archived: false
    });

    const completedTodos = await Todo.countDocuments({
        status: "completed",
        archived: false
    });

    const pendingTodos = await Todo.countDocuments({
        status: "pending",
        archived: false
    });

    const inProgressTodos = await Todo.countDocuments({
        status: "in_progress",
        archived: false
    });

    return {
        totalTodos,
        completedTodos,
        pendingTodos,
        inProgressTodos
    };
};

// Export semua function Todo Service
module.exports = {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodo,
    getTodoSummary
};