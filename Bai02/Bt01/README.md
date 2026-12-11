
# BÀI 02 – BT01: MYAPP_V2 – THIÊN SHOES

## 1. Thông tin sinh viên

- **Họ và tên:** Rah Lan Thiên
- **Lớp:** CD-CNT18A
- **Tên ứng dụng:** MyApp_V2
- **Chủ đề:** THIÊN SHOES – Ứng dụng cửa hàng giày
- **Môn học:** Lập trình ứng dụng di động với React Native

## 2. Link ứng dụng Expo Snack

**[Mở ứng dụng MyApp_V2 trên Expo Snack](https://snack.expo.dev/@rahlanthien/7690a7)**

## 3. Giới thiệu ứng dụng

MyApp_V2 – THIÊN SHOES là ứng dụng mô phỏng cửa hàng giày, xây dựng bằng React Native trên Expo Snack.

Ứng dụng có giao diện xanh đậm kết hợp xanh ngọc, hiển thị 6 sản phẩm cùng hình ảnh, tên sản phẩm và giá bán.

### Chức năng chính

- Hiển thị danh sách 6 sản phẩm giày.
- Tăng số lượng sản phẩm bằng nút `+`.
- Giảm số lượng sản phẩm bằng nút `−`.
- Không cho phép số lượng nhỏ hơn 0.
- Tự động tính tổng sản phẩm và tổng tiền.
- Hiển thị tổng số lượng trên biểu tượng giỏ hàng.
- Đặt lại giỏ hàng về trạng thái ban đầu.

## 4. Công nghệ sử dụng

| Công nghệ | Chức năng |
|---|---|
| React Native | Xây dựng giao diện |
| Expo Snack | Lập trình và chạy thử ứng dụng |
| JavaScript | Xử lý logic |
| React Hooks – useState | Quản lý số lượng sản phẩm |
| Component | Chia nhỏ giao diện để tái sử dụng |
| StyleSheet | Thiết kế và định dạng giao diện |
| ScrollView | Hiển thị danh sách sản phẩm |
| Image | Hiển thị hình ảnh sản phẩm |
| TouchableOpacity | Xử lý thao tác nút bấm |

## 5. Các Component

### Header

Hiển thị tên cửa hàng THIÊN SHOES, khẩu hiệu và tổng số lượng sản phẩm trong giỏ hàng.

### Main

Hiển thị phần giới thiệu cửa hàng và danh sách sản phẩm.

### ProductCard

Hiển thị hình ảnh, tên, giá tiền và các nút tăng giảm số lượng của từng sản phẩm.

### Footer

Hiển thị tổng số lượng, tổng tiền và nút đặt lại giỏ hàng.

## 6. Hình ảnh minh chứng

### Ảnh 01 – Giao diện trang chủ

Hiển thị tên THIÊN SHOES và danh sách sản phẩm.

![Trang chủ](images/01_TrangChu.png)

### Ảnh 02 – Tăng số lượng sản phẩm

Nhấn nút `+` để tăng số lượng sản phẩm Nike Air Max.

![Tăng số lượng](images/02_TangSoLuong.png)

### Ảnh 03 – Giảm số lượng sản phẩm

Nhấn nút `−` để giảm số lượng sản phẩm về 0.

![Giảm số lượng](images/03_GiamSoLuong.png)

### Ảnh 04 – Tổng tiền giỏ hàng

Sau khi chọn sản phẩm, hệ thống hiển thị tổng số lượng và tổng tiền tương ứng.

![Giỏ hàng](images/04_GioHang.png)

### Ảnh 05 – Đặt lại giỏ hàng

Nhấn nút **ĐẶT LẠI GIỎ HÀNG**, hệ thống đưa tổng số lượng và tổng tiền về 0.

![Đặt lại giỏ hàng](images/05_DatLaiGioHang.png)

## 7. Hướng dẫn chạy ứng dụng

1. Truy cập https://snack.expo.dev/.
2. Mở ứng dụng MyApp_V2 bằng đường link Expo Snack.
3. Chọn Web, Android hoặc iOS để chạy thử.
4. Nhấn nút `+` và `−` để thay đổi số lượng sản phẩm.
5. Cuộn xuống cuối để xem tổng tiền.
6. Nhấn **ĐẶT LẠI GIỎ HÀNG** để khôi phục trạng thái ban đầu.

## 8. Kết quả đạt được

- Hoàn thành giao diện ứng dụng cửa hàng giày bằng React Native.
- Sử dụng các Component để tổ chức giao diện.
- Vận dụng useState để xử lý thao tác người dùng.
- Tính toán số lượng và tổng tiền tự động.
- Kiểm thử thành công chức năng tăng, giảm và đặt lại giỏ hàng.
- Chạy ứng dụng trên Expo Snack.

## 9. Kết luận

Qua bài thực hành, em đã vận dụng kiến thức React Native để xây dựng ứng dụng MyApp_V2 – THIÊN SHOES.

Em hiểu rõ hơn cách sử dụng Component, React Hooks, xử lý sự kiện và thiết kế giao diện tương tác.

Ứng dụng đáp ứng mục tiêu của bài tập và có thể mở rộng thêm chức năng mua hàng trong tương lai.

---

**Sinh viên thực hiện: Rah Lan Thiên**
