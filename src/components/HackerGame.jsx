import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { playSound } from "./AudioSystem";

const symbols = ["⚡", "🔓", "💾", "☢️", "🧬", "🕸️"];
const level = [...symbols, ...symbols].sort(() => Math.random() - 0.5);

export default function HackerGame() {
  const [cards, setCards] = useState(
    level.map((val, index) => ({
      id: index,
      val,
      flipped: false,
      solved: false,
    }))
  );
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);

  const handleChoice = (card) => {
    playSound("click");
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.val === choiceTwo.val) {
        setCards((prev) =>
          prev.map((card) =>
            card.val === choiceOne.val ? { ...card, solved: true } : card
          )
        );
        playSound("hover"); // Success sound
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "rgba(0,0,0,0.5)",
        borderRadius: "10px",
        border: "1px solid var(--neon-purple)",
      }}
    >
      <h3 style={{ color: "var(--neon-cyan)", marginBottom: "15px" }}>
        // DESENCRIPTAR NÚCLEO
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
        }}
      >
        {cards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05 }}
            onClick={() =>
              !disabled &&
              !card.solved &&
              !card.flipped &&
              choiceOne?.id !== card.id
                ? handleChoice(card)
                : null
            }
            style={{
              aspectRatio: "1",
              background:
                card.solved || card === choiceOne || card === choiceTwo
                  ? "var(--neon-pink)"
                  : "#111",
              border: "1px solid var(--neon-cyan)",
              borderRadius: "5px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              cursor: "pointer",
              color: "#fff",
            }}
          >
            {card.solved || card === choiceOne || card === choiceTwo
              ? card.val
              : "?"}
          </motion.div>
        ))}
      </div>
      <p style={{ marginTop: "10px", fontSize: "0.8rem", color: "#888" }}>
        Empareja los glifos para acceder al sistema.
      </p>
    </div>
  );
}
