import React from "react";
import "./App.css";
import SearchFilter from "./components/SearchFilter";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-sky-100 to-blue-100 flex items-center justify-center">
        <SearchFilter />
      </div>
    </>
  );
}

export default App;
