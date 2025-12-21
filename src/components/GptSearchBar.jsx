import { useSelector } from "react-redux";
import lang from "../utils/langConstants";
import { useRef } from "react";
import useGptMovies from "../hooks/useGptMovies";

const GptSearchBar = () => {
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const searchMovies = useGptMovies();

  const handleSearch = () => {
    const text = searchText.current.value.trim();
    if (!text) return;
    searchMovies(text);
  };

  return (
    <div className="pt-[20%] flex justify-center">
      <form
        className="
          w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%]
          bg-black/60 backdrop-blur-md
          flex items-center gap-3
          rounded-xl px-4 py-3
          border border-white/20 shadow-lg
        "
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          placeholder={lang[langKey].gptSearchPlaceholder}
          className="
            flex-1 bg-transparent text-white
            placeholder-white/60
            p-2 text-sm sm:text-base
            focus:outline-none
          "
        />

        <button
          className="
            py-2 px-5 
            bg-red-700 hover:bg-red-800
            text-white font-semibold
            rounded-lg shadow-md 
            transition-all duration-200
          "
          onClick={handleSearch}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
