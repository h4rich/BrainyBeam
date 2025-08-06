import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { clickSquare } from "../store/chessSlice";


const ChessBoard = () => {
    const dispatch = useDispatch();
  const clickedSquares = useSelector((state) => state.chess.clickedSquares);

  const getSquareColor = (row, col) => ((row + col) % 2 === 0 ? "white" : "black");

  const handleClick = (row, col) => {
    const color = getSquareColor(row, col);
    const newColor = color === "white" ? "yellow" : "red";
    dispatch(clickSquare({ row, col, color: newColor }));
  };

  const getBackground = (row, col) => {
    const key = `${row}-${col}`;
    if (clickedSquares[key]) return clickedSquares[key];
    return getSquareColor(row, col);
  };
  return (
    <>
     <div className="grid grid-cols-8 gap-1 w-full max-w-lg aspect-square mx-auto">
      {[...Array(8)].map((_, row) =>
        [...Array(8)].map((_, col) => {
          const bg = getBackground(row, col);
          return (
            <div
              key={`${row}-${col}`}
              onClick={() => handleClick(row, col)}
              className={`w-full aspect-square cursor-pointer transition-all duration-200 ${
                bg === "white"
                  ? "bg-white"
                  : bg === "black"
                  ? "bg-gray-800"
                  : bg === "yellow"
                  ? "bg-yellow-300"
                  : "bg-red-500"
              }`}
            />
          );
        })
      )}
    </div>
    </>
  )
}

export default ChessBoard