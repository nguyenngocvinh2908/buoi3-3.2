# 📱 Ứng Dụng Thông Báo - OneHousing

## 👤 Thông Tin Tác Giả

- **Họ và Tên:** Nguyễn Ngọc Vinh
- **Mã Sinh Viên:** 23810310427

---

## 📋 Mô Tả Dự Án

Ứng dụng React Native hiển thị danh sách thông báo với giao diện đẹp mắt, sử dụng FlatList để render danh sách thông báo một cách hiệu quả.

### ✨ Tính Năng

- 📲 Hiển thị danh sách thông báo
- 🎨 Icon phân loại thông báo (check/person)
- 📅 Hiển thị ngày giờ thông báo
- 📜 Cuộn danh sách mượt mà
- 🎯 Empty state khi không có thông báo

---

## 🛠️ Công Nghệ

- **React Native** - Framework phát triển ứng dụng di động
- **Expo** - Công cụ phát triển và chạy ứng dụng
- **FlatList** - Component tối ưu để hiển thị danh sách
- **Ionicons** - Icon library (vector icons)
- **SafeAreaView** - Xử lý safe area trên các thiết bị

---

## 📦 Cài Đặt

### 1. Yêu Cầu Hệ Thống

- Node.js (phiên bản 14+)
- npm hoặc yarn
- Expo CLI

### 2. Cài Đặt Expo CLI (Nếu chưa có)

```bash
npm install -g expo-cli
```

### 3. Di Chuyển Vào Thư Mục Dự Án

```bash
cd OneHousingApp
```

### 4. Cài Đặt Dependencies

```bash
npm install
```

### 5. Chạy Ứng Dụng

```bash
expo start
# hoặc
npm start
```

### 6. Chạy Trên Thiết Bị/Emulator

Sau khi chạy `expo start`, bạn sẽ thấy QR code. Chọn:

- **`w`** - Chạy trên trình duyệt Web
- **`a`** - Chạy trên Android Emulator
- **`i`** - Chạy trên iOS Simulator (macOS)
- **Scan QR** - Chạy trên điện thoại (cần ứng dụng Expo Go)

---

## 📁 Cấu Trúc Thư Mục

```
demo
├── src/
│   └── screens/
│       └── NotificationScreen.js    ← Màn hình chính
├── App.js                            ← Entry point
├── package.json                      ← Dependencies
└── README.md                         ← File này
```

---

## 📱 Màn Hình Chính

### NotificationScreen
- **Header:** Tiêu đề "Thông báo" ở giữa
- **FlatList:** Danh sách các thông báo
- **Item:** Mỗi item gồm:
  - Icon (checkmark hoặc people)
  - Tiêu đề thông báo
  - Mô tả chi tiết
  - Ngày giờ
  
---

## 📊 Cấu Trúc Dữ Liệu

Mỗi thông báo có cấu trúc:

```javascript
{
  id: 1,                           // ID duy nhất
  title: 'Tiêu đề thông báo',      // Tiêu đề ngắn
  description: 'Nội dung chi tiết', // Mô tả đầy đủ
  date: '20/08/2020, 06:00',       // Ngày giờ
  type: 'check'                    // Loại: 'check' hoặc 'person'
}
```

---

## 🎯 Hướng Dẫn Sử Dụng

1. **Mở ứng dụng** - Màn hình thông báo sẽ hiển thị
2. **Xem danh sách** - Cuộn lên/xuống để xem thêm
3. **Bấm vào item** - Xem chi tiết thông báo (console log)
4. **Loại icon:**
   - ✓ (xanh) - Công việc/Xác nhận
   - 👥 (xanh) - Khách hàng/Người dùng

---

## 🚀 Cách Thêm Thông Báo Mới

Mở file `src/screens/NotificationScreen.js`, tìm array `mockNotifications` và thêm:

```javascript
{
  id: 7,
  title: 'Thông báo mới',
  description: 'Nội dung chi tiết của thông báo',
  date: '21/08/2020, 10:00',
  type: 'check',  // hoặc 'person'
}
```

Thông báo mới sẽ tự động xuất hiện trong danh sách.

---

## 🎨 Tùy Chỉnh Giao Diện

### Thay Đổi Màu Sắc

Mở `NotificationScreen.js`, tìm section `const styles`:

```javascript
// Màu icon xanh
checkIcon: {
  color: '#4caf50',  // ← Thay đổi mã màu ở đây
}
```

### Thay Đổi Kích Thước Font

```javascript
title: {
  fontSize: 14,  // ← Thay đổi kích thước
  fontWeight: '600',
}
```

### Thay Đổi Padding/Margin

```javascript
notificationItem: {
  paddingHorizontal: 15,  // ← Thay đổi
  paddingVertical: 12,    // ← Thay đổi
}
```

---

## 🔧 Khắc Phục Sự Cố

### Lỗi: "Unable to resolve module"
```bash
npm install
expo start -c
```

### Lỗi: Icon không hiển thị
```bash
expo install @expo/vector-icons
npm start
```

### Lỗi: App không chạy
- Kiểm tra Node.js version: `node --version`
- Xóa thư mục node_modules: `rm -rf node_modules`
- Cài lại: `npm install`

### Lỗi: FlatList không cuộn
- Kiểm tra container có `flex: 1` không
- Kiểm tra data có dữ liệu không

---

## 📈 Thống Kê Dự Án

| Mục | Giá Trị |
|-----|--------|
| **Màn hình** | 1 |
| **Component chính** | FlatList |
| **Thông báo mẫu** | 6 |
| **Dòng code** | ~200 |
| **Dependencies** | 3 |

---

## 💾 Dependencies Chính

```json
{
  "react-native-safe-area-context": "Xử lý safe area",
  "@expo/vector-icons": "Icon Ionicons",
  "react-native": "Framework chính"
}
```

---

## 🚀 Cấp Độ Tiếp Theo

Để phát triển thêm:

- 🔗 Kết nối API thực tế
- 💾 Lưu dữ liệu với AsyncStorage
- 🔍 Thêm tìm kiếm thông báo
- ❤️ Thêm chức năng yêu thích
- 🗑️ Xóa thông báo
- 📲 Push notification thực
- 🌙 Dark mode

---

## 📸 Giao Diện

### Header
```
┌─────────────────────────────┐
│      📱 Thông báo           │
└─────────────────────────────┘
```

### Item Thông Báo
```
┌─────────────────────────────┐
│ ✓ Tiêu đề thông báo         │
│   Mô tả chi tiết            │
│   20/08/2020, 06:00         │
└─────────────────────────────┘
```

---

## 📝 File Chính

### NotificationScreen.js
- Hiển thị FlatList
- Quản lý state thông báo
- Style giao diện
- Xử lý sự kiện bấm

---

## ✅ Checklist

- ✅ Cài đặt Expo CLI
- ✅ Cài dependencies (`npm install`)
- ✅ Chạy ứng dụng (`expo start`)
- ✅ Xem danh sách thông báo
- ✅ Bấm vào item để test

---

## 🙏 Cảm Ơn

Cảm ơn bạn đã sử dụng ứng dụng Thông báo OneHousing!

---

**Ngày cập nhật:** 17/01/2026