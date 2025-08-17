import { useState, useEffect, createContext } from "react";
import axios from "axios";

const apiKey = "9813ce01a72ca1bd2ae25f091898b1c7";
const baseURL = "https://api.themoviedb.org/3";

const TopRatedMoviesContext = createContext();

function TopRatedMoviesContextProvider({ children }) {
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchAllTopRatedMovies = async () => {
      setIsLoading(true);

      try {
        const firstPageRes = await axios.get(
          `${baseURL}/movie/top_rated?api_key=${apiKey}&page=1`
        );

        const totalPages = firstPageRes.data.total_pages;
        const totalToFetch = Math.min(totalPages, 25);

        const pageRequests = [];
        for (let i = 2; i <= totalToFetch; i++) {
          pageRequests.push(
            axios.get(`${baseURL}/movie/top_rated?api_key=${apiKey}&page=${i}`)
          );
        }

        const otherPagesRes = await Promise.all(pageRequests);

        const allMovies = [
          ...firstPageRes.data.results,
          ...otherPagesRes.flatMap((res) => res.data.results),
        ];

        setTopRatedMovies(allMovies);
      } catch (err) {
        console.error("Error fetching all top rated movies:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllTopRatedMovies();
  }, []);

  return (
    <TopRatedMoviesContext.Provider
      value={{
        topRatedMovies,
        isLoading,
      }}
    >
      {children}
    </TopRatedMoviesContext.Provider>
  );
}

export { TopRatedMoviesContextProvider, TopRatedMoviesContext };
