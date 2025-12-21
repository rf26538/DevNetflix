import { useDispatch } from "react-redux";
import { addGptMovieResult } from "../redux/slices/gptSlice";
import groqai from "../utils/groqai";
import { API_OPTIONS } from "../utils/constants";

const useGptMovie = () => {
  const dispatch = useDispatch();

  const searchTMDB = async (movie) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${movie}&include_adult=false&language=en-US&page=1`,
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  const searchMovies = async (queryText) => {
    const gptQuery = `Act as a Movie Recommendation system and suggest some movies for the query ${queryText} only give me names of 5 movies, comma separated like the Example Result: My Name Is Khan, Darr, Golmaal, Lunchbox, Life of Pi.`;

    const groqResult = await groqai.chat.completions.create({
      messages: [{ role: "user", content: gptQuery }],
      model: "openai/gpt-oss-20b",
    });

    const gptMovies =
      groqResult?.choices?.[0]?.message?.content
        ?.split(",")
        .map((m) => m.trim()) || [];

    const tmdbResults = await Promise.all(
      gptMovies.map((movie) => searchTMDB(movie))
    );

    dispatch(
      addGptMovieResult({
        movieNames: gptMovies,
        movieResults: tmdbResults,
      })
    );
  };

  return searchMovies;
};

export default useGptMovie;
