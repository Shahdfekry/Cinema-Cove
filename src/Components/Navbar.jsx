import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Avatar,
  Button,
  MenuItem,
  Badge,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MovieFilterOutlinedIcon from "@mui/icons-material/MovieFilterOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const pages = ["Home", "Movies", "About", "Contact"];
const settings = ["Profile", "Logout"];

function getInitials(name) {
  if (!name) return "";
  const words = name.trim().split(" ");
  return words.length === 1
    ? words[0][0].toUpperCase()
    : (words[0][0] + words[1][0]).toUpperCase();
}

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [user, setUser] = React.useState(null);
  const favCounter = useSelector((state) => state.favorites.counter);
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  React.useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    setUser(data);
  }, []);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "#000115", boxShadow: "none" }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <Box
            sx={{ display: { xs: "none", md: "flex", alignItems: "center" } }}
          >
            <MovieFilterOutlinedIcon sx={{ mr: 1, color: "#00ffff" }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="/"
              sx={{
                fontWeight: 700,
                letterSpacing: "0.3rem",
                color: "#00ffff",
                textDecoration: "none",
                textShadow: "0 0 10px rgba(0, 255, 255, 0.5)",
              }}
            >
              CinemaCove
            </Typography>
          </Box>

          {/* Mobile Menu */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton onClick={handleOpenNavMenu}>
              <MenuIcon sx={{ color: "#00ffff" }} />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              PaperProps={{
                sx: {
                  backgroundColor: "#000115",
                  color: "#00ffff",
                },
              }}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page}
                  onClick={() => {
                    navigate(page === "Home" ? "/" : `/${page.toLowerCase()}`);
                    handleCloseNavMenu();
                  }}
                >
                  {page}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Mobile Logo */}
          <Box
            sx={{ display: { xs: "flex", md: "none" }, alignItems: "center" }}
          >
            <MovieFilterOutlinedIcon sx={{ mr: 1, color: "#00ffff" }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="/"
              sx={{
                fontWeight: 700,
                letterSpacing: { xs: "0.1rem", sm: "0.2rem", md: "0.3rem" },
                color: "#00ffff",
                textDecoration: "none",
                textShadow: "0 0 10px rgba(0, 255, 255, 0.5)",
                fontSize: { xs: 16, sm: 20, md: 28 },
              }}
            >
              CinemaCove
            </Typography>
          </Box>

          {/* Desktop Nav */}
          <Box
            sx={{
              flexGrow: 1,
              justifyContent: "center",
              display: { xs: "none", md: "flex" },
            }}
          >
            {pages.map((page) => {
              const path = page === "Home" ? "/" : `/${page.toLowerCase()}`;
              const active = pathname === path;
              return (
                <Button
                  key={page}
                  onClick={() => navigate(path)}
                  sx={{
                    mx: 1,
                    color: active ? "#00ffff" : "white",
                    transform: active ? "scale(1.1)" : "scale(1)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      color: "#00ffff",
                    },
                  }}
                >
                  {page}
                </Button>
              );
            })}
          </Box>

          {/* Auth / Avatar */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {user ? (
              <>
                <IconButton
                  onClick={() => navigate("/favorites")}
                  sx={{ color: "error.main" }}
                >
                  <Badge
                    badgeContent={favCounter}
                    invisible={favCounter === 0}
                    color="error"
                  >
                    <FavoriteIcon
                      sx={{ fontSize: { xs: 20, sm: 28, md: 34 } }}
                    />
                  </Badge>
                </IconButton>

                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar
                    sx={{
                      bgcolor: "#fff",
                      color: "#000115",
                      fontWeight: "bold",
                      width: { xs: 30, sm: 40, md: 50 },
                      height: { xs: 30, sm: 40, md: 50 },
                      fontSize: { xs: 16, sm: 18, md: 18 },
                    }}
                  >
                    {getInitials(user.username)}
                  </Avatar>
                </IconButton>

                <Menu
                  anchorEl={anchorElUser}
                  disableScrollLock
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  sx={{ mt: 0.5 }}
                >
                  {settings.map((setting) => (
                    <MenuItem
                      key={setting}
                      onClick={() => {
                        handleCloseUserMenu();
                        if (setting === "Profile") navigate("/profile");
                        if (setting === "Logout") {
                          localStorage.removeItem("user");
                          setUser(null);
                          navigate("/login");
                        }
                      }}
                    >
                      {setting}
                    </MenuItem>
                  ))}
                </Menu>
              </>
            ) : (
              <>
                <Button
                  onClick={() => navigate("/login")}
                  sx={{ color: "white" }}
                >
                  Login
                </Button>
                <Button
                  onClick={() => navigate("/signup")}
                  sx={{ color: "white" }}
                >
                  Signup
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveAppBar;
