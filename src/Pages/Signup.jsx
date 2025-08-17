import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [genres, setGenres] = useState([]);
  const [bio, setBio] = useState("");

  const handleGenreChange = (genre) => {
    setGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const handleSubmit = () => {
    const userData = {
      username,
      email,
      gender,
      genres,
      bio,
    };
    localStorage.setItem("user", JSON.stringify(userData));
    navigate("/profile");
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        justifyContent: "center",
        p: 4,
      }}
    >
      <Card
        sx={{
          maxWidth: 800,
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
            sx={{ mb: 3, color: "#00ffff", textAlign: "center" }}
          >
            Sign Up
          </Typography>

          <FormControl fullWidth sx={{ gap: 2 }}>
            <TextField
              label="Username"
              required
              fullWidth
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              sx={textFieldStyle}
            />
            <TextField
              label="Email"
              type="email"
              required
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={textFieldStyle}
            />
            <TextField
              label="Password"
              type="password"
              required
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              inputProps={{ minLength: 6 }}
              sx={textFieldStyle}
            />

            <FormControl sx={{ mt: 2 }}>
              <FormLabel sx={formLabelStyle}>Gender</FormLabel>
              <RadioGroup
                row
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                {["Male", "Female"].map((g) => (
                  <FormControlLabel
                    key={g}
                    value={g}
                    control={<Radio sx={checkStyle} />}
                    label={g}
                    sx={{ color: "#fff" }}
                  />
                ))}
              </RadioGroup>
            </FormControl>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" sx={{ color: "#00ffff", mb: 1 }}>
                🎬 Movie Preferences
              </Typography>
              <FormLabel sx={formLabelStyle}>Favorite Genres</FormLabel>
              <FormGroup row>
                {["Action", "Comedy", "Drama", "Horror"].map((genre) => (
                  <FormControlLabel
                    key={genre}
                    control={
                      <Checkbox
                        checked={genres.includes(genre)}
                        onChange={() => handleGenreChange(genre)}
                        sx={checkStyle}
                      />
                    }
                    label={genre}
                    sx={{ color: "#fff" }}
                  />
                ))}
              </FormGroup>

              <TextField
                label="Short Bio"
                multiline
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                fullWidth
                sx={{ ...textFieldStyle, mt: 4 }}
              />
            </Box>

            <Button
              variant="contained"
              sx={{
                mt: 4,
                bgcolor: "#00ffff",
                color: "rgb(0, 1, 21)",
                fontWeight: "bold",
                "&:hover": {
                  bgcolor: "#00e6e6",
                },
              }}
              onClick={handleSubmit}
            >
              Sign Up
            </Button>
          </FormControl>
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

const checkStyle = {
  color: "#00ffff",
  "&.Mui-checked": {
    color: "#00ffff",
  },
};

const formLabelStyle = {
  color: "#00ffff",
  "&.Mui-focused": {
    color: "#00ffff",
  },
};

export default Signup;
