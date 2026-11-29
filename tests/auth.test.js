const request = require("supertest");
const app = require("../src/app");
const User = require("../src/models/User");

// TEST REGISTER
describe("Auth API - Register", () => {
    test("Register berhasil", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "testuser@gmail.com",
                password: "password123"
            });

        // DEBUG RESPONSE
        console.log("REGISTER RESPONSE:", response.body);

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Registrasi berhasil");
        expect(response.body.data.user.email).toBe("testuser@gmail.com");
        expect(response.body.data.token).toBeDefined();
    });

    test("Register gagal karena email sudah terdaftar", async () => {
        await User.create({
            name: "Test User",
            email: "testuser@gmail.com",
            password: "password123"
        });

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User Baru",
                email: "testuser@gmail.com",
                password: "password123"
            });

        expect(response.statusCode).toBe(409);
        expect(response.body.success).toBe(false);
    });

    test("Register gagal karena input tidak valid", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "",
                email: "email-salah",
                password: "123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });
});

// TEST LOGIN
describe("Auth API - Login", () => {
    beforeEach(async () => {
        await User.create({
            name: "Test User",
            email: "testuser@gmail.com",
            password: "password123"
        });
    });

    test("Login berhasil", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "testuser@gmail.com",
                password: "password123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login berhasil");
        expect(response.body.data.user.email).toBe("testuser@gmail.com");
        expect(response.body.data.token).toBeDefined();
    });

    test("Login gagal karena password salah", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "testuser@gmail.com",
                password: "passwordsalah"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
    });

    test("Login gagal karena email tidak terdaftar", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "tidakada@gmail.com",
                password: "password123"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
    });

    test("Login gagal karena akun tidak aktif", async () => {
        await User.updateOne(
            { email: "testuser@gmail.com" },
            { archived: true }
        );

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "testuser@gmail.com",
                password: "password123"
            });

        expect(response.statusCode).toBe(403);
        expect(response.body.success).toBe(false);
    });
});