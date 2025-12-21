import { IMG_CDN_URL } from "../utils/constants"

const MovieCard = ({posterPath}) => {

  if (!posterPath) return null;
  
  return (
    <div className="w-40 rounded-md cursor-pointer">
      <img alt="movie-poster" src={ IMG_CDN_URL + posterPath}/>
    </div>
  )
}

export default MovieCard