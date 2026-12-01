# BÀI TẬP 05 – ỨNG DỤNG GIÁM SÁT TRẠNG THÁI THIẾT BỊ

## 1. Thông tin sinh viên

- Họ và tên: Rah Lan Thiên
- Mã sinh viên: CDCNTT18A30
- Lớp: CD-CNT18A
- Môn học: React Native
- Bài 3: Sử dụng các API

## 2. Link ứng dụng Expo

- Tên ứng dụng: DeviceStateApp
- Link Expo: https://snack.expo.dev/@rahlanthien/devicestateapp

## 3. Mục tiêu bài tập

Xây dựng ứng dụng giám sát trạng thái hoạt động
và kết nối mạng của thiết bị bằng React Native.

Sử dụng AppState API và NetInfo API để theo dõi
và tự động cập nhật thông tin theo thời gian thực.

## 4. Chức năng của ứng dụng

- Hiển thị trạng thái hoạt động của ứng dụng.
- Nhận diện trạng thái Foreground.
- Nhận diện trạng thái Background.
- Hiển thị trạng thái kết nối mạng.
- Hiển thị loại kết nối mạng.
- Sử dụng màu xanh khi có kết nối.
- Sử dụng màu đỏ khi mất kết nối.
- Ghi nhận thời điểm chuyển sang Background.
- Ghi nhận thời điểm quay lại Foreground.
- Hiển thị lịch sử 5 sự kiện gần nhất.
- Tự động cập nhật thông tin.
- Hủy listener khi component bị unmount.

## 5. Công nghệ sử dụng

- React Native
- Expo Snack
- AppState API
- NetInfo API
- useState
- useEffect
- useRef
- Props
- ScrollView
- Flexbox
- StyleSheet

## 6. Mã nguồn và các component

### 6.1. App.js

Component chính của ứng dụng.

- Sử dụng useState để quản lý trạng thái.
- Sử dụng useEffect để đăng ký listener.
- Sử dụng AppState để theo dõi trạng thái ứng dụng.
- Sử dụng NetInfo để theo dõi kết nối mạng.
- Ghi nhận thời gian xảy ra sự kiện.
- Giới hạn lịch sử tối đa 5 sự kiện.
- Hủy listener khi component bị unmount.
- Kết hợp các component thành ứng dụng hoàn chỉnh.

![App.js](IMAGE/01_App.png)

### 6.2. AppStateCard.js

Component hiển thị trạng thái hoạt động của ứng dụng.

- Hiển thị trạng thái Foreground.
- Hiển thị trạng thái Background.
- Hiển thị trạng thái Inactive.
- Hiển thị thời điểm chuyển sang Background.
- Hiển thị thời điểm quay lại Foreground.
- Thay đổi màu sắc theo trạng thái.

![AppStateCard.js](IMAGE/02_AppStateCard.png)

### 6.3. EventHistory.js

Component hiển thị lịch sử hoạt động.

- Hiển thị 5 sự kiện gần nhất.
- Hiển thị số lượng sự kiện hiện tại.
- Sử dụng map() để hiển thị danh sách.
- Kết hợp component EventItem.
- Tự động cập nhật khi có sự kiện mới.

![EventHistory.js](IMAGE/03_EventHistory.png)

### 6.4. EventItem.js

Component hiển thị từng sự kiện.

- Hiển thị số thứ tự sự kiện.
- Hiển thị tên sự kiện.
- Hiển thị thời gian xảy ra sự kiện.
- Thay đổi màu sắc theo loại sự kiện.
- Nhận dữ liệu thông qua props.

![EventItem.js](IMAGE/04_EventItem.png)

### 6.5. Header.js

Component hiển thị phần đầu ứng dụng.

- Hiển thị tiêu đề DeviceStateApp.
- Hiển thị biểu tượng ứng dụng.
- Hiển thị thông tin sinh viên.
- Hiển thị trạng thái theo dõi thời gian thực.
- Thiết kế giao diện màu xanh navy.

![Header.js](IMAGE/05_Header.png)

### 6.6. NetworkCard.js

Component hiển thị trạng thái kết nối mạng.

- Hiển thị trạng thái có hoặc mất kết nối.
- Hiển thị loại kết nối mạng.
- Nhận diện Wi-Fi, mạng di động và Ethernet.
- Sử dụng màu xanh khi có kết nối.
- Sử dụng màu đỏ khi mất kết nối.
- Hiển thị khả năng truy cập Internet.

![NetworkCard.js](IMAGE/06_NetworkCard.png)

## 7. Giao diện ứng dụng

Ứng dụng được thiết kế theo phong cách Dashboard
hiện đại, sử dụng nền xanh navy kết hợp các
thẻ thông tin và màu sắc trạng thái.

![Giao diện DeviceStateApp](IMAGE/07_GiaoDien.png)

## 8. Các kỹ thuật sử dụng

### 8.1. Theo dõi trạng thái ứng dụng

```javascript
AppState.addEventListener('change', nextState => {
  setAppState(nextState);
});
```

### 8.2. Theo dõi kết nối mạng

```javascript
NetInfo.addEventListener(state => {
  setNetwork(state);
});
```

### 8.3. Giới hạn 5 sự kiện gần nhất

```javascript
setEvents(previous => [
  newEvent,
  ...previous
].slice(0, 5));
```

### 8.4. Hủy listener khi component unmount

```javascript
return () => {
  appSubscription.remove();
  unsubscribeNetwork();
};
```

## 9. Cấu trúc thư mục nộp bài

```text
React-Native/
└── Bai03/
    └── Bt05/
        ├── Readme.md
        └── IMAGE/
            ├── 01_App.png
            ├── 02_AppStateCard.png
            ├── 03_EventHistory.png
            ├── 04_EventItem.png
            ├── 05_Header.png
            ├── 06_NetworkCard.png
            └── 07_GiaoDien.png
```

## 10. Kết quả dự kiến

- Hiển thị trạng thái hoạt động của ứng dụng.
- Hiển thị trạng thái và loại kết nối mạng.
- Thay đổi màu sắc theo trạng thái kết nối.
- Ghi nhận thời gian chuyển đổi trạng thái.
- Hiển thị tối đa 5 sự kiện gần nhất.
- Tự động cập nhật thông tin khi có thay đổi.
- Hủy listener khi component bị unmount.

## 11. Kết luận

Bài tập vận dụng AppState API, NetInfo API,
useState, useEffect và các component trong
React Native để xây dựng ứng dụng giám sát
trạng thái thiết bị.

Ứng dụng được thiết kế theo các yêu cầu
của bài thực hành.
