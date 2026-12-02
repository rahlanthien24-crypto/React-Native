# BÀI TẬP 10 – SHOPPINGAPP

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CD-CNTT18A30
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 2: Xây dựng giao diện ứng dụng với React Native
- Tên ứng dụng: ShoppingApp
- Chủ đề: THIÊN CAKE SHOP

## 2. Link ứng dụng Expo Snack

[ShoppingApp – THIÊN CAKE SHOP](https://snack.expo.dev/@rahlanthien/9493ae)

## 3. Mục tiêu bài tập

Xây dựng ứng dụng mua sắm bánh kem nhiều màn hình,
sử dụng Redux để quản lý trạng thái giỏ hàng chung
và đồng bộ dữ liệu giữa các màn hình.

## 4. Các chức năng thực hiện

- Hiển thị danh sách 8 sản phẩm bánh kem.
- Xem chi tiết từng sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Thêm sản phẩm vào giỏ hàng.
- Tăng và giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng trên biểu tượng giỏ hàng.
- Sử dụng Redux để quản lý trạng thái giỏ hàng.
- Giữ dữ liệu giỏ hàng khi chuyển màn hình.
- Thanh toán giả lập.
- Hiển thị thông báo đặt hàng thành công.
- Hiển thị thông tin sinh viên.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- Redux Toolkit
- React Redux
- Expo Vector Icons
- StyleSheet

## 6. Cấu trúc mã nguồn

    ShoppingApp/
    ├── App.js
    ├── CartBadge.js
    ├── CartItem.js
    ├── CartSummary.js
    ├── ProductCard.js
    ├── ProductDetail.js
    ├── products.js
    ├── cartSlice.js
    └── store.js

## 7. Mã nguồn các component

### 7.1. App.js

Điều hướng các màn hình và kết nối Redux Provider.

![App](images/01_App.png)

### 7.2. CartBadge.js

Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.

![CartBadge](images/02_CartBadge.png)

### 7.3. CartItem.js

Hiển thị sản phẩm trong giỏ hàng, hỗ trợ tăng,
giảm số lượng và xóa sản phẩm.

![CartItem](images/03_CartItem.png)

### 7.4. CartSummary.js

Tính tổng số lượng và tổng tiền tự động.

![CartSummary](images/04_CartSummary.png)

### 7.5. ProductCard.js

Hiển thị hình ảnh, tên, giá và nút thêm sản phẩm.

![ProductCard](images/05_ProductCard.png)

### 7.6. ProductDetail.js

Hiển thị thông tin chi tiết của sản phẩm.

![ProductDetail](images/06_ProductDetail.png)

### 7.7. products.js

Chứa dữ liệu 8 sản phẩm bánh kem.

![Products](images/07_Products.png)

### 7.8. cartSlice.js

Quản lý các thao tác thêm, tăng, giảm,
xóa sản phẩm và làm trống giỏ hàng.

![CartSlice](images/08_CartSlice.png)

### 7.9. store.js

Cấu hình Redux Store để quản lý trạng thái chung.

![Store](images/09_Store.png)

## 8. Hình ảnh giao diện và chức năng

### 8.1. Giao diện trang chủ

![TrangChu](images/10_GiaoDienTrangChu.png)

### 8.2. Danh sách sản phẩm

![DanhSachSanPham](images/11_GiaoDienDanhSachSanPham.png)

### 8.3. Chi tiết sản phẩm

![ChiTietSanPham](images/12_GiaoDienChiTietSanPham.png)

### 8.4. Thêm sản phẩm vào giỏ hàng

![ThemGioHang](images/13_GiaoDienThemGioHang.png)

### 8.5. Hiển thị số lượng trên CartBadge

![CartBadge](images/14_GiaoDienCartBadge.png)

### 8.6. Giao diện giỏ hàng

![GioHang](images/15_GiaoDienGioHang.png)

### 8.7. Tăng số lượng sản phẩm

![TangSoLuong](images/16_GiaoDienTangSoLuong.png)

### 8.8. Giảm số lượng sản phẩm

![GiamSoLuong](images/17_GiaoDienGiamSoLuong.png)

### 8.9. Xóa sản phẩm khỏi giỏ hàng

![XoaSanPham](images/18_GiaoDienXoaSanPham.png)

### 8.10. Tính tổng số lượng và tổng tiền

![TongTien](images/19_GiaoDienTongTien.png)

### 8.11. Kiểm tra trạng thái Redux

![KiemTraRedux](images/20_GiaoDienKiemTraRedux.png)

### 8.12. Giao diện thanh toán

![ThanhToan](images/21_GiaoDienThanhToan.png)

### 8.13. Đặt hàng thành công

![DatHangThanhCong](images/22_GiaoDienDatHangThanhCong.png)

### 8.14. Giỏ hàng trống sau thanh toán

![GioHangTrong](images/23_GiaoDienGioHangTrong.png)

### 8.15. Giao diện thông tin cá nhân

![CaNhan](images/24_GiaoDienCaNhan.png)

## 9. Quản lý trạng thái bằng Redux

Ứng dụng sử dụng Redux Toolkit để quản lý
dữ liệu giỏ hàng tập trung.

Các action chính:

| Action | Chức năng |
|---|---|
| addToCart | Thêm sản phẩm |
| increaseQuantity | Tăng số lượng |
| decreaseQuantity | Giảm số lượng |
| removeFromCart | Xóa sản phẩm |
| clearCart | Làm trống giỏ hàng |

Sử dụng useSelector để lấy dữ liệu từ Redux Store
và useDispatch để thực hiện các action.

## 10. Các component bắt buộc

| Component | Chức năng |
|---|---|
| ProductCard | Thẻ sản phẩm |
| ProductDetail | Chi tiết sản phẩm |
| CartItem | Quản lý sản phẩm trong giỏ |
| CartBadge | Hiển thị số lượng sản phẩm |
| CartSummary | Tính tổng số lượng và tổng tiền |

## 11. Hướng dẫn chạy ứng dụng

1. Truy cập link Expo Snack ở mục 2.
2. Chọn Web, Android hoặc iOS.
3. Chờ ứng dụng tải giao diện.
4. Chọn sản phẩm và thêm vào giỏ hàng.
5. Kiểm tra các chức năng tăng, giảm và xóa.
6. Thực hiện thanh toán giả lập.

Ứng dụng chỉ mô phỏng quá trình đặt hàng,
không thực hiện giao dịch thanh toán thật.

## 12. Kết luận

Bài thực hành vận dụng React Native và Redux
để xây dựng ứng dụng mua sắm nhiều màn hình,
quản lý trạng thái giỏ hàng tập trung và
đồng bộ dữ liệu giữa các component.

Ứng dụng THIÊN CAKE SHOP được thiết kế với
giao diện màu hồng pastel, dễ sử dụng và
hướng đến đầy đủ các yêu cầu của bài thực hành.
