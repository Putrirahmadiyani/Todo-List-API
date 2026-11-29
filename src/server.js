require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Hubungkan ke MongoDB
        await connectDB();

        // Jalankan server
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start application.");
        process.exit(1);
    }
};

startServer();