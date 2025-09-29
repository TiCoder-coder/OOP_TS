ĐẶC TẢ VỀ MINI-PROJECT (ZOO-MANAGEMENT)

Mô tả chung về hệ thống: Mini-project này thì em sử dụng 
express, ngôn ngữ chính là TypeScript, SQL thì em sử dụng
MySQL, và em viết API với test dữ liệu bằng Postman. Mini-project này em dùng chủ yếu để check kiến thức về
OOP TypeScript và call API nên em không viết Front-end.

Đặc tả sơ về các thư mục và các tầng trong hệ thống
- Mini-project em chia làm 3 lần chính:
    . Tầng controller: Dùng để call API và dùng để bắt lỗi khi chạy API - Tầng controller sẽ
      gọi lại tầng dtos và service.
    . Tầng dtos: chứa các file dùng để create và update (dùng để tạo và cập nhập dữ liệu).
    . Tầng service: xử lí logic bằng oop.
- Ngoài ra nó có các file:
    . config/dataBase.ts: dùng để kết nối với SQL SERVER.
    . enums/enums.ts: chứa các enum của hệ thống.
    . src/index.ts: dùng để khởi động server. Trong mini-project là em chạy ở port 3000.

- Và em cũng có viết một tập dữ liệu dạng JSON và các URL dùng để test trên postman.

* Trong hệ thống này có các lớp:
    - animals (động vật).
    - enclosures (chuồng nuôi).
    - food(đồ ăn cho động vật ăn).
    - feed_records(báo cáo cho động vật ăn).
    - staffs( nhân viên -- nhân viên sẽ có các chức năng: xem thông tin của chính mình;tìm kiếm thông tin
      của động vật, chuồng nuôi, đồ ăn cho động vật và tạo báo cáo).
    - managers ( người quản lý chính của toàn bộ Zoos -- quản lí sẽ có thêm chức năng so với staff: tạo,
      sửa, xoá các thông tin của lớp trên) -- (kế thừa từ staffs và thêm thuộc tính "role").

Còn cụ thể về chức năng thì em có mô tả chi tiết từng hàm từng chức năng trong file code.

BÀI BÁO CÁO CỦA EM TỚI ĐÂY LÀ HẾT Ạ. NẾU TRONG QUÁ TRÌNH LÀM EM CÓ SAI HAY MẮC LỖI GÌ THÌ ANH CHỊ NHẮN EM, EM SẼ CHỈNH LẠI VÀ NỘP SỚM NHẤT CÓ THỂ Ạ.