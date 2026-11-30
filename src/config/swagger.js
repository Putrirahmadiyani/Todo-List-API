const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const routesPath = path
    .resolve(__dirname, "../routes/*.js")
    .replace(/\\/g, "/");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Todo List Management API",
            version: "1.0.0",
            description:
                "Dokumentasi API untuk mengelola Todo, Category, Authentication, Activity Log, dan External API."
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Local Development Server"
            },
            {
                url: "https://todo-list-api-roan.vercel.app",
                description: "Production Server"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },
    apis: [routesPath]
};

const swaggerSpec = swaggerJsdoc(options);

console.log("Routes Swagger dibaca dari:", routesPath);
console.log("Swagger paths:", Object.keys(swaggerSpec.paths || {}));

module.exports = swaggerSpec;