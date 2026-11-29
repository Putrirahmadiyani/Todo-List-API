const request = require("supertest");
const app = require("../src/app");

// Membuat user dan mengambil token
const registerUser = async (email = "categoryuser@gmail.com") => {
    const response = await request(app)
        .post("/api/auth/register")
        .send({
            name: "Category User",
            email,
            password: "password123"
        });

    return response.body.data.token;
};

// Membuat kategori
const createCategory = async (token, data = {}) => {
    return await request(app)
        .post("/api/categories")
        .set("Authorization", `Bearer ${token}`)
        .send({
            name: "Kategori Test",
            description: "Kategori untuk testing",
            color: "#FF69B4",
            ...data
        });
};

// TEST CATEGORY
describe("Category API", () => {
    let token;

    beforeEach(async () => {
        token = await registerUser();
    });

    // CREATE
    describe("POST /api/categories", () => {
        test("Berhasil membuat kategori", async () => {
            const response = await createCategory(token);

            expect(response.statusCode).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe(
                "Kategori berhasil ditambahkan"
            );
            expect(response.body.data.name).toBe("Kategori Test");
        });

        test("Gagal membuat kategori karena nama kosong", async () => {
            const response = await createCategory(token, {
                name: ""
            });

            expect(response.statusCode).toBe(400);
            expect(response.body.success).toBe(false);
        });

        test("Gagal membuat kategori tanpa token", async () => {
            const response = await request(app)
                .post("/api/categories")
                .send({
                    name: "Kategori Test"
                });

            expect(response.statusCode).toBe(401);
        });
    });

    // READ ALL
    describe("GET /api/categories", () => {
        test("Berhasil menampilkan semua kategori", async () => {
            await createCategory(token);
            await createCategory(token, {
                name: "Kategori Kedua"
            });

            const response = await request(app)
                .get("/api/categories")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.results).toBe(2);
            expect(response.body.data).toHaveLength(2);
        });
    });

    // READ BY ID
    describe("GET /api/categories/:id", () => {
        test("Berhasil menampilkan kategori berdasarkan ID", async () => {
            const created = await createCategory(token);
            const categoryId = created.body.data._id;

            const response = await request(app)
                .get(`/api/categories/${categoryId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data._id).toBe(categoryId);
        });

        test("Gagal karena ID kategori tidak valid", async () => {
            const response = await request(app)
                .get("/api/categories/id-salah")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(400);
        });

        test("Gagal karena kategori tidak ditemukan", async () => {
            const response = await request(app)
                .get("/api/categories/507f1f77bcf86cd799439011")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(404);
        });
    });

    // UPDATE
    describe("PATCH /api/categories/:id", () => {
        test("Berhasil mengubah kategori", async () => {
            const created = await createCategory(token);
            const categoryId = created.body.data._id;

            const response = await request(app)
                .patch(`/api/categories/${categoryId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    name: "Kategori Updated",
                    description: "Deskripsi baru",
                    color: "#0000FF"
                });

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.name).toBe("Kategori Updated");
            expect(response.body.data.description).toBe("Deskripsi baru");
            expect(response.body.data.color).toBe("#0000FF");
        });

        test("Gagal mengubah kategori dengan nama kosong", async () => {
            const created = await createCategory(token);
            const categoryId = created.body.data._id;

            const response = await request(app)
                .patch(`/api/categories/${categoryId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    name: ""
                });

            expect(response.statusCode).toBe(400);
            expect(response.body.success).toBe(false);
        });
    });

    // DELETE
    describe("DELETE /api/categories/:id", () => {
        test("Berhasil menghapus kategori", async () => {
            const created = await createCategory(token);
            const categoryId = created.body.data._id;

            const response = await request(app)
                .delete(`/api/categories/${categoryId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe(
                "Kategori berhasil dihapus"
            );

            // Kategori yang sudah dihapus tidak bisa ditemukan lagi
            const check = await request(app)
                .get(`/api/categories/${categoryId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(check.statusCode).toBe(404);
        });
    });

    // OWNERSHIP
    describe("Category ownership", () => {
        test("User tidak bisa mengakses kategori milik user lain", async () => {
            const tokenUser2 = await registerUser(
                "categoryuser2@gmail.com"
            );

            const created = await createCategory(tokenUser2, {
                name: "Kategori User 2"
            });

            const categoryId = created.body.data._id;

            const response = await request(app)
                .get(`/api/categories/${categoryId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(404);
            expect(response.body.success).toBe(false);
        });
    });
});