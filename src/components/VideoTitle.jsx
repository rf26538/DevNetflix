import { useSelector } from 'react-redux';
import useMovieLogo from '../hooks/useMovieLogo';

const VideoTitle = ({title, overview, movieId}) => {
  const logo = useSelector(store => store.movies?.movieLogo?.file_path);
  useMovieLogo(movieId);

  return (
    <div className="absolute top-0 w-screen aspect-video pt-[20%] px-24 
    text-white bg-linear-to-r from-black z-10">
    {logo ? (
        <img
          src={`https://image.tmdb.org/t/p/original${logo}`}
          alt="movie-logo"
          className="w-[40%] mb-6 drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]"
        />
      ) : (
        <h1 className="text-4xl font-bold mb-6">{title}</h1>
      )}
  <p className='py-6 text-lg w-1/3'>{overview}</p>
  <div>
    <button className='bg-white text-black px-10 p-4 text-xl rounded-lg hover:bg-white/80'>
      ▶️ Play
    </button>
    <button className='bg-gray-500/50 text-white px-10 p-4 text-xl rounded-lg mx-2'>
      More Info
    </button>
  </div>
</div>

  )
}

export default VideoTitle 