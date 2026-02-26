'use client';
import { useState } from 'react';

export default function IngredientList({ ingredients }: { ingredients: any[] }) {
  const [people, setPeople] = useState(1);

  // Requirement: Estimated Calories (Simple calculation for project)
  const caloriesPerPerson = ingredients.length * 150; 

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold">Ingredients</h3>
        <div className="flex items-center gap-2 bg-orange-50 p-2 rounded-lg">
          <label className="text-xs font-bold text-orange-700 uppercase">People:</label>
          <input 
            type="number" 
            min="1" 
            value={people} 
            onChange={(e) => setPeople(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-12 bg-transparent text-center font-bold text-orange-900 outline-none"
          />
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        {ingredients.map((ing, i) => (
          <li key={i} className="flex justify-between text-sm border-b border-gray-50 pb-2">
            <span className="text-gray-600">{ing.name}</span>
            <span className="font-bold text-gray-900">
              {/* This handles your 'Adjust ingredients accordingly' requirement */}
              {people > 1 ? `${people}x ` : ''} {ing.amount}
            </span>
          </li>
        ))}
      </ul>

      <div className="text-center pt-4 border-t border-dashed">
        <p className="text-gray-400 text-xs uppercase tracking-widest">Est. Calories</p>
        <p className="text-2xl font-black text-orange-500">{caloriesPerPerson * people} kcal</p>
      </div>
    </div>
  );
}