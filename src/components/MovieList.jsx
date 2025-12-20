import MovieCard from "./MovieCard";
import { useRef } from "react";

const MovieList = ({ title, movies }) => {
  const sliderRef = useRef(null);

  if (!movies || movies.length === 0) return null;

  const onMouseDown = (e) => {
    const slider = sliderRef.current;
    slider.isDown = true;
    slider.startX = e.pageX;
    slider.scrollLeftStart = slider.scrollLeft;
  };

  const onMouseUp = () => {
    const slider = sliderRef.current;
    slider.isDown = false;
  };

  const onMouseMove = (e) => {
    const slider = sliderRef.current;
    if (!slider.isDown) return;

    const x = e.pageX;
    const walk = x - slider.startX;
    slider.scrollLeft = slider.scrollLeftStart - walk;
  };

  return (
    <div className="px-6 text-white relative">
      <h1 className="text-2xl md:text-3xl py-2">{title}</h1>

      <div className="group relative">
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-linear-to-r from-black to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-linear-to-l from-black to-transparent z-20 pointer-events-none"></div>
        <div
          className="flex overflow-x-scroll scrollbar-hide space-x-3 py-2 scroll-smooth cursor-grab"
          ref={sliderRef}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseUp}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="transform transition duration-200 hover:scale-110"
            >
              <MovieCard posterPath={movie.poster_path} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
