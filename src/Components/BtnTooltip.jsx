import { useNavigate } from "react-router-dom";
import { Tooltip, IconButton } from "@mui/material";

function BtnTooltip({
  id = null,
  color = "#00ffff",
  textColor = "rgb(0, 1, 21)",
  tooltip = "View Details",
  bottom = 15,
  right = 15,
  children,
  onClick = null,
}) {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.stopPropagation();
    if (onClick) {
      onClick(e);
    } else if (id !== null) {
      navigate(`/movies/${id}`);
    }
  };

  return (
    <Tooltip
      title={tooltip}
      placement="top"
      arrow
      componentsProps={{
        tooltip: {
          sx: {
            backgroundColor: color,
            color: textColor,
            fontSize: "1rem",
            fontFamily: "Cinzel",
            fontWeight: 600,
            boxShadow: `0 0 10px ${color}`,
            textAlign: "center",
          },
        },
        arrow: {
          sx: {
            color: color,
          },
        },
      }}
    >
      <IconButton
        onClick={handleClick}
        disableRipple
        sx={{
          color,
          border: `1px solid ${color}`,
          background: `linear-gradient(145deg, ${color}80, ${color}33)`,
          position: "absolute",
          bottom,
          right,
          "&:hover": {
            background: `linear-gradient(145deg, ${color}AA, ${color}55)`,
          },
        }}
      >
        {children}
      </IconButton>
    </Tooltip>
  );
}

export default BtnTooltip;
