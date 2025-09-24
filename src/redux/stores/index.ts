import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/counterSlice";
import numberSlice from "../slices/numberSlice";
import themeSlice from "../slices/themeSlice";
import viewSlice from "../slices/viewSlice";
import menuSlice from "../slices/menuSlice";
import languageSlice from "../slices/languageSlice";
import favoritesSlice from "../slices/favoritesSlice";

const store = configureStore({
  reducer: {
    counter: counterSlice,
    number: numberSlice,
    theme: themeSlice,
    view: viewSlice,
    menu: menuSlice,
    language: languageSlice,
    favorites: favoritesSlice,
  },
});

export default store;

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
