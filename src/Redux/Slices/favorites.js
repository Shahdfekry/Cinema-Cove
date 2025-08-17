import { createSlice } from "@reduxjs/toolkit";

const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    favorites: storedFavorites,
    counter: storedFavorites.length,
  },
  reducers: {
    addToFavorite: (state, action) => {
      const movie = action.payload;
      const movieExist = state.favorites.find((fav) => fav.id === movie.id);
      if (!movieExist) {
        state.favorites.push(movie);
        state.counter += 1;
        localStorage.setItem("favorites", JSON.stringify(state.favorites));
      }
    },
    removeFromFavorite: (state, action) => {
      const movieId = action.payload;
      state.favorites = state.favorites.filter((fav) => fav.id !== movieId);
      state.counter = state.favorites.length;
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
  },
});
export const { addToFavorite, removeFromFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
