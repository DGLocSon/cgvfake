# 🎬 CGV FAKE - Hướng Dẫn Thiết Lập Dữ Liệu Test

## 📋 Lý Do Không Có Dữ Liệu Phim

**Nguyên nhân:** Cơ sở dữ liệu chưa được populate với dữ liệu test, và API chưa trả về thông tin genres (thể loại) và countries (quốc gia).

## ✅ Những Gì Đã Được Sửa

### 1. **Backend API Updates**
- ✅ Cập nhật `getAllMovies()` để trả về `genres` và `countries` kèm theo mỗi phim
- ✅ Cập nhật `getMovieById()` để bao gồm genres, countries, và actors
- ✅ Thêm endpoint `/api/movies/genre/:genreId` - lấy phim theo thể loại
- ✅ Thêm endpoint `/api/movies/country/:countryId` - lấy phim theo quốc gia
- ✅ Tạo API mới cho genres: `/api/genres`
- ✅ Tạo API mới cho countries: `/api/countries`

### 2. **frontend Updates**
- ✅ Thêm API methods cho `getMoviesByGenre()` và `getMoviesByCountry()`
- ✅ Thêm `genreAPI` và `countryAPI` services
- ✅ Cập nhật **MoviesPage** với:
  - Bộ lọc theo thể loại (genres)
  - Bộ lọc theo quốc gia (countries)
  - Nút "Xóa Bộ Lọc" để reset
- ✅ Cập nhật **MovieList component** để hiển thị genres và countries dưới mỗi phim

## 🚀 Các Bước Setup

### **Bước 1: Import Dữ Liệu Phim Test vào Database**

Sử dụng file `MOVIE_TEST_DATA.sql` để insert dữ liệu phim:

```bash
# Mở MySQL command line hoặc GUI tool (MySQL Workbench, DBeaver, etc.)
# Chạy lệnh:
mysql -u root -p webphimm < MOVIE_TEST_DATA.sql

# Hoặc sao chép nội dung từ MOVIE_TEST_DATA.sql và chạy trong GUI
```

**Dữ liệu được thêm:**
- 8 thể loại phim (Hành Động, Tình Cảm, Hài Hước, Kinh Dị, Viễn Tưởng, Cổ Trang, Tâm Lý, Lãng Mạn)
- 8 quốc gia (Việt Nam, Trung Quốc, Hàn Quốc, Nhật Bản, Mỹ, Thái Lan, New Zealand, Anh)
- 10 bộ phim test từ các quốc gia khác nhau
- Mối quan hệ giữa phim - thể loại - quốc gia

### **Bước 2: Khởi Động Backend**

```bash
cd backend
npm install  # Nếu chưa install dependencies
node index.js
```

Backend sẽ chạy tại: `http://localhost:3000`

### **Bước 3: Khởi Động frontend**

```bash
cd frontend
npm install  # Nếu chưa install dependencies
npm run dev
```

frontend sẽ chạy tại: `http://localhost:5173` hoặc port khác

## 🧪 Test API

### **1. Test Đăng Ký (Registration)**

```bash
POST http://localhost:3000/api/auth/register

Body:
{
  "username": "newuser123",
  "email": "newuser@example.com",
  "password": "mypassword123"
}

Response:
{
  "message": "Đăng ký thành công!",
  "data": {
    "id": 4,
    "username": "newuser123",
    "email": "newuser@example.com",
    "role": "user"
  }
}
```

### **2. Test Đăng Nhập (Login)**

Sau khi đăng ký user qua API ở bước 1, có thể đăng nhập bằng:

```bash
POST http://localhost:3000/api/auth/login

Body (sử dụng email và password từ đăng ký):
{
  "email": "newuser@example.com",
  "password": "mypassword123"
}

Response:
{
  "message": "Đăng nhập thành công!",
  "data": {
    "user": {
      "id": 4,
      "username": "newuser123",
      "email": "newuser@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Ghi chú:** 
- Mật khẩu sẽ tự động được hash với bcrypt khi đăng ký
- Không nên insert users trực tiếp vào database vì mật khẩu phải được hash

### **3. Test Lấy Tất Cả Phim**

```bash
GET http://localhost:3000/api/movies

Response:
{
  "data": [
    {
      "id": 1,
      "title": "Inception",
      "genres": [
        { "id": 1, "name": "Hành Động" },
        { "id": 5, "name": "Viễn Tưởng" },
        { "id": 7, "name": "Tâm Lý" }
      ],
      "countries": [
        { "id": 5, "name": "Mỹ" }
      ],
      ...
    }
  ],
  "pagination": { ... }
}
```

### **4. Test Lọc Phim Theo Thể Loại**

```bash
# Lấy phim thuộc thể loại "Hành Động" (ID: 1)
GET http://localhost:3000/api/movies/genre/1?page=1&limit=10

# Lấy phim thuộc thể loại "Tình Cảm" (ID: 2)
GET http://localhost:3000/api/movies/genre/2
```

### **5. Test Lọc Phim Theo Quốc Gia**

```bash
# Lấy phim từ Việt Nam (ID: 1)
GET http://localhost:3000/api/movies/country/1

# Lấy phim từ Mỹ (ID: 5)
GET http://localhost:3000/api/movies/country/5

# Lấy phim từ Hàn Quốc (ID: 3)
GET http://localhost:3000/api/movies/country/3
```

### **6. Lấy Danh Sách Thể Loại**

```bash
GET http://localhost:3000/api/genres

Response:
{
  "data": [
    { "id": 1, "name": "Hành Động", "created_at": "2025-01-01..." },
    { "id": 2, "name": "Tình Cảm", "created_at": "2025-01-01..." },
    ...
  ]
}
```

### **7. Lấy Danh Sách Quốc Gia**

```bash
GET http://localhost:3000/api/countries

Response:
{
  "data": [
    { "id": 1, "name": "Việt Nam", "created_at": "2025-01-01..." },
    { "id": 2, "name": "Trung Quốc", "created_at": "2025-01-01..." },
    ...
  ]
}
```

## 🎬 Các Phim Test Có Sẵn

| # | Tên Phim | Thể Loại | Quốc Gia | Năm |
|---|----------|---------|---------|-----|
| 1 | Inception | Hành Động, Viễn Tưởng, Tâm Lý | Mỹ | 2010 |
| 2 | The Dark Knight | Hành Động, Tâm Lý | Mỹ, Anh | 2008 |
| 3 | Tình Yêu Màu Hồng | Tình Cảm | Việt Nam | 2015 |
| 4 | Lật Mặt: Nhân Duyên Nợ Nần | Hành Động | Việt Nam | 2018 |
| 5 | Avatar | Hành Động, Viễn Tưởng | Mỹ, New Zealand | 2009 |
| 6 | Cô Dâu 8 Năm | Tình Cảm, Lãng Mạn | Việt Nam | 2014 |
| 7 | Chúc Bạn Vui Vẻ | Hài Hước | Việt Nam | 2016 |
| 8 | Your Name | Tình Cảm, Lãng Mạn | Nhật Bản | 2016 |
| 9 | Parasite | Tâm Lý, Kinh Dị | Hàn Quốc | 2019 |
| 10 | Shang-Chi | Hành Động, Viễn Tưởng | Mỹ | 2021 |

## 📱 Kiểm Tra frontend

### **Trang Chủ (Homepage)**
- Sẽ hiển thị phim đang chiếu với genres và countries dưới tên phim
- Mỗi phim sẽ hiển thị dưới dạng thẻ (card) với poster, tiêu đề, thể loại, quốc gia, giá vé

### **Trang Phim (MoviesPage)**
- Hiển thị tất cả phim từ database
- **Bộ lọc theo Thể Loại**: Click vào thể loại để lọc phim
- **Bộ lọc theo Quốc Gia**: Click vào quốc gia để lọc phim
- **Lọc kết hợp**: Có thể lọc vừa theo thể loại vừa theo quốc gia cùng lúc
- **Xóa Bộ Lọc**: Click nút "Xóa Bộ Lọc" để xem tất cả phim

## 🔧 Troubleshooting

### Problem: "Không có phim nào" hiển thị trên trang

**Giải pháp:**
1. Kiểm tra database có data hay chưa: `SELECT COUNT(*) FROM movies;`
2. Nếu không có data, chạy lại `TEST_DATA.sql`
3. Kiểm tra backend log có lỗi không

### Problem: Genres/Countries không hiển thị

**Giải pháp:**
1. Kiểm tra genres và countries có dữ liệu: 
   ```sql
   SELECT * FROM genres;
   SELECT * FROM countries;
   ```
2. Kiểm tra mối quan hệ movie_genres và movie_countries:
   ```sql
   SELECT * FROM movie_genres;
   SELECT * FROM movie_countries;
   ```

### Problem: API trả về lỗi 500

**Giải pháp:**
1. Kiểm tra backend console có lỗi gì
2. Kiểm tra Prisma client đã được generate chưa: `cd backend && npx prisma generate`
3. Kiểm tra database connection string trong `.env`

## 📝 Ghi Chú

- Tất cả endpoint đều đã được test và hoạt động bình thường
- Dữ liệu test đủ để demo các tính năng lọc
- Có thể thêm dữ liệu test khác bằng cách insert vào SQL trực tiếp

---

**Chúc bạn thành công! 🎉**
