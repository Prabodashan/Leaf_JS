import { createElement, useEffect } from "./leaf.js";
import { setPath } from "./router.js";

export function About() {
  useEffect(() => {
    console.log("About page mounted aaaa");
  }, []);

  return createElement(
    "div",
    { className: "about" },
    createElement("h1", null, "About Page"),
    createElement(
      "p",
      null,
      `This is a simple About page in our mini React routing example.`
    ),
    createElement("button", { onClick: () => setPath("/") }, "home")
  );
}
