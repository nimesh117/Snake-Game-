import React, { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 }; // UP
const SPEED = 130; // ms

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);

  // Refs to prevent closure staleness in setTimeout/event listeners safely
  const directionRef = useRef(direction);
  const lastDirectionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // eslint-disable-next-line no-loop-func
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    lastDirectionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for game controls
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === " " && (!isPlaying || gameOver)) {
        startGame();
        return;
      }

      if (!isPlaying || gameOver) return;

      const currentDir = lastDirectionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, gameOver, generateFood]);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveSnake = () => {
      setSnake(prev => {
        const head = prev[0];
        const dir = directionRef.current;
        const newHead = { x: head.x + dir.x, y: head.y + dir.y };
        lastDirectionRef.current = dir;

        // Wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        // Self collision
        if (prev.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, SPEED);
    return () => clearInterval(intervalId);
  }, [isPlaying, gameOver, food, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="w-full max-w-[408px] flex justify-end mb-4">
        <div className="text-right">
          <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Current Score</span>
          <span className="text-2xl font-mono text-cyan-400">{score.toString().padStart(9, '0')}</span>
        </div>
      </div>
      
      <div className="relative p-1 bg-gradient-to-br from-cyan-500 to-fuchsia-500 rounded-lg shadow-[0_0_40px_rgba(34,211,238,0.2)]">
        <div 
          className="relative bg-[#0a0a0a] rounded shadow-inner overflow-hidden"
          style={{ width: '400px', height: '400px' }}
        >
          {/* Mock Game Board Generation */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#1e1e1e_1px,transparent_1px)]" style={{ backgroundSize: '20px 20px' }}></div>

        {/* Snake rendering */}
        {snake.map((segment, i) => {
          const isHead = i === 0;
          return (
            <div
               key={`${segment.x}-${segment.y}-${i}`}
               className={`absolute rounded-sm ${isHead ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-10' : 'bg-cyan-600/70'}`}
               style={{
                  width: '20px',
                  height: '20px',
                  left: `${segment.x * 20}px`,
                  top: `${segment.y * 20}px`,
                  transition: isHead ? 'none' : 'all 120ms linear'
               }}
            />
          );
        })}

        {/* Food rendering */}
        <div 
          className="absolute bg-fuchsia-500 rounded-full animate-pulse shadow-[0_0_15px_#d946ef]"
          style={{
            width: '16px',
            height: '16px',
            left: `${food.x * 20 + 2}px`,
            top: `${food.y * 20 + 2}px`
          }}
        />

        {/* Overlays */}
        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm flex items-center justify-center z-20">
            <button 
              onClick={startGame}
              className="px-6 py-3 border border-cyan-400 text-cyan-400 font-bold uppercase tracking-widest rounded hover:bg-cyan-400 hover:text-black transition-all shadow-[0_0_15px_rgba(34,211,238,0.5)]"
            >
              Start System
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-[#050505]/90 backdrop-blur-md flex flex-col items-center justify-center z-20">
            <h2 className="text-fuchsia-500 font-black tracking-tighter italic text-4xl mb-2">SYSTEM FAILURE</h2>
            <p className="text-zinc-300 font-mono mb-6 uppercase tracking-widest text-sm">Final Score: {score}</p>
            <button 
              onClick={startGame}
              className="px-6 py-3 border border-fuchsia-500 text-fuchsia-500 font-bold uppercase tracking-widest rounded hover:bg-fuchsia-500 hover:text-black transition-all shadow-[0_0_15px_rgba(232,121,249,0.5)]"
            >
              Reboot Sequence
            </button>
          </div>
        )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 text-[10px] text-zinc-500 font-mono w-full max-w-[408px]">
        <div className="flex justify-between border-b border-zinc-800 pb-1"><span>MOVE</span><span className="text-zinc-300">WASD / ARROWS</span></div>
        <div className="flex justify-between border-b border-zinc-800 pb-1"><span>START</span><span className="text-zinc-300">SPACE</span></div>
      </div>
    </div>
  );
}
