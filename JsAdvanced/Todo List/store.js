import { createStore } from "./core.js";
import reducer from "./reducer.js";
import withLogger from "./logger.js"
// hàm `withLogger` sẽ được sử dụng để bọc hàm `reducer` nhằm ghi lại các hành động và trạng thái mới trong quá trình xử lý.
const {attach, connect, dispatch} = createStore(withLogger(reducer))

window.dispatch = dispatch

export {
    attach,
    connect
}
