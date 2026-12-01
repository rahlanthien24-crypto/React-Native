# BÀI TẬP 08 – ỨNG DỤNG KHÁM PHÁ ĐỊA ĐIỂM DU LỊCH

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: React Native
- Bài 2: Xây dựng giao diện ứng dụng với React Native

## 2. Link ứng dụng Expo

- Tên ứng dụng: TravellingApp
- Link Expo: https://snack.expo.dev/@rahlanthien/dec63b

## 3. Mục tiêu bài tập

Xây dựng ứng dụng khám phá các địa điểm du lịch
Việt Nam có nhiều màn hình và khu vực chức năng.

Kết hợp Tab Navigation, Drawer Navigation và
Stack Navigation để điều hướng trong ứng dụng.

## 4. Chức năng của ứng dụng

- Hiển thị trang chủ với banner du lịch.
- Hiển thị danh sách 6 địa điểm du lịch.
- Lọc địa điểm theo danh mục.
- Xem thông tin chi tiết địa điểm.
- Thêm và bỏ địa điểm yêu thích.
- Hiển thị danh sách địa điểm yêu thích.
- Hiển thị thông tin cá nhân.
- Chuyển màn hình bằng Tab Navigation.
- Mở menu bằng Drawer Navigation tùy chỉnh.
- Xem chi tiết bằng Stack Navigation.
- Hiển thị màn hình Giới thiệu, Cài đặt và Liên hệ.
- Gửi nội dung góp ý giả lập.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- Expo SDK 54
- React Navigation
- Tab Navigation
- DrawerRouter
- Stack Navigation
- FlatList
- Flexbox
- Modal
- Pressable
- TextInput
- Context API
- useState
- Props
- StyleSheet

## 6. Danh sách địa điểm du lịch

| STT | Địa điểm | Danh mục |
|---|---|---|
| 1 | Nha Trang | Biển |
| 2 | Đà Lạt | Núi |
| 3 | Hạ Long | Biển |
| 4 | Hội An | Thành phố |
| 5 | Sa Pa | Núi |
| 6 | Phú Quốc | Biển |

## 7. Mã nguồn và các component

### 7.1. App.js

Component chính của ứng dụng.

- Khởi tạo NavigationContainer.
- Sử dụng Native Stack Navigation.
- Sử dụng Bottom Tab Navigation.
- Xây dựng Drawer Navigation tùy chỉnh bằng DrawerRouter.
- Kết hợp các màn hình của ứng dụng.
- Sử dụng FavoriteProvider để quản lý dữ liệu yêu thích.

![App.js](IMAGE/01_App.png)

### 7.2. CategoryList.js

Component hiển thị danh mục du lịch.

- Hiển thị các danh mục Tất cả, Biển, Núi và Thành phố.
- Sử dụng Pressable để lựa chọn danh mục.
- Thay đổi màu sắc khi chọn danh mục.
- Truyền dữ liệu thông qua props.

![CategoryList.js](IMAGE/02_CategoryList.png)

### 7.3. DestinationCard.js

Component hiển thị thẻ địa điểm du lịch.

- Hiển thị hình ảnh và tên địa điểm.
- Hiển thị vị trí và đánh giá minh họa.
- Có chức năng thêm hoặc bỏ yêu thích.
- Mở màn hình chi tiết địa điểm.

![DestinationCard.js](IMAGE/03_DestinationCard.png)

### 7.4. FavoriteCard.js

Component hiển thị địa điểm yêu thích.

- Hiển thị hình ảnh địa điểm.
- Hiển thị tên, vị trí và đánh giá.
- Cho phép bỏ địa điểm khỏi danh sách yêu thích.
- Cho phép mở màn hình chi tiết.

![FavoriteCard.js](IMAGE/04_FavoriteCard.png)

### 7.5. ProfileInfo.js

Component hiển thị thông tin cá nhân.

- Hiển thị họ tên sinh viên.
- Hiển thị mã sinh viên và lớp.
- Hiển thị số lượng địa điểm yêu thích.
- Thiết kế giao diện thông tin cá nhân.

![ProfileInfo.js](IMAGE/05_ProfileInfo.png)

### 7.6. TravelHeader.js

Component hiển thị phần đầu trang chủ.

- Hiển thị tiêu đề Khám phá Việt Nam.
- Hiển thị banner du lịch.
- Sử dụng ImageBackground.
- Hiển thị nội dung giới thiệu ứng dụng.

![TravelHeader.js](IMAGE/06_TravelHeader.png)

### 7.7. FavoriteContext.js

Quản lý dữ liệu yêu thích dùng chung.

- Sử dụng createContext().
- Sử dụng useContext() và useState().
- Thêm và xóa địa điểm yêu thích.
- Đồng bộ danh sách giữa các màn hình.

![FavoriteContext.js](IMAGE/07_FavoriteContext.png)

### 7.8. destinations.js

File lưu trữ dữ liệu địa điểm du lịch.

- Khởi tạo danh sách 6 địa điểm.
- Lưu mã, tên, vị trí và danh mục.
- Lưu đường dẫn hình ảnh trực tuyến.
- Lưu nội dung mô tả địa điểm.

![destinations.js](IMAGE/08_destinations.png)

### 7.9. AboutScreen.js

Màn hình giới thiệu ứng dụng.

- Hiển thị tên TravellingApp.
- Giới thiệu mục đích của ứng dụng.
- Hiển thị các chức năng chính.
- Hiển thị thông tin sinh viên thực hiện.

![AboutScreen.js](IMAGE/09_AboutScreen.png)

### 7.10. ContactScreen.js

Màn hình liên hệ.

- Hiển thị thông tin liên hệ.
- Tạo ô nhập họ tên.
- Tạo ô nhập nội dung góp ý.
- Kiểm tra dữ liệu chưa được nhập.
- Hiển thị thông báo gửi góp ý giả lập.

![ContactScreen.js](IMAGE/10_ContactScreen.png)

### 7.11. DetailScreen.js

Màn hình chi tiết địa điểm du lịch.

- Nhận dữ liệu thông qua route.params.
- Hiển thị hình ảnh địa điểm.
- Hiển thị tên, vị trí và nội dung giới thiệu.
- Cho phép thêm hoặc bỏ yêu thích.
- Có chức năng quay lại màn hình trước.

![DetailScreen.js](IMAGE/11_DetailScreen.png)

### 7.12. FavoriteScreen.js

Màn hình danh sách yêu thích.

- Sử dụng FlatList để hiển thị danh sách.
- Sử dụng FavoriteCard cho từng địa điểm.
- Hiển thị số lượng địa điểm đã lưu.
- Hiển thị thông báo khi danh sách trống.

![FavoriteScreen.js](IMAGE/12_FavoriteScreen.png)

### 7.13. HomeScreen.js

Màn hình trang chủ.

- Hiển thị banner du lịch.
- Hiển thị danh sách địa điểm bằng FlatList.
- Sử dụng TravelHeader và CategoryList.
- Sử dụng DestinationCard.
- Lọc địa điểm theo danh mục.
- Điều hướng đến màn hình chi tiết.

![HomeScreen.js](IMAGE/13_HomeScreen.png)

### 7.14. ProfileScreen.js

Màn hình thông tin cá nhân.

- Sử dụng component ProfileInfo.
- Hiển thị thông tin sinh viên.
- Hiển thị hồ sơ người dùng.
- Hiển thị phiên bản ứng dụng.

![ProfileScreen.js](IMAGE/14_ProfileScreen.png)

### 7.15. SettingsScreen.js

Màn hình cài đặt ứng dụng.

- Sử dụng Switch để bật hoặc tắt trạng thái.
- Cài đặt thông báo minh họa.
- Cài đặt gợi ý du lịch minh họa.
- Cài đặt âm thanh minh họa.
- Hiển thị ngôn ngữ và phiên bản ứng dụng.

![SettingsScreen.js](IMAGE/15_SettingsScreen.png)

## 8. Giao diện ứng dụng

Ứng dụng được thiết kế theo chủ đề khám phá Việt Nam,
sử dụng màu xanh biển kết hợp nền trắng, hình ảnh
du lịch và các thẻ địa điểm bo góc.

![Giao diện TravellingApp](IMAGE/16_GiaoDien.png)

## 9. Hệ thống điều hướng

### 9.1. Tab Navigation

Gồm ba màn hình chính:

- Trang chủ.
- Yêu thích.
- Cá nhân.

### 9.2. Drawer Navigation

Sử dụng DrawerRouter kết hợp Modal để tạo
menu điều hướng tùy chỉnh.

Các mục trong menu:

- Trang chủ.
- Giới thiệu.
- Cài đặt.
- Liên hệ.

### 9.3. Stack Navigation

- Chuyển từ trang chủ đến màn hình chi tiết.
- Chuyển từ danh sách yêu thích đến chi tiết.
- Quay lại màn hình trước bằng navigation.goBack().

## 10. Cấu trúc thư mục nộp bài

```text
React-Native/
└── Bai02/
    └── Bt08/
        ├── Readme.md
        └── IMAGE/
            ├── 01_App.png
            ├── 02_CategoryList.png
            ├── 03_DestinationCard.png
            ├── 04_FavoriteCard.png
            ├── 05_ProfileInfo.png
            ├── 06_TravelHeader.png
            ├── 07_FavoriteContext.png
            ├── 08_destinations.png
            ├── 09_AboutScreen.png
            ├── 10_ContactScreen.png
            ├── 11_DetailScreen.png
            ├── 12_FavoriteScreen.png
            ├── 13_HomeScreen.png
            ├── 14_ProfileScreen.png
            ├── 15_SettingsScreen.png
            └── 16_GiaoDien.png
```

## 11. Kết quả dự kiến

- Hiển thị đầy đủ 6 địa điểm du lịch.
- Điều hướng giữa các màn hình chính và phụ.
- Xem thông tin chi tiết địa điểm.
- Thêm và bỏ địa điểm yêu thích.
- Hiển thị thông tin cá nhân.
- Sử dụng menu Drawer tùy chỉnh.
- Tổ chức các component riêng biệt.

Dữ liệu yêu thích được lưu trong phiên sử dụng.
Các chức năng cài đặt và gửi góp ý là giả lập.

## 12. Kết luận

Bài tập vận dụng Tab Navigation, DrawerRouter,
Stack Navigation, FlatList, Flexbox và Context API
để xây dựng ứng dụng du lịch nhiều màn hình.

Ứng dụng được tổ chức thành các component riêng,
giúp mã nguồn dễ quản lý và mở rộng.
