import React from 'react';
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';
import { X, Heart } from 'lucide-react';

export const Card = ({ cat, onSwipe, style }) => {
    const controls = useAnimation();
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-30, 30]);

    // Visual indicators
    const likeOpacity = useTransform(x, [10, 100], [0, 1]);
    const nopeOpacity = useTransform(x, [-10, -100], [0, 1]);
    const overlayColor = useTransform(
        x,
        [-200, 0, 200],
        ['rgba(239, 68, 68, 0.4)', 'rgba(0,0,0,0)', 'rgba(34, 197, 94, 0.4)']
    );

    const handleDragEnd = async (event, info) => {
        const offset = info.offset.x;
        const velocity = info.velocity.x;

        // Threshold checks
        if (offset > 100 || velocity > 500) {
            await controls.start({ x: 500, opacity: 0, transition: { duration: 0.2 } });
            onSwipe('right');
        } else if (offset < -100 || velocity < -500) {
            await controls.start({ x: -500, opacity: 0, transition: { duration: 0.2 } });
            onSwipe('left');
        }
    };

    return (
        <motion.div
            style={{ x, rotate, ...style }}
            animate={controls}
            drag="x"
            dragConstraints={{ left: -1000, right: 1000 }} // Free movement
            dragElastic={0.1} // Feel solid
            onDragEnd={handleDragEnd}
            whileTap={{ cursor: "grabbing" }}
            className="absolute top-0 w-full max-w-sm aspect-[3/4] bg-white rounded-2xl shadow-xl overflow-hidden cursor-grab touch-none origin-bottom"
        >
            {/* Like/Nope Overlays */}
            <motion.div
                style={{ opacity: likeOpacity }}
                className="absolute top-4 left-4 z-20 border-4 border-green-500 rounded-lg p-2 transform -rotate-12"
            >
                <span className="text-green-500 font-bold text-3xl uppercase tracking-widest">Like</span>
            </motion.div>

            <motion.div
                style={{ opacity: nopeOpacity }}
                className="absolute top-4 right-4 z-20 border-4 border-red-500 rounded-lg p-2 transform rotate-12"
            >
                <span className="text-red-500 font-bold text-3xl uppercase tracking-widest">Nope</span>
            </motion.div>

            <motion.div style={{ backgroundColor: overlayColor }} className="absolute inset-0 z-10 pointer-events-none" />

            <img
                src={cat.url}
                alt="Cat"
                className="w-full h-full object-cover pointer-events-none draggable-none"
            />

            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/60 to-transparent p-6 text-white z-20">
                <h3 className="text-xl font-bold">Cat #{cat.id.slice(0, 4)}</h3>
                {cat.tags && cat.tags.length > 0 && (
                    <p className="text-sm opacity-90 mt-1">{cat.tags.join(', ')}</p>
                )}
            </div>
        </motion.div>
    );
};
