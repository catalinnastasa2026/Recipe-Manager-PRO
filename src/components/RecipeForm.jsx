// src/components/RecipeForm.jsx

import { useState } from "react";

import { v4 as uuidv4 } from "uuid";



export default function RecipeForm({ addRecipe }) {

  const [title, setTitle] = useState("");

  const [cuisine, setCuisine] = useState("Italian");

  const [ingredients, setIngredients] = useState([]);

  const [ingredientName, setIngredientName] = useState("");

  const [ingredientQty, setIngredientQty] = useState(0);

  const [steps, setSteps] = useState([]);

  const [stepText, setStepText] = useState("");

  const [rating, setRating] = useState(3);



  const cuisines = ["Italian", "Indian", "Mexican", "French", "Chinese"];



  const addIngredient = () => {

    if (!ingredientName || ingredientQty <= 0) return;

    setIngredients([...ingredients, { name: ingredientName, quantity: ingredientQty }]);

    setIngredientName("");

    setIngredientQty(0);

  };



  const addStep = () => {

    if (!stepText) return;

    setSteps([...steps, stepText]);

    setStepText("");

  };



  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title || ingredients.length === 0 || steps.length === 0) return;



    addRecipe({

      id: uuidv4(),

      title,

      cuisine,

      ingredients,

      steps,

      rating,

      tried: false,

    });



    // reset form

    setTitle("");

    setCuisine("Italian");

    setIngredients([]);

    setSteps([]);

    setRating(3);

  };



  return (

    <form onSubmit={handleSubmit} className="flex flex-col mb-4 gap-2">

      <input

        type="text"

        placeholder="Numele rețetei..."

        value={title}

        onChange={(e) => setTitle(e.target.value)}

        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"

      />



      <select

        value={cuisine}

        onChange={(e) => setCuisine(e.target.value)}

        className="border p-2 rounded"

      >

        {cuisines.map((c) => <option key={c}>{c}</option>)}

      </select>



      {/* Ingrediente */}

      <div className="flex gap-2">

        <input

          type="text"

          placeholder="Ingredient..."

          value={ingredientName}

          onChange={(e) => setIngredientName(e.target.value)}

          className="border p-2 rounded flex-1"

        />

        <input

          type="number"

          min="1"

          value={ingredientQty}

          onChange={(e) => setIngredientQty(Number(e.target.value))}

          className="w-20 border p-2 rounded"

        />

        <button type="button" onClick={addIngredient} className="px-2 py-1 bg-blue-500 text-white rounded">Adaugă</button>

      </div>



      <ul className="mb-2">

        {ingredients.map((ing, i) => (

          <li key={i}>{ing.name} - {ing.quantity} g</li>

        ))}

      </ul>



      {/* Etape */}

      <div className="flex gap-2">

        <input

          type="text"

          placeholder="Pas de gătit..."

          value={stepText}

          onChange={(e) => setStepText(e.target.value)}

          className="border p-2 rounded flex-1"

        />

        <button type="button" onClick={addStep} className="px-2 py-1 bg-green-500 text-white rounded">Adaugă pas</button>

      </div>



      <ul className="mb-2 list-disc list-inside">

        {steps.map((s, i) => (

          <li key={i}>{s}</li>

        ))}

      </ul>



      {/* Rating */}

      <div className="flex gap-2 items-center">

        <label>Rating:</label>

        <input

          type="number"

          min="1"

          max="5"

          value={rating}

          onChange={(e) => setRating(Number(e.target.value))}

          className="w-20 border p-2 rounded"

        />

      </div>



      <button type="submit" className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 mt-2">

        Adaugă Rețetă

      </button>

    </form>

  );

}