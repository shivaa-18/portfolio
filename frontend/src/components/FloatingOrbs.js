import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "../assets/css/FloatingOrbs.css";

const orbPositionsSmall = [
  { left: "5%", top: "100px" },
  { left: "60%", top: "350px" },
  { left: "40%", top: "600px" },
];

const orbPositionsMedium = [
  { left: "5%", top: "120px" },
  { left: "25%", top: "550px" },
  { left: "60%", top: "60px" },
  { left: "80%", top: "400px" },
];

const orbPositionsLarge = [
  { left: "5%", top: "120px" },
  { left: "10%", top: "400px" },
  { left: "40%", top: "200px" },
  { left: "60%", top: "600px" },
  { left: "85%", top: "450px" },
  { left: "90%", top: "80px" },
];

const FloatingOrbs = () => {
  const [positions, setPositions] = useState(getPositions(window.innerWidth));

  function getPositions(width) {
    if (width < 640) return orbPositionsSmall;
    if (width < 1024) return orbPositionsMedium;
    return orbPositionsLarge;
  }

  useEffect(() => {
    const handleResize = () => {
      setPositions(getPositions(window.innerWidth));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {positions.map((pos, i) => (
        <motion.div
          key={i}
          className="floating-orb"
          style={{
            position: "fixed",
            left: pos.left,
            top: pos.top,
            zIndex: -1,
          }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity }}
        />
      ))}
    </>
  );
};

export default FloatingOrbs;
