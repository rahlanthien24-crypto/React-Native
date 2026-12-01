# BÀI TẬP 07 – ỨNG DỤNG ĐẶT LỊCH DỊCH VỤ

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: React Native
- Bài 2: Xây dựng giao diện ứng dụng với React Native

## 2. Link ứng dụng Expo

- Tên ứng dụng: BookingApp
- Link Expo: https://snack.expo.dev/@rahlanthien/b2f11b

## 3. Mục tiêu bài tập

Xây dựng ứng dụng đặt lịch dịch vụ Barber Shop
gồm nhiều màn hình bằng React Native.

Sử dụng Stack Navigation để điều hướng giữa các
màn hình và truyền dữ liệu trong quá trình đặt lịch.

## 4. Chức năng của ứng dụng

- Hiển thị trang chủ có banner.
- Hiển thị danh sách 6 dịch vụ.
- Hiển thị tên, hình ảnh, thời lượng và giá dịch vụ.
- Xem thông tin chi tiết từng dịch vụ.
- Nhập tên khách hàng.
- Lựa chọn ngày và giờ hẹn.
- Thay đổi thông tin trước khi xác nhận.
- Kiểm tra thông tin chưa được nhập.
- Xác nhận đặt lịch.
- Hiển thị thông tin lịch hẹn.
- Quay lại màn hình trước.
- Trở về trang chủ sau khi đặt lịch.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- Stack Navigation
- TextInput
- Pressable
- Props
- useState
- useEffect
- useRef
- Animated API
- StyleSheet
- ScrollView

## 6. Mã nguồn và các component

### 6.1. App.js

Component chính của ứng dụng.

- Khởi tạo Stack Navigation.
- Sử dụng NavigationContainer.
- Sử dụng createNativeStackNavigator().
- Khai báo bốn màn hình của ứng dụng.
- Thiết lập điều hướng giữa các màn hình.

![App.js](IMAGE/01_App.png)

### 6.2. BookingSummary.js

Component tổng hợp thông tin lịch hẹn.

- Hiển thị tên khách hàng.
- Hiển thị tên dịch vụ.
- Hiển thị ngày và giờ hẹn.
- Hiển thị thời lượng dịch vụ.
- Hiển thị tổng chi phí.

![BookingSummary.js](IMAGE/02_BookingSummary.png)

### 6.3. DateSelector.js

Component lựa chọn ngày đặt lịch.

- Hiển thị danh sách 7 ngày liên tiếp.
- Sử dụng Date để lấy ngày hiện tại.
- Thay đổi màu sắc của ngày được chọn.
- Truyền ngày đã chọn về màn hình đặt lịch.

![DateSelector.js](IMAGE/03_DateSelector.png)

### 6.4. ServiceCard.js

Component hiển thị thẻ dịch vụ.

- Hiển thị hình ảnh dịch vụ.
- Hiển thị tên dịch vụ.
- Hiển thị thời lượng và giá.
- Sử dụng Pressable để xử lý sự kiện nhấn.
- Mở màn hình chi tiết dịch vụ.

![ServiceCard.js](IMAGE/04_ServiceCard.png)

### 6.5. TimeSlot.js

Component lựa chọn khung giờ.

- Hiển thị các khung giờ đặt lịch.
- Nhận dữ liệu thông qua props.
- Thay đổi màu sắc khi chọn giờ.
- Truyền giờ đã chọn về màn hình đặt lịch.

![TimeSlot.js](IMAGE/05_TimeSlot.png)

### 6.6. BookingScreen.js

Màn hình đặt lịch dịch vụ.

- Nhận thông tin dịch vụ từ route.params.
- Sử dụng TextInput để nhập tên khách hàng.
- Sử dụng useState quản lý thông tin đặt lịch.
- Kết hợp DateSelector và TimeSlot.
- Kiểm tra dữ liệu trước khi xác nhận.
- Hiển thị thông tin lịch hẹn.
- Chuyển sang màn hình xác nhận.

![BookingScreen.js](IMAGE/06_BookingScreen.png)

### 6.7. ConfirmationScreen.js

Màn hình xác nhận đặt lịch thành công.

- Nhận dữ liệu từ BookingScreen.
- Hiển thị thông tin khách hàng và lịch hẹn.
- Sử dụng BookingSummary.
- Sử dụng Animated.spring() tạo hiệu ứng.
- Cho phép quay về trang chủ.

![ConfirmationScreen.js](IMAGE/07_ConfirmationScreen.png)

### 6.8. HomeScreen.js

Màn hình trang chủ của ứng dụng.

- Hiển thị banner Barber Shop.
- Hiển thị thông tin sinh viên.
- Khởi tạo danh sách 6 dịch vụ.
- Sử dụng map() để hiển thị danh sách.
- Sử dụng ServiceCard cho từng dịch vụ.
- Truyền dữ liệu đến màn hình chi tiết.

![HomeScreen.js](IMAGE/08_HomeScreen.png)

### 6.9. ServiceDetailScreen.js

Màn hình chi tiết dịch vụ.

- Nhận dữ liệu thông qua route.params.
- Hiển thị hình ảnh và tên dịch vụ.
- Hiển thị thời lượng, giá và mô tả.
- Có nút Đặt lịch ngay.
- Có chức năng quay lại trang chủ.

![ServiceDetailScreen.js](IMAGE/09_ServiceDetailScreen.png)

## 7. Giao diện ứng dụng

Ứng dụng được thiết kế theo chủ đề Thiên Barber Shop,
sử dụng màu đen kết hợp vàng đồng, hình ảnh dịch vụ
và các thành phần giao diện hiện đại.

![Giao diện BookingApp](IMAGE/10_GiaoDien.png)

## 8. Quy trình đặt lịch

1. Mở màn hình trang chủ.
2. Lựa chọn dịch vụ.
3. Xem chi tiết dịch vụ.
4. Nhấn Đặt lịch ngay.
5. Nhập tên khách hàng.
6. Lựa chọn ngày và giờ hẹn.
7. Kiểm tra thông tin lịch hẹn.
8. Nhấn Xác nhận đặt lịch.
9. Hiển thị kết quả đặt lịch.
10. Quay về trang chủ.

## 9. Cấu trúc thư mục

```text
React-Native/
└── Bai02/
    └── Bt07/
        ├── Readme.md
        └── IMAGE/
            ├── 01_App.png
            ├── 02_BookingSummary.png
            ├── 03_DateSelector.png
            ├── 04_ServiceCard.png
            ├── 05_TimeSlot.png
            ├── 06_BookingScreen.png
            ├── 07_ConfirmationScreen.png
            ├── 08_HomeScreen.png
            ├── 09_ServiceDetailScreen.png
            └── 10_GiaoDien.png
```

## 10. Kết quả dự kiến

- Hiển thị danh sách đầy đủ 6 dịch vụ.
- Điều hướng giữa 4 màn hình.
- Lựa chọn ngày và giờ đặt lịch.
- Nhập thông tin khách hàng.
- Kiểm tra và xác nhận thông tin.
- Hiển thị kết quả đặt lịch thành công.

Ứng dụng thực hiện quy trình đặt lịch giả lập,
không sử dụng cơ sở dữ liệu hoặc thanh toán thật.

## 11. Kết luận

Bài tập vận dụng Stack Navigation, truyền tham số,
TextInput, Pressable, props và useState để xây dựng
ứng dụng đặt lịch dịch vụ nhiều màn hình.

Ứng dụng được thiết kế theo các yêu cầu
của bài thực hành.
