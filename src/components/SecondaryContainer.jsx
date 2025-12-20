import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  if (!movies) return;
  return (
    <div className="bg-black w-screen">
      <div
        className="w-screen -mt-52 relative z-20 p-10"
      >
        <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Trending"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Popular"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Upcoming"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Horrer"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Si/Fi"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Drama"} movies={movies.nowPlayingMovies} />
      </div>
    </div>
  );
};

export default SecondaryContainer;
