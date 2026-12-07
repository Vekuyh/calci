# Ex04 Simple Calculator - React Project
## Date:07-12-2026
## Name : VENKATESH.P
## Reg No : 212225230295

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
```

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
```
```

.calculator {
  width: 300px;
  margin: 80px auto;
  padding: 20px;
  background: #222;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0,0,0,0.3);
}

.calculator h2 {
  color: white;
  margin-bottom: 20px;
}

.display {
  width: 90%;
  height: 50px;
  margin-bottom: 15px;
  font-size: 24px;
  text-align: right;
  padding: 5px;
  border: none;
  border-radius: 8px;
  background: #eee;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  height: 55px;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #ddd;
}

.buttons button:hover {
  background: #bbb;
}

.operator {
  background: orange !important;
  color: white;
}

.clear {
  background: #e74c3c !important;
  color: white;
}

.equal {
  grid-column: span 4;
  background: #2ecc71 !important;
  color: white;
}
```
```

import React from "react";
import Calculator from "./Calculator";

function App() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App;
```



## OUTPUT
<img width="1906" height="964" alt="image" src="https://github.com/user-attachments/assets/2af8b378-5853-4e00-a861-5695804fb8fc" />



## RESULT
The program for developing a simple calculator in React.js is executed successfully.
