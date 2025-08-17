import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const apiKey = "9813ce01a72ca1bd2ae25f091898b1c7";
const baseURL = "https://api.themoviedb.org/3";

export const fetchTopRatedMovies = createAsyncThunk(
  "topRated/fetchTopRatedMovies",
  async (page = 1) => {
    const res = await axios.get(
      `${baseURL}/movie/top_rated?api_key=${apiKey}&page=${page}`
    );
    console.log(res.data.total_pages);
    return { movies: res.data.results, page, totalPages: res.data.total_pages };
  }
);

const topRatedMoviesSlice = createSlice({
  name: "topRatedMovies",
  initialState: {
    movies: [],
    page: 1,
    totalPages: 1,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopRatedMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTopRatedMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload.movies;
        state.page = action.payload.page;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchTopRatedMovies.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default topRatedMoviesSlice.reducer;
