import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: number;
  userName: string;
  isFavorite: boolean;
}

interface FavoritesState {
  users: User[];
}

const initialState: FavoritesState = {
  users: [
    { id: 1, userName: "Nguyễn Văn A", isFavorite: true },
    { id: 2, userName: "Nguyễn Văn B", isFavorite: false },
    { id: 3, userName: "Nguyễn Văn C", isFavorite: true },
    { id: 4, userName: "Nguyễn Văn D", isFavorite: true }
  ]
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const user = state.users.find(user => user.id === action.payload);
      if (user) {
        user.isFavorite = !user.isFavorite;
      }
    },
    addUser: (state, action: PayloadAction<{ userName: string }>) => {
      const newUser = {
        id: Date.now(),
        userName: action.payload.userName,
        isFavorite: false
      };
      state.users.push(newUser);
    },
    removeUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter(user => user.id !== action.payload);
    }
  },
});

export const { toggleFavorite, addUser, removeUser } = favoritesSlice.actions;
export default favoritesSlice.reducer;