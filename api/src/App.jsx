import React from "react";
import "./App.css";
import WeatherApp from "./components/WeatherApp";

function App() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-4">
        <WeatherApp />
      </div>
    </>
  );
}

export default App;
