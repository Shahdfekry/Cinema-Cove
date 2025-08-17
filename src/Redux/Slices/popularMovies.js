import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const apiKey = "9813ce01a72ca1bd2ae25f091898b1c7";
const baseURL = "https://api.themoviedb.org/3";

export const fetchPopularMovies = createAsyncThunk(
  "popular/fetchPopularMovies",
  async (page = 1) => {
    const res = await axios.get(
      `${baseURL}/movie/popular?api_key=${apiKey}&page=${page}`
    );
    return { movies: res.data.results, page, totalPages: res.data.total_pages };
  }
);

const popularMoviesSlice = createSlice({
  name: "popularMovies",
  initialState: {
    movies: [],
    page: 1,
    totalPages: 1,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPopularMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload.movies;
        state.page = action.payload.page;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchPopularMovies.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default popularMoviesSlice.reducer;
