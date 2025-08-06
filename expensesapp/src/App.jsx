import React from "react";
import SplitExpenseApp from "./components/SplitExpenseApp";
import "./App.css";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-tr from-blue-100 to-blue-200 p-6 flex justify-center items-start">
        <SplitExpenseApp />
      </div>
    </>
  );
}

export default App;
