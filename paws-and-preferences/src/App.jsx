import React, { useState, useEffect } from 'react';
import { fetchCats } from './api/cataas';
import { Deck } from './components/Deck';
import { Summary } from './components/Summary';
import { Cat } from 'lucide-react';

function App() {
  const [cats, setCats] = useState([]);
  const [likedCats, setLikedCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [finished, setFinished] = useState(false);

  const loadCats = async () => {
    setLoading(true);
    setFinished(false);
    setLikedCats([]);
    const data = await fetchCats(10); // Check requirements, 10-20 cats
    setCats(data);
    setLoading(false);
  };

  useEffect(() => {
    loadCats();
  }, []);

  const handleSwipe = (direction, cat) => {
    if (direction === 'right') {
      setLikedCats(prev => [...prev, cat]);
    }

    // Remove the cat from the stack
    setCats(prev => {
      const newCats = prev.filter(c => c.id !== cat.id);
      if (newCats.length === 0) {
        setFinished(true);
      }
      return newCats;
    });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 overflow-hidden relative">
      {/* Header */}
      <header className="flex items-center justify-center p-4 bg-white shadow-sm z-50">
        <Cat className="text-indigo-600 mr-2" />
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          Paws & Preferences
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 w-full relative">
        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-gray-500 animate-pulse">Summoning kitties...</p>
          </div>
        ) : finished ? (
          <Summary likedCats={likedCats} onRestart={loadCats} />
        ) : (
          <div className="w-full flex justify-center mt-8">
            <Deck cats={cats} onSwipe={handleSwipe} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-gray-400 text-sm">
        <p>&copy; 2026 Paws & Preferences. Built with Love & React.</p>
      </footer>
    </div>
  );
}

export default App;
