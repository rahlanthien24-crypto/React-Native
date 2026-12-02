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

Xây dựng ứng dụng mua sắm nhiều màn hình,
sử dụng Redux để quản lý trạng thái giỏ hàng
và đồng bộ dữ liệu giữa các component.

## 4. Các chức năng thực hiện

- Hiển thị danh sách 8 sản phẩm bánh kem.
- Xem chi tiết sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Thêm sản phẩm vào giỏ hàng.
- Tăng, giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng trên biểu tượng giỏ hàng.
- Sử dụng Redux quản lý dữ liệu giỏ hàng.
- Giữ trạng thái giỏ hàng khi chuyển màn hình.
- Thanh toán giả lập.
- Hiển thị thông báo đặt hàng thành công.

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

Xây dựng giao diện chính, điều hướng màn hình
và kết nối Redux Provider.

![App](IMAGE/01_App.png)

### 7.2. CartBadge.js

Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.

![CartBadge](IMAGE/02_CartBadge.png)

### 7.3. CartItem.js

Hiển thị sản phẩm trong giỏ hàng.
Hỗ trợ tăng, giảm số lượng và xóa sản phẩm.

![CartItem](IMAGE/03_CartItem.png)

### 7.4. CartSummary.js

Tự động tính tổng số lượng và tổng tiền.

![CartSummary](IMAGE/04_CartSummary.png)

### 7.5. ProductCard.js

Hiển thị hình ảnh, tên, giá và nút thêm sản phẩm.

![ProductCard](IMAGE/05_ProductCard.png)

### 7.6. ProductDetail.js

Hiển thị thông tin chi tiết sản phẩm.

![ProductDetail](IMAGE/06_ProductDetail.png)

### 7.7. products.js

Chứa dữ liệu 8 sản phẩm bánh kem.

![Products](IMAGE/07_Products.png)

### 7.8. cartSlice.js

Quản lý trạng thái giỏ hàng bằng Redux Toolkit.

![CartSlice](IMAGE/08_CartSlice.png)

### 7.9. store.js

Cấu hình Redux Store để quản lý trạng thái chung.

![Store](IMAGE/09_Store.png)

## 8. Giao diện ứng dụng

Giao diện THIÊN CAKE SHOP được thiết kế
với màu hồng pastel, hình ảnh sản phẩm,
giá tiền và các nút chức năng mua sắm.

![GiaoDien](IMAGE/10_GiaoDien.png)

## 9. Quản lý trạng thái Redux

| Action | Chức năng |
|---|---|
| addToCart | Thêm sản phẩm |
| increaseQuantity | Tăng số lượng |
| decreaseQuantity | Giảm số lượng |
| removeFromCart | Xóa sản phẩm |
| clearCart | Làm trống giỏ hàng |

Sử dụng useSelector để lấy dữ liệu
và useDispatch để cập nhật trạng thái Redux.

## 10. Các component bắt buộc

| Component | Chức năng |
|---|---|
| ProductCard | Hiển thị sản phẩm |
| ProductDetail | Chi tiết sản phẩm |
| CartItem | Quản lý sản phẩm trong giỏ |
| CartBadge | Hiển thị số lượng sản phẩm |
| CartSummary | Tính tổng số lượng và tổng tiền |

## 11. Hướng dẫn chạy

1. Truy cập link Expo Snack.
2. Chọn Web, Android hoặc iOS.
3. Xem danh sách sản phẩm.
4. Thêm sản phẩm vào giỏ hàng.
5. Kiểm tra tăng, giảm và xóa sản phẩm.
6. Thực hiện thanh toán giả lập.

## 12. Kết luận

Bài thực hành giúp vận dụng React Native và Redux
để xây dựng ứng dụng mua sắm nhiều màn hình,
quản lý trạng thái giỏ hàng và đồng bộ dữ liệu
giữa các component.

Ứng dụng được thiết kế theo chủ đề THIÊN CAKE SHOP
và hướng đến đầy đủ các yêu cầu của bài thực hành.
