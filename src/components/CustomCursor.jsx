import React, { useEffect, useRef } from "react";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const glow = glowRef.current;

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;

    const moveCursor = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    };

    document.addEventListener("mousemove", moveCursor);

    const animate = () => {
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;

      glow.style.transform = `translate(${glowX}px, ${glowY}px)`;

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      document.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      {/* Small Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-3 h-3 bg-purple-500 
        rounded-full pointer-events-none z-[9999] 
        -translate-x-1/2 -translate-y-1/2"
      />

      {/* Glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-40 h-40 
        bg-purple-500/30 blur-3xl rounded-full 
        pointer-events-none z-[9998] 
        -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
};

export default CustomCursor;