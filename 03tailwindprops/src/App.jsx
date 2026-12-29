import "./App.css";
import Card from "./components/card";
function App() {
  return (
    <>
      <h1 className="bg-orange-400 text-blue-300 p-4 rounded-xl">
        Tailwind test
      </h1>
      <Card username="chiaurcode" btnTxt="visit me" />
      <Card username="rahul" btnTxt="click me" />
    </>
  );
}

export default App;
