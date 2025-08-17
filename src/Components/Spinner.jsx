import { Box } from "@mui/material";
import { CircularProgress } from "@mui/joy";

function Spinner() {
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CircularProgress
        size="lg"
        variant="solid"
        thickness={5}
        value={50}
        sx={{
          "--CircularProgress-progressColor": "#00ffff",
          "--CircularProgress-trackColor": "rgba(0, 255, 255, 0.1)",
          filter: "drop-shadow(0 0 12px #00ffff)",
        }}
      />
    </Box>
  );
}

export default Spinner;
