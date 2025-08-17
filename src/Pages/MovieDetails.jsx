import { useLoaderData } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Modal,
  TextField,
  Button,
  Rating,
} from "@mui/material";
import { FaRegStar } from "react-icons/fa";
import BtnTooltip from "../Components/BtnTooltip";
import { useState } from "react";
import ReviewCard from "../Components/ReviewCard";

const posterPath = "https://image.tmdb.org/t/p/w500";
const backdropPath = "https://image.tmdb.org/t/p/w1280";

function MovieDetails() {
  const movie = useLoaderData();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [review, setReview] = useState(() => {
    return JSON.parse(localStorage.getItem(`review-${movie.id}`) || "null");
  });
  const [updateReview, setUpdateReview] = useState(false);

  const handleSubmit = () => {
    const newReview = { rating, comment };
    localStorage.setItem(`review-${movie.id}`, JSON.stringify(newReview));
    setReview(newReview);
    setOpen(false);
    setRating(0);
    setComment("");
    setUpdateReview(false);
  };
  const handleCancel = () => {
    setOpen(false);
    setRating(0);
    setComment("");
  };

  const handleDeletion = () => {
    localStorage.removeItem(`review-${movie.id}`);
    setReview(null);
    setRating(0);
    setComment("");
  };

  const handleEdit = () => {
    setRating(review.rating);
    setComment(review.comment);
    setUpdateReview(true);
    setOpen(true);
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 65px)",
        backgroundImage: `url(${backdropPath}${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 4,
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          zIndex: 1,
        },
      }}
    >
      <Box
        sx={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 950 }}
      >
        <Card
          sx={{
            display: "flex",
            gap: 3,
            maxHeight: 600,
            width: "100%",
            p: 3.5,
            borderRadius: "1rem",
            background: "rgba(0, 255, 255, 0.04)",
            border: "1px solid #00ffff",
            boxShadow: "0 0 30px rgba(0, 255, 255, 0.1)",
            backdropFilter: "blur(6px)",
            transition: "0.3s ease",
            "&:hover": {
              boxShadow: "0 0 30px rgba(0, 255, 255, 0.4)",
              transform: "scale(1.01)",
            },
          }}
        >
          <CardMedia
            component="img"
            image={posterPath + movie.poster_path}
            alt={movie.title}
            sx={{
              width: { xs: "100%", sm: 250, md: 300, lg: 370 },
              maxWidth: "100%",
              height: "auto",

              borderRadius: "10px",
              objectFit: "cover",
              flexShrink: 0,
            }}
          />

          <CardContent
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              lineHeight: 1.5,
              color: "#fff",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                mb: 1,
                fontWeight: 700,
                color: "#00ffff",
                textShadow: "0 0 10px rgba(0, 255, 255, 0.5)",
              }}
            >
              {movie.title}
            </Typography>
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                fontWeight: 600,
                fontSize: "1.2rem",
                mt: 1,
              }}
            >
              ⭐ {movie.vote_average}
            </Typography>

            <Info label="Popularity" value={movie.popularity} />
            <Info label="Release Date" value={movie.release_date} />
            <Info label="Overview" value={movie.overview} />
            {movie.genres?.length > 0 && (
              <Info
                label="Genres"
                value={movie.genres.map((g) => g.name).join(", ")}
              />
            )}
            <Info
              label="Original Language"
              value={movie.original_language.toUpperCase()}
            />
            {movie.origin_country?.length > 0 && (
              <Info label="Origin Country" value={movie.origin_country[0]} />
            )}
            {!review && (
              <BtnTooltip
                color="#FFD300"
                textColor="rgb(0, 1, 21)"
                tooltip="Add Review"
                right={20}
                onClick={() => setOpen(true)}
              >
                <FaRegStar size={24} />
              </BtnTooltip>
            )}
          </CardContent>
        </Card>

        {review && (
          <Box sx={{ mt: 2 }}>
            <ReviewCard
              comment={review.comment}
              rating={review.rating}
              handleDeletion={handleDeletion}
              handleEdit={handleEdit}
            />
          </Box>
        )}
      </Box>

      <Modal open={open} onClose={() => setOpen(false)} disableScrollLock>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "rgb(0, 1, 21)",
            boxShadow: "0 0 40px rgba(0, 255, 255, 0.5)",
            borderRadius: "16px",
            color: "#fff",
            p: 4,
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, color: "#00ffff" }}>
            {updateReview ? "Edit Your Review" : "Write a Review"}
          </Typography>

          <Rating
            name="half-rating"
            value={rating}
            precision={0.5}
            onChange={(e) => setRating(e.target.value)}
            sx={{
              color: "#FFD300",
              mb: 2,
              "& .MuiRating-iconEmpty": {
                color: "#555",
              },
            }}
          />

          <TextField
            label="Your Comment"
            multiline
            rows={4}
            fullWidth
            variant="outlined"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "#00ffff" },
                "&:hover fieldset": { borderColor: "#00ffff" },
                "&.Mui-focused fieldset": { borderColor: "#00ffff" },
              },
              "& .MuiInputLabel-root": {
                color: "#00ffff",
                "&.Mui-focused": { color: "#00ffff" },
              },
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button
              variant="outlined"
              sx={{
                color: "#00ffff",
                border: "1px solid #00ffff",
              }}
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#00ffff",
                color: "#000",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#00e5e5",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#003f3f",
                  color: "#00ffff",
                  opacity: 0.7,
                  cursor: "not-allowed",
                },
              }}
              onClick={handleSubmit}
              disabled={rating === 0 || comment.trim() === ""}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}

function Info({ label, value }) {
  return (
    <Typography
      sx={{
        fontSize: "1.1rem",
        color: "#e0ffff",
        my: "0.3rem",
      }}
    >
      <strong style={{ color: "#00ffff" }}>{label}:</strong> {value}
    </Typography>
  );
}

export default MovieDetails;
