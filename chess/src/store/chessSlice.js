import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  clickedSquares: {}  
};

export const chessSlice = createSlice({
  name: "chess",
  initialState,
  reducers: {
    clickSquare: (state, action) => {
      const { row, col, color } = action.payload;
      const key = `${row}-${col}`;
      state.clickedSquares[key] = color;
    }
  }
});

export const { clickSquare } = chessSlice.actions;
export default chessSlice.reducer;
