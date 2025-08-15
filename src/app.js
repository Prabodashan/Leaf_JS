import { createElement, useState, useEffect } from "./leaf.js";
import "./styles.css";

export function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return createElement("div", null, "Loading...");
  }

  return createElement(
    "div",
    null,
    createElement("h1", null, "Fetched Data:"),
    createElement("pre", null, JSON.stringify(data, null, 2))
  );
}
