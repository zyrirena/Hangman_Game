import React, { useState, useEffect } from 'react';

const HangmanGame = () => {
  const wordList = [
    'BULLDOG', 'FRENCHIE', 'POODLE', 'CORGI', 'DACHSHUND',
    'LABRADOR', 'GOLDEN', 'HUSKY', 'SHEPHERD', 'BEAGLE',
    'POMERANIAN', 'CHIHUAHUA', 'MALTESE', 'SHIH', 'SCHNAUZER',
    'TERRIER', 'SPANIEL', 'RETRIEVER', 'COLLIE', 'BOXER',
    'PUPPY', 'WOOF', 'TAIL', 'FETCH', 'TREAT'
  ];

  const [word, setWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const maxWrongGuesses = 6;

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const newWord = wordList[Math.floor(Math.random() * wordList.length)];
    setWord(newWord);
    setGuessedLetters([]);
    setWrongGuesses(0);
    setGameOver(false);
    setWon(false);
  };

  const handleGuess = (letter) => {
    if (guessedLetters.includes(letter) || gameOver || won) return;

    const newGuessedLetters = [...guessedLetters, letter];
    setGuessedLetters(newGuessedLetters);

    if (!word.includes(letter)) {
      const newWrongGuesses = wrongGuesses + 1;
      setWrongGuesses(newWrongGuesses);

      if (newWrongGuesses >= maxWrongGuesses) {
        setGameOver(true);
      }
    }

    // Check for win
    const displayWord = word
      .split('')
      .map(l => (newGuessedLetters.includes(l) ? l : '_'))
      .join('');

    if (!displayWord.includes('_')) {
      setWon(true);
    }
  };

  const displayWord = word
    .split('')
    .map(l => (guessedLetters.includes(l) ? l : '_'))
    .join(' ');

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // SVG French Bulldog that builds piece-by-piece
  const FrenchBulldog = ({ wrongCount }) => {
    return (
      <svg viewBox="0 0 200 240" className="w-48 h-56 mx-auto">
        {/* Head base - always visible */}
        {wrongCount >= 1 && (
          <ellipse cx="100" cy="100" rx="45" ry="50" fill="#F4D9B8" stroke="#3D3D3D" strokeWidth="2" />
        )}

        {/* Left Ear - bat-like */}
        {wrongCount >= 2 && (
          <path
            d="M 70 50 Q 55 30 60 10 Q 65 35 70 50"
            fill="#E8C4A0"
            stroke="#3D3D3D"
            strokeWidth="2"
          />
        )}

        {/* Right Ear - bat-like */}
        {wrongCount >= 3 && (
          <path
            d="M 130 50 Q 145 30 140 10 Q 135 35 130 50"
            fill="#E8C4A0"
            stroke="#3D3D3D"
            strokeWidth="2"
          />
        )}

        {/* Snout */}
        {wrongCount >= 4 && (
          <ellipse cx="100" cy="120" rx="25" ry="20" fill="#E8C4A0" stroke="#3D3D3D" strokeWidth="2" />
        )}

        {/* Nose */}
        {wrongCount >= 5 && (
          <ellipse cx="100" cy="115" rx="8" ry="6" fill="#3D3D3D" />
        )}

        {/* Eyes */}
        {wrongCount >= 5 && (
          <>
            <circle cx="85" cy="95" r="6" fill="#3D3D3D" />
            <circle cx="115" cy="95" r="6" fill="#3D3D3D" />
            <circle cx="87" cy="93" r="2" fill="#FFFFFF" />
            <circle cx="117" cy="93" r="2" fill="#FFFFFF" />
          </>
        )}

        {/* Spots - cute freckles */}
        {wrongCount >= 6 && (
          <>
            <circle cx="75" cy="105" r="3" fill="#D4A574" />
            <circle cx="125" cy="110" r="3" fill="#D4A574" />
            <circle cx="95" cy="135" r="2.5" fill="#D4A574" />
            <circle cx="105" cy="138" r="2.5" fill="#D4A574" />
          </>
        )}

        {/* Tail - wagging animation when winning */}
        {wrongCount >= 3 && (
          <path
            d="M 145 130 Q 160 120 165 100"
            stroke="#E8C4A0"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            className={won ? 'animate-bounce' : ''}
            style={{
              animation: won ? 'wiggle 0.5s ease-in-out infinite' : 'none'
            }}
          />
        )}
      </svg>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-6 font-sans">
      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-15deg); }
          75% { transform: rotate(15deg); }
        }
        
        .tail-wag {
          transform-origin: 145px 130px;
          animation: wiggle 0.5s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            🐾 Hangman
          </h1>
          <p className="text-gray-600 text-lg">Guess the word before the puppy is complete!</p>
        </div>

        {/* Game Container */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          {/* Frenchie Display */}
          <div className="mb-8 flex justify-center">
            <FrenchBulldog wrongCount={wrongGuesses} />
          </div>

          {/* Lives Counter */}
          <div className="text-center mb-6">
            <p className="text-xl font-semibold text-gray-700">
              Lives Remaining: <span className={wrongGuesses >= maxWrongGuesses ? 'text-red-500' : 'text-emerald-500'}>
                {Math.max(0, maxWrongGuesses - wrongGuesses)}
              </span> / {maxWrongGuesses}
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  wrongGuesses >= maxWrongGuesses ? 'bg-red-500' : 'bg-emerald-400'
                }`}
                style={{ width: `${((maxWrongGuesses - wrongGuesses) / maxWrongGuesses) * 100}%` }}
              />
            </div>
          </div>

          {/* Word Display */}
          <div className="text-center mb-8">
            <div className="text-5xl font-mono font-bold text-gray-800 tracking-widest mb-4 p-6 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl">
              {displayWord}
            </div>
          </div>

          {/* Game Status Messages */}
          {gameOver && (
            <div className="text-center mb-6 p-4 bg-red-100 border-2 border-red-400 rounded-2xl">
              <p className="text-2xl font-bold text-red-600">Game Over! 😢</p>
              <p className="text-gray-700 mt-2">The word was: <span className="font-bold text-red-600">{word}</span></p>
            </div>
          )}

          {won && (
            <div className="text-center mb-6 p-4 bg-green-100 border-2 border-green-400 rounded-2xl animate-pulse">
              <p className="text-2xl font-bold text-green-600">You Won! 🎉</p>
              <p className="text-gray-700 mt-2">Congratulations! You saved the puppy!</p>
            </div>
          )}

          {/* Alphabet Grid */}
          <div className="mb-8">
            <div className="grid grid-cols-7 gap-2">
              {alphabet.map(letter => (
                <button
                  key={letter}
                  onClick={() => handleGuess(letter)}
                  disabled={guessedLetters.includes(letter) || gameOver || won}
                  className={`py-3 px-2 rounded-lg font-bold text-sm transition-all duration-200 ${
                    guessedLetters.includes(letter)
                      ? word.includes(letter)
                        ? 'bg-green-300 text-white cursor-not-allowed opacity-70'
                        : 'bg-red-300 text-white cursor-not-allowed opacity-70'
                      : 'bg-gradient-to-br from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white shadow-md hover:shadow-lg transform hover:scale-105'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          {/* Play Again Button */}
          {(gameOver || won) && (
            <div className="text-center">
              <button
                onClick={resetGame}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Play Again 🐾
              </button>
            </div>
          )}
        </div>

        {/* Footer Stats */}
        <div className="text-center text-sm text-gray-600">
          <p>Wrong Guesses: {wrongGuesses} | Correct Guesses: {guessedLetters.filter(l => word.includes(l)).length}</p>
        </div>
      </div>
    </div>
  );
};

export default HangmanGame;
