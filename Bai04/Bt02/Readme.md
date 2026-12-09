
# BÀI 4 – BT02: NOTEBOOKAPP

## 1. Thông tin bài thực hành

- **Tên ứng dụng:** NotebookApp – THIÊN NOTEBOOK
- **Sinh viên:** Rah Lan Thiên
- **Lớp:** CD-CNTT18A
- **Bài học:** Bài 4 – Cơ sở dữ liệu và lưu trữ trên thiết bị di động
- **Bài tập:** BT02 – Ứng dụng sổ tay cá nhân (My Notebook)

## 2. Giới thiệu ứng dụng

NotebookApp là ứng dụng sổ tay cá nhân được xây dựng bằng React Native trên Expo Snack.

Ứng dụng cho phép thêm, sửa, xóa, tìm kiếm và phân loại ghi chú. Mỗi ghi chú có mã, tiêu đề, nội dung, danh mục và ngày cập nhật.

Ứng dụng sử dụng thư viện expo-file-system để đọc và lưu danh sách ghi chú dưới dạng JSON trên thiết bị di động.

## 3. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa nội dung ghi chú.
- Xóa ghi chú có xác nhận.
- Tìm kiếm ghi chú theo mã, tiêu đề hoặc nội dung.
- Lọc ghi chú theo danh mục.
- Hiển thị danh sách ghi chú bằng FlatList.
- Lưu dữ liệu vào tệp `notes.json`.
- Đọc dữ liệu khi khởi động ứng dụng.
- Sao lưu dữ liệu vào `notes_backup.json`.
- Khôi phục ghi chú từ bản sao lưu.
- Thống kê số lượng ghi chú theo danh mục.
- Kiểm tra dữ liệu JSON không hợp lệ.
- Xử lý trường hợp tệp không tồn tại.
- Tạo 10 ghi chú mẫu để kiểm thử.

## 4. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- expo-file-system
- React Hooks: useState, useEffect, useMemo
- FlatList, TextInput, Pressable, Alert
- JSON

## 5. Link ứng dụng Expo Snack

[NotebookApp – Expo Snack](https://snack.expo.dev/@rahlanthien/notebookapp)

## 6. Hướng dẫn chạy ứng dụng

1. Mở liên kết Expo Snack.
2. Chạy ứng dụng bằng Expo Go trên thiết bị di động tương thích.
3. Chọn **Tạo 10 ghi chú mẫu**.
4. Kiểm tra danh sách và thống kê ghi chú.
5. Thử thêm, sửa, xóa và tìm kiếm.
6. Nhấn **Sao lưu** để lưu bản sao.
7. Xóa toàn bộ ghi chú.
8. Nhấn **Khôi phục** để đọc dữ liệu từ bản sao lưu.
9. Đóng và mở lại ứng dụng để kiểm tra khả năng lưu trữ.

**Lưu ý:** Khi chạy trên Web, ứng dụng sử dụng localStorage để mô phỏng thao tác lưu dữ liệu. Việc đọc và ghi tệp `notes.json` thực tế cần được kiểm thử trên thiết bị di động.

## 7. Mã nguồn và các thành phần

- **App.js:** Quản lý giao diện và chức năng ứng dụng.
- **NoteCard:** Component hiển thị thông tin ghi chú.
- **AppButton:** Component nút thao tác.
- **FlatList:** Hiển thị danh sách ghi chú.
- **readJSON():** Đọc và kiểm tra dữ liệu JSON.
- **writeJSON():** Ghi dữ liệu vào tệp.
- **saveNote():** Thêm hoặc chỉnh sửa ghi chú.
- **deleteNote():** Xóa ghi chú.
- **backupNotes():** Sao lưu dữ liệu.
- **restoreNotes():** Khôi phục dữ liệu.
- **createSamples():** Tạo 10 ghi chú mẫu.

## 8. Hình ảnh minh chứng

### Ảnh 01 – Sao lưu dữ liệu
![Ảnh 01](images/01_SaoLuuDuLieu.png)

### Ảnh 02 – Xóa toàn bộ ghi chú
![Ảnh 02](images/02_XoaToanBoGhiChu.png)

### Ảnh 03 – Khôi phục 10 ghi chú
![Ảnh 03](images/03_KhoiPhuc10GhiChu.png)

### Ảnh 04 – Thống kê 10 ghi chú
![Ảnh 04](images/04_ThongKe10GhiChu.png)

### Ảnh 05 – Thêm ghi chú
![Ảnh 05](images/05_ThemGhiChu.png)

### Ảnh 06 – Sửa ghi chú
![Ảnh 06](images/06_SuaGhiChu.png)

### Ảnh 07 – Xóa ghi chú
![Ảnh 07](images/07_XoaGhiChu.png)

### Ảnh 08 – Tìm kiếm ghi chú
![Ảnh 08](images/08_TimKiemGhiChu.png)

### Ảnh 09 – Lọc theo danh mục
![Ảnh 09](images/09_LocDanhMuc.png)

### Ảnh 10 – Code lưu tệp JSON
![Ảnh 10](images/10_CodeLuuTepJSON.png)

### Ảnh 11 – Code đọc tệp JSON
![Ảnh 11](images/11_CodeDocTepJSON.png)

## 9. Kết quả kiểm thử

Ứng dụng đã được kiểm thử trên Web với các thao tác:

- Tạo 10 ghi chú mẫu thành công.
- Sao lưu dữ liệu thành công.
- Xóa toàn bộ ghi chú.
- Khôi phục danh sách từ bản sao lưu.
- Thêm, sửa và xóa ghi chú.
- Tìm kiếm và lọc ghi chú theo danh mục.

Chức năng lưu tệp JSON trên điện thoại được xây dựng trong mã nguồn nhưng cần kiểm thử riêng trên Expo Go để xác nhận kết quả thực tế.

## 10. Kết luận

NotebookApp đã xây dựng các chức năng chính của ứng dụng sổ tay cá nhân, có giao diện trực quan, hỗ trợ quản lý ghi chú, phân loại, tìm kiếm, thống kê và sao lưu, khôi phục dữ liệu.

**Người thực hiện: Rah Lan Thiên**
