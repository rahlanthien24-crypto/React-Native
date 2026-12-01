# BÀI TẬP 01 – ỨNG DỤNG XÁC NHẬN THAO TÁC

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: React Native
- Bài 3: Sử dụng các API

## 2. Link ứng dụng Expo

- Tên ứng dụng: AllertApp
- Link ứng dụng: https://snack.expo.dev/@rahlanthien/3b3f06

## 3. Mục tiêu bài tập

Vận dụng Alert API trong React Native để xây dựng
ứng dụng xác nhận các thao tác của người dùng.

Sử dụng useState để quản lý trạng thái và hiển thị
kết quả lựa chọn trên giao diện.

## 4. Chức năng của ứng dụng

- Hiển thị tiêu đề AllertApp.
- Hiển thị thông tin sinh viên.
- Hiển thị ba nút Lưu thông tin, Xóa dữ liệu và Thoát.
- Thông báo lưu thông tin thành công.
- Hiển thị hộp thoại xác nhận xóa dữ liệu.
- Có hai lựa chọn Đồng ý và Hủy bỏ.
- Hiển thị hộp thoại xác nhận kết thúc phiên làm việc.
- Hiển thị kết quả lựa chọn của người dùng.
- Thay đổi màu sắc theo trạng thái thao tác.
- Hiệu ứng động khi nhấn nút.
- Cho phép bắt đầu lại phiên làm việc.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- Alert API
- Modal
- Animated API
- useState
- useEffect
- useRef
- Expo Vector Icons

## 6. Mã nguồn và các component

### 6.1. App.js

Component chính của ứng dụng.

- Quản lý trạng thái bằng useState.
- Xử lý các chức năng lưu, xóa và thoát.
- Sử dụng Alert.alert() trên Android và iOS.
- Sử dụng ConfirmDialog trên Web.
- Kết hợp các component thành ứng dụng hoàn chỉnh.

![App.js](IMAGE/01_App.png)

### 6.2. ActionButton.js

Component hiển thị các nút chức năng.

- Hiển thị biểu tượng và tên thao tác.
- Nhận dữ liệu thông qua props.
- Xử lý sự kiện onPress.
- Sử dụng Animated.spring() tạo hiệu ứng nhấn nút.

![ActionButton.js](IMAGE/02_ActionButton.png)

### 6.3. ConfirmDialog.js

Component hiển thị hộp thoại xác nhận trên Web.

- Sử dụng Modal để hiển thị hộp thoại.
- Hiển thị tiêu đề và nội dung thông báo.
- Xử lý lựa chọn Đồng ý và Hủy bỏ.
- Sử dụng hiệu ứng fade.

![ConfirmDialog.js](IMAGE/03_ConfirmDialog.png)

### 6.4. Header.js

Component hiển thị phần đầu ứng dụng.

- Hiển thị tên AllertApp.
- Hiển thị thông tin sinh viên.
- Hiển thị biểu tượng ứng dụng.
- Hiển thị trạng thái phiên làm việc.

![Header.js](IMAGE/04_Header.png)

### 6.5. ResultView.js

Component hiển thị kết quả thao tác.

- Nhận kết quả thông qua props.
- Thay đổi màu sắc theo trạng thái.
- Sử dụng Animated.timing() tạo hiệu ứng xuất hiện.
- Hiển thị kết quả lựa chọn của người dùng.

![ResultView.js](IMAGE/05_ResultView.png)

## 7. Giao diện ứng dụng

Giao diện được thiết kế theo phong cách hiện đại,
sử dụng tông màu xanh đen kết hợp các biểu tượng
và hiệu ứng động.

![Giao diện ứng dụng](IMAGE/06_GiaoDien.png)

## 8. Cấu trúc thư mục

```text
React-Native/
└── Bai03/
    └── Bt01/
        ├── Readme.md
        └── IMAGE/
            ├── 01_App.png
            ├── 02_ActionButton.png
            ├── 03_ConfirmDialog.png
            ├── 04_Header.png
            ├── 05_ResultView.png
            └── 06_GiaoDien.png
```

## 9. Kết quả thực hiện

- Lưu thông tin và hiển thị thông báo thành công.
- Xác nhận hoặc hủy bỏ thao tác xóa dữ liệu.
- Xác nhận hoặc hủy bỏ thao tác thoát.
- Hiển thị kết quả lựa chọn trên giao diện.
- Bắt đầu lại phiên làm việc mới.

Các thao tác lưu và xóa được mô phỏng,
không sử dụng cơ sở dữ liệu.

## 10. Kết luận

Bài tập vận dụng Alert API, Modal, Animated API
và các component trong React Native để xây dựng
ứng dụng xác nhận thao tác.

Ứng dụng được xây dựng theo các yêu cầu
của bài thực hành.
