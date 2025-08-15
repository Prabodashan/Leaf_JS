import { createElement, useState, useEffect } from "./leaf.js";

export function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
        setLoading(false);
      });
  }, []);

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function editTodo(id) {
    const title = prompt("Enter new title:");
    if (title) {
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, title } : todo))
      );
    }
  }

  function addTodo(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTodo = {
      id: todos.length ? todos[todos.length - 1].id + 1 : 1,
      title: newTitle,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setNewTitle("");

    // restore focus after rerender
    setTimeout(() => document.getElementById("new-todo-input").focus(), 0);
  }

  if (loading) return createElement("div", null, "Loading...");

  return createElement(
    "div",
    { className: "todo-list" },
    createElement(
      "form",
      { onSubmit: addTodo, style: { marginBottom: "20px" } },
      createElement("input", {
        id: "new-todo-input", // <-- give it an id
        type: "text",
        value: newTitle,
        onchange: (e) => setNewTitle(e.target.value),
        placeholder: "Enter new todo",
      }),
      createElement(
        "button",
        { type: "submit", style: { marginLeft: "5px" } },
        "Add"
      )
    ),
    todos.map((todo) =>
      createElement(
        "div",
        {
          className: "todo-item",
          key: todo.id,
          style: { marginBottom: "10px" },
        },
        createElement("span", null, `#${todo.id}: ${todo.title} `),
        createElement(
          "button",
          { onClick: () => editTodo(todo.id), style: { marginRight: "5px" } },
          "Edit"
        ),
        createElement(
          "button",
          { onClick: () => deleteTodo(todo.id) },
          "Delete"
        )
      )
    )
  );
}
