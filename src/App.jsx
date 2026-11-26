import React, {useState,useEffect} from "react";
import "./App.css";

const buttons = [
  "7", "8", "9", "+",
  "4", "5", "6", "-",
  "1", "2", "3", "*",
  "C", "0", "=", "/",
];

const App = () => {

  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleButtonClick = (button) => {
    if (button === "C") {
      setExpression("");
      setResult("");
      return;
    }
    if (button === "=") {

      if (expression.trim() === "") {
        setResult("Error");
        return;
      }

      try {
        const evalResult = eval(expression);
        setResult(evalResult);
      } catch (error) {
        setResult("Error");
      }
      return;
    }
    setExpression((prev) => prev + button);
  }

  
  return(
    <div className="calculator">
      <h1>React Calculator</h1>

      <input type="text" value={expression} readOnly />

      <div className="result">
        {result}
      </div>

      <div className="buttons">
        {buttons.map((button) => (
          <button
            key={button}
            onClick= {() => handleButtonClick(button)}
          >
            {button}
          </button>
        ))}
      </div>
    </div>
  );

};

export default App;