// src/components/RecipeItem.jsx

import { FaStar } from "react-icons/fa";



export default function RecipeItem({ recipe, toggleTried, deleteRecipe, updateRating, startCooking }) {

  return (

    <li className="border p-3 mb-2 rounded bg-white dark:bg-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center">

      <div className="flex flex-col md:flex-row gap-2 md:items-center">

        <input type="checkbox" checked={recipe.tried} onChange={toggleTried} />

        <span className={recipe.tried ? "line-through text-gray-400" : ""}>

          {recipe.title} ({recipe.cuisine})

        </span>

      </div>



      <div className="flex gap-2 items-center mt-2 md:mt-0">

        <div className="flex items-center">

          {[...Array(recipe.rating)].map((_, i) => (

            <FaStar key={i} color="gold" />

          ))}

        </div>



        <button onClick={() => startCooking(recipe)} className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600">

          Învață-mă să gătesc

        </button>



        <button onClick={deleteRecipe} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">

          Șterge

        </button>

      </div>

    </li>

  );

}