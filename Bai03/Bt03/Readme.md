# BÀI TẬP 03 – ỨNG DỤNG NHẬN DIỆN KÍCH THƯỚC MÀN HÌNH

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: React Native
- Bài 3: Sử dụng các API
## 2. Link ứng dụng Expo

- Tên ứng dụng: ScreenApp
- Link Expo: https://snack.expo.dev/@rahlanthien/screenapp
## 3. Mục tiêu bài tập

Vận dụng useWindowDimensions() trong React Native
để nhận diện kích thước vùng hiển thị.

Xây dựng giao diện Responsive tự động thay đổi
theo chiều rộng và chiều cao màn hình.

## 4. Chức năng của ứng dụng

- Hiển thị chiều rộng vùng hiển thị.
- Hiển thị chiều cao vùng hiển thị.
- Nhận diện màn hình ngang hoặc dọc.
- Hiển thị danh sách gồm 6 sản phẩm công nghệ.
- Hiển thị một cột khi màn hình hẹp.
- Hiển thị hai hoặc ba cột khi màn hình rộng.
- Tự động cập nhật khi kích thước cửa sổ thay đổi.
- Tách thẻ sản phẩm thành component riêng.
- Hiển thị thông tin sinh viên.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- useWindowDimensions()
- Flexbox
- ScrollView
- StyleSheet
- Image
- Component
- Props

## 6. Mã nguồn và các component

### 6.1. App.js

Component chính của ứng dụng.

- Sử dụng useWindowDimensions() để lấy kích thước.
- Xác định chế độ màn hình ngang hoặc dọc.
- Tính toán số cột phù hợp với chiều rộng.
- Kết hợp các component thành giao diện hoàn chỉnh.

![App.js](IMAGE/01_App.png)

### 6.2. Header.js

Component hiển thị phần đầu ứng dụng.

- Hiển thị tiêu đề ScreenApp.
- Hiển thị thông tin sinh viên.
- Hiển thị biểu tượng ứng dụng.
- Thiết kế giao diện màu xanh ngọc.

![Header.js](IMAGE/02_Header.png)

### 6.3. ProductCard.js

Component hiển thị từng thẻ sản phẩm.

- Hiển thị hình ảnh sản phẩm.
- Hiển thị tên sản phẩm.
- Hiển thị danh mục sản phẩm.
- Hiển thị mô tả và giá bán minh họa.
- Nhận dữ liệu sản phẩm thông qua props.

![ProductCard.js](IMAGE/03_ProductCard.png)

### 6.4. ProductList.js

Component hiển thị danh sách sản phẩm.

- Khởi tạo danh sách gồm 6 sản phẩm công nghệ.
- Sử dụng map() để hiển thị danh sách.
- Sử dụng slice() để chia sản phẩm thành từng hàng.
- Tự động thay đổi số cột theo chiều rộng.
- Sử dụng ProductCard để hiển thị từng sản phẩm.

![ProductList.js](IMAGE/04_ProductList.png)

### 6.5. ScreenInfo.js

Component hiển thị thông tin màn hình.

- Hiển thị chiều rộng vùng hiển thị.
- Hiển thị chiều cao vùng hiển thị.
- Hiển thị chế độ ngang hoặc dọc.
- Hiển thị số cột hiện tại.
- Nhận dữ liệu thông qua props.

![ScreenInfo.js](IMAGE/05_ScreenInfo.png)

## 7. Giao diện ứng dụng

Giao diện được thiết kế theo chủ đề cửa hàng
thiết bị công nghệ, sử dụng màu xanh ngọc
kết hợp nền trắng và các thẻ sản phẩm.

![Giao diện ScreenApp](IMAGE/06_GiaoDien.png)

## 8. Quy tắc thay đổi giao diện

| Chiều rộng màn hình | Số cột |
|---|---|
| Dưới 500 dp | 1 cột |
| Từ 500 đến dưới 800 dp | 2 cột |
| Từ 800 dp trở lên | 3 cột |

Đoạn code xác định số cột:

```javascript
const { width, height } = useWindowDimensions();

const isLandscape = width > height;

const columns =
  width < 500 ? 1 :
  width < 800 ? 2 : 3;
```

Khi kích thước cửa sổ thay đổi,
useWindowDimensions() tự động cập nhật
chiều rộng, chiều cao và số cột hiển thị.

## 9. Cấu trúc thư mục nộp bài

```text
React-Native/
└── Bai03/
    └── Bt03/
        ├── Readme.md
        └── IMAGE/
            ├── 01_App.png
            ├── 02_Header.png
            ├── 03_ProductCard.png
            ├── 04_ProductList.png
            ├── 05_ScreenInfo.png
            └── 06_GiaoDien.png
```

## 10. Kết quả dự kiến

- Hiển thị đầy đủ thông tin kích thước màn hình.
- Nhận diện chế độ ngang và dọc.
- Hiển thị đầy đủ 6 sản phẩm.
- Tự động chuyển đổi giữa 1, 2 và 3 cột.
- Giao diện thích ứng với kích thước cửa sổ.
- Các component được tổ chức riêng biệt.

## 11. Kết luận

Bài tập vận dụng useWindowDimensions(),
Flexbox và các component trong React Native
để xây dựng ứng dụng có giao diện Responsive.

Ứng dụng được thiết kế theo các yêu cầu
của bài thực hành.
