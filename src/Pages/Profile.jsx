import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  TextField,
  Button,
  Stack,
  Chip,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import WcOutlinedIcon from "@mui/icons-material/WcOutlined";
import MovieFilterOutlinedIcon from "@mui/icons-material/MovieFilterOutlined";
import NotesOutlinedIcon from "@mui/icons-material/NotesOutlined";
import FaceOutlinedIcon from "@mui/icons-material/FaceOutlined";

function Profile() {
  const [editedUser, setEditedUser] = useState(null);
  const [editUserData, setEditUserData] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (data) {
      setEditedUser(data);
    }
  }, []);

  const handleChange = (field, value) => {
    setEditedUser((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(editedUser));
    setEditUserData(false);
  };

  if (!editedUser) {
    return (
      <Typography
        sx={{ color: "#fff", textAlign: "center", mt: 4 }}
        variant="h6"
      >
        No user data found. Please sign up first.
      </Typography>
    );
  }
  return (
    <>
      {!editUserData ? (
        <Box
          sx={{
            height: "calc(100vh - 70px)",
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
              border: "1px solid #00ffff",
              borderRadius: "16px",
              color: "#fff",
              transition: "box-shadow 0.3s ease",
              "&:hover": {
                boxShadow: "0 0 35px rgba(0, 255, 255, 0.4)",
              },
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                sx={{
                  mb: 3,
                  color: "#00ffff",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                Profile Overview
              </Typography>

              <Typography sx={labelStyle}>
                <PersonOutlineIcon sx={{ mr: 1 }} />
                Username:
              </Typography>
              <Typography sx={valueStyle}>{editedUser.username}</Typography>

              <Typography sx={labelStyle}>
                <EmailOutlinedIcon sx={{ mr: 1 }} />
                Email:
              </Typography>
              <Typography sx={valueStyle}>{editedUser.email}</Typography>

              <Typography sx={labelStyle}>
                <WcOutlinedIcon sx={{ mr: 1 }} />
                Gender:
              </Typography>
              <Typography sx={valueStyle}>{editedUser.gender}</Typography>

              <Typography sx={labelStyle} mt={2}>
                <MovieFilterOutlinedIcon sx={{ mr: 1 }} />
                Favorite Genres:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" mt={1}>
                {editedUser.genres.map((genre) => (
                  <Chip
                    key={genre}
                    label={genre}
                    sx={{
                      bgcolor: "#00ffff",
                      color: "rgb(0, 1, 21)",
                      fontWeight: "bold",
                    }}
                  />
                ))}
              </Stack>

              <Divider sx={{ my: 3, borderColor: "#00ffff" }} />
              <Typography sx={labelStyle}>Short Bio:</Typography>
              <Typography sx={valueStyle}>{editedUser.bio || ""}</Typography>
              <Button
                variant="contained"
                sx={{ ...buttonStyle, mt: 16 }}
                onClick={() => setEditUserData(true)}
              >
                Edit Profile
              </Button>
            </CardContent>
          </Card>
        </Box>
      ) : (
        <Box
          sx={{
            minHeight: "calc(100vh - 50px)",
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
              borderRadius: "16px",
              color: "#fff",
              transition: "box-shadow 0.3s ease",
              boxShadow: "0 0 35px rgba(0, 255, 255, 0.4)",
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                sx={{
                  mb: 3,
                  color: "#00ffff",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                Edit Profile
              </Typography>

              <Typography sx={labelStyle}>
                <PersonOutlineIcon sx={{ mr: 1 }} />
                Username:
              </Typography>
              <TextField
                fullWidth
                variant="outlined"
                value={editedUser.username}
                onChange={(e) => handleChange("username", e.target.value)}
                sx={textFieldStyle}
              />

              <Typography sx={labelStyle}>
                <EmailOutlinedIcon sx={{ mr: 1 }} />
                Email:
              </Typography>
              <TextField
                fullWidth
                variant="outlined"
                value={editedUser.email}
                onChange={(e) => handleChange("email", e.target.value)}
                sx={textFieldStyle}
              />

              <Typography sx={labelStyle}>
                <WcOutlinedIcon sx={{ mr: 1 }} />
                Gender:
              </Typography>
              <TextField
                fullWidth
                variant="outlined"
                value={editedUser.gender}
                onChange={(e) => handleChange("gender", e.target.value)}
                sx={textFieldStyle}
              />

              <Typography sx={labelStyle} mt={2}>
                <MovieFilterOutlinedIcon sx={{ mr: 1 }} />
                Favorite Genres (comma-separated):
              </Typography>
              <TextField
                fullWidth
                variant="outlined"
                value={editedUser.genres.join(", ")}
                onChange={(e) =>
                  handleChange(
                    "genres",
                    e.target.value.split(",").map((g) => g.trim())
                  )
                }
                sx={textFieldStyle}
              />

              <Divider sx={{ my: 3, borderColor: "#00ffff" }} />

              <Typography sx={labelStyle}>
                <NotesOutlinedIcon sx={{ mr: 1 }} />
                Short Bio:
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                variant="outlined"
                value={editedUser.bio}
                onChange={(e) => handleChange("bio", e.target.value)}
                sx={textFieldStyle}
              />

              <Button variant="contained" sx={buttonStyle} onClick={handleSave}>
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </Box>
      )}
    </>
  );
}
const labelStyle = {
  fontWeight: "bold",
  color: "#00ffff",
  mt: 2,
  display: "flex",
  alignItems: "center",
};

const valueStyle = {
  ml: 4,
  mt: 0.5,
  color: "#fff",
};

const buttonStyle = {
  mt: 3,
  bgcolor: "#00ffff",
  color: "#000",
  fontWeight: "bold",
  "&:hover": { bgcolor: "#00dddd" },
};
const textFieldStyle = {
  mt: 1,
  mb: 2,
  input: { color: "#fff" },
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
  "& .MuiInputBase-input": {
    color: "#fff",
  },
};

export default Profile;
