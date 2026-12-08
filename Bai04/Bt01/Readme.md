# BÀI 4 – BT01: SETTINGSAPP

## 1. Giới thiệu ứng dụng

**Tên ứng dụng:** SettingsApp – THIÊN SETTINGS

**Sinh viên:** Rah Lan Thiên

**Lớp:** CD-CNTT18A

**Bài thực hành:** Bài 4 – Cơ sở dữ liệu và lưu trữ trên thiết bị di động

SettingsApp là ứng dụng cài đặt cá nhân được xây dựng bằng React Native trên Expo Snack. Ứng dụng cho phép người dùng thay đổi thông tin cá nhân và các tùy chọn giao diện. Dữ liệu được lưu trên thiết bị bằng AsyncStorage.

## 2. Các chức năng chính

- Nhập và chỉnh sửa họ tên, email.
- Thay đổi ngôn ngữ Tiếng Việt hoặc English.
- Tùy chỉnh cỡ chữ Nhỏ, Vừa, Lớn.
- Chuyển đổi giữa giao diện sáng và tối.
- Bật/tắt thông báo bằng Switch.
- Lưu cấu hình bằng AsyncStorage.
- Tự động khôi phục cấu hình khi mở lại ứng dụng.
- Khôi phục cài đặt mặc định.
- Hiển thị hộp thoại xác nhận trước khi đặt lại.
- Kiểm tra thông tin đầu vào và xử lý lỗi lưu dữ liệu.

## 3. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- React Hooks: useState, useEffect
- AsyncStorage
- TextInput, Switch, Pressable, ScrollView, Alert

## 4. Link ứng dụng Expo Snack

[SettingsApp – Expo Snack](https://snack.expo.dev/@rahlanthien/3ca2a3)

## 5. Hướng dẫn chạy ứng dụng

1. Truy cập liên kết Expo Snack phía trên.
2. Chọn Web hoặc mở ứng dụng bằng Expo Go.
3. Chỉnh sửa thông tin cá nhân.
4. Thay đổi ngôn ngữ, cỡ chữ, giao diện và thông báo.
5. Nhấn Lưu cài đặt.
6. Tải lại ứng dụng để kiểm tra khả năng khôi phục dữ liệu.
7. Nhấn Khôi phục mặc định để kiểm tra hộp thoại xác nhận.

## 6. Mã nguồn và các component

**App.js:** Chứa giao diện chính, quản lý trạng thái, lưu và khôi phục cài đặt.

**SettingCard:** Hiển thị từng nhóm cài đặt.

**SettingInput:** Nhập họ tên và email.

**OptionSelector:** Lựa chọn ngôn ngữ và cỡ chữ.

**SwitchSetting:** Bật/tắt giao diện tối và thông báo.

**AsyncStorage.setItem():** Lưu cấu hình.

**AsyncStorage.getItem():** Đọc và khôi phục cấu hình đã lưu.

**resetSettings():** Khôi phục cấu hình mặc định.

**confirmReset():** Hiển thị hộp thoại xác nhận đặt lại.

## 7. Hình ảnh minh chứng

### Ảnh 01 – Hộp thoại xác nhận khôi phục
![Ảnh 01](images/01_XacNhanKhoiPhuc.png)

### Ảnh 02 – Trang chủ SettingsApp
![Ảnh 02](images/02_TrangChu.png)

### Ảnh 03 – Giao diện tối
![Ảnh 03](images/03_GiaoDienToi.png)

### Ảnh 04 – Giao diện sáng
![Ảnh 04](images/04_GiaoDienSang.png)

### Ảnh 05 – Chuyển ngôn ngữ English
![Ảnh 05](images/05_NgonNguEnglish.png)

### Ảnh 06 – Thay đổi cỡ chữ lớn
![Ảnh 06](images/06_CoChuLon.png)

### Ảnh 07 – Tắt thông báo
![Ảnh 07](images/07_TatThongBao.png)

### Ảnh 08 – Lưu cài đặt thành công
![Ảnh 08](images/08_LuuCaiDat.png)

### Ảnh 09 – Khôi phục dữ liệu
![Ảnh 09](images/09_KhoiPhucDuLieu.png)

### Ảnh 10 – Code lưu AsyncStorage
![Ảnh 10](images/10_CodeAsyncStorage.png)

### Ảnh 11 – Code khôi phục dữ liệu
![Ảnh 11](images/11_CodeKhoiPhucDuLieu.png)

### Ảnh 12 – Code khôi phục mặc định
![Ảnh 12](images/12_CodeKhoiPhucMacDinh.png)

## 8. Kết quả kiểm thử

Ứng dụng đã được kiểm tra các thao tác nhập thông tin, thay đổi ngôn ngữ, cỡ chữ, giao diện, thông báo, lưu cài đặt và khôi phục mặc định.

Dữ liệu được thiết kế để tự động lưu bằng AsyncStorage và khôi phục khi mở lại ứng dụng.

## 9. Kết luận

SettingsApp đã xây dựng các chức năng cài đặt cá nhân theo yêu cầu bài thực hành. Ứng dụng có giao diện trực quan, hỗ trợ chế độ sáng/tối, tùy chỉnh thông tin và lưu cấu hình trên thiết bị.

**Người thực hiện: Rah Lan Thiên**

