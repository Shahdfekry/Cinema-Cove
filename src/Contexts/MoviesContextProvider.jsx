import { useState, useEffect, createContext } from "react";
import axios from "axios";

const apiKey = "9813ce01a72ca1bd2ae25f091898b1c7";
const baseURL = "https://api.themoviedb.org/3";

const MoviesContext = createContext();

function MoviesContextProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchAllPopularMovies = async () => {
      setIsLoading(true);

      try {
        const firstPageRes = await axios.get(
          `${baseURL}/discover/movie?sort_by=popularity.desc&api_key=${apiKey}&page=1`
        );

        const totalPages = firstPageRes.data.total_pages;
        const totalToFetch = Math.min(totalPages, 25);

        const pageRequests = [];
        for (let i = 2; i <= totalToFetch; i++) {
          pageRequests.push(
            axios.get(
              `${baseURL}/discover/movie?sort_by=popularity.desc&api_key=${apiKey}&page=${i}`
            )
          );
        }

        const otherPagesRes = await Promise.all(pageRequests);

        const allMovies = [
          ...firstPageRes.data.results,
          ...otherPagesRes.flatMap((res) => res.data.results),
        ];

        const uniqueMoviesMap = new Map();
        allMovies.forEach((movie) => {
          uniqueMoviesMap.set(movie.id, movie);
        });
        const uniqueMovieArr = Array.from(uniqueMoviesMap.values());
        setMovies(uniqueMovieArr);
      } catch (err) {
        console.error("Error fetching all popular movies:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllPopularMovies();
  }, []);

  return (
    <MoviesContext.Provider
      value={{
        movies,
        isLoading,
      }}
    >
      {children}
    </MoviesContext.Provider>
  );
}

export { MoviesContextProvider, MoviesContext };
