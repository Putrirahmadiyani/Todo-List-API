const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(
            process.env.MONGODB_URI
        );

        console.log("--------------------------------");
        console.log("MongoDB Connected Successfully!");
        console.log("Database Host:", connection.connection.host);
        console.log("Database Name:", connection.connection.name);
        console.log("--------------------------------");

        return connection;
    } catch (error) {
        console.error("MongoDB Connection Failed!");
        console.error("Error:", error.message);

        throw error;
    }
};

module.exports = connectDB;