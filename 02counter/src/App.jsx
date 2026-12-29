import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);

  const addValue = () => {
    if (counter >= 20) {
      console.log("limit reached MAX[20]");
      return;
    }
    setCounter(counter + 1);
    console.log("added", counter);
  };

  const removeValue = () => {
    if (counter <= 0) {
      console.log("cannot remove more value");
      return;
    }
    setCounter(counter - 1);
    console.log("removed", counter);
  };
  return (
    <>
      <h1>chai aur biskut</h1>
      <h2>counter value: {counter}</h2>
      <button onClick={addValue}>Add Value{counter}</button>
      <br></br>
      <button onClick={removeValue}>Remove value {counter}</button>
      <p>footer:</p>
    </>
  );
}

export default App;
