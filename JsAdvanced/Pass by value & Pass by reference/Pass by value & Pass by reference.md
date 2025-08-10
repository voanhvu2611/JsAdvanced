1.Pass by Value (Truyền theo giá trị)
Áp dụng cho: Primitive Types (Như: Number, String, Boolean, null, undefined, Symbol, BigInt)

Ý nghĩa:
Khi truyền vào hàm hoặc gán cho biến khác, giá trị được sao chép → mỗi biến độc lập, thay đổi không ảnh hưởng nhau.

Ví dụ:
let a = 10;
let b = a;  // b là bản sao của a
b = 20;

console.log(a); //10 (a không bị ảnh hưởng)
console.log(b); //20


2. Pass by Reference (Truyền theo tham chiếu)
Áp dụng cho: Reference Types
(Như: Object, Array, Function)

Ý nghĩa:
Khi truyền vào hàm hoặc gán cho biến khác, chỉ địa chỉ của vùng nhớ được sao chép → nhiều biến trỏ đến cùng một object → thay đổi một biến ảnh hưởng tất cả.

Ví dụ:
let obj1 = { name: "Vu" };
let obj2 = obj1; // obj2 trỏ cùng object

obj2.name = "Anh Vu";

console.log(obj1.name); // 👉 "Anh Vu" (bị ảnh hưởng)
