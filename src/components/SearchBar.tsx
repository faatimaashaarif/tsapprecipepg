'use client';
import { useState } from 'react';

export default function SearchBar({ onSearch }: { onSearch: (query: string) => void }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onSearch(input);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-2xl mx-auto my-8">
      <input 
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="What are we cooking today? (e.g., Curry, Brownies)..."
        className="flex-1 p-4 rounded-xl border-2 border-orange-100 focus:border-orange-500 outline-none transition-all text-black shadow-sm"
      />
      <button 
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition-transform active:scale-95 shadow-md"
      >
        Search
      </button>
    </form>
  );
}