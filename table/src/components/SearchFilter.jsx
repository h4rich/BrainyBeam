import React, { useState } from "react";

const items = [
  "Apple",
  "Banana",
  "Orange",
  "Grapes",
  "Mango",
  "Pineapple",
  "Strawberry",
  "Watermelon",
  "Papaya",
  "Blueberry"
];

const SearchFilter = () => {
     const [query, setQuery] = useState("");

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
);
  return (
    <>
<div className="w-full max-w-md mx-auto p-4">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Search Fruits</h2>
        <input
          type="text"
          placeholder="Type to search..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <ul className="mt-4 max-h-60 overflow-y-auto space-y-2">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <li
                key={index}
                className="bg-blue-50 text-blue-800 px-4 py-2 rounded-lg hover:bg-blue-100 transition"
              >
                {item}
              </li>
            ))
          ) : (
            <li className="text-gray-500 text-center">No matches found</li>
          )}
        </ul>
      </div>
    </div>
    </>
  )
}

export default SearchFilter