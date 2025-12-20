import { useSelector } from "react-redux";
import useMovieLogo from "../hooks/useMovieLogo";

const VideoTitle = ({ title, overview, movieId }) => {
  const logo = useSelector((store) => store.movies?.movieLogo?.file_path);

  const shortOverview = overview?.length > 150 
  ? overview.slice(0, 150) + "..." 
  : overview;

  useMovieLogo(movieId);

  return (
    <div
      className="
        absolute top-0 w-screen 
        aspect-9/16 sm:aspect-4/3 
        md:aspect-video lg:aspect-21/9
        pt-[10%]
        px-4 sm:px-10 md:px-20 lg:px-24
        text-white bg-linear-to-r from-black z-10
      "
    >
      {logo ? (
        <img
          src={`https://image.tmdb.org/t/p/original${logo}`}
          alt="movie-logo"
          className="w-[70%] sm:w-[55%] md:w-[35%] lg:w-[28%]
            mb-3 sm:mb-4 md:mb-5 lg:mb-6
            drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]
          "
        />
      ) : (
        <h1
          className="
          text-lg sm:text-2xl md:text-3xl lg:text-4xl
          font-bold
          mb-2 sm:mb-3 md:mb-4 lg:mb-5
        "
        >
          {title}
        </h1>
      )}

<p
  className="
    py-2 sm:py-3 md:py-4 lg:py-5
    text-[10px] sm:text-xs md:text-base lg:text-lg
    w-full md:w-1/2 lg:w-1/3
    line-clamp-3
  "
>
  {shortOverview}
</p>


      <div className="flex gap-2 sm:gap-3 md:gap-4 mt-3 sm:mt-4 lg:mt-6">
        <button
          className="
            bg-white text-black
            px-4 sm:px-6 md:px-8 lg:px-10
            py-2 md:py-3 lg:py-4
            text-sm sm:text-base md:text-lg lg:text-xl
            rounded-lg hover:bg-white/80
          "
        >
          ▶️ Play
        </button>

        <button
          className="
            bg-gray-500/50 text-white
            px-4 sm:px-6 md:px-8 lg:px-10
            py-2 md:py-3 lg:py-4
            text-sm sm:text-base md:text-lg lg:text-xl
            rounded-lg
          "
        >
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
