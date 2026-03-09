// src/components/RecipeList.jsx

import RecipeItem from "./RecipeItem";



export default function RecipeList({ recipes, toggleTried, deleteRecipe, updateRating, startCooking }) {

  if (recipes.length === 0) return <p className="text-center text-gray-500">Nu există rețete.</p>;



  return (

    <ul>

      {recipes.map((r) => (

        <RecipeItem

          key={r.id}

          recipe={r}

          toggleTried={() => toggleTried(r.id)}

          deleteRecipe={() => deleteRecipe(r.id)}

          updateRating={(rating) => updateRating(r.id, rating)}

          startCooking={startCooking}

        />

      ))}

    </ul>

  );

}