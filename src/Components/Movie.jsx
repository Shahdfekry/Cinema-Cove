import { Box, Typography } from "@mui/material";
import { FaStar } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import BtnTooltip from "../Components/BtnTooltip";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addToFavorite } from "../Redux/Slices/favorites";
import { useNavigate } from "react-router-dom";

function Movie({ movie, loading }) {
  const imgPath = "https://image.tmdb.org/t/p/w500";
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  const favorites = useSelector((state) => state.favorites.favorites);
  const isFavorite = (movieId) => favorites.some((fav) => fav.id === movieId);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        background: "rgba(0, 255, 255, 0.04)",
        border: "1px solid #00ffff",
        borderRadius: "1rem",
        p: 3,
        mb: 4,
        boxShadow: "0 0 30px rgba(0, 255, 255, 0.05)",
        backdropFilter: "blur(6px)",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
        width: {
          xs: "280px",
          sm: "340px",
        },
        minHeight: 600,
        maxHeight: 800,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        cursor: "pointer",
        "&:hover": {
          boxShadow: "0 0 35px rgba(0, 255, 255, 0.4)",
          transform: "translateY(-5px)",
        },
      }}
    >
      <Box
        component="img"
        src={loading ? "/placeholder2.png" : `${imgPath + movie.poster_path}`}
        alt={movie.title}
        sx={{
          width: "100%",
          height: 385,
          borderRadius: "1rem",
          objectFit: "cover",
        }}
        onClick={() => navigate(`/movies/${movie.id}`)}
      />
      <Typography
        variant="h6"
        sx={{
          fontSize: "1.4rem",
          fontWeight: 700,
          color: "#00ffff",
          textShadow: "0 0 10px rgba(0, 255, 255, 0.5)",
          m: 0,
        }}
      >
        {movie.title}
      </Typography>
      <Typography sx={{ fontSize: "1rem", color: "#e0ffff" }}>
        Year: {year}
      </Typography>
      <Typography sx={{ fontSize: "1rem", color: "#e0ffff" }}>
        ID: {movie.id}
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          fontWeight: 600,
          fontSize: "1.2rem",
          color: "#fff",
          gap: "0.3rem",
        }}
      >
        <FaStar color="gold" size={20} />
        {movie.vote_average}
      </Box>
      <BtnTooltip id={movie.id}>
        <FiEye size={20} />
      </BtnTooltip>
      <BtnTooltip
        color="#8B0000"
        textColor="#fff"
        tooltip={isFavorite(movie.id) ? "In Favorites" : "Add to Favorite"}
        right={70}
        onClick={() => {
          if (!isFavorite(movie.id)) {
            dispatch(addToFavorite(movie));
          }
        }}
      >
        {isFavorite(movie.id) ? (
          <AiFillHeart size={20} />
        ) : (
          <AiOutlineHeart size={20} />
        )}
      </BtnTooltip>
    </Box>
  );
}

export default Movie;
