"use client";

import React, { useMemo } from "react";
import "./falling-hearts.css";

const FallingHearts = () => {
  const heartCount = 25;
  
  const hearts = useMemo(() => Array.from({ length: heartCount }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 5 + 5}s`,
      animationDelay: `${Math.random() * 5}s`,
      transform: `scale(${Math.random() * 0.5 + 0.5})`,
      opacity: Math.random() * 0.5 + 0.3,
    };
    return <div key={i} className="heart" style={style}></div>;
  }), []);

  return <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-[-1] pointer-events-none">{hearts}</div>;
};

export default FallingHearts;
