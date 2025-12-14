# 📘 PRAKTIKUM 10 – WEB SERVICE ENGINEERING

## OAuth 2.0, API Key, JWT, Role-Based Authorization

---

## 1. DESKRIPSI PRAKTIKUM

Praktikum ini membangun REST API menggunakan Node.js, Express, dan MongoDB
dengan fitur keamanan:

- API Key (akses public)
- OAuth 2.0 menggunakan JWT
- Role-based authorization (Admin & User Biasa)
- Pengujian menggunakan Postman

---

## 2. STRUKTUR FOLDER

```bash
p10-oauth2-api-key-230104040058/
├── controllers/
│   ├── authController.js
│   └── productController.js
├── middleware/
│   ├── validateApiKey.js
│   └── validateToken.js
├── models/
│   ├── ApiKey.js
│   ├── Product.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   └── productRoutes.js
├── seeders/
│   └── seed.js
├── utils/
│   └── generateToken.js
├── .env
├── server.js
└── package.json
```

---

## 3. KONFIGURASI ENVIRONMENT

### File: `.env`

```env
PORT=3000

MONGODB_URI=mongodb+srv://wse_230104040058:Ahss0231_@cluster0.ujlqscp.mongodb.net/p10_simulator_db?retryWrites=true&w=majority

JWT_SECRET=rahasia-super-aman-simulasi-jwt
```

---

## 4. INSTALL DEPENDENCY

```bash
npm install express mongoose dotenv bcryptjs jsonwebtoken
```

---

## 5. SEEDING DATABASE

### File: `seeders/seed.js`

Seeder digunakan untuk:

- Menambahkan user admin & user biasa
- Menambahkan API Key
- Menambahkan data produk awal

```bash
node seeders/seed.js
```

Jika berhasil:

```text
Koneksi MongoDB Berhasil
Produk berhasil dimasukkan
User berhasil dimasukkan
API Key berhasil dimasukkan
```

---

## 6. API KEY (AKSES PUBLIC)

### Endpoint:

```http
GET /api/v1/products/public
```

### Header:

```http
x-api-key: PRACTICUM_API_KEY_A_1234567890
```

### Skenario Pengujian:

- Tanpa API Key → 401 Unauthorized
- API Key Salah → 401 Unauthorized
- API Key Valid → 200 OK

---

## 7. OAUTH 2.0 – JWT LOGIN

### Endpoint Login:

```http
POST /api/v1/auth/token
```

### Login Admin:

```json
{
  "username": "admin",
  "password": "password123"
}
```

### Login User Biasa:

```json
{
  "username": "userbiasa",
  "password": "userpass"
}
```

### Login Gagal:

```json
{
  "username": "admin",
  "password": "salah"
}
```

---

## 8. TOKEN BEARER (JWT)

Token yang diperoleh dari login digunakan di header:

```http
Authorization: Bearer <ACCESS_TOKEN>
```

---

## 9. CREATE PRODUCT (POST /private)

### Endpoint:

```http
POST /api/v1/products/private
```

### Body:

```json
{
  "name": "Produk Baru",
  "price": 100000
}
```

### Skenario:

- Tanpa Token → 403 Forbidden
- Token User Biasa → 403 Forbidden
- Token Admin → 201 Created

---

## 10. UPDATE PRODUCT (PUT /private/:id)

### Endpoint:

```http
PUT /api/v1/products/private/:id
```

### Body:

```json
{
  "name": "Produk Update",
  "price": 150000
}
```

### Skenario:

- Token User Biasa → 403 Forbidden
- Token Admin → 200 OK

---

## 11. DELETE PRODUCT (DELETE /private/:id)

### Endpoint:

```http
DELETE /api/v1/products/private/:id
```

### Skenario:

- Token User Biasa → 403 Forbidden
- Token Admin → 200 OK

---

## 12. MENJALANKAN SERVER

```bash
node server.js
```

Output berhasil:

```text
Koneksi ke MongoDB Atlas Berhasil
Server berjalan di http://localhost:3000
```

---

## 13. KESIMPULAN

- API Key berhasil melindungi endpoint public
- JWT berhasil melindungi endpoint private
- Role-based authorization berjalan sesuai modul
- Semua pengujian Postman sesuai checklist praktikum

---

## ✅ PRAKTIKUM 10 SELESAI
