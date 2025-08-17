import styles from "../Styles/staticPages.module.css";

function About() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>About Us</h1>
        <p>
          Welcome to our movie app! Here, you can explore detailed information
          about your favorite films, discover new releases, and dive into movie
          genres and trivia.
        </p>
        <p>
          We aim to provide an intuitive and beautiful experience for all movie
          enthusiasts.
        </p>
        <p>Feel free to browse around and enjoy!</p>
      </div>
    </div>
  );
}

export default About;
