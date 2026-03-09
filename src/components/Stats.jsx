// src/components/Stats.jsx

export default function Stats({ recipes }) {

  const totalRecipes = recipes.length;

  const totalIngredients = recipes.reduce((sum, r) => sum + r.ingredients.reduce((s, i) => s + i.quantity, 0), 0);



  return (

    <div className="mb-4 p-3 border rounded bg-gray-200 dark:bg-gray-700">

      <p>Total rețete: {totalRecipes}</p>

      <p>Total ingrediente (g): {totalIngredients}</p>

    </div>

  );

}