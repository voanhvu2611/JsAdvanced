import html from "../core.js";

function Header() {
  return html`
    <header class="header">
      <h1>Todo List</h1>
      <input 
        class="new-todo" 
        placeholder="What needs to be done?" 
        autofocus 
        //Khi nhấn Enter thì render Todo Items//
        onkeyup = "event.key === 'Enter' && dispatch('add', this.value.trim())"
      />
    </header>
  `;
}

export default Header;
