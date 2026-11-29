const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User ID wajib diisi"]
        },

        name: {
            type: String,
            required: [true, "Nama kategori wajib diisi"],
            trim: true
        },

        description: {
            type: String,
            trim: true,
            default: ""
        },

        color: {
            type: String,
            default: "#808080"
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

// Mencegah nama kategori yang sama pada user yang sama
categorySchema.index(
    { user_id: 1, name: 1 },
    { unique: true }
);

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;