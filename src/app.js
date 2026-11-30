const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

// Import middleware
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

// Import routes
const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const todoRoutes = require("./routes/todoRoutes");
const activityRoutes = require("./routes/activityRoutes");
const externalRoutes = require("./routes/externalRoutes");

app.use(express.json());

// Logger
app.use(logger);

// Swagger Documentation
const CSS_URL =
    "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.0.0/swagger-ui.min.css";

const JS_URL = [
    "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.0.0/swagger-ui-bundle.js",
    "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.0.0/swagger-ui-standalone-preset.js"
];

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
        customCssUrl: CSS_URL,
        customJs: JS_URL
    })
);

// Auth routes
app.use("/api/auth", authRoutes);

// Category routes
app.use("/api/categories", categoryRoutes);

// Todo routes
app.use("/api/todos", todoRoutes);

// Activity routes
app.use("/api/activities", activityRoutes);

// External routes
app.use("/api/external", externalRoutes);

// Route utama
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Todo List API is running"
    });
});

// Route health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API is healthy",
        timestamp: new Date()
    });
});

// Middleware untuk route tidak ditemukan
app.use(notFound);

// Global error handler
app.use(errorHandler);

module.exports = app;