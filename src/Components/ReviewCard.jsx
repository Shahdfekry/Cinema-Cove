import { Rating, Box, Typography } from "@mui/material";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import BtnTooltip from "./BtnTooltip";

function ReviewCard({ rating, comment, handleDeletion, handleEdit }) {
  return (
    <Box
      sx={{
        minHeight: 200,
        border: "1px solid #00ffff",
        borderRadius: "1rem",
        p: 2,
        mb: 2,
        boxShadow: "0 0 30px rgba(0, 255, 255, 0.05)",
        backdropFilter: "blur(6px)",
        transition: "0.3s ease",
        "&:hover": {
          boxShadow: "0 0 30px rgba(0, 255, 255, 0.4)",
          transform: "scale(1.01)",
        },
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: "#00ffff",
          textShadow: "0 0 10px rgba(0, 255, 255, 0.5)",
          mb: 2,
        }}
      >
        Your Review
      </Typography>

      {/* Rating Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: "1.2rem",
            fontWeight: 600,
            color: "#00ffff",
            textShadow: "0 0 8px rgba(0, 255, 255, 0.4)",
            mr: 1.5,
          }}
        >
          Rating:
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Typography
            sx={{
              color: "#fff",

              fontSize: 20,
              fontWeight: "bold",
              mr: 1,
              mt: 0.5,
            }}
          >
            {rating}
          </Typography>
          <Rating
            value={rating}
            precision={0.5}
            readOnly
            sx={{
              color: "#FFD300",
              "& .MuiRating-iconEmpty": {
                color: "#555",
              },
            }}
          />
        </Box>
      </Box>

      {/* Comment Row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 5,
        }}
      >
        <Typography
          sx={{
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "#00ffff",
            textShadow: "0 0 8px rgba(0, 255, 255, 0.4)",
            mr: 1.5,
            minWidth: "80px",
          }}
        >
          Comment:
        </Typography>
        <Typography sx={{ color: "#fff", fontSize: 18 }}>{comment}</Typography>
      </Box>
      <Box>
        <BtnTooltip
          color="#9900CC"
          tooltip="Delete Review"
          right={20}
          bottom={12}
          onClick={handleDeletion}
        >
          <FiTrash2 fontSize={20} />
        </BtnTooltip>
        <BtnTooltip
          color="#26B30E"
          tooltip="Edit Review"
          right={70}
          bottom={12}
          onClick={handleEdit}
        >
          <FiEdit2 fontSize={20} />
        </BtnTooltip>
      </Box>
    </Box>
  );
}

export default ReviewCard;
