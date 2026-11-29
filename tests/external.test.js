const request = require("supertest");
const app = require("../src/app");
const todoService = require("../src/services/todoService");

describe("External API - Todo Summary", () => {
    const apiKey = "test-api-key";

    beforeAll(() => {
        process.env.API_KEY = apiKey;
    });

    // Test API Key valid
    test("Should get Todo summary with valid API Key", async () => {
        const response = await request(app)
            .get("/api/external/summary")
            .set("x-api-key", apiKey);

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe(
            "Berhasil mengambil statistik Todo"
        );
        expect(response.body.data).toBeDefined();
    });

    // Test API Key tidak dikirim
    test("Should reject request without API Key", async () => {
        const response = await request(app)
            .get("/api/external/summary");

        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "API Key tidak ditemukan"
        );
    });

    // Test API Key salah
    test("Should reject request with invalid API Key", async () => {
        const response = await request(app)
            .get("/api/external/summary")
            .set("x-api-key", "wrong-api-key");

        expect(response.status).toBe(403);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "API Key tidak valid"
        );
    });

    // Test data statistik
    test("Should return Todo summary data", async () => {
        const expectedSummary = await todoService.getTodoSummary();

        const response = await request(app)
            .get("/api/external/summary")
            .set("x-api-key", apiKey);

        expect(response.status).toBe(200);
        expect(response.body.data).toEqual(expectedSummary);
    });
});