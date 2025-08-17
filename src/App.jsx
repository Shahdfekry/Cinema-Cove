import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Layout from "./Pages/Layout";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import MoviesPage from "./Pages/MoviesPage";
import NotFound from "./Pages/NotFound";
import MovieDetails from "./Pages/MovieDetails";
import MovieLoader from "./Loaders/MovieLoader";
import { MoviesContextProvider } from "./Contexts/MoviesContextProvider";
import { TopRatedMoviesContextProvider } from "./Contexts/TopRatedMoviesContextProvider";
import HomePage from "./Pages/HomePage";
import { Provider } from "react-redux";
import store from "./Redux/Store/store";
import Favorites from "./Pages/Favorites";
import PopularMoviesPage from "./Pages/PopularMoviesPage";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Profile from "./Pages/Profile";
import TopRatedMoviesPage from "./Pages/TopRatedMoviesPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "movies", element: <MoviesPage /> },
      { path: "movies/popular", element: <PopularMoviesPage /> },
      { path: "movies/topRated", element: <TopRatedMoviesPage /> },
      { path: "movies/:id", element: <MovieDetails />, loader: MovieLoader },
      { path: "favorites", element: <Favorites /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "profile", element: <Profile /> },
    ],
  },
]);

function App() {
  return (
    <Provider store={store}>
      <MoviesContextProvider>
        <TopRatedMoviesContextProvider>
          <RouterProvider router={router} />
        </TopRatedMoviesContextProvider>
      </MoviesContextProvider>
    </Provider>
  );
}

export default App;
