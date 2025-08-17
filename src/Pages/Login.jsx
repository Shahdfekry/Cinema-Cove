import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormLabel,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 400,
          width: "100%",
          bgcolor: "rgba(0, 255, 255, 0.04)",
          boxShadow: "0 0 35px rgba(0, 255, 255, 0.4)",
          borderRadius: "16px",
          color: "#fff",
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            sx={{ mb: 2, color: "#00ffff", textAlign: "center" }}
          >
            Login
          </Typography>

          <FormControl fullWidth sx={{ gap: 2 }}>
            <TextField
              variant="outlined"
              label="Username"
              sx={textFieldStyle}
            />

            <TextField
              variant="outlined"
              label="Password"
              type="password"
              sx={textFieldStyle}
            />

            <Button
              variant="contained"
              sx={{
                mt: 2,
                bgcolor: "#00ffff",
                color: "rgb(0, 1, 21)",
                fontWeight: "bold",
                "&:hover": {
                  bgcolor: "#00e6e6",
                },
              }}
              onClick={() => navigate("/")}
            >
              Login
            </Button>
          </FormControl>

          <Typography
            variant="body2"
            sx={{ mt: 3, color: "#fff", textAlign: "center" }}
          >
            Don't have an account?{" "}
            <Link
              to={"/signup"}
              style={{
                textDecoration: "none",
                color: "#00ffff",
                cursor: "pointer",
              }}
            >
              Sign up
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

const textFieldStyle = {
  "& .MuiInputLabel-root": {
    color: "#00ffff",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#00ffff",
  },
  ".MuiInputBase-input": {
    color: "#fff",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#00ffff",
    },
    "&:hover fieldset": {
      borderColor: "#00ffff",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#00ffff",
    },
  },
};

export default Login;
