import html from "../core.js";
import { connect } from "../store.js";
import TodoItem from "./Todo Items.js";

// filters: { all, active, completed } lấy từ reducer.js

function TodoList({ todos, filter, filters }) {
  console.log(filters);

  return html`
    <section class="main">
				<input 
					id="toggle-all" 
					class="toggle-all" 
					type="checkbox" 
					onchange = "dispatch('toggleAll', this.checked)"
					${todos.every(filters.completed) ? "checked" : ""}
				/>
				<label for="toggle-all">Mark all as complete</label>
				<ul class="todo-list">
					${todos.filter(filters[filter]).map((todo, index) => TodoItem({ todo, index }))}
			</section>
  `;
}

export default connect()(TodoList);

// Giải thích đoạn code:
// ${todos.filter(filters[filter]).map((todo, index) => TodoItem({ todo, index }))}
// Lọc todos dựa trên filter hiện tại và hiển thị các TodoItem
// filters[filter] là hàm lọc tương ứng với filter hiện tại
// todos.filter(filters[filter]) sẽ trả về một mảng các todo phù hợp với filter
// map sẽ lặp qua từng todo và trả về một TodoItem cho mỗi todo
// index là vị trí của todo trong mảng todos
// TodoItem sẽ nhận todo và index làm tham số để hiển thị thông tin
