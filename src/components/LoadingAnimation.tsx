import { motion } from 'motion/react';

export function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        className="relative w-32 h-32"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full border-4 border-purple-200" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-600 border-r-pink-600" />
      </motion.div>
      
      <motion.div
        className="mt-6 text-center"
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <p className="text-xl font-semibold text-purple-600">Opening pack...</p>
        <p className="text-sm text-gray-500 mt-1">Revealing your card!</p>
      </motion.div>
      
      <div className="flex gap-2 mt-4">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 bg-pink-500 rounded-full"
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 1, 
              repeat: Infinity,
              delay: i * 0.2
            }}
          />
        ))}
      </div>
    </div>
  );
}
