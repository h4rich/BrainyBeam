import React, { useState } from "react";
import CalcButton from "./CalcButton";

const buttons = [
  ["7", "8", "9", "/"],
  ["4", "5", "6", "*"],
  ["1", "2", "3", "-"],
  ["0", ".", "=", "+"],
  ["C"]
];


const Calculator = () => {
    const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput((prev) => prev + value);
    }
  };
  return (
    <>
  <div className="max-w-sm mx-auto p-4">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gray-50 p-4 text-right text-2xl sm:text-3xl font-mono min-h-[60px]">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-2 p-4">
          {buttons.flat().map((btn, index) => (
            <CalcButton key={index} label={btn} onClick={handleClick} />
          ))}
        </div>
      </div>
    </div>
    </>
  )
}

export default Calculator