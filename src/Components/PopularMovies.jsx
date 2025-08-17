import { useContext } from "react";
import { MoviesContext } from "../Contexts/MoviesContextProvider";
import MoviesCategorySlider from "./MoviesCategorySlider";
import styles from "../Styles/Movies.module.css";
import Button from "./Button";

function PopularMovies() {
  const { movies } = useContext(MoviesContext);

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2 className={styles.header}>🔥 Most Popular Movies</h2>
        <Button URL={"/movies/popular"} text="See More" />
      </div>
      <MoviesCategorySlider movies={movies} />
    </section>
  );
}

export default PopularMovies;
