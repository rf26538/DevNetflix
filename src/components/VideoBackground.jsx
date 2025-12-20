/* eslint-disable react-hooks/exhaustive-deps */
import { useSelector } from 'react-redux';
import useMovieTrailer from '../hooks/useMovieTrailer';

const VideoBackground = ({ movieId }) => {
  const trailerVideo = useSelector(store => store.movies?.trailerVideo);
  useMovieTrailer(movieId);
  const id = trailerVideo?.key;

  return (
    <div
      className="
        w-screen 
        aspect-9/16 sm:aspect-4/3 
        md:aspect-video lg:aspect-18/9 
        relative overflow-hidden
      "
    >
      <iframe
        id="yt-bg-player"
        className="
          absolute top-0 left-0 
          w-full h-full 
          object-cover 
          pointer-events-none
          scale-[1.8] sm:scale-[1.7] md:scale-[1.4] lg:scale-[1.25]
          animate-zoomOut fadeInSlow
        "
        src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&modestbranding=1&showinfo=0&rel=0&iv_load_policy=3&loop=1&playlist=${id}`}
        allow="autoplay; encrypted-media"
      ></iframe>

      <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 w-full h-40 bg-linear-to-t from-black"></div>
    </div>
  );
};

export default VideoBackground;
