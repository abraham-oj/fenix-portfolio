import React, { useState, useEffect } from "react";

export default function Typewriter({
  text,
  speed = 50,
  delay = 0,
  className,
  style,
}) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    setDisplayedText(""); // Reset al cambiar el texto
    let currentIndex = 0;

    const startTyping = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText((prev) => text.slice(0, currentIndex + 1));
        currentIndex++;
        if (currentIndex === text.length) clearInterval(interval);
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTyping);
  }, [text, speed, delay]);

  return (
    <span className={className} style={style}>
      {displayedText}
      <span className="cursor" style={{ animation: "blink 1s infinite" }}>
        |
      </span>
    </span>
  );
}
