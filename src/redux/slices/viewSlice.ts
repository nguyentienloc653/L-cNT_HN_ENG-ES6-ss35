import { createSlice } from "@reduxjs/toolkit";

interface ViewState {
  mode: "list" | "grid";
}

const initialState: ViewState = {
  mode: "list",
};

const viewSlice = createSlice({
  name: "view",
  initialState,
  reducers: {
    toggleView: (state) => {
      state.mode = state.mode === "list" ? "grid" : "list";
    },
    setListMode: (state) => {
      state.mode = "list";
    },
    setGridMode: (state) => {
      state.mode = "grid";
    },
  },
});

export const { toggleView, setListMode, setGridMode } = viewSlice.actions;
export default viewSlice.reducer;