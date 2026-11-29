require("dotenv").config();

process.env.JWT_SECRET = process.env.JWT_SECRET || "test-secret-todo-api";
process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";
const mongoose = require("mongoose");
const os = require("os");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create({
        binary: {
            version: "7.0.14"
        }
    });

    const mongoUri = mongoServer.getUri("todo_test");

    await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        runtimeAdapters: {
            os: os
        }
    });

    console.log("Test database connected!");
}, 60000);

afterEach(async () => {
    if (mongoose.connection.readyState === 1) {
        const collections = mongoose.connection.collections;

        for (const key in collections) {
            await collections[key].deleteMany({});
        }
    }
});

afterAll(async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }

    if (mongoServer) {
        await mongoServer.stop();
    }
});