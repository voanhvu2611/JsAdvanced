Strict Mode ("chế độ nghiêm ngặt") là một chế độ trong JavaScript giúp bạn tránh một số lỗi tiềm ẩn và áp dụng quy tắc chặt chẽ hơn khi viết code.

Bạn bật strict mode bằng cách thêm dòng sau ở đầu tệp hoặc đầu hàm: "use strict";



| Tính năng                                | Mô tả                                            |
| ---------------------------------------- | ------------------------------------------------ |
| ❌ Dùng biến chưa khai báo                | `x = 10` sẽ lỗi, phải `let x = 10`               |
| ❌ Gán giá trị cho biến `read-only`       | Không cho gán vào `NaN`, `undefined`, `Infinity` |
| ❌ Không cho trùng tên tham số hàm        | `function(a, a)` sẽ lỗi                          |
| ❌ Không dùng `with`                      | Câu lệnh `with(obj){}` bị cấm                    |
| ❌ `this` trong hàm thường là `undefined` | Thay vì mặc định là `window` / `globalThis`      |
| ✅ Bắt lỗi sớm hơn                        | Giúp phát hiện và sửa lỗi dễ hơn                 |
