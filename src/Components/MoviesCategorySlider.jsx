import { useState } from "react";
import { Box } from "@mui/material";
import { FiEye } from "react-icons/fi";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addToFavorite } from "../Redux/Slices/favorites";
import Spinner from "./Spinner";
import BtnTooltip from "./BtnTooltip";
import { useSelector } from "react-redux";

function MoviesCategorySlider({ movies }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);
  const isFavorite = (movieId) => favorites.some((fav) => fav.id === movieId);

  if (!movies || movies.length === 0) {
    return <Spinner />;
  }

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: 350,
        display: "flex",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        my: 4,
      }}
    >
      {movies.slice(0, 20).map((movie, index) => {
        const position = index - activeIndex;

        return (
          <Box
            key={movie.id}
            onClick={() => setActiveIndex(index)}
            sx={{
              position: "absolute",
              maxWidth: 300,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.5s ease",
              transform: `translateX(${position * 100}%) scale(${
                position === 0 ? 1 : 0.8
              })`,
              zIndex: position === 0 ? 2 : 1,
              opacity: position === 0 ? 1 : 0.6,
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: "6px",
                objectFit: "cover",
              }}
            />

            {index === activeIndex && (
              <>
                <BtnTooltip id={movie.id}>
                  <FiEye size={20} />
                </BtnTooltip>
                <BtnTooltip
                  color="#8B0000"
                  textColor="#fff"
                  tooltip={
                    isFavorite(movie.id) ? "In Favorites" : "Add to Favorite"
                  }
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
              </>
            )}
          </Box>
        );
      })}
    </Box>
  );
}

export default MoviesCategorySlider;
