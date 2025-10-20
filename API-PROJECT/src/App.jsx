import { useEffect, useState } from "react";
import axios from "axios";
import RecipeList from "./components/RecipeList";

function App() {
  const [allRecipes, setAllRecipes] = useState([]);

  const getAllRecipes = async () => {
    try {
      // using fetch to make network request
      /* const response = await fetch("'https://dummyjson.com/recipes");
      const data = await response.json();
      console.log(data.recipes); */
      // ***
      // using axios to make network request
      const response = await axios.get("https://dummyjson.com/recipes");
      setAllRecipes(response.data.recipes);
    } catch (error) {
      // when an error occur, we will handle it here
      console.log(error);
    }
  };

  useEffect(() => {
    getAllRecipes();
  }, []);

  return (
    <div>
      <h1 className="text-7xl text-amber-800 text-center mb-5 font-serif mt-4 p-4 shadow w-fit mx-auto rounded-md border-amber-800 border-2">
        Welcome to my recipe App
      </h1>
    </div>
  );
}

export default App;
