import { useContext } from "react";
import { TopRatedMoviesContext } from "../Contexts/TopRatedMoviesContextProvider";
import MoviesCategorySlider from "./MoviesCategorySlider";
import styles from "../Styles/Movies.module.css";
import Button from "./Button";
function TopRatedMovies() {
  const { topRatedMovies } = useContext(TopRatedMoviesContext);

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2 className={styles.header}>⭐ Top Rated Movies</h2>
        <Button URL={"/movies/topRated"} text="See More" />
      </div>
      <MoviesCategorySlider movies={topRatedMovies} />
    </section>
  );
}

export default TopRatedMovies;
