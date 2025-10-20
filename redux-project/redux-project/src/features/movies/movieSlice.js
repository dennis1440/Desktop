import { createSlice } from "@reduxjs/toolkit";

export const movieSlice = createSlice({
  name: "movies",
  initialState: {
    movies: JSON.parse(localStorage.getItem("user_movies")) ?? [],
  },

  reducers: {
    addNewMovie: (state, action) => {
      state.movies = [action.payload, ...state.movies];
      // store all the movies in user local storage
      localStorage.setItem("user_movies", JSON.stringify(state.movies));
      alert("Movie has been added");
    },
  },
});

export const { addNewMovie } = movieSlice.actions;

export default movieSlice.reducer;
