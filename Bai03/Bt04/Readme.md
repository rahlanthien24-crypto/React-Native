# BÀI TẬP 04 – ỨNG DỤNG HỒ SƠ CÁ NHÂN

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: React Native
- Bài 3: Sử dụng các API

## 2. Link ứng dụng Expo

- Tên ứng dụng: ProfileApp
- Link Expo: https://snack.expo.dev/@rahlanthien/profileapp
## 3. Mục tiêu bài tập

Xây dựng ứng dụng quản lý hồ sơ cá nhân
bằng React Native.

Sử dụng AsyncStorage để lưu trữ, đọc lại,
cập nhật và xóa thông tin sinh viên trên thiết bị.

## 4. Chức năng của ứng dụng

- Nhập mã sinh viên.
- Nhập họ và tên.
- Nhập lớp.
- Nhập địa chỉ email.
- Nhập sở thích.
- Kiểm tra dữ liệu bắt buộc.
- Kiểm tra định dạng email.
- Lưu hồ sơ bằng AsyncStorage.
- Tự động đọc hồ sơ khi mở lại ứng dụng.
- Cho phép cập nhật hồ sơ.
- Cho phép xóa hồ sơ.
- Hiển thị hộp thoại xác nhận trước khi xóa.
- Hiển thị thông báo kết quả thao tác.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- AsyncStorage
- TextInput
- Pressable
- Modal
- Animated API
- Keyboard API
- useState
- useEffect
- useRef
- Props
- StyleSheet

## 6. Mã nguồn và các component

### 6.1. App.js

Component chính của ứng dụng.

- Quản lý trạng thái bằng useState.
- Sử dụng useEffect để tự động đọc hồ sơ.
- Sử dụng AsyncStorage.setItem() để lưu dữ liệu.
- Sử dụng AsyncStorage.getItem() để đọc dữ liệu.
- Sử dụng AsyncStorage.removeItem() để xóa dữ liệu.
- Sử dụng JSON.stringify() và JSON.parse().
- Kiểm tra dữ liệu bắt buộc trước khi lưu.
- Kết hợp các component thành ứng dụng hoàn chỉnh.

![App.js](IMAGE/01_App.png)

### 6.2. ActionButton.js

Component hiển thị các nút chức năng.

- Hiển thị nút Lưu hồ sơ.
- Hiển thị nút Cập nhật hồ sơ.
- Hiển thị nút Xóa hồ sơ.
- Sử dụng Pressable để xử lý sự kiện.
- Sử dụng Animated.spring() tạo hiệu ứng nhấn nút.
- Nhận dữ liệu thông qua props.

![ActionButton.js](IMAGE/02_ActionButton.png)

### 6.3. ConfirmDialog.js

Component hiển thị hộp thoại xác nhận xóa.

- Sử dụng Modal để hiển thị hộp thoại.
- Hiển thị nội dung xác nhận xóa hồ sơ.
- Có hai lựa chọn Đồng ý và Hủy bỏ.
- Chỉ xóa dữ liệu khi người dùng đồng ý.
- Sử dụng hiệu ứng fade.

![ConfirmDialog.js](IMAGE/03_ConfirmDialog.png)

### 6.4. Header.js

Component hiển thị phần đầu ứng dụng.

- Hiển thị tiêu đề ProfileApp.
- Hiển thị biểu tượng hồ sơ.
- Hiển thị họ tên và mã sinh viên đã lưu.
- Hiển thị trạng thái lưu hồ sơ.
- Thiết kế giao diện màu xanh navy.

![Header.js](IMAGE/04_Header.png)

### 6.5. ProfileCard.js

Component hiển thị thông tin hồ sơ đã lưu.

- Hiển thị mã sinh viên.
- Hiển thị họ và tên.
- Hiển thị lớp.
- Hiển thị email.
- Hiển thị sở thích.
- Hiển thị thông báo khi chưa có dữ liệu.

![ProfileCard.js](IMAGE/05_ProfileCard.png)

### 6.6. ProfileForm.js

Component tạo form nhập thông tin sinh viên.

- Sử dụng TextInput để nhập dữ liệu.
- Tạo năm trường thông tin sinh viên.
- Sử dụng onChangeText để cập nhật dữ liệu.
- Đánh dấu các trường bắt buộc.
- Cho phép nhập sở thích nhiều dòng.
- Sử dụng bàn phím phù hợp với trường email.

![ProfileForm.js](IMAGE/06_ProfileForm.png)

## 7. Giao diện ứng dụng

Giao diện được thiết kế theo phong cách hiện đại,
sử dụng màu xanh navy kết hợp xanh bạc hà,
các ô nhập liệu và thẻ thông tin bo góc.

![Giao diện ProfileApp](IMAGE/07_GiaoDien.png)

## 8. Các thao tác với AsyncStorage

### 8.1. Lưu và cập nhật hồ sơ

```javascript
await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(data)
);
```

### 8.2. Đọc hồ sơ đã lưu

```javascript
const data = await AsyncStorage.getItem(
  STORAGE_KEY
);
```

### 8.3. Xóa hồ sơ

```javascript
await AsyncStorage.removeItem(
  STORAGE_KEY
);
```

### 8.4. Tự động đọc hồ sơ khi mở ứng dụng

```javascript
useEffect(() => {
  loadProfile();
}, []);
```

## 9. Cấu trúc thư mục nộp bài

```text
React-Native/
└── Bai03/
    └── Bt04/
        ├── Readme.md
        └── IMAGE/
            ├── 01_App.png
            ├── 02_ActionButton.png
            ├── 03_ConfirmDialog.png
            ├── 04_Header.png
            ├── 05_ProfileCard.png
            ├── 06_ProfileForm.png
            └── 07_GiaoDien.png
```

## 10. Kết quả dự kiến

- Nhập đầy đủ thông tin sinh viên.
- Kiểm tra dữ liệu trước khi lưu.
- Lưu hồ sơ bằng AsyncStorage.
- Tự động hiển thị hồ sơ khi mở lại ứng dụng.
- Cập nhật thông tin hồ sơ.
- Hiển thị hộp thoại xác nhận xóa.
- Xóa hồ sơ khỏi bộ nhớ thiết bị.
- Hiển thị thông báo kết quả thao tác.

## 11. Kết luận

Bài tập vận dụng AsyncStorage, useState,
useEffect và các component trong React Native
để xây dựng ứng dụng quản lý hồ sơ cá nhân.

Ứng dụng được thiết kế theo các yêu cầu
của bài thực hành.
