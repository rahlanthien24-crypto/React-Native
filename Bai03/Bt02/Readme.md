# BÀI TẬP 02 – ỨNG DỤNG SAO CHÉP VĂN BẢN

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: React Native
- Bài 3: Sử dụng các API

## 2. Link ứng dụng Expo

- Tên ứng dụng: ClipboardApp
- Link Expo: https://snack.expo.dev/@rahlanthien/mad-violet-hummus
## 3. Mục tiêu bài tập

Xây dựng ứng dụng quản lý văn bản sử dụng Clipboard API
để sao chép, dán và xóa nội dung.

Kết hợp Keyboard API để tự động ẩn bàn phím sau khi
thực hiện sao chép văn bản.

## 4. Chức năng của ứng dụng

- Tạo ô nhập nội dung văn bản.
- Thiết kế ba nút Sao chép, Dán và Xóa.
- Hiển thị nội dung được dán từ Clipboard.
- Tự động ẩn bàn phím sau khi sao chép.
- Hiển thị số ký tự của nội dung đang nhập.
- Kiểm tra trường hợp người dùng chưa nhập nội dung.
- Hiển thị thông báo sau mỗi thao tác.
- Tạo hiệu ứng động khi nhấn nút.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- Expo Clipboard
- Keyboard API
- Animated API
- useState
- useRef
- Expo Vector Icons
- Flexbox
- StyleSheet

## 6. Mã nguồn và các component

### 6.1. App.js

Component chính của ứng dụng.

- Quản lý trạng thái bằng useState.
- Sử dụng Clipboard.setStringAsync() để sao chép.
- Sử dụng Clipboard.getStringAsync() để dán.
- Sử dụng Keyboard.dismiss() để ẩn bàn phím.
- Kiểm tra nội dung trống bằng trim().
- Xử lý chức năng xóa nội dung.
- Kết hợp các component thành ứng dụng hoàn chỉnh.

![App.js](IMAGE/01_App.png)

### 6.2. ActionButton.js

Component hiển thị các nút chức năng.

- Hiển thị nút Sao chép, Dán và Xóa.
- Nhận dữ liệu thông qua props.
- Xử lý sự kiện onPress.
- Sử dụng Animated.spring() tạo hiệu ứng nhấn nút.

![ActionButton.js](IMAGE/02_ActionButton.png)

### 6.3. CharacterCount.js

Component hiển thị số ký tự đang nhập.

- Nhận số ký tự thông qua props.
- Tự động cập nhật khi nhập hoặc xóa văn bản.
- Sử dụng text.length để đếm ký tự.

![CharacterCount.js](IMAGE/03_CharacterCount.png)

### 6.4. ClipboardResult.js

Component hiển thị nội dung được dán từ Clipboard.

- Hiển thị nội dung văn bản đã dán.
- Hiển thị số ký tự đã nhận.
- Hiển thị thông báo khi chưa có nội dung.

![ClipboardResult.js](IMAGE/04_ClipboardResult.png)

### 6.5. Header.js

Component hiển thị phần đầu ứng dụng.

- Hiển thị tên ClipboardApp.
- Hiển thị biểu tượng ứng dụng.
- Hiển thị thông tin sinh viên.
- Thiết kế giao diện màu tím pastel.

![Header.js](IMAGE/05_Header.png)

### 6.6. TextInputBox.js

Component tạo ô nhập văn bản.

- Sử dụng TextInput để nhập nội dung.
- Cho phép nhập văn bản nhiều dòng.
- Sử dụng onChangeText để cập nhật nội dung.
- Kết hợp CharacterCount để hiển thị số ký tự.

![TextInputBox.js](IMAGE/06_TextInputBox.png)

## 7. Giao diện ứng dụng

Giao diện được thiết kế theo phong cách hiện đại,
sử dụng nền trắng kết hợp màu tím pastel,
các biểu tượng và hiệu ứng động.

![Giao diện ứng dụng](IMAGE/07_GiaoDien.png)

## 8. Cấu trúc thư mục

```text
React-Native/
└── Bai03/
    └── Bt02/
        ├── Readme.md
        └── IMAGE/
            ├── 01_App.png
            ├── 02_ActionButton.png
            ├── 03_CharacterCount.png
            ├── 04_ClipboardResult.png
            ├── 05_Header.png
            ├── 06_TextInputBox.png
            └── 07_GiaoDien.png
```

## 9. Kết quả thực hiện

Ứng dụng được xây dựng với các chức năng:

- Nhập nội dung văn bản.
- Sao chép văn bản vào Clipboard.
- Dán và hiển thị nội dung từ Clipboard.
- Xóa nội dung trên giao diện.
- Tự động đếm số ký tự.
- Tự động ẩn bàn phím sau khi sao chép.
- Thông báo khi người dùng chưa nhập nội dung.

## 10. Kết luận

Bài tập vận dụng Clipboard API, Keyboard API
và các component trong React Native để xây dựng
ứng dụng sao chép văn bản.

Ứng dụng được thiết kế theo các yêu cầu
của bài thực hành.
