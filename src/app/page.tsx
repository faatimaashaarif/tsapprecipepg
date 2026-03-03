'use client';
import { useState } from 'react';
import SearchBar from '@/components/SearchBar';
import IngredientList from '@/components/IngredientList';
import VideoPlayer from '@/components/VideoPlayer';

export default function Home() {
  const [meal, setMeal] = useState<any>(null);
  const [ingredients, setIngredients] = useState<any[]>([]);
  const [error, setError] = useState('');

  const handleSearch = async (query: string) => {
    setError('');
    // REQUIREMENT: Accept User Input & Trigger Request
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();
    
    if (data.meals) {
      const selectedMeal = data.meals[0];
      setMeal(selectedMeal);
      
      // REQUIREMENT: Ingredients List (Extraction Logic)
      const cleaned = [];
      for (let i = 1; i <= 20; i++) {
        const name = selectedMeal[`strIngredient${i}`];
        if (name && name.trim()) {
          cleaned.push({ name: name, amount: selectedMeal[`strMeasure${i}`] });
        }
      }
      setIngredients(cleaned);
    } else {
      setError('No meal found. Try another search!');
      setMeal(null);
    }
  };

  return (
    <main className="min-h-screen bg-stone-50 p-4 md:p-12">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-black text-orange-600 mb-4 tracking-tight">Auntie J's Online Recipe Book</h1>
          <p className="text-stone-500">Enter a meal name below to get started</p>
        </header>

        {/* CORE FEATURE: Accept User Input */}
        <SearchBar onSearch={handleSearch} />

        {error && <p className="text-red-500 text-center font-bold">{error}</p>}

        {/* CORE FEATURE: Display Recipe Information */}
        {meal && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12 animate-in fade-in duration-700">
            
            <div className="lg:col-span-2 space-y-8">
              {/* REQUIREMENT: Image of the Meal */}
              <img 
                src={meal.strMealThumb} 
                alt={meal.strMeal} 
                className="w-full h-[450px] object-cover rounded-[2rem] shadow-2xl border-4 border-white"
              />

              <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-stone-100">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                  {/* REQUIREMENT: Meal Name */}
                  <h2 className="text-4xl font-black text-stone-800">{meal.strMeal}</h2>
                  {/* REQUIREMENT: Origin / Cuisine */}
                  <span className="bg-orange-100 text-orange-700 px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest">
                    {meal.strArea} Cuisine
                  </span>
                </div>

                {/* REQUIREMENT: Cooking Instructions */}
                <div className="mb-10">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    🍳 Cooking Instructions
                  </h3>
                  <p className="text-stone-600 leading-relaxed whitespace-pre-line text-lg">
                    {meal.strInstructions}
                  </p>
                </div>

                {/* REQUIREMENT: YouTube Video Link */}
                <VideoPlayer url={meal.strYoutube} title={meal.strMeal} />
              </div>
            </div>

            {/* REQUIREMENT: Ingredients List */}
            <div className="lg:col-span-1">
              <IngredientList ingredients={ingredients} />
            </div>

          </div>
        )}
      </div>
    </main>
  );
}