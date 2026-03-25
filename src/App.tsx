/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Trophy, Gamepad2, Music as MusicIcon, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGamePaused, setIsGamePaused] = useState(false);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-neon-cyan selection:text-black overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-magenta/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-8 flex flex-col items-center min-h-screen">
        {/* Header */}
        <header className="w-full flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-neon-cyan/20 rounded-2xl border border-neon-cyan/30">
              <Gamepad2 className="w-8 h-8 text-neon-cyan text-glow-cyan" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tighter text-white">
                NEON<span className="text-neon-cyan">SNAKE</span>
              </h1>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Retro Arcade x Beats</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Current Score</span>
              <div className="text-2xl font-mono font-bold text-neon-lime text-glow-lime">
                {score.toString().padStart(5, '0')}
              </div>
            </div>
            <div className="h-10 w-px bg-slate-800" />
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1">
                <Trophy className="w-3 h-3" /> High Score
              </span>
              <div className="text-2xl font-mono font-bold text-neon-yellow">
                {highScore.toString().padStart(5, '0')}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 w-full">
          {/* Game Section */}
          <section className="flex flex-col items-center">
            <div className="relative">
              <SnakeGame onScoreChange={handleScoreChange} isPaused={isGamePaused} />
              
              <div className="mt-6 flex items-center justify-center gap-4">
                <button 
                  onClick={() => setIsGamePaused(!isGamePaused)}
                  className="flex items-center gap-2 px-6 py-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700 text-sm font-bold uppercase tracking-wider"
                >
                  {isGamePaused ? (
                    <><Play className="w-4 h-4 fill-current" /> Resume</>
                  ) : (
                    <><Pause className="w-4 h-4 fill-current" /> Pause</>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Music & Info Section */}
          <section className="flex flex-col gap-8 w-full max-w-md">
            <div className="flex items-center gap-2 text-neon-magenta mb-[-1rem]">
              <MusicIcon className="w-5 h-5" />
              <h2 className="text-sm font-bold uppercase tracking-[0.2em]">Now Playing</h2>
            </div>
            
            <MusicPlayer />

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6"
            >
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Controls</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-neon-cyan">W</div>
                  <span className="text-xs text-slate-300">Move Up</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-neon-cyan">S</div>
                  <span className="text-xs text-slate-300">Move Down</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-neon-cyan">A</div>
                  <span className="text-xs text-slate-300">Move Left</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-neon-cyan">D</div>
                  <span className="text-xs text-slate-300">Move Right</span>
                </div>
              </div>
              <p className="mt-6 text-[10px] text-slate-500 leading-relaxed italic">
                * Use Arrow Keys or WASD to navigate the neon snake. Collect the magenta orbs to grow and increase your score.
              </p>
            </motion.div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-12 py-6 border-t border-slate-900 w-full flex justify-between items-center text-[10px] text-slate-600 uppercase tracking-[0.3em] font-bold">
          <span>&copy; 2026 NEON ARCADE</span>
          <div className="flex gap-4">
            <span className="hover:text-neon-cyan cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-neon-magenta cursor-pointer transition-colors">Terms</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
