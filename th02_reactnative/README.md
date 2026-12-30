# TH02 - XÂY DỰNG ỨNG DỤNG DANH SÁCH KHÓA HỌC REACT NATIVE

## 1. Giới thiệu
Bài thực hành xây dựng ứng dụng React Native hiển thị danh sách khóa học bằng cách lấy dữ liệu từ REST API JSONPlaceholder.

Ứng dụng hỗ trợ tìm kiếm khóa học, hiển thị trạng thái tải dữ liệu và xử lý lỗi kết nối mạng.

## 2. Công nghệ sử dụng
- React Native
- JavaScript
- Expo
- Fetch API
- REST API JSON

## 3. Chức năng chính
- Tải danh sách dữ liệu từ API.
- Hiển thị danh sách khóa học.
- Tìm kiếm khóa học theo tên.
- Hiển thị trạng thái đang tải.
- Thông báo khi xảy ra lỗi mạng.
- Có nút tải lại dữ liệu.

## 4. API sử dụng
https://jsonplaceholder.typicode.com/posts?_limit=10

Dữ liệu sử dụng các trường:
- id
- title
- body

## 5. Kiến thức đã sử dụng
- useState
- useEffect
- fetch()
- async/await
- try/catch
- filter()
- FlatList
- ActivityIndicator

## 6. Hướng dẫn chạy chương trình

### Bước 1: Cài đặt thư viện
```bash
npm install
```

### Bước 2: Khởi chạy ứng dụng
```bash
npm start
```

### Bước 3: Mở ứng dụng
- Sử dụng Expo Go để quét mã QR.
- Hoặc nhấn phím W để chạy trên trình duyệt.

## 7. Link dự án

**GitHub Repository:**

Link: https://github.com/DanhNguyen20/TH02-React-Native-Course-List/tree/main/th02_reactnative

**Expo Project:**

Link: https://snack.expo.dev/@nguyenthanhdanh/th02_reactnative

## 8. Kết quả thực hiện

Ứng dụng hiển thị danh sách dữ liệu lấy từ API JSONPlaceholder. Người dùng có thể tìm kiếm nội dung, theo dõi trạng thái tải dữ liệu và nhận thông báo khi xảy ra lỗi kết nối.

## 9. Kết luận

Qua bài thực hành, em đã biết cách sử dụng Fetch API để lấy dữ liệu JSON, quản lý trạng thái trong React Native, tìm kiếm dữ liệu và xử lý lỗi mạng.

Bài thực hành giúp em hiểu rõ hơn cách xây dựng ứng dụng di động có kết nối với REST API.
