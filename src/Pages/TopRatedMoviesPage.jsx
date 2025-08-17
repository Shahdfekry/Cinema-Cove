import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTopRatedMovies } from "../Redux/Slices/topRatedMovies";
import { useContext } from "react";
import { TopRatedMoviesContext } from "../Contexts/TopRatedMoviesContextProvider";

import { Pagination, Stack, Box, Grid, Typography } from "@mui/material";
import Movie from "../Components/Movie";
import Spinner from "../Components/Spinner";
import SearchBar from "../Components/searchBar";

function TopRatedMoviesPage() {
  const dispatch = useDispatch();
  const { movies, page, totalPages, loading } = useSelector(
    (state) => state.topRatedMovies
  );
  const { searchQuery, filteredMovies } = useSelector((state) => state.search);
  const { topRatedMovies, isLoading } = useContext(TopRatedMoviesContext);

  useEffect(() => {
    dispatch(fetchTopRatedMovies(page));
  }, [dispatch, page]);

  const handlePageChange = (_, newPage) => {
    dispatch(fetchTopRatedMovies(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      sx={{
        py: 4,
        px: 1,
        backgroundColor: "linear-gradient(rgb(0, 1, 21) 60%, rgb(2, 1, 56))",
        color: "#e0ffff",
        minHeight: "calc(100vh - 70px)",
      }}
    >
      <SearchBar allMovies={topRatedMovies} type={"Top Rated"} />

      {loading || isLoading ? (
        <Box
          sx={{
            height: "70vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Spinner />
        </Box>
      ) : (
        <Grid container spacing={3} justifyContent={"center"}>
          {searchQuery ? (
            filteredMovies.length === 0 ? (
              <Typography
                variant="h5"
                sx={{
                  fontSize: { xs: "1.2rem", md: "1.6rem" },
                  color: "#00ffff",
                  fontWeight: 700,
                  textShadow: "0 0 10px #00ffff",
                  fontFamily: "Cinzel",
                  mt: 15,
                }}
              >
                No Matched Results
              </Typography>
            ) : (
              filteredMovies.map((movie) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
                  <Movie movie={movie} loading={loading} />
                </Grid>
              ))
            )
          ) : (
            movies.map((movie) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
                <Movie movie={movie} loading={loading} />
              </Grid>
            ))
          )}
        </Grid>
      )}

      {!loading && !searchQuery && (
        <Stack spacing={2} alignItems="center" mt={6} mb={4}>
          <Pagination
            count={Math.min(totalPages, 25)}
            page={page}
            onChange={handlePageChange}
            shape="rounded"
            sx={{
              "& .MuiPaginationItem-root": {
                color: "white",
                fontSize: {
                  xs: "0.75rem",
                  sm: "0.875rem",
                  md: "1rem",
                },
                minWidth: {
                  xs: 24,
                  sm: 36,
                  md: 40,
                },
                height: {
                  xs: 28,
                  sm: 32,
                  md: 36,
                },
              },
              "& .MuiPaginationItem-root.Mui-selected": {
                backgroundColor: "#00ffff",
                color: "#000115",
                "&:hover": {
                  backgroundColor: "#00cccc",
                },
              },
              "& .MuiPaginationItem-root:hover": {
                backgroundColor: "rgba(0,255,255,0.3)",
                color: "white",
              },
            }}
          />
        </Stack>
      )}
    </Box>
  );
}

export default TopRatedMoviesPage;
