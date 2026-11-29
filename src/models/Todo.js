const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User ID wajib diisi"]
        },

        category_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            default: null
        },

        title: {
            type: String,
            required: [true, "Judul tugas wajib diisi"],
            trim: true
        },

        description: {
            type: String,
            trim: true,
            default: ""
        },

        status: {
            type: String,
            enum: ["pending", "in_progress", "completed"],
            default: "pending"
        },

        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            default: "medium"
        },

        due_date: {
            type: Date,
            default: null
        },

        created_by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        updated_by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        archived: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: "updated_at"
        }
    }
);

const Todo = mongoose.model("Todo", todoSchema);

module.exports = Todo;