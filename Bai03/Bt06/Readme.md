# BÀI 3 – BT06: ỨNG DỤNG QUẢN LÝ GHI CHÚ OFFLINE

## 1. Thông tin sinh viên

- **Họ và tên:** Rah Lan Thiên
- **Mã sinh viên:** CDCNTT18A30
- **Lớp:** CD-CNT18A
- **Môn học:** Lập trình React Native
- **Bài học:** Bài 3 – Sử dụng các API
- **Bài tập:** BT06 – Xây dựng ứng dụng quản lý ghi chú Offline
- **Tên ứng dụng:** OfflineNoteApp
- **Tên giao diện:** MIDNIGHT NOTES

## 2. Giới thiệu ứng dụng

OfflineNoteApp là ứng dụng quản lý ghi chú cá nhân được xây dựng bằng React Native trên nền tảng Expo Snack.

Ứng dụng có giao diện MIDNIGHT NOTES với tông màu xanh đen kết hợp tím, giúp người dùng ghi chép nội dung, sắp xếp ghi chú và quản lý thông tin học tập, công việc hằng ngày.

Ứng dụng sử dụng AsyncStorage để lưu dữ liệu trên thiết bị, không cần kết nối máy chủ hoặc cơ sở dữ liệu trực tuyến.

## 3. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa tiêu đề và nội dung ghi chú.
- Xóa ghi chú có hộp thoại xác nhận.
- Tìm kiếm theo tiêu đề và nội dung.
- Phân loại ghi chú theo danh mục.
- Đánh dấu ghi chú quan trọng.
- Sao chép nội dung ghi chú vào Clipboard.
- Dán nội dung từ Clipboard.
- Tự động lưu bản nháp khi người dùng đang soạn.
- Sử dụng AppState để lưu bản nháp khi ứng dụng chuyển xuống background.
- Khôi phục bản nháp khi mở lại ứng dụng.
- Lưu dữ liệu offline bằng AsyncStorage.
- Sử dụng PanResponder để xử lý thao tác vuốt trái và vuốt phải.

## 4. Các API sử dụng

| API | Chức năng |
|---|---|
| AsyncStorage | Lưu danh sách ghi chú và bản nháp trên thiết bị |
| AppState | Theo dõi trạng thái ứng dụng khi chuyển background |
| Clipboard | Sao chép và dán văn bản |
| Keyboard | Ẩn bàn phím khi thao tác |
| PanResponder | Xử lý vuốt trái và vuốt phải trên ghi chú |
| Alert | Hiển thị thông báo và xác nhận xóa trên thiết bị |

### 4.1. AsyncStorage

AsyncStorage được sử dụng để lưu danh sách ghi chú và nội dung bản nháp dưới dạng JSON.

Các phương thức sử dụng:

- `AsyncStorage.setItem()`
- `AsyncStorage.getItem()` và `AsyncStorage.multiGet()`
- `AsyncStorage.removeItem()`

### 4.2. AppState

AppState theo dõi trạng thái ứng dụng. Khi ứng dụng chuyển xuống background hoặc inactive, nội dung bản nháp được lưu vào AsyncStorage.

### 4.3. Clipboard

Ứng dụng sử dụng thư viện `expo-clipboard` với các phương thức:

- `Clipboard.setStringAsync()`: Sao chép nội dung.
- `Clipboard.getStringAsync()`: Đọc nội dung Clipboard để dán.

### 4.4. Keyboard

Sử dụng `Keyboard.dismiss()` để ẩn bàn phím sau một số thao tác.

### 4.5. PanResponder

- Vuốt sang trái: Yêu cầu xác nhận xóa ghi chú.
- Vuốt sang phải: Thay đổi trạng thái quan trọng.

### 4.6. Alert

Sử dụng `Alert.alert()` để xác nhận xóa trên điện thoại. Ở bản Web, ứng dụng sử dụng hộp thoại xác nhận của trình duyệt.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- React Hooks: `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`
- AsyncStorage
- Expo Clipboard
- GitHub

## 6. Cấu trúc thư mục bài nộp

    Bt06/
    ├── images/
    │   ├── 01_TrangChu.png
    │   ├── 02_ThemGhiChu.png
    │   ├── 03_LuuThanhCong.png
    │   ├── 04_SuaGhiChu.png
    │   ├── 05_XoaGhiChu.png
    │   ├── 06_TimKiem.png
    │   ├── 07_PhanLoai.png
    │   ├── 08_SaoChep.png
    │   ├── 09_DanClipboard.png
    │   ├── 10_DanhDauQuanTrong.png
    │   ├── 11_LuuBanNhap.png
    │   ├── 12_KhoiPhucBanNhap.png
    │   └── 13_DuLieuOffline.png
    ├── App.js
    ├── package.json
    └── Readme.md

## 7. Hướng dẫn chạy ứng dụng

### 7.1. Mở Expo Snack

Truy cập:

https://snack.expo.dev

### 7.2. Tên ứng dụng

**OfflineNoteApp**

### 7.3. Cài đặt thư viện

Ứng dụng đã được thực hiện trên Expo Snack SDK 56.

Các thư viện cần thiết:

    @react-native-async-storage/async-storage
    expo-clipboard

### 7.4. Chạy ứng dụng

1. Mở Expo Snack.
2. Mở file `App.js`.
3. Kiểm tra các thư viện trong `package.json`.
4. Chọn Web để chạy ứng dụng trên trình duyệt.
5. Có thể sử dụng Expo Go để chạy trên điện thoại.

### 7.5. Link ứng dụng Expo Snack

**Link OfflineNoteApp:**

https://snack.expo.dev/@rahlanthien/0bf6d0

**Lưu ý:** Link trên là bản OfflineNoteApp đã được lưu trên tài khoản Expo Snack của Rah Lan Thiên.

## 8. Mô tả các Component

### 8.1. Component App

Là thành phần chính của ứng dụng.

Chức năng:
- Quản lý danh sách ghi chú.
- Quản lý bản nháp.
- Tìm kiếm và lọc ghi chú.
- Lưu và khôi phục dữ liệu offline.
- Điều khiển màn hình trang chủ và soạn thảo.

### 8.2. Component Button

Hiển thị các nút chức năng như:
- Tạo ghi chú mới.
- Lưu ghi chú.
- Sao chép.
- Dán Clipboard.

### 8.3. Component Chip

Hiển thị các nút phân loại và lọc ghi chú.

Các danh mục:
- Học tập.
- Công việc.
- Cá nhân.
- Ý tưởng.

### 8.4. Component NoteCard

Hiển thị thông tin của một ghi chú:
- Danh mục.
- Tiêu đề.
- Nội dung.
- Thời gian cập nhật.
- Trạng thái quan trọng.
- Các nút Sửa, Sao chép và Xóa.

Component sử dụng PanResponder để nhận thao tác vuốt.

## 9. Các chức năng đã kiểm thử

| STT | Chức năng | Kết quả |
|---|---|---|
| 1 | Hiển thị trang chủ | Thành công |
| 2 | Thêm ghi chú | Thành công |
| 3 | Lưu ghi chú | Thành công |
| 4 | Sửa ghi chú | Thành công |
| 5 | Hiển thị hộp thoại xác nhận xóa | Thành công |
| 6 | Tìm kiếm ghi chú | Thành công |
| 7 | Phân loại ghi chú | Thành công |
| 8 | Sao chép nội dung vào Clipboard | Thành công |
| 9 | Dán nội dung bằng Ctrl + V trên Web | Thành công |
| 10 | Đánh dấu quan trọng bằng nút ngôi sao | Thành công |
| 11 | Hiển thị bản nháp chưa lưu | Thành công |
| 12 | Khôi phục bản nháp từ trang chủ | Cần đối chiếu ảnh kiểm thử |
| 13 | Khôi phục dữ liệu ghi chú sau khi tải lại | Thành công |
| 14 | Vuốt trái để xóa bằng PanResponder | Chưa kiểm thử thành công |
| 15 | Vuốt phải để đánh dấu quan trọng | Chưa kiểm thử thành công |
| 16 | Dán bằng nút Clipboard trên Web | Bị hạn chế quyền truy cập Clipboard |
| 17 | Tự động lưu khi chuyển ứng dụng xuống background | Cần kiểm thử thêm trên điện thoại |

## 10. Hình ảnh minh chứng

### 10.1. Ảnh 01 – Trang chủ

![Trang chủ MIDNIGHT NOTES](images/01_TrangChu.png)

### 10.2. Ảnh 02 – Giao diện thêm ghi chú

![Thêm ghi chú](images/02_ThemGhiChu.png)

### 10.3. Ảnh 03 – Lưu ghi chú thành công

![Lưu thành công](images/03_LuuThanhCong.png)

### 10.4. Ảnh 04 – Chỉnh sửa ghi chú

![Sửa ghi chú](images/04_SuaGhiChu.png)

### 10.5. Ảnh 05 – Xác nhận xóa ghi chú

![Xác nhận xóa](images/05_XoaGhiChu.png)

### 10.6. Ảnh 06 – Tìm kiếm ghi chú

![Tìm kiếm ghi chú](images/06_TimKiem.png)

### 10.7. Ảnh 07 – Phân loại ghi chú

![Phân loại ghi chú](images/07_PhanLoai.png)

### 10.8. Ảnh 08 – Sao chép nội dung

![Sao chép Clipboard](images/08_SaoChep.png)

### 10.9. Ảnh 09 – Dán Clipboard

![Dán văn bản](images/09_DanClipboard.png)

Ảnh minh chứng thao tác dán văn bản bằng bàn phím Ctrl + V trên bản Web. Chức năng dán bằng nút Clipboard chưa được xác nhận do trình duyệt hạn chế quyền đọc Clipboard.

### 10.10. Ảnh 10 – Đánh dấu ghi chú quan trọng

![Đánh dấu quan trọng](images/10_DanhDauQuanTrong.png)

Ảnh minh chứng thao tác đánh dấu bằng nút ngôi sao. Chưa phải minh chứng thao tác vuốt phải.

### 10.11. Ảnh 11 – Lưu bản nháp

![Lưu bản nháp](images/12_LuuBanNhap.png)

### 10.12. Ảnh 12 – Khôi phục bản nháp

![Khôi phục bản nháp](images/13_KhoiPhucBanNhap.png)

### 10.13. Ảnh 13 – Dữ liệu Offline

![Dữ liệu offline](images/14_DuLieuOffline.png)


### 10.14. Ảnh 15 – Mã nguồn sử dụng các API

![Code API](images/14_CodeAPI.png)

Ảnh minh chứng phần khai báo các API trong App.js gồm AsyncStorage, AppState, Clipboard, Keyboard, PanResponder và Alert.


Ảnh minh chứng các ghi chú được giữ lại khi tải lại ứng dụng đã lưu trên Expo Snack.

## 11. Đánh giá mức độ đáp ứng yêu cầu giáo viên

| Yêu cầu | Tình trạng |
|---|---|
| Thêm, sửa, xóa ghi chú | Đã thực hiện |
| Tìm kiếm ghi chú | Đã thực hiện |
| Phân loại ghi chú | Đã thực hiện |
| Lưu dữ liệu bằng AsyncStorage | Đã thực hiện |
| Khôi phục ghi chú đã lưu | Đã kiểm tra trên Web |
| Tự động lưu khi chuyển background | Đã lập trình, cần kiểm thử thêm |
| Khôi phục bản nháp | Đã lập trình, cần xác nhận kiểm thử đầy đủ |
| Sao chép Clipboard | Đã kiểm thử thành công |
| Dán Clipboard bằng nút ứng dụng | Chưa kiểm thử thành công trên Web |
| Vuốt trái để xóa | Đã lập trình, chưa kiểm thử thành công |
| Vuốt phải đánh dấu quan trọng | Đã lập trình, chưa kiểm thử thành công |
| Xác nhận trước khi xóa | Đã kiểm thử thành công |
| Sử dụng đủ 6 API | Đã tích hợp trong mã nguồn |

## 12. Ghi chú

Ứng dụng sử dụng AsyncStorage để lưu dữ liệu cục bộ trên thiết bị.

Dữ liệu của phiên bản Web và điện thoại được lưu riêng, vì vậy ghi chú trên Web không tự động xuất hiện trên điện thoại.

Khi xóa dữ liệu ứng dụng hoặc bộ nhớ trang web, các ghi chú đã lưu có thể bị mất.

Thao tác vuốt bằng PanResponder cần được kiểm thử trên thiết bị có màn hình cảm ứng.

Chức năng đọc Clipboard trên bản Web có thể bị trình duyệt hạn chế quyền truy cập.

## 13. Kết luận

Qua bài thực hành, tôi đã xây dựng ứng dụng OfflineNoteApp với giao diện MIDNIGHT NOTES bằng React Native và Expo Snack.

Ứng dụng hỗ trợ thêm, sửa, xóa, tìm kiếm, phân loại và lưu ghi chú offline.

Tôi đã thực hành sử dụng AsyncStorage, AppState, Clipboard, Keyboard, PanResponder và Alert để xử lý các chức năng của ứng dụng.

Các chức năng cơ bản đã được kiểm tra trên Expo Snack. Một số thao tác liên quan đến vuốt cảm ứng, Clipboard và chuyển background vẫn cần kiểm thử bổ sung trên điện thoại để xác nhận đầy đủ.

---

**Sinh viên thực hiện:** Rah Lan Thiên  
**Mã sinh viên:** CDCNTT18A30  
**Lớp:** CD-CNT18A

