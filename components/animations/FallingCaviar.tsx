"use client";

import React from "react";

export default function FallingCaviar() {
  // Generate array of caviar pieces with randomized properties
  const caviarPieces = React.useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: Math.random() * 100, // 0-100%
        animationDuration: 8 + Math.random() * 7, // 8-15s
        animationDelay: -Math.random() * 10, // -10 to 0s
        size: 80 + Math.random() * 70, // 80-150px (much bigger!)
        opacity: 0.5 + Math.random() * 0.3, // 0.5-0.8
      })),
    []
  );

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {caviarPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-fall"
          style={{
            left: `${piece.left}%`,
            animationDuration: `${piece.animationDuration}s`,
            animationDelay: `${piece.animationDelay}s`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            opacity: piece.opacity,
          }}
        >
          {/* Real Caviar Tin Image */}
          <img
            src="/images/realistic_caviar.webp"
            alt="Caviar tin"
            className="w-full h-full object-contain"
            style={{ userSelect: "none" }}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
