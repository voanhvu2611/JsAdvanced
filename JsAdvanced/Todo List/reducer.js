import storage from "./util/storage.js";

const init = {
  todos: storage.get(),
  filter: "all",
  filters: {
    all: () => true,
    active: (todo) => !todo.completed,
    completed: (todo) => todo.completed,
  },
  // editIndex là biến lưu trữ chỉ mục của todo đang được chỉnh sửa
  editIndex: null,
};

// actions là một đối tượng chứa các hàm xử lý các action khác nhau
// Mỗi hàm sẽ nhận state hiện tại và các tham số cần thiết để thực hiện
const actions = {
  add({ todos }, title) {
    if (title) {
      todos.push({ title, completed: false });
      storage.set(todos);
    }
  },

  // Hàm sẽ được gọi khi người dùng nhấn nút "Clear completed"
  toggle({ todos }, index) {
    const todo = todos[index];
    todo.completed = !todo.completed;
    storage.set(todos);
  },

  // Hàm sẽ được gọi khi người dùng nhấn nút "Toggle all"
  toggleAll({ todos }, completed) {
    // Duyệt qua tất cả các todo và cập nhật trạng thái completed
    todos.forEach((todo) => (todo.completed = completed));
    storage.set(todos);
  },

  // Hàm sẽ được gọi khi người dùng nhấn nút "Remove"
  remove({ todos }, index) {
    // Xóa todo tại vị trí index trong danh sách todos
    todos.splice(index, 1);
    storage.set(todos);
  },

  // Hàm đổi trạng thái của filter
  switchFilter(state, filter) {
    // state.filter là biến lưu trữ trạng thái của filter hiện tại
    state.filter = filter.trim();
  },

  // Hàm sẽ được gọi khi người dùng nhấn nút "Clear completed" và xóa tất cả các todo đã hoàn thành
  clearCompleted(state) {
    state.todos = state.todos.filter(state.filters.active)
    storage.set(state.todos)
  },

  // Hàm sẽ được gọi khi người dùng nhấn đúp vào tiêu đề của todo để bắt đầu chỉnh sửa
  startEdit(state, index) {
    // Chỉ định editIndex là index của todo đang được chỉnh sửa
     state.editIndex = index
  },
  
  endEdit(state, title) {
    if(state.editIndex) {
      if(title){
        state.todos[state.editIndex].title = title
        storage.set(state.todos)
      }
      else {
        this.remove(state, state.editIndex)
      }
      state.editIndex = null
    }
  },

  cancelEdit(state) {
    state.editIndex = null
  }
};

export default function reducer(state = init, action, args) {
  // Kiểm tra xem action có tồn tại trong đối tượng actions không
  // Nếu có, gọi hàm tương ứng với action đó và truyền state cùng các thams số args
  // Nếu không, trả về state hiện tại mà không thay đổi gì
  actions[action] && actions[action](state, ...args);
  return state;

  // switch (action) {
  //   case "add":
  //     const [title] = args;
  //     // Thêm todo mới vào danh sách
  //     return {
  //       ...state,
  //       // Giữ nguyên các todo cũ và thêm todo mới vào cuối danh sách
  //       todos: [
  //         ...state.todos,
  //         {
  //           title,
  //           completed: false,
  //         },
  //       ],
  //     };
  //   default:
  //     return state;
  //}
}
