import ProgressBar from "./Components/ProgressBar.jsx";
import { useState } from "react";
import "./App.css";

function App() {
  const [show, setShow] = useState(false);
  return (
    <div className="App">
      {show && <ProgressBar />}
      <button onClick={() => setShow(!show)}>Toggle</button>
    </div>
  );
}

export default App;
