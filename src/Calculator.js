
import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clear = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      if (!/^[0-9+\-*/.()\s]+$/.test(input)) {
        throw new Error("Invalid input");
      }

      const result = Function('"use strict"; return (' + input + ')')();

      if (!Number.isFinite(result)) {
        throw new Error("Invalid calculation");
      }

      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "C", "+",
    "="
  ];

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <input
        type="text"
        className="display"
        value={input}
        readOnly
      />

      <div className="buttons">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === "C") clear();
              else if (btn === "=") calculate();
              else handleClick(btn);
            }}
            className={
              btn === "=" ? "equal" :
              btn === "C" ? "clear" :
              ["+", "-", "*", "/"].includes(btn) ? "operator" : ""
            }
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;