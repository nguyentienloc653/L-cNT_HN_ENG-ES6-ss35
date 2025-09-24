import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface NumberState {
  numbers: number[];
}

const initialState: NumberState = {
  numbers: [],
};

const numberSlice = createSlice({
  name: "number",
  initialState,
  reducers: {
    addRandomNumber: (state) => {
      const randomNumber = Math.floor(Math.random() * 100) + 1;
      state.numbers.push(randomNumber);
    },
    
    clearNumbers: (state) => {
      state.numbers = [];
    },
    
    removeNumber: (state, action: PayloadAction<number>) => {
      state.numbers.splice(action.payload, 1);
    },
  },
});

export const { addRandomNumber, clearNumbers, removeNumber } = numberSlice.actions;
export default numberSlice.reducer;