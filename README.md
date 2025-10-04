ĐẶC TẢ VỀ MINI-PROJECT (ZOO-MANAGEMENT):

Mô tả chung về hệ thống: Mini-project này thì em sử dụng 
express, ngôn ngữ chính là TypeScript, SQL thì em sử dụng
MySQL, và em viết API với test dữ liệu bằng Postman. Mini-project này em dùng chủ yếu để check kiến thức về OOP TypeScript và call API nên em không viết Front-end.

Đặc tả sơ về các thư mục và các tầng trong hệ thống:

- Mini-project em chia làm 4 lần chính:

    . Tầng controller: Dùng để call API và dùng để bắt lỗi khi chạy API - Tầng controller sẽ
      gọi lại tầng dtos và service.
    
    . Tầng dtos: chứa các file dùng để create và update (dùng để tạo và cập nhập dữ liệu).
    
    . Tầng service: xử lí logic bằng oop.
    
    . Tầng middleware: chứa file auth.ts dùng để kiểm tra role và token có khớp không.

- Ngoài ra nó có các file:
    . config/dataBase.ts: dùng để kết nối với SQL SERVER.
    
    . enums/enums.ts: chứa các enum của hệ thống.
    
    . src/index.ts: dùng để khởi động server. Trong mini-project là em chạy ở port 3000.
	    Ngoài ra index.ts còn chứa hàm dùng để login (đăng nhập tài khoản manager và staff để lấy 	token tạo ra các lớp như enclosures, animals, ...).
    
    . File .env em chứa một SECRET_KEY đã mã hoá, và chưá các tài khoản mặc định cho manager 	và staff.
    
    . Ngoài ra em còn có một file là .gitignore dùng để loại bỏ ra một số file không đưa lên git cho đỡ nặng (mặc dù file .env là một file bảo mật đáng lẽ ra không đưa lên, nhưng em đưa lên để anh chị dễ kiểm tra ạ).

- Và em cũng có viết một tập dữ liệu dạng JSON và các URL dùng để test trên postman.

* Trong hệ thống này có các lớp:
    - animals: động vật.
    - enclosures: chuồng nuôi.
    - food: đồ ăn cho động vật ăn.
    - feed_records: báo cáo cho động vật ăn.
    - managers: manager được phân ra là “Staff” và “Manager” để phân quyền .


Còn cụ thể về chức năng thì em có mô tả chi tiết từng hàm từng chức năng trong file code.

BÀI BÁO CÁO CỦA EM TỚI ĐÂY LÀ HẾT Ạ. NẾU TRONG QUÁ TRÌNH LÀM EM CÓ SAI HAY MẮC LỖI GÌ THÌ ANH CHỊ NHẮN EM, EM SẼ CHỈNH LẠI VÀ NỘP SỚM NHẤT CÓ THỂ Ạ.