import html from "../core.js";
import { connect } from "../store.js";

function Footer({ todos, filter, filters }) {
  return html`
    <footer class="footer">
      <span class="todo-count">
        <strong>${todos.filter(filters.active).length}</strong> item left</span
      >
      <ul class="filters">
        ${Object.keys(filters).map(
          (type) => html`
            <li>
              <a
                class="${filter === type ? "selected" : ""}"
                href="#"
                onclick="dispatch('switchFilter', '${type}')"
              >
                ${type[0].toUpperCase() + type.slice(1)}
              </a>
            </li>
          `
        )}
      </ul>
      ${todos.filter(filters.completed).length > 0 &&
      html`
        <button class="clear-completed" onclick="dispatch('clearCompleted')">Clear completed</button>
        `}
    </footer>
  `;
}

export default connect()(Footer);

//filter === type kiểm tra xem biến filter có bằng với biến type không.
// Kết quả: Nếu filter và type giống nhau, class sẽ là "selected", còn không thì class sẽ là "" (chuỗi rỗng hoặc false sẽ bị loại bỏ bởi hàm html phía trên).
//  type[0].toUpperCase() + type.slice(1)
// type[0].toUpperCase() lấy ký tự đầu tiên của chuỗi type và chuyển thành chữ hoa.
// type.slice(1) lấy phần còn lại của chuỗi type (bắt đầu từ ký tự thứ 2).
// Hai phần này cộng lại sẽ tạo thành chuỗi type với chữ cái đầu viết hoa.
