import React from "react";

const RecipeList = ({ allRecipes }) => {
  console.log(allRecipes);

  return (
    <section className="grid container mx-auto grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {allRecipes.map((recipe) => {
        return (
          <div key={item.id}>
            <img src={item.image} alt="" className="w-[500px]" />
            <h2>{item.name}</h2>
          </div>
        );
      })}
    </section>
  );
};

export default RecipeList;
