const ActivityLog = require("../models/ActivityLog");

// Membuat catatan aktivitas
const createActivity = async (userId, todoId, action, details = "") => {
    const activity = await ActivityLog.create({
        user_id: userId,
        todo_id: todoId,
        action: action,
        details: details
    });

    return activity;
};

// Melihat riwayat aktivitas user
const getActivities = async (userId) => {
    const activities = await ActivityLog.find({
        user_id: userId
    })
        .populate("todo_id", "title")
        .sort({ created_at: -1 });

    return activities;
};

module.exports = {
    createActivity,
    getActivities
};