const request = require("supertest");
const app = require("../src/app");

// Membuat user dan mengambil token
const registerUser = async (email = "activityuser@gmail.com") => {
    const response = await request(app)
        .post("/api/auth/register")
        .send({
            name: "Activity User",
            email,
            password: "password123"
        });

    return response.body.data.token;
};

// Membuat kategori
const createCategory = async (token) => {
    const response = await request(app)
        .post("/api/categories")
        .set("Authorization", `Bearer ${token}`)
        .send({
            name: "Kategori Activity",
            description: "Testing activity",
            color: "#FF69B4"
        });

    return response.body.data._id;
};

// Membuat Todo
const createTodo = async (token, categoryId) => {
    const response = await request(app)
        .post("/api/todos")
        .set("Authorization", `Bearer ${token}`)
        .send({
            category_id: categoryId,
            title: "Todo Activity",
            description: "Testing Activity Log",
            status: "pending",
            priority: "medium"
        });

    return response.body.data._id;
};

// TEST ACTIVITY API
describe("Activity API", () => {
    let token;
    let categoryId;

    beforeEach(async () => {
        token = await registerUser();
        categoryId = await createCategory(token);
    });

    // READ ACTIVITIES
    describe("GET /api/activities", () => {
        test("Berhasil mengambil riwayat aktivitas", async () => {
            await createTodo(token, categoryId);

            const response = await request(app)
                .get("/api/activities")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe(
                "Berhasil mengambil riwayat aktivitas"
            );
            expect(response.body.results).toBe(1);
            expect(response.body.data).toHaveLength(1);
        });

        test("Riwayat aktivitas mencatat Create Todo", async () => {
            await createTodo(token, categoryId);

            const response = await request(app)
                .get("/api/activities")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.data[0].action).toBe("create");
            expect(response.body.data[0].details).toContain(
                "berhasil ditambahkan"
            );
        });

        test("Riwayat aktivitas mencatat Update Todo", async () => {
            const todoId = await createTodo(token, categoryId);

            await request(app)
                .patch(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Todo Updated"
                });

            const response = await request(app)
                .get("/api/activities")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.results).toBe(2);
            expect(response.body.data[0].action).toBe("update");
            expect(response.body.data[0].details).toContain(
                "berhasil diperbarui"
            );
        });

        test("Riwayat aktivitas mencatat Delete Todo", async () => {
            const todoId = await createTodo(token, categoryId);

            await request(app)
                .delete(`/api/todos/${todoId}`)
                .set("Authorization", `Bearer ${token}`);

            const response = await request(app)
                .get("/api/activities")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.results).toBe(2);
            expect(response.body.data[0].action).toBe("delete");
            expect(response.body.data[0].details).toContain(
                "berhasil dihapus"
            );
        });

        test("Berhasil menampilkan riwayat kosong", async () => {
            const response = await request(app)
                .get("/api/activities")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.results).toBe(0);
            expect(response.body.data).toHaveLength(0);
        });

        test("Gagal mengambil aktivitas tanpa token", async () => {
            const response = await request(app)
                .get("/api/activities");

            expect(response.statusCode).toBe(401);
        });
    });

    // OWNERSHIP
    describe("Activity ownership", () => {
        test("User hanya melihat aktivitas miliknya", async () => {
            const tokenUser2 = await registerUser(
                "activityuser2@gmail.com"
            );

            const categoryUser2 = await createCategory(tokenUser2);

            await createTodo(tokenUser2, categoryUser2);

            const response = await request(app)
                .get("/api/activities")
                .set("Authorization", `Bearer ${token}`);

            expect(response.statusCode).toBe(200);
            expect(response.body.results).toBe(0);
            expect(response.body.data).toHaveLength(0);
        });
    });
});