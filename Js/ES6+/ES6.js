//1. Default Parameter Values (Giá trị mặc định cho tham số)
//Tính năng này cho phép bạn gán giá trị mặc định cho tham số trong hàm,
//nếu không truyền vào giá trị hoặc truyền undefined.
//Example
    // function total(price, tax = price * 0.1) {
    //     return price + tax;
    //   }
    //   console.log(total());

    // function greet(name = 'Guest') {
    //     console.log(`Hello, ${name}!`);
    //   }

    //   greet();           // Hello, Guest!
    //   greet('Alice');    // Hello, Alice!

//2. Enhanced Object Literals
//Enhanced Object Literals (các cú pháp nâng cao cho object literals)
//là một tính năng được giới thiệu trong ES6 (ECMAScript 2015) nhằm giúp
//việc viết và thao tác với object trong JavaScript ngắn gọn, dễ đọc và mạnh mẽ hơn.
//-Shorthand property names (Tên thuộc tính rút gọn)
//Khi tên biến giống với tên key trong object, bạn có thể viết rút gọn:
//Example
    // let name = 'Alice';
    // let age = 25;

    // let person = {
    // name, // tương đương với name: name
    // age   // tương đương với age: age
    // };
    // console.log(person);

//-Shorthand method definitions (Định nghĩa phương thức rút gọn)
//Thay vì dùng cú pháp key: function(), bạn có thể viết ngắn hơn:
//Example
    // let person = {
    //     name: 'Bob',
    //     greet() { // tương đương với greet: function() { ... }
    //     console.log(`Hello, I'm ${this.name}`);
    //     }
    // };

//-Computed property names (Tên thuộc tính tính toán được)
//Có thể dùng biểu thức làm key trong object bằng cách đặt nó trong dấu ngoặc vuông []:
//Example
    // let prop = 'score';

    // let game = {
    //   [prop]: 100, // tương đương với score: 100
    //   ['level' + 1]: 'Easy' // tương đương với level1: 'Easy'
    // };

    // console.log(game);

//Destructuring va Rest
// var courses = {
//     name: 'JS',
//     Price: 1000,
//     image: "image.JPG",
//     chidlren: {
//         name: 'ReactJS'
//     }
// }

//Destructuring
// var {name: ParentName, chidlren: {name:chidlrenName} } = courses;

//Rest parameter(...)
// var {name, ...newObj} = courses;

// console.log(ParentName);
// console.log(chidlrenName);
// console.log(newObj);

// var courses = {
//     name: 'JS',
//     Price: 1000,
//     image: "image.JPG",
//     description: 'description value'
    
// }
// //default parameter values
// var {name, description = "default description" } = courses;

// console.log(name);
// console.log(description);

// function courses({name, price, ...params}){
//     console.log(name);
//     console.log(price);
//     console.log(params);
// }

// courses ({
//     name: 'JS',
//     price: 1000,
//     image: "image.JPG",
//     description: 'description value'
    
// });

//Spread Operator (...) – ES6+
//Spread (toán tử trải) cho phép bạn trải các phần tử của mảng hoặc object ra 
//— rất hữu ích khi sao chép, nối, hoặc truyền dữ liệu.

//Example 
//kết hợp Rest va Spread
// var array = ['Js', 'PHP', 'Ruby', 'ReactJS']

// function logger(...prarams) {
//     for(var i = 0; i < prarams.length; i++){
//         console.log(prarams[i]);
//     }
// }

// logger(...array)

// function Cool(number, obj){
//     number = 1500;
//     obj.value = 2500;
// };

// const a = 1000;
// const b = { value: 2000 };
// Cool(a, b);
// console.log(a+b.value);

//Tagged template literals
//Là một tính năng nâng cao của template strings trong JavaScript, 
//cho phép bạn xử lý template string bằng hàm riêng trước khi nó được kết hợp lại thành chuỗi.

// function highlight(strings, ...values) {
//     console.log(strings); // ['Xin chào ', ', bạn đến từ ', '!']
//     console.log(values);  // ['Son', 'Hà Nội']
//     return strings[0] + `${values[0]}` + strings[1] + `${values[1]}` + strings[2];
//   }
  
//   const name = 'Son';
//   const city = 'Hà Nội';
  
//   const result = highlight`Xin chào ${name}, bạn đến từ ${city}!`;
//   console.log(result);
  
//Optional chaining (?.)
//là cú pháp giúp bạn truy cập an toàn vào các thuộc tính hoặc phương thức mà có thể không tồn tại,
//tránh lỗi như Cannot read property 'x' of undefined.

//Khi nào dùng?
//Khi không chắc chắn một object có tồn tại không.
//Khi truy cập dữ liệu API (có thể thiếu field).
//Khi duyệt mảng object lồng nhau trong UI.

const data = {
    products: [
      { name: 'Áo thun' },
      { name: 'Quần jeans' }
    ]
  };
  
  console.log(data.products?.[0]?.name); // 'Áo thun'
  console.log(data.orders?.[0]?.name);   // undefined