const request = require("supertest");
const app = require("../src/app");

// Membuat user dan mengambil token
const registerUser = async (email = "todouser@gmail.com") => {
    const response = await request(app)
        .post("/api/auth/register")
        .send({
            name: "Todo User",
            email,
            password: "password123"
        });

    return response.body.data.token;
};

// Membuat kategori
const createCategory = async (token, name = "Kategori Todo") => {
    const response = await request(app)
        .post("/api/categories")
        .set("Authorization", `Bearer ${token}`)
        .send({
            name,
            description: "Kategori testing",
            color: "#FF69B4"
        });

    return response.body.data._id;
};

// Membuat Todo
const createTodo = async (token, categoryId, data = {}) => {
    return await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${token}`)
        .send({
            category_id: categoryId,
            title: "Tugas Testing",
            description: "Deskripsi tugas",
            status: "pending",
            priority: "medium",
            ...data
        });
};

// TEST TODO API
describe("Todo API", () => {
    let token;
    let categoryId;

    beforeEach(async () => {
        token = await registerUser();
        categoryId = await createCategory(token);
    });

    // CREATE
    describe("POST /api/todos", () => {
        test("Berhasil membuat Todo", async () => {
            const response = await createTodo(token, categoryId);

            expect(response.statusCode).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe(
                "Todo berhasil ditambahkan"
            );
            expect(response.body.data.title).toBe("Tugas Testing");
            expect(response.body.data.status).toBe("pending");
        });

        test("Gagal membuat Todo karena judul kosong", async () => {
            const response = await createTodo(token, categoryId, {
                title: ""
            });

            expect(response.statusCode).toBe(400);
            expect(response.body.success).toBe(false);
        });

        test("Gagal membuat Todo karena kategori tidak ditemukan", async () => {
            const response = await createTodo(
                token,
                "507f1f77bcf86cd799439011"
            );

            expect(response.statusCode).toBe(404);
            expect(response.body.success).toBe(false);
        });

        test("Gagal membuat Todo tanpa token", async () => {
            const response = await request(app)
                .post("/api/todos")
                .send({
                    category_id: categoryId,
                    title: "Todo Tanpa Token"
                });

            expect(response.statusCode).toBe(401);
        });
    });

    // READ ALL
    describe("GET /api/todos", () => {
        test("Berhasil menampilkan semua Todo", async () => {
            await createTodo(token, categoryId, {
                title: "Tugas Pertama"
            });

            await createTodo(token, categoryId, {
                title: "Tugas Kedua"
            });

            const response = await request(app)
                .get("/api/todos")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.results).toBe(2);
            expect(response.body.data).toHaveLength(2);
        });

        test("Berhasil menggunakan pagination", async () => {
            await createTodo(token, categoryId, {
                title: "Tugas 1"
            });

            await createTodo(token, categoryId, {
                title: "Tugas 2"
            });

            await createTodo(token, categoryId, {
                title: "Tugas 3"
            });

            const response = await request(app)
                .get("/api/todos?page=1&limit=2")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data).toHaveLength(2);
            expect(response.body.pagination.currentPage).toBe(1);
            expect(response.body.pagination.limit).toBe(2);
            expect(response.body.pagination.totalTodos).toBe(3);
            expect(response.body.pagination.totalPages).toBe(2);
        });

        test("Berhasil filtering berdasarkan status", async () => {
            await createTodo(token, categoryId, {
                title: "Todo Pending",
                status: "pending"
            });

            await createTodo(token, categoryId, {
                title: "Todo Completed",
                status: "completed"
            });

            const response = await request(app)
                .get("/api/todos?status=completed")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.results).toBe(1);
            expect(response.body.data[0].status).toBe("completed");
        });

        test("Berhasil search berdasarkan judul", async () => {
            await createTodo(token, categoryId, {
                title: "Belajar JavaScript"
            });

            await createTodo(token, categoryId, {
                title: "Mengerjakan Database"
            });

            const response = await request(app)
                .get("/api/todos?search=JavaScript")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.results).toBe(1);
            expect(response.body.data[0].title).toBe(
                "Belajar JavaScript"
            );
        });

        test("Berhasil sorting berdasarkan judul A-Z", async () => {
            await createTodo(token, categoryId, {
                title: "Zebra"
            });

            await createTodo(token, categoryId, {
                title: "Apel"
            });

            await createTodo(token, categoryId, {
                title: "Mangga"
            });

            const response = await request(app)
                .get("/api/todos?sort=title_az")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data[0].title).toBe("Apel");
            expect(response.body.data[1].title).toBe("Mangga");
            expect(response.body.data[2].title).toBe("Zebra");
        });

        test("Gagal jika status filter tidak valid", async () => {
            const response = await request(app)
                .get("/api/todos?status=invalid")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(400);
            expect(response.body.success).toBe(false);
        });

        test("Gagal jika limit tidak valid", async () => {
            const response = await request(app)
                .get("/api/todos?limit=200")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(400);
            expect(response.body.success).toBe(false);
        });
    });

    // READ BY ID
    describe("GET /api/todos/:id", () => {
        test("Berhasil menampilkan Todo berdasarkan ID", async () => {
            const created = await createTodo(token, categoryId);
            const todoId = created.body.data._id;

            const response = await request(app)
                .get(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data._id).toBe(todoId);
        });

        test("Gagal jika ID Todo tidak valid", async () => {
            const response = await request(app)
                .get("/api/todos/id-salah")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(400);
        });

        test("Gagal jika Todo tidak ditemukan", async () => {
            const response = await request(app)
                .get("/api/todos/507f1f77bcf86cd799439011")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(404);
        });
    });

    // UPDATE
    describe("PATCH /api/todos/:id", () => {
        test("Berhasil mengubah Todo", async () => {
            const created = await createTodo(token, categoryId);
            const todoId = created.body.data._id;

            const response = await request(app)
                .patch(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Todo Updated",
                    description: "Deskripsi baru",
                    status: "in_progress",
                    priority: "high"
                });

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.title).toBe("Todo Updated");
            expect(response.body.data.status).toBe("in_progress");
            expect(response.body.data.priority).toBe("high");
        });

        test("Gagal mengubah Todo dengan status tidak valid", async () => {
            const created = await createTodo(token, categoryId);
            const todoId = created.body.data._id;

            const response = await request(app)
                .patch(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    status: "status_salah"
                });

            expect(response.statusCode).toBe(400);
            expect(response.body.success).toBe(false);
        });

        test("Gagal mengubah Todo dengan kategori tidak valid", async () => {
            const created = await createTodo(token, categoryId);
            const todoId = created.body.data._id;

            const response = await request(app)
                .patch(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    category_id: "507f1f77bcf86cd799439011"
                });

            expect(response.statusCode).toBe(404);
            expect(response.body.success).toBe(false);
        });
    });

    // DELETE
    describe("DELETE /api/todos/:id", () => {
        test("Berhasil menghapus Todo", async () => {
            const created = await createTodo(token, categoryId);
            const todoId = created.body.data._id;

            const response = await request(app)
                .delete(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe(
                "Todo berhasil dihapus"
            );

            const check = await request(app)
                .get(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(check.statusCode).toBe(404);
        });
    });

    // OWNERSHIP
    describe("Todo ownership", () => {
        test("User tidak bisa melihat Todo milik user lain", async () => {
            const tokenUser2 = await registerUser(
                "todouser2@gmail.com"
            );

            const categoryUser2 = await createCategory(
                tokenUser2,
                "Kategori User 2"
            );

            const created = await createTodo(
                tokenUser2,
                categoryUser2,
                {
                    title: "Todo User 2"
                }
            );

            const todoId = created.body.data._id;

            const response = await request(app)
                .get(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(404);
            expect(response.body.success).toBe(false);
        });
    });
});