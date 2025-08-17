import React, { useCallback, useEffect, useState } from "react";
import {
  Box,
  TextField,
  MenuItem,
  InputAdornment,
  IconButton,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useDispatch } from "react-redux";
import { moviesSearch } from "../Redux/Slices/search";

const criteriaOptions = ["Title", "Release Year", "popularity", "Rating"];

function SearchBar({ allMovies, type }) {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");
  const [criteria, setCriteria] = useState("Title");

  const handleSearch = useCallback(() => {
    dispatch(moviesSearch({ query, criteria, allMovies }));
  }, [allMovies, query, criteria, dispatch]);

  useEffect(() => {
    handleSearch();
  }, [query, handleSearch]);

  const handleClear = () => {
    setQuery("");
    dispatch(moviesSearch({ query: "", criteria, allMovies }));
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        alignItems: "center",
        justifyContent: "center",
        mt: 1,
        mb: 6,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontSize: { xs: "1.3rem", md: "1.8rem" },
          color: "#00ffff",
          fontWeight: 700,
          textShadow: "0 0 10px #00ffff",
          fontFamily: "Cinzel",
        }}
      >
        {`${type === "Popular" ? "🔥" : "⭐"} Search ${type} Movies`}
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <TextField
          select
          value={criteria}
          onChange={(e) => setCriteria(e.target.value)}
          label="Search By"
          variant="outlined"
          sx={{ ...inputFieldStyle, minWidth: 160 }}
          slotProps={{
            select: {
              MenuProps: {
                disableScrollLock: true,
                PaperProps: {
                  sx: {
                    backgroundColor: "rgb(0, 1, 21)",
                    color: "#00ffff",
                  },
                },
                MenuListProps: {
                  sx: {
                    "& .MuiMenuItem-root": {
                      color: "#00ffff",
                      "&.Mui-selected": {
                        backgroundColor: "#003f3f",
                      },
                      "&:hover": {
                        backgroundColor: "#003f3f",
                      },
                    },
                  },
                },
              },
            },
          }}
        >
          {criteriaOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          variant="outlined"
          label="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                {query && (
                  <IconButton onClick={handleClear}>
                    <ClearIcon sx={{ color: "#00ffff" }} />
                  </IconButton>
                )}
                <IconButton>
                  <SearchIcon sx={{ color: "#00ffff" }} />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            ...inputFieldStyle,
            minWidth: 250,
          }}
        />
      </Box>
    </Box>
  );
}

const inputFieldStyle = {
  "& .MuiInputBase-root": {
    color: "#00ffff",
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
  "& .MuiInputLabel-root": {
    color: "#00ffff",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#00ffff",
  },
  "& .MuiSvgIcon-root": {
    color: "#00ffff",
  },
};
export default SearchBar;
