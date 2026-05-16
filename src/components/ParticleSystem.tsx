import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface Seed {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
}

export default function PetalParticles() {
  const [petals, setPetals] = useState<Seed[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -20,
      size: Math.random() * 15 + 10,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 10,
      rotation: Math.random() * 360,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ 
            x: `${petal.x}vw`, 
            y: "-10vh", 
            rotate: petal.rotation,
            opacity: 0 
          }}
          animate={{
            y: "110vh",
            x: `${petal.x + (Math.random() * 20 - 10)}vw`,
            rotate: petal.rotation + 720,
            opacity: [0, 0.6, 0.6, 0]
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute"
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2C12 2 4 10 4 15C4 18.3137 6.68629 21 10 21C11.5 21 12 20.5 12 20.5C12 20.5 12.5 21 14 21C17.3137 21 20 18.3137 20 15C20 10 12 2 12 2Z"
              fill="#ff2d55"
              fillOpacity="0.4"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
