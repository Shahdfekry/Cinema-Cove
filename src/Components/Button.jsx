import { Link } from "react-router-dom";
import { Button as MuiButton } from "@mui/material";

function Button({ URL, text = "Get Started" }) {
  return (
    <MuiButton
      component={Link}
      to={URL}
      variant="contained"
      sx={{
        backgroundColor: "#00ffff",
        color: "rgb(0, 1, 21)",
        padding: "0.75rem 1.5rem",
        fontSize: "1rem",
        fontWeight: 600,
        borderRadius: "0.8rem",
        fontFamily: "Cinzel",
        textTransform: "none",
        boxShadow: "none",
        "&:hover": {
          backgroundColor: "#00ffff",
          transform: "scale(1.05)",
          boxShadow: "0 0 15px rgba(0, 255, 255, 0.5)",
        },
      }}
    >
      {text}
    </MuiButton>
  );
}

export default Button;
