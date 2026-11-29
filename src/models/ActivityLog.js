const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        todo_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Todo",
            required: true
        },

        action: {
            type: String,
            enum: ["create", "update", "delete"],
            required: true
        },

        details: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: false
        }
    }
);

// Index agar pencarian riwayat aktivitas user lebih efisien
activityLogSchema.index({ user_id: 1, created_at: -1 });

const ActivityLog = mongoose.model("ActivityLog", activityLogSchema);

module.exports = ActivityLog;
