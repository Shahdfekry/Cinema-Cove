import { useContext, useRef } from "react";
import { MoviesContext } from "../Contexts/MoviesContextProvider";
import { Box, IconButton, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

function MovieSlider() {
  const { movies, isLoading } = useContext(MoviesContext);
  const scrollRef = useRef();
  const navigate = useNavigate();

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = direction === "left" ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (isLoading)
    return (
      <Typography
        sx={{
          color: "white",
          textAlign: "center",
          mt: 4,
          fontFamily: "Cinzel",
        }}
      >
        Loading...
      </Typography>
    );

  return (
    <Box sx={{ position: "relative", my: 4 }}>
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          overflowX: "auto",
          gap: "1rem",
          p: "1rem",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {movies.slice(0, 10).map((movie) => (
          <Box
            key={movie.id}
            component="img"
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title}
            onClick={() => navigate(`/movies/${movie.id}`)}
            sx={{
              height: 300,
              borderRadius: "5px",
              transition: "transform 0.3s ease",
              cursor: "pointer",
              flexShrink: 0,
              "&:hover": {
                transform: "scale(1.1)",
              },
            }}
          />
        ))}
      </Box>
      <IconButton
        onClick={() => scroll("left")}
        disableRipple
        sx={{
          position: "absolute",
          top: "50%",
          left: 10,
          transform: "translateY(-50%)",
          bgcolor: "rgba(0,0,0,0.6)",
          color: "#00ffff",
          "&:hover": {
            bgcolor: "rgba(0,0,0,0.6)",
          },
        }}
      >
        <ChevronLeft />
      </IconButton>
      <IconButton
        onClick={() => scroll("right")}
        disableRipple
        sx={{
          position: "absolute",
          top: "50%",
          right: 10,
          transform: "translateY(-50%)",
          bgcolor: "rgba(0,0,0,0.6)",
          color: "#00ffff",
          "&:hover": {
            bgcolor: "rgba(0,0,0,0.6)",
          },
        }}
      >
        <ChevronRight />
      </IconButton>
    </Box>
  );
}

export default MovieSlider;
