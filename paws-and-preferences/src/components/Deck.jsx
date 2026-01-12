import React from 'react';
import { Card } from './Card';

export const Deck = ({ cats, onSwipe }) => {
    // We want to render the stack such that the last item is on top.
    // We'll take the last few items to render.
    const visibleCats = cats.slice(-3);

    return (
        <div className="relative w-full max-w-sm aspect-[3/4] flex justify-center items-center">
            {visibleCats.map((cat, index) => {
                // Calculate index relative to the top (which is visibleCats.length - 1)
                const reverseIndex = visibleCats.length - 1 - index;
                const isTop = reverseIndex === 0;

                return (
                    <Card
                        key={cat.id}
                        cat={cat}
                        onSwipe={(dir) => onSwipe(dir, cat)}
                        // Disable drag for cards underneath
                        style={{
                            zIndex: index,
                            scale: 1 - reverseIndex * 0.05,
                            y: reverseIndex * 15,
                            pointerEvents: isTop ? 'auto' : 'none'
                        }}
                    />
                );
            })}

            {cats.length === 0 && (
                <div className="flex items-center justify-center h-full text-gray-500">
                    No more cats!
                </div>
            )}
        </div>
    );
};
