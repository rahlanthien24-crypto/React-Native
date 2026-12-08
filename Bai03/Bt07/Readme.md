# GPSApp – THIÊN JOURNEY

## 1. Giới thiệu ứng dụng

GPSApp là ứng dụng nhật ký hành trình GPS được xây dựng bằng React Native và Expo Snack.

Ứng dụng cho phép lấy vị trí hiện tại, ghi lại hành trình di chuyển, tính tổng quãng đường, lưu lịch sử và sao chép thông tin hành trình.

## 2. Chức năng chính

- Yêu cầu quyền truy cập vị trí.
- Hiển thị vĩ độ, kinh độ, độ chính xác và thời gian cập nhật.
- Bắt đầu và kết thúc hành trình.
- Theo dõi vị trí GPS trong quá trình di chuyển.
- Tính tổng quãng đường di chuyển.
- Lưu lịch sử bằng AsyncStorage.
- Khôi phục lịch sử khi mở lại ứng dụng.
- Sao chép thông tin hành trình bằng Clipboard.
- Xử lý lỗi và trường hợp từ chối quyền GPS.
- Quản lý trạng thái ứng dụng bằng AppState.

## 3. Công nghệ sử dụng

- React Native
- Expo Snack
- expo-location
- expo-clipboard
- AsyncStorage
- AppState
- React Hooks

## 4. Link chạy ứng dụng

[GPSApp – Expo Snack](https://snack.expo.dev/@rahlanthien/gpsapp)

## 5. Hướng dẫn chạy

1. Mở liên kết Expo Snack.
2. Chọn Web hoặc Android/iOS.
3. Cấp quyền truy cập vị trí.
4. Nhấn nút lấy vị trí hiện tại.
5. Bắt đầu hành trình và kết thúc để lưu lịch sử.
6. Xem lịch sử hoặc sao chép thông tin hành trình.

## 6. Hình ảnh minh chứng

### Ảnh 01 – Giao diện trang chủ
![Trang chủ](images/01_TrangChu.png)

### Ảnh 02 – Quyền truy cập GPS
![Quyền vị trí](images/02_QuyenViTri.png)

### Ảnh 03 – Vị trí hiện tại
![Vị trí hiện tại](images/03_ViTriHienTai.png)

### Ảnh 04 – Bắt đầu hành trình
![Bắt đầu hành trình](images/04_BatDauHanhTrinh.png)

### Ảnh 05 – Lưu hành trình
![Lưu hành trình](images/05_LuuHanhTrinh.png)

### Ảnh 06 – Sao chép hành trình
![Sao chép](images/06_SaoChepHanhTrinh.png)

### Ảnh 07 – Lịch sử hành trình
![Lịch sử](images/07_LichSuHanhTrinh.png)

### Ảnh 08 – Dữ liệu Offline
![Dữ liệu Offline](images/08_DuLieuOffline.png)

### Ảnh 09 – Code API
![Code API](images/09_CodeAPI.png)

### Ảnh 10 – Code tính quãng đường
![Tính quãng đường](images/10_CodeTinhQuangDuong.png)

### Ảnh 11 – Code lưu lịch sử
![Lưu lịch sử](images/11_CodeLuuLichSu.png)

### Ảnh 12 – Code theo dõi GPS
![Theo dõi GPS](images/12_CodeTheoDoiGPS.png)

### Ảnh 13 – Code AppState
![AppState](images/13_CodeAppState.png)

### Ảnh 14 – Code Clipboard
![Clipboard](images/14_CodeClipboard.png)

### Ảnh 15 – Code quyền GPS
![Quyền GPS](images/15_CodeQuyenGPS.png)

## 7. Kết quả thực hiện

Ứng dụng đã chạy thử trên Expo Snack, lấy được vị trí GPS, thực hiện bắt đầu và kết thúc hành trình, lưu lịch sử, khôi phục dữ liệu và sao chép thông tin.

Chức năng tính quãng đường đã được xây dựng trong mã nguồn; cần tiếp tục kiểm thử với hành trình di chuyển thực tế có nhiều điểm GPS.

## 8. Thông tin sinh viên

- Họ tên: Rah Lan Thiên
- Lớp: CD-CNTT18A
- Bài thực hành: Bài 3 – Bài tập 07
- Tên ứng dụng: GPSApp – THIÊN JOURNEY

