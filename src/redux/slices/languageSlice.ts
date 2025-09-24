import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface LanguageState {
  currentLanguage: "vi" | "en";
}

const initialState: LanguageState = {
  currentLanguage: "vi",
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<"vi" | "en">) => {
      state.currentLanguage = action.payload;
    },
    toggleLanguage: (state) => {
      state.currentLanguage = state.currentLanguage === "vi" ? "en" : "vi";
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;