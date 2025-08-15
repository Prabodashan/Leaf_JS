import { createElement, createApp, useState } from "./leaf.js";
import { App } from "./app.js";
import "./styles.css";

function Main() {
  const [count, setCount] = useState(0);

  return createElement(
    "div",
    { className: "container" },
    createElement(
      "button",
      { onClick: () => setCount(count + 1) },
      "Increment"
    ),
    createElement(App)
  );
}

const root = document.getElementById("root");
createApp(Main, root);
