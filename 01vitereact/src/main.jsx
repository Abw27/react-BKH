import App from "./App.jsx";
import ReactDOM from "react-dom/client";
import { jsx as _jsx } from "react/jsx-runtime"; //another method no need now
import React from "react";

function MyApp() {
  return (
    <div>
      <h3>Custom App in Process!! | nice day</h3>
    </div>
  );
}

// const ReactElement = {
//   type: "a",
//   props: {
//     href: "https://google.com",
//     target: "_blank",
//   },
//   Children: "Click me to visit google",
// };

const AnotherElement = (
  <a href="https://google.com" target="_blank">
    Visit Google
  </a>
);
const ReactElement = React.createElement(
  "a",
  { href: "https://google.com", target: "_blank" },
  "Go to Google",
);

ReactDOM.createRoot(document.getElementById("root")).render(ReactElement);
