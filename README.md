# Todo List Management API

REST API untuk mengelola tugas (Todo) secara personal menggunakan Node.js dan MongoDB. API ini dilengkapi dengan autentikasi pengguna, pengelolaan kategori, CRUD Todo, pencatatan aktivitas, serta integrasi External API.

## Features

- **Authentication** – Register dan Login pengguna menggunakan JWT.
- **Todo Management** – Membuat, melihat, mengubah, dan menghapus Todo.
- **Category Management** – Mengelola kategori Todo.
- **Optional Category** – Todo dapat dibuat tanpa kategori atau menggunakan kategori.
- **Pagination** – Membagi data Todo ke dalam beberapa halaman.
- **Filtering** – Memfilter Todo berdasarkan status dan kategori.
- **Sorting** – Mengurutkan Todo berdasarkan waktu, deadline, dan judul.
- **Search** – Mencari Todo berdasarkan judul.
- **Activity Log** – Mencatat aktivitas Create, Update, dan Delete.
- **External API** – Menyediakan endpoint statistik Todo dengan API Key.
- **API Documentation** – Dokumentasi API menggunakan Swagger UI.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- express-validator
- Swagger UI
- dotenv

## Requirements

Pastikan perangkat sudah memiliki:

- Node.js dan npm
- MongoDB Atlas atau MongoDB lokal
- Git
- Postman (untuk pengujian API)

## Installation

1. Clone repository:

   ```bash
   git clone https://github.com/USERNAME/todo-list-api.git
   ```

2. Masuk ke folder project:

   ```bash
   cd todo-list-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Buat file `.env` di root folder project.

5. Isi konfigurasi environment variable sesuai kebutuhan.

6. Jalankan server:

   ```bash
   node src/server.js
   ```

## Environment Variables

Buat file `.env` dan sesuaikan nilainya dengan konfigurasi project.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
API_KEY=your_api_key
```

| Variable | Description |
|---|---|
| `PORT` | Port yang digunakan server |
| `MONGO_URI` | Connection string MongoDB |
| `JWT_SECRET` | Secret key untuk JWT |
| `API_KEY` | API Key untuk mengakses External API |

> Jangan mengunggah file `.env` yang berisi credential asli ke repository GitHub.

## Running the Application

Jalankan server menggunakan perintah:

```bash
node src/server.js
```

Jika server berhasil dijalankan, API dapat diakses melalui:

```text
http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Registrasi pengguna |
| POST | `/api/auth/login` | Login pengguna |

### Category

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/categories` | Membuat kategori |
| GET | `/api/categories` | Melihat semua kategori |
| GET | `/api/categories/:id` | Melihat kategori berdasarkan ID |
| PATCH | `/api/categories/:id` | Mengubah kategori |
| DELETE | `/api/categories/:id` | Menghapus kategori |

### Todo

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/todos` | Membuat Todo |
| GET | `/api/todos` | Melihat semua Todo |
| GET | `/api/todos/:id` | Melihat Todo berdasarkan ID |
| PATCH | `/api/todos/:id` | Mengubah Todo |
| DELETE | `/api/todos/:id` | Menghapus Todo |

### Activity Log

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/activities` | Melihat riwayat aktivitas |

### External API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/external/summary` | Mengambil ringkasan statistik Todo |

## Authentication

Endpoint yang membutuhkan autentikasi menggunakan JWT Bearer Token.

Tambahkan token pada bagian Authorization:

```text
Authorization: Bearer <your_token>
```

Token diperoleh setelah berhasil melakukan Login.

## External API Authentication

Endpoint External API menggunakan API Key melalui HTTP Header:

```text
x-api-key: your_api_key
```

## API Documentation

Dokumentasi API tersedia menggunakan Swagger UI.

Buka browser dan akses:

```text
http://localhost:3000/api-docs
```

Swagger digunakan untuk melihat dokumentasi endpoint, parameter, request body, serta response API.

## Testing

Pengujian API dilakukan menggunakan Postman, meliputi:

- Authentication
- CRUD Category
- CRUD Todo
- Todo tanpa kategori
- Todo dengan kategori
- Filtering, sorting, pagination, dan search
- Activity Log
- External API
- Error response dan validasi

## Project Purpose

Project ini dibuat sebagai pengembangan Backend API Todo List Management untuk memenuhi kegiatan pembelajaran dan pengerjaan project selama program magang.

---

**Developed with Node.js and MongoDB.**