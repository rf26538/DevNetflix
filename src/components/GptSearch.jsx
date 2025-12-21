import GptSearchBar from "./GptSearchBar";
import GptMovieSuggestions from "./GptMovieSuggestions";
import {NETFLIX_BG} from "../utils/constants"

const GptSearch = () => {
  return (
    <div>
        <div className="absolute -z-10">
            <img
            src={ NETFLIX_BG }
            alt="bg"
            className="h-full w-full object-cover"
            />
        </div>
        <GptSearchBar />
        <GptMovieSuggestions />
    </div>
  )
}

export default GptSearch