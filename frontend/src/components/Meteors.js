import React from "react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn"; // we'll create this utility below

export const Meteors = ({ number = 20, className }) => {
  const meteors = new Array(number).fill(true);

  return (
    <div
      className={cn(
        "absolute inset-0 z-0 h-full w-full overflow-hidden",
        className
      )}
    >
      {meteors.map((_, idx) => {
        let randomX = Math.floor(Math.random() * window.innerWidth);
        let randomY = Math.floor(Math.random() * window.innerHeight);
        let randomDuration = Math.random() * 2 + 2;
        let randomDelay = Math.random() * 5;

        return (
          <motion.div
            key={"meteor" + idx}
            initial={{
              opacity: 0,
              x: randomX,
              y: -randomY,
              rotate: -45,
            }}
            animate={{
              opacity: [0, 1, 0],
              x: [randomX, randomX - 500],
              y: [randomY, randomY + 500],
            }}
            transition={{
              duration: randomDuration,
              repeat: Infinity,
              repeatType: "loop",
              delay: randomDelay,
            }}
            className="pointer-events-none absolute h-0.5 w-0.5 bg-white shadow-lg"
          />
        );
      })}
    </div>
  );
};
