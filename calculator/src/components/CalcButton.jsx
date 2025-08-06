import React from "react";

const CalcButton = ({ label, onClick }) => {
  return (
    <>
      <button
        onClick={() => onClick(label)}
        className="text-xl sm:text-2xl bg-gray-100 hover:bg-gray-200 border border-gray-300 p-4 rounded-lg shadow-sm transition w-full"
      >
        {label}
      </button>
    </>
  );
};

export default CalcButton;
