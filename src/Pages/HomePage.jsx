import styles from "../Styles/HomePage.module.css";
import MovieSlider from "../Components/MoviesSlider";
import Button from "../Components/Button";

function HomePage() {
  return (
    <div className={styles.homepage}>
      <p>
        Discover the most popular and top rated movies with a single tap. Add
        your favorites to a personal list and share your cinematic taste with
        the world
      </p>
      <MovieSlider />
      <Button URL={"/movies"} />
    </div>
  );
}
export default HomePage;
