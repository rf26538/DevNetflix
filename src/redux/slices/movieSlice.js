import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name : "movies",
    initialState : {
        nowPlayingMovies : null,
        trailerVideo : null,
        movieLogo : null,
    },
    reducers : {
        addNowPlayingMovie : (state, action) => {
            state.nowPlayingMovies = action.payload;
        },
        addTrailerVideo : (state, action) => {
            state.trailerVideo = action.payload;
        },
        addMovieLogo : (state, action) => {
            state.movieLogo = action.payload;
        }
    }
});

export const { addNowPlayingMovie, addTrailerVideo, addMovieLogo } = movieSlice.actions;

export default movieSlice.reducer; 