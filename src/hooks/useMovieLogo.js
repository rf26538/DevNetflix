import { API_OPTIONS } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addMovieLogo } from "../redux/slices/movieSlice";
import { useEffect } from "react";

const useMovieLogo = (movieId) => {
    const dispatch = useDispatch();

    const getMovieLogo = async () => {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/images`, API_OPTIONS);
        const data = await res.json();

        const movieLogo = data.logos.filter((logo) => logo.iso_639_1 ==="en"); 
        dispatch(addMovieLogo(movieLogo[0]));
    }

    useEffect(() => {
        getMovieLogo(movieId)
      }, [])
    
}

export default useMovieLogo;