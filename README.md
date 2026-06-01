
# Yêu cầu hệ thống

- **Node.js** (Phiên bản v18 trở lên)
- **Docker** và **Docker Desktop** (Để chạy container cơ sở dữ liệu)
- **Git**

# Lệnh tạo container MySQL:
``docker run --name cgv-mysql -e MYSQL_ROOT_PASSWORD=password -e MYSQL_DATABASE=webphimm -p 3306:3306 -d mysql:8.0``

Sử dụng file .SQL có trong dự án để import dữ liệu database.

# Khởi tạo, cấu hình biến môi trường:

### Cấu hình kết nối MySQL trên Docker (user: root, pass: password, db: webphimm)
``DATABASE_URL="mysql://root:password@localhost:3306/webphimm" ``

### Mã bí mật dùng để sinh token xác thực (JWT)
``JWT_SECRET="Chuoi_Bao_Mat_Bi_Mat_Cua_CGV_Fake_2026"``

### Cổng chạy Server Node.js
``PORT=3000``

# Sinh mã prisma
Sử dụng terminal để chạy dòng lệnh sau.
``npx prisma generate``

#  Khởi chạy server
``npm run dev``
