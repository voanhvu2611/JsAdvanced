1.Primitive Types (Kiểu nguyên thủy)

Là các giá trị đơn giản, không thể thay đổi nội dung (immutable), và được lưu trực tiếp trong bộ nhớ.

| Kiểu        | Ví dụ                  |
| ----------- | ---------------------- |
| `Number`    | `1`, `3.14`, `-5`      |
| `String`    | `'abc'`, `"hello"`     |
| `Boolean`   | `true`, `false`        |
| `Null`      | `null`                 |
| `Undefined` | `undefined`            |
| `Symbol`    | `Symbol('id')`         |
| `BigInt`    | `1234567890123456789n` |

Đặc điểm:
Lưu trữ trực tiếp giá trị
Khi gán cho biến khác, copy giá trị1
Không bị ảnh hưởng lẫn nhau

2.Reference Types (Kiểu tham chiếu)

Là các kiểu dữ liệu phức tạp: lưu trữ địa chỉ tham chiếu đến vùng nhớ (không lưu giá trị trực tiếp).

| Kiểu                    | Ví dụ                |
| ----------------------- | -------------------- |
| `Object`                | `{ name: 'Vu' }`     |
| `Array`                 | `[1, 2, 3]`          |
| `Function`              | `function() {}`      |
| `Date`, `Map`, `Set`... | các kiểu object khác |

Đặc điểm:
Lưu địa chỉ vùng nhớ (tham chiếu)
Gán biến mới → cùng trỏ về 1 chỗ
Thay đổi qua biến này → biến kia cũng bị ảnh hưởng