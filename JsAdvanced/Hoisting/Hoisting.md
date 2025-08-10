Hoisting là gì?
    Hoisting là cơ chế mà JavaScript "đưa các khai báo biến và hàm lên đầu phạm vi (scope)" trước khi mã được thực thi.

Nói cách khác:

Bạn có thể sử dụng biến/hàm trước khi bạn khai báo nó trong code.

Hoisting với hàm:

sayHello(); // ✅ Vẫn chạy được

function sayHello() {
  console.log("Xin chào!");
}
 Vì function sayHello() được hoisting đầy đủ cả định nghĩa

 Hoisting với biến var
console.log(x); // undefined ✅ Không lỗi
var x = 5;

var x được hoisting lên trên, nhưng giá trị không được hoisting.
Tương đương với:
var x;
console.log(x); // undefined
x = 5;

Hoisting với let và const:
console.log(y); // ❌ Lỗi: Cannot access 'y' before initialization
let y = 10;

var → hoisting nhưng dễ lỗi do undefined

let, const → an toàn hơn, không cho dùng sớm

function → dùng trước được, nhưng chỉ với function declaration