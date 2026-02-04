"use client";

import React, { useEffect, useState, useMemo } from "react";
import "./confetti.css";

const Confetti = () => {
  const [pieces, setPieces] = useState<JSX.Element[]>([]);

  const confettiPieces = useMemo(() => {
    return Array.from({ length: 150 }).map((_, i) => {
      const colors = ["#FFB6C1", "#F08080", "#F8E8EE", "#FFFFFF"];
      const xEnd = (Math.random() - 0.5) * 1000;
      const yEnd = Math.random() * 500 + 500;

      const style = {
        "--x-start": `${(Math.random() - 0.5) * 300}px`,
        "--y-start": `${(Math.random() - 0.5) * 300}px`,
        "--x-end": `${xEnd}px`,
        "--y-end": `${yEnd}px`,
        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
        animationDuration: `${Math.random() * 2 + 3}s`,
        animationDelay: `${Math.random() * 0.2}s`,
      } as React.CSSProperties;
      return <div key={i} className="confetti-piece" style={style}></div>;
    });
  }, []);

  useEffect(() => {
    setPieces(confettiPieces);
  }, [confettiPieces]);

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-50 pointer-events-none">
      {pieces}
    </div>
  );
};

export default Confetti;
