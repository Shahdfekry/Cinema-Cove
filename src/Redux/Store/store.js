import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "../Slices/favorites";
import popularMoviesReducer from "../Slices/popularMovies";
import topRatedMoviesReducer from "../Slices/topRatedMovies";
import searchReducer from "../Slices/search";

const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    popularMovies: popularMoviesReducer,
    topRatedMovies: topRatedMoviesReducer,
    search: searchReducer,
  },
});

export default store;
