export function getCurrentPath() {
  return window.location.pathname; // returns "/" or "/about", etc.
}

export function setPath(path, setPathState) {
  // Update browser URL without reloading
  window.history.pushState({}, "", path);

  // Update state in React
  if (typeof setPathState === "function") {
    setPathState(path);
  }
}
