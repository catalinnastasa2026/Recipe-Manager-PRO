// src/App.jsx

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";

import Footer from "./components/Footer";

import RecipeForm from "./components/RecipeForm";

import RecipeList from "./components/RecipeList";

import TopFiveRecipes from "./components/TopFiveRecipes";

import Stats from "./components/Stats";

import FilterButtons from "./components/FilterButtons";

import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";



// Dacă ai o imagine locală, de exemplu: import chefBg from './assets/chef.jpg';



export default function App() {

  const [recipes, setRecipes] = useState([]);

  const [filter, setFilter] = useState("All");

  const [cookingRecipe, setCookingRecipe] = useState(null); // pentru "Învață-mă să gătesc"

  const [currentStep, setCurrentStep] = useState(0);



  // Load din localStorage

  useEffect(() => {

    const data = localStorage.getItem("recipes");

    if (data) setRecipes(JSON.parse(data));

  }, []);



  useEffect(() => {

    localStorage.setItem("recipes", JSON.stringify(recipes));

  }, [recipes]);



  // Adaugă rețetă

  const addRecipe = (recipe) => {

    setRecipes([...recipes, recipe]);

    toast.success("Rețetă adăugată!");

  };



  // Șterge rețetă

  const deleteRecipe = (id) => {

    setRecipes(recipes.filter((r) => r.id !== id));

    toast.info("Rețetă ștearsă!");

  };



  // Toggle tried

  const toggleTried = (id) => {

    setRecipes(

      recipes.map((r) => (r.id === id ? { ...r, tried: !r.tried } : r))

    );

  };



  // Update rating

  const updateRating = (id, rating) => {

    setRecipes(

      recipes.map((r) => (r.id === id ? { ...r, rating } : r))

    );

  };



  // Filtrare rețete

  const filteredRecipes = recipes.filter((r) => {

    if (filter === "Tried") return r.tried;

    if (filter === "Untried") return !r.tried;

    return true;

  });



  // Start cooking

  const startCooking = (recipe) => {

    setCookingRecipe(recipe);

    setCurrentStep(0);

  };



  const nextStep = () => {

    if (currentStep + 1 < cookingRecipe.steps.length) {

      setCurrentStep(currentStep + 1);

    } else {

      toast.success("Felicitări! Ai terminat rețeta!");

      setCookingRecipe(null);

      setCurrentStep(0);

    }

  };



  return (

    // Fundal culinar + overlay semi-transparent

    <div

      className="min-h-screen text-gray-900 dark:text-gray-100 flex flex-col"

      style={{

        backgroundImage: `url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=80')`,

        backgroundSize: "cover",

        backgroundPosition: "center",

        backgroundRepeat: "no-repeat",

      }}

    >

      <div className="bg-black bg-opacity-40 dark:bg-black dark:bg-opacity-60 flex-1 flex flex-col">

        <Navbar title="Recipe Manager PRO" />



        <main className="p-6 flex-1 max-w-xl mx-auto w-full">

          <h1 className="text-3xl font-bold mb-4 text-white">Recipe Manager PRO 🍳</h1>



          <RecipeForm addRecipe={addRecipe} />



          <FilterButtons filter={filter} setFilter={setFilter} />



          <Stats recipes={recipes} />



          <TopFiveRecipes recipes={recipes} />



          <RecipeList

            recipes={filteredRecipes}

            toggleTried={toggleTried}

            deleteRecipe={deleteRecipe}

            updateRating={updateRating}

            startCooking={startCooking}

          />



          {cookingRecipe && (

            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">

              <div className="bg-white dark:bg-gray-800 p-6 rounded max-w-md w-full">

                <h2 className="text-xl font-bold mb-2">{cookingRecipe.title}</h2>

                <p className="mb-4">

                  Pas {currentStep + 1}/{cookingRecipe.steps.length}:{" "}

                  {cookingRecipe.steps[currentStep]}

                </p>

                <button

                  onClick={nextStep}

                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"

                >

                  Pasul următor

                </button>

              </div>

            </div>

          )}

        </main>



        <Footer year={2026} />

        <ToastContainer />

      </div>

    </div>

  );

}