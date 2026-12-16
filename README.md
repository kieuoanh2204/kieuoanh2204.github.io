# Portfolio Hà Thị Kiều Oanh

Website tĩnh song ngữ Việt/Anh, với bố cục tham khảo [issydbi.github.io](https://issydbi.github.io/). CSS được viết riêng.

- `index.html`: giới thiệu, hai dự án nổi bật, kỹ năng và liên hệ.
- `bank-marketing.html`: phân tích chiến dịch Telemarketing ngân hàng.
- `customer-segmentation.html`: phân tích hành vi, phân khúc khách hàng và giỏ hàng.
- `assets/`: ảnh chân dung, ảnh dashboard, CV PDF và favicon.

Nội dung được đối chiếu ngày 16/12/2026 với các thẻ **Portfolio**, **Dự án 1**, **Dự án 2** trong tài liệu Google Docs do chủ portfolio cung cấp, chỉ qua các thao tác đọc của Google Workspace MCP. Số liệu biểu đồ phân khúc và mô hình được đối chiếu với hai ảnh minh họa trong tài liệu. Email liên hệ khớp CV đã cung cấp.

## Xem cục bộ

Không cần cài thư viện hay chạy build:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Mở http://127.0.0.1:4173/. Chọn VI/EN để đổi ngôn ngữ; lựa chọn được lưu trên trình duyệt và giữ khi chuyển trang. Có thể mở trực tiếp `?lang=vi` hoặc `?lang=en`.

## Đưa lên GitHub Pages

Đưa các file HTML, `style.css`, `main.js` và thư mục `assets/` vào thư mục gốc của nguồn GitHub Pages. Không có bước build. Dashboard Tableau và website demo là các dịch vụ bên ngoài; trang dự án có nút mở trực tiếp cùng ảnh xem trước hoặc nội dung nhúng.

`mdu-fashion.html` và `google-play.html` là các trang cũ được giữ lại, không nằm trong hai dự án nổi bật hiện tại.
