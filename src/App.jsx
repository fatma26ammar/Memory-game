import { GameHeader } from "./components/GameHeader";
import { Card } from "./components/Card";

import { useEffect } from "react";
import { useState } from "react";
import { WinMessage } from "./components/WinMessage";
const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
];
function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [isGameCompleted, setIsGameCompleted] = useState(false);
  const shuffleArray = (array) => {
    const shuffled = [...array];
    // for (let i = shuffled.length - 1; i > 0; i--) {
    //   const j = Math.floor(Math.random() * (i + 1));
    //   [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    // }
    return shuffled;
  };

  const initializeGame = () => {
    const shuffled = shuffleArray(cardValues);
    setIsGameCompleted(false);
    setMoves(0);
    setScore(0);
    setFlippedCards([]);
    setMatchedCards([]);

    //shuffle the cards
    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(finalCards);
  };
  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (cards.length > 0 && matchedCards.length === cards.length) {
      setIsGameCompleted(true);
    }
  }, [matchedCards, cards]);
  const handleCardClick = (card) => {
    //no click if flipped or matched
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }
    //updated flipped state
    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        //... keeps the same object but one atribut that we declare afterwards
        return { ...c, isFlipped: true };
      } else {
        //if it's not clicked do nothing and return it
        return c;
      }
    });
    setCards(newCards);

    const newFlippedCrads = [...flippedCards, card.id];
    setFlippedCards(newFlippedCrads);

    //check if 2 cards are flipped
    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstcard = cards[flippedCards[0]];

      if (firstcard.value === card.value) {
        setScore((prev) => prev + 1);
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstcard.id, card.id]);
          setCards((prev) =>
            prev.map((c) => {
              if (c.id === card.id || c.id === firstcard.id) {
                return { ...c, isMatched: true };
              } else {
                return c;
              }
            }),
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        //flip back both cards
        setTimeout(() => {
          const flippedBackCard = newCards.map((c) => {
            if (newFlippedCrads.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });
          setCards(flippedBackCard);
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
      setMoves((prev) => prev + 1);
    }
  };

  return (
    <div className="app">
      <GameHeader score={score} move={moves} onReset={initializeGame} />
      {isGameCompleted ? <WinMessage moves={moves} /> : null}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
