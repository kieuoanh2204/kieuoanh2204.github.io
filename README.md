# Portfolio – Hà Thị Kiều Oanh

Website portfolio cá nhân tĩnh (HTML/CSS/JS thuần), hỗ trợ song ngữ **Tiếng Việt / Tiếng Anh (VI/EN)**, giới thiệu các dự án học tập và thực hành trong lĩnh vực **Data Analytics · Business Intelligence · Data Science**.

- **Liên kết trực tiếp:** https://kieuoanh2204.github.io/

---

## Các dự án nổi bật

| STT | Dự án | Lĩnh vực | Công nghệ chính | Trang chi tiết |
| :-: | --- | --- | --- | --- |
| 01 | Phân tích và dự đoán chuyển đổi khách hàng trong chiến dịch Telemarketing ngân hàng | Ngân hàng · Marketing Analytics | Python, Tableau, Scikit-learn, Machine Learning | [`bank-marketing.html`](bank-marketing.html) |
| 02 | Phân tích hành vi, phân khúc khách hàng và giỏ hàng | Bán lẻ · CRM & Market Basket | Python, Tableau, RFM & K-Means, Apriori | [`customer-segmentation.html`](customer-segmentation.html) |
| 03 | Xây dựng hệ thống ELT Pipeline và Data Warehouse phục vụ phân tích bán hàng đa kênh | Thương mại điện tử · ELT & DWH | Python, SQL, Snowflake, Matillion, n8n, Tableau | [`mdu-fashion.html`](mdu-fashion.html) |
| 04 | Xây dựng Data Warehouse & Phân tích hiệu suất giao hàng | Giao nhận & Chuỗi cung ứng · DWH & BI | Pentaho PDI, Snowflake, SQL, Power BI | [`delivery-warehouse.html`](delivery-warehouse.html) |

---

## Cấu trúc thư mục

```text
.
├── index.html                    # Trang tổng quan (Giới thiệu, Dự án 2×2, Kỹ năng, Liên hệ)
├── bank-marketing.html           # Chi tiết Dự án 01
├── customer-segmentation.html    # Chi tiết Dự án 02
├── mdu-fashion.html              # Chi tiết Dự án 03
├── delivery-warehouse.html       # Chi tiết Dự án 04
├── google-play.html              # Trang lưu trữ cũ (không hiển thị trên trang chủ)
├── style.css                     # Toàn bộ stylesheet (layout, responsive, components)
├── main.js                       # Chuyển đổi VI/EN, menu mobile, scrollspy mục lục, phóng to ảnh
├── README.md
└── assets/
    ├── favicon.svg               # Biểu tượng tab trình duyệt
    ├── documents/
    │   └── Ha-Thi-Kieu-Oanh-CV.pdf
    └── images/                   # Ảnh chân dung, dashboard, sơ đồ kiến trúc, ERD và video demo
```

---

## Tính năng chính

- **Song ngữ VI/EN:** chuyển đổi trực tiếp qua nút `VI / EN` trên thanh điều hướng, lưu trạng thái vào `localStorage` và giữ đồng bộ qua tham số URL (`?lang=vi` hoặc `?lang=en`).
- **Trang chi tiết chuẩn hóa:** hiển thị thông tin dự án (Loại dự án, Vai trò, Thời gian thực hiện), mục lục cố định bên trái tự động đánh dấu phần đang đọc (scrollspy), hộp thoại phóng to sơ đồ/dashboard và trình phát video demo nội tuyến.
- **Thiết kế đáp ứng (Responsive):** tự động điều chỉnh bố cục cho desktop, tablet và thiết bị di động.

---

## Xem trước cục bộ

Không cần cài đặt thư viện hay bước build. Chạy một HTTP server tĩnh ngay trong thư mục gốc:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Mở trình duyệt tại `http://127.0.0.1:4173/` (hoặc `http://127.0.0.1:4173/?lang=en` cho bản tiếng Anh).

---

## Triển khai lên GitHub Pages

Đẩy toàn bộ mã nguồn HTML, `style.css`, `main.js` và thư mục `assets/` lên nhánh nguồn của GitHub Pages. Trang web chạy hoàn toàn tĩnh và không yêu cầu build step.
