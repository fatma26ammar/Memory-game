# Memory Card Game

A React-based memory matching game built with Vite and Tailwind CSS. Players flip cards to find matching pairs of fruit emojis, tracking their score and the number of moves taken.

## Project Overview

This is a fully functional memory card game where players test their memory by matching pairs of identical cards. The game includes score tracking, move counting, and a win condition that displays when all pairs are matched.

## Features

- **Interactive Card Matching**: Click cards to flip them and find matching pairs
- **Score Tracking**: Displays the number of matches found
- **Move Counter**: Tracks the total number of moves made
- **Win Detection**: Shows a congratulations message when all pairs are matched
- **Restart Functionality**: Reset the game at any time to shuffle and start over
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Flip and match animations for better user experience
- **Visual Feedback**: Hover effects and locked states during matching

## Tech Stack

- **React 19**: UI framework for building interactive components
- **Vite 7**: Lightning-fast build tool and development server
- **Tailwind CSS 4**: Utility-first CSS framework
- **JavaScript (ES Modules)**: Modern JavaScript with module support

## How It Works

### Game Mechanics

1. **Initialization**: 16 cards are created from 8 fruit emoji pairs
2. **Card Flipping**: Players click cards to reveal their values
3. **Matching Logic**: 
   - When 2 cards are flipped, the game compares their values
   - Matching pairs stay flipped and are marked as matched
   - Non-matching pairs flip back after 1 second
4. **Scoring**: +1 point for each successful match
5. **Move Tracking**: Incremented each time 2 cards are flipped
6. **Win Condition**: Game completes when all 16 cards are matched

### Key State Variables

- `cards`: Array of card objects with id, value, isFlipped, and isMatched properties
- `flippedCards`: Tracks which cards are currently flipped (max 2)
- `matchedCards`: Array of all matched card IDs
- `score`: Number of successful matches
- `moves`: Number of move pairs attempted
- `isLocked`: Prevents clicking during comparison/animation
- `isGameCompleted`: Flag to display win message

## Components

### [`GameHeader`](src/components/GameHeader.jsx)
Displays the game title, current score, move count, and restart button.

### [`Card`](src/components/Card.jsx)
Individual card component that renders the front (?) and back (emoji) with flip/matched styling.

### [`WinMessage`](src/components/WinMessage.jsx)
Victory message component shown when all pairs are successfully matched.

## Scripts

- `npm run dev` - Start the development server with hot module replacement
- `npm run build` - Build the project for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Styling

All styles are defined in [`src/index.css`](src/index.css) and include:

- Dark theme with a sleek gradient design
- Card flip animations with CSS transforms
- Responsive grid layout (4 columns, responsive on smaller screens)
- Hover and active states for better interactivity
- Win message animation with slide-down effect
- Mobile-friendly design with media queries

## Game Cards

The game uses 8 fruit emoji pairs:
- 🍎 Apple
- 🍌 Banana
- 🍇 Grapes
- 🍊 Orange
- 🍓 Strawberry
- 🥝 Kiwi
- 🍑 Peach
- 🍒 Cherry

## Future Enhancements

Possible improvements for future versions:
- Difficulty levels (different grid sizes)
- Leaderboard/high scores
- Sound effects
- Different card themes
- Timer mode for speed challenges
- Multiplayer support
