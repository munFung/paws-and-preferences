import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

export const Summary = ({ likedCats, onRestart }) => {
    return (
        <div className="w-full max-w-2xl mx-auto p-4 flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Pawsome!</h2>
                <p className="text-gray-600">You liked {likedCats.length} cats.</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full mb-8">
                {likedCats.map((cat, index) => (
                    <motion.div
                        key={cat.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="aspect-square rounded-xl overflow-hidden shadow-md bg-white relative group"
                    >
                        <img src={cat.url} alt="Liked Cat" className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <p className="text-white text-xs truncate">
                                {cat.tags.map(t => `#${t}`).join(' ')}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <button
                onClick={onRestart}
                className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-indigo-700 transition"
            >
                <RefreshCw size={20} />
                Start Over
            </button>
        </div>
    );
};
