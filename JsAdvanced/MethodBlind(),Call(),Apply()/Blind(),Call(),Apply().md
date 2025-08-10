<!-- Giống nhau -->

Cú phát truy cập
function fn() {}

fn.bind()
<!--
const person = {
name: "Vũ",
sayHello: function () {
console.log("Hello, I'm " + this.name);
}
};

const greet = person.sayHello;
greet(); // ❌ 'this' bị mất, in ra: "Hello, I'm undefined"

Dùng bind() để giữ this:

const greetBound = person.sayHello.bind(person);
greetBound(); // ✅ "Hello, I'm Vũ" 
-->

fn.call()
<!--
function introduce(greeting, age) {
console.log(`${greeting}, I'm ${this.name}, ${age} years old.`);
}

const person = { name: "Anh Vũ" };
introduce.call(person, "Hello", 22);
// 👉 "Hello, I'm Anh Vũ, 22 years old." 
-->

fn.apply()
<!-- 
function sayHi(greeting, punctuation) {
console.log(greeting + ", I'm " + this.name + punctuation);
}

const person = { name: "Vũ" };

sayHi.apply(person, ["Hello", "!"]);
// 👉 "Hello, I'm Vũ!" 
-->

Là các methods được thừa kế từ Function.prototype

function fn() {}

fn.bind === Function.prototype.bind //true
fn.call === Function.prototype.call //true  
fn.apply === Function.prototype.apply //true

<!-- Khác nhau -->

Các đối số & cách hoạt động

function fn() {}

<!-- Bind method
- Trả về hàm mới với 'this' tham chiếu tới 'thisArg'
- Không thực hiện gọi hàm
- Nếu được blind kèm 'arg1, arg, ...' thì các đối số này sẽ được ưu tiên hơn
-->

const newFn = fn.blind(thisArg, arg1, arg2,...)
newFn(arg1, arg2,...)

<!-- Call method

- Thực hiện bind 'this' với 'thisArg' và thực hiện gọi hàm
- Nhận các đối số cho hàm gốc từ 'Arg1, arg2,...' -->

fn.call(thisArg, arg1, arg2,..)

<!-- Apply method

- Thực hiện bind 'this' với 'thisArg' và thực hiện gọi hàm
- Nhận các đối số cho hàm gốc bằng đối số thứ 2 dưới dạng mảng '[arg1, arg2,...]' -->

fn.apply(thisArg, [arg1, arg2,...])
