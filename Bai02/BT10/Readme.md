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
và đồng bộ dữ liệu giữa các component.

## 4. Các chức năng thực hiện

- Hiển thị danh sách 8 sản phẩm bánh kem.
- Xem chi tiết từng sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Thêm sản phẩm vào giỏ hàng.
- Tăng, giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng trên biểu tượng giỏ hàng.
- Sử dụng Redux quản lý trạng thái chung.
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

```text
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
```

## 7. Hình ảnh mã nguồn

### 7.1. App.js

Xây dựng giao diện chính, điều hướng giữa các màn hình
và kết nối Redux Provider.

![App](IMAGE/01_App.png)

### 7.2. CartBadge.js

Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.
Số lượng tự động cập nhật khi trạng thái Redux thay đổi.

![CartBadge](IMAGE/02_CartBadge.png)

### 7.3. CartItem.js

Hiển thị thông tin sản phẩm trong giỏ hàng,
hỗ trợ tăng, giảm số lượng và xóa sản phẩm.

![CartItem](IMAGE/03_CartItem.png)

### 7.4. CartSummary.js

Tự động tính tổng số lượng, tổng tiền
và hiển thị nút thanh toán.

![CartSummary](IMAGE/04_CartSummary.png)

### 7.5. ProductCard.js

Hiển thị hình ảnh, tên, giá sản phẩm
và nút thêm vào giỏ hàng.

![ProductCard](IMAGE/05_ProductCard.png)

### 7.6. ProductDetail.js

Hiển thị hình ảnh, tên, giá, mô tả chi tiết
và chức năng thêm sản phẩm vào giỏ hàng.

![ProductDetail](IMAGE/06_ProductDetail.png)

### 7.7. products.js

Chứa dữ liệu 8 sản phẩm bánh kem,
bao gồm mã sản phẩm, tên, giá, hình ảnh và mô tả.

![Products](IMAGE/07_Products.png)

### 7.8. cartSlice.js

Quản lý trạng thái giỏ hàng bằng Redux Toolkit,
xử lý thêm, tăng, giảm, xóa sản phẩm
và làm trống giỏ hàng sau thanh toán.

![CartSlice](IMAGE/08_CartSlice.png)

### 7.9. store.js

Cấu hình Redux Store để quản lý trạng thái chung
và đồng bộ dữ liệu giữa các màn hình.

![Store](IMAGE/09_Store.png)

## 8. Giao diện ứng dụng

Giao diện THIÊN CAKE SHOP sử dụng màu hồng pastel,
hiển thị hình ảnh bánh kem, giá sản phẩm,
ô tìm kiếm, biểu tượng giỏ hàng và thanh điều hướng.

![Giao diện ShoppingApp](IMAGE/10_GiaoDienTrangChu.png)

## 9. Quản lý trạng thái bằng Redux

Ứng dụng sử dụng Redux Toolkit để quản lý
dữ liệu giỏ hàng tập trung.

| Action | Chức năng |
|---|---|
| addToCart | Thêm sản phẩm |
| increaseQuantity | Tăng số lượng |
| decreaseQuantity | Giảm số lượng |
| removeFromCart | Xóa sản phẩm |
| clearCart | Làm trống giỏ hàng |

Sử dụng useSelector để lấy dữ liệu từ Redux Store
và useDispatch để cập nhật trạng thái.

## 10. Các component bắt buộc

| Component | Chức năng |
|---|---|
| ProductCard | Hiển thị thẻ sản phẩm |
| ProductDetail | Hiển thị chi tiết sản phẩm |
| CartItem | Quản lý sản phẩm trong giỏ hàng |
| CartBadge | Hiển thị số lượng sản phẩm |
| CartSummary | Tính tổng số lượng và tổng tiền |

## 11. Hướng dẫn chạy ứng dụng

1. Truy cập link Expo Snack ở mục 2.
2. Chọn Web, Android hoặc iOS.
3. Xem danh sách sản phẩm bánh kem.
4. Chọn sản phẩm để xem chi tiết.
5. Thêm sản phẩm vào giỏ hàng.
6. Kiểm tra chức năng tăng, giảm và xóa sản phẩm.
7. Kiểm tra tổng số lượng và tổng tiền.
8. Thực hiện thanh toán giả lập.
9. Kiểm tra thông báo đặt hàng thành công.

Ứng dụng chỉ mô phỏng quá trình mua sắm
và không thực hiện giao dịch thanh toán thật.

## 12. Kết luận

Bài thực hành giúp vận dụng kiến thức React Native
và Redux để xây dựng ứng dụng mua sắm nhiều màn hình,
quản lý trạng thái giỏ hàng tập trung và đồng bộ
dữ liệu giữa các component.

Ứng dụng THIÊN CAKE SHOP có giao diện màu hồng pastel,
dễ sử dụng và hướng đến đầy đủ các yêu cầu
của bài thực hành.
