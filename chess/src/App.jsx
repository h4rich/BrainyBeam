import React from 'react'
import ChessBoard from "./components/ChessBoard";
import './App.css'

function App() {
 
  return (
    <>
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <ChessBoard />
    </div>
    </>
  )
}

export default App
