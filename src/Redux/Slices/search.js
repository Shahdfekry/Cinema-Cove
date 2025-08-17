import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    searchCriteria: "Title",
    searchQuery: "",
    filteredMovies: [],
  },
  reducers: {
    moviesSearch: (state, action) => {
      const { query, criteria, allMovies } = action.payload;
      state.searchQuery = query;
      state.searchCriteria = criteria;

      state.filteredMovies = allMovies.filter((mov) => {
        const q = query.toLowerCase();
        const title = mov.title?.toLowerCase() || "";
        return (
          (criteria === "Title" && title.toLowerCase().includes(q)) ||
          (criteria === "Release Year" &&
            mov.release_date?.slice(0, 4).includes(query)) ||
          (criteria === "popularity" &&
            String(mov.popularity).startsWith(query)) ||
          (criteria === "Rating" && String(mov.vote_average).startsWith(query))
        );
      });
    },
  },
});

export const { moviesSearch } = searchSlice.actions;
export default searchSlice.reducer;
