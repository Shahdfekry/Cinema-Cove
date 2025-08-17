import styles from "../Styles/FavMovie.module.css";
import BtnTooltip from "../Components/BtnTooltip";
import { FaStar } from "react-icons/fa";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import IconStyles from "../Styles/IconButton.module.css";
import { useDispatch } from "react-redux";
import { removeFromFavorite } from "../Redux/Slices/favorites";
function FavMovie({ favMovie }) {
  const imgPath = "https://image.tmdb.org/t/p/w500";
  const dispatch = useDispatch();

  return (
    <div className={styles.card}>
      <img
        className={styles.poster}
        src={imgPath + favMovie.poster_path}
        alt={favMovie.title}
      />
      <div className={styles.details}>
        <h3 className={styles.title}>{favMovie.title}</h3>
        <p className={styles.info}>
          Release Date: {favMovie.release_date || "N/A"}
        </p>
        <p className={styles.info}>Popularity: {favMovie.popularity}</p>
        <p className={styles.starRating}>
          <FaStar
            color="gold"
            size={20}
            style={{ verticalAlign: "sub", marginRight: "6px" }}
          />
          {favMovie.vote_average}
        </p>
        <BtnTooltip
          color="#9900CC"
          tooltip="Remove from Favorite"
          right={25}
          onClick={() => dispatch(removeFromFavorite(favMovie.id))}
        >
          <FiTrash2 className={IconStyles.icon} />
        </BtnTooltip>
        <BtnTooltip color="#26B30E" tooltip="Edit Notes" right={75}>
          <FiEdit2 className={IconStyles.icon} />
        </BtnTooltip>
      </div>
    </div>
  );
}

export default FavMovie;
