import { useSelector } from "react-redux";
import styles from "../Styles/Favorites.module.css";
import FavMovie from "../Components/FavMovie";
function Favorites() {
  const favorites = useSelector((state) => state.favorites.favorites);
  return (
    <div
      className={styles.container}
      style={{
        alignItems: favorites.length === 0 ? "center" : "flex-start",
      }}
    >
      <div
        className={styles.favorites}
        style={{
          justifyContent: favorites.length === 0 ? "center" : "flex-start",
        }}
      >
        {favorites.length > 0 ? (
          favorites.map((fav) => <FavMovie key={fav.id} favMovie={fav} />)
        ) : (
          <div className={styles.emptyMessage}>
            You don't added any movies yet
          </div>
        )}
      </div>
    </div>
  );
}

export default Favorites;
