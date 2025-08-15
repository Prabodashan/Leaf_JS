// leaf.js
let wipHooks = [];
let hookIndex = 0;
let effects = [];

let rootContainer = null;
let rootComponent = null;

// --- createElement ---
export function createElement(type, props, ...children) {
  if (typeof type === "function") {
    // If it's a component, call it with props
    return type({ ...props, children });
  }

  const element = document.createElement(type);

  if (props) {
    for (let key in props) {
      const value = props[key];
      if (key === "className") element.className = value;
      else if (key === "style" && typeof value === "object")
        Object.assign(element.style, value);
      else if (key.startsWith("on") && typeof value === "function")
        element.addEventListener(key.substring(2).toLowerCase(), value);
      else element.setAttribute(key, value);
    }
  }

  children.flat().forEach((child) => {
    if (child == null) return;
    if (typeof child === "string" || typeof child === "number") {
      element.appendChild(document.createTextNode(child));
    } else {
      element.appendChild(child);
    }
  });

  return element;
}

// --- createApp ---
export function createApp(componentFn, container) {
  rootContainer = container;
  rootComponent = componentFn;
  rerender();
}

// --- rerender ---
function rerender() {
  hookIndex = 0;
  rootContainer.innerHTML = "";
  rootContainer.appendChild(rootComponent());
}

// --- useState ---
export function useState(initial) {
  const currentIndex = hookIndex;
  wipHooks[currentIndex] = wipHooks[currentIndex] ?? initial;

  function setState(newState) {
    wipHooks[currentIndex] =
      typeof newState === "function"
        ? newState(wipHooks[currentIndex])
        : newState;
    rerender();
  }

  hookIndex++;
  return [wipHooks[currentIndex], setState];
}

// --- useEffect ---
export function useEffect(callback, deps) {
  const oldDeps = effects[hookIndex]?.deps;
  const hasChanged =
    !deps || !oldDeps || deps.some((dep, i) => dep !== oldDeps[i]);

  if (hasChanged) {
    setTimeout(callback, 0);
    effects[hookIndex] = { deps };
  }

  hookIndex++;
}
