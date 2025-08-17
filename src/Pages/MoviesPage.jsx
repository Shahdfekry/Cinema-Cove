import styles from "../Styles/MoviesPage.module.css";
import PopularMovies from "../Components/PopularMovies";
import TopRatedMovies from "../Components/TopRatedMovies";
import { Outlet } from "react-router-dom";

export default function Movies() {
  return (
    <div className={styles.container}>
      <div className={styles.movies}>
        <div className={styles.sliderWrapper}>
          <PopularMovies />
        </div>
        <div className={styles.sliderWrapper}>
          <TopRatedMovies />
        </div>
      </div>
      {/* <Outlet /> */}
    </div>
  );
}
