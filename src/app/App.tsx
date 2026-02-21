import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { chambers, type Piece, type Chamber } from './gameData';
import { Terminal, ShieldAlert, Skull, Key, RefreshCw, ChevronRight, Zap, Lock } from 'lucide-react';

// Utility for Tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Types
type GameState = 'intro' | 'playing' | 'final' | 'gameover' | 'victory';

// --- Components ---

// Terminal Output Component
const TerminalOutput = ({ logs }: { logs: string[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="w-full max-w-2xl bg-black border border-slate-800 p-4 font-mono text-sm h-32 overflow-y-auto mb-8 rounded shadow-inner opacity-80" ref={scrollRef}>
      {logs.map((log, i) => (
        <div key={i} className="mb-1 text-slate-300">
          <span className="text-green-500 mr-2">{'>'}</span>
          {log}
        </div>
      ))}
    </div>
  );
};

// Piece Card Component
const PieceCard = ({ 
  piece, 
  onClick, 
  disabled 
}: { 
  piece: Piece; 
  onClick: (p: Piece) => void; 
  disabled: boolean 
}) => {
  return (
    <motion.button
      initial={{ borderColor: '#334155', opacity: 0, scale: 0.8 }} 
      animate={{ borderColor: '#334155', opacity: 1, scale: 1 }}
      whileHover={{ 
        scale: 1.05, 
        borderColor: '#64748b',
        boxShadow: '0 0 20px rgba(100, 116, 139, 0.4)'
      }} 
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "aspect-square flex items-center justify-center p-6",
        "bg-slate-900 border-2 rounded-lg relative overflow-hidden",
        "text-2xl md:text-3xl font-bold tracking-wider text-slate-100",
        "transition-all duration-200",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      onClick={() => !disabled && onClick(piece)}
      disabled={disabled}
    >
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-transparent pointer-events-none" />
      <span className="relative z-10">{piece.label}</span>
    </motion.button>
  );
};

// Main App Component
export default function App() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [chamberIndex, setChamberIndex] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [inventory, setInventory] = useState<string[]>([]);
  const [shake, setShake] = useState(false);
  
  // Final Chamber State
  const [finalCode, setFinalCode] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showChamberHint, setShowChamberHint] = useState(false);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, msg]);
  };

  const startGame = () => {
    setGameState('playing');
    setChamberIndex(0);
    setInventory([]);
    setLogs(['INITIALIZING PROTOCOL...', 'ENTERING CHAMBER 1...']);
    setFinalCode('');
    setShowHint(false);
    setShowChamberHint(false);
  };

  const handlePieceClick = async (piece: Piece) => {
    addLog(`TARGET SELECTED: ${piece.label}`);
    
    if (piece.isCorrect) {
      // Success
      addLog(`ELIMINATING TARGET... SUCCESS.`);
      if (piece.explanation) addLog(`ANALYSIS: ${piece.explanation}`);
      
      // Store the value
      setInventory(prev => [...prev, piece.value]);
      
      // Delay before next chamber
      setTimeout(() => {
        if (chamberIndex < chambers.length - 1) {
          setChamberIndex(prev => prev + 1);
          setShowChamberHint(false); // Reset hint visibility
          addLog(`ENTERING CHAMBER ${chamberIndex + 2}...`);
        } else {
          setGameState('final');
          addLog('ALL CHAMBERS CLEARED.');
          addLog('INITIATING FINAL SEQUENCE...');
        }
      }, 1500);
    } else {
      // Failure
      setShake(true);
      addLog(`ELIMINATING TARGET... FAILURE.`);
      addLog(`CRITICAL ERROR: ${piece.failureMessage || 'Wrong choice.'}`);
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setGameState('gameover'), 1000);
    }
  };

  const checkFinalCode = () => {
    const code = finalCode.toUpperCase().trim();
    addLog(`INPUT RECEIVED: ${code}`);
    
    if (code === 'FIRST') {
      addLog('ACCESS GRANTED.');
      setTimeout(() => setGameState('victory'), 1000);
    } else {
      setShake(true);
      addLog('ACCESS DENIED. INVALID STRATEGY.');
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-mono flex flex-col items-center justify-center p-4 selection:bg-red-900 selection:text-white overflow-hidden relative">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-slate-900 via-slate-950 to-black z-0" />
      
      {/* Main Container with Shake Effect */}
      <motion.div 
        animate={shake ? { x: [-5, 5, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl z-10 relative flex flex-col items-center"
      >
        {/* Header / Terminal */}
        <header className="w-full mb-8 flex items-center justify-between text-xs text-slate-500 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Terminal size={14} />
            <span>SYS.ELIM.V1.0</span>
          </div>
          <div>
            {gameState === 'playing' && `CHAMBER ${chamberIndex + 1}/${chambers.length}`}
            {gameState === 'final' && `FINAL STAGE`}
          </div>
        </header>

        <TerminalOutput logs={logs} />

        <main className="w-full">
          <AnimatePresence mode="wait">
          
          {/* INTRO SCREEN */}
          {gameState === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-2">
                ELIMINATION<br/><span className="text-red-600">WAR</span>
              </h1>
              <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
                Strategy + Sacrifice + Foresight.<br/>
                Only ~3–5% solve it on first attempt.
              </p>
              
              <div className="p-6 border border-slate-800 bg-slate-900/50 rounded-lg text-left text-sm space-y-2 max-w-md mx-auto">
                <p className="font-bold text-red-400">CORE RULES:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>You must eliminate 1 piece per chamber.</li>
                  <li>Eliminate the wrong one — you lose.</li>
                  <li>Collect the fragments to escape.</li>
                </ul>
              </div>

              <button 
                onClick={startGame}
                className="group relative px-8 py-4 bg-slate-100 text-slate-950 font-bold tracking-widest hover:bg-white transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  ENTER SIMULATION <ChevronRight size={16} />
                </span>
                <div className="absolute inset-0 bg-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </button>
            </motion.div>
          )}

          {/* PLAYING - CHAMBERS */}
          {gameState === 'playing' && (
            <motion.div
              key={`chamber-${chamberIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              {/* Progress Indicator */}
              <div className="flex justify-center gap-2 mb-4">
                {chambers.map((_, idx) => (
                  <div 
                    key={idx}
                    className={cn(
                      "h-1 w-12 rounded-full transition-all duration-300",
                      idx < chamberIndex ? "bg-green-500" : idx === chamberIndex ? "bg-red-500" : "bg-slate-800"
                    )}
                  />
                ))}
              </div>

              <div className="text-center space-y-2">
                <h2 className="text-red-500 text-sm font-bold tracking-[0.2em] uppercase">
                  {chambers[chamberIndex].title}
                </h2>
                <div className="text-2xl md:text-3xl text-white font-light">
                  "{chambers[chamberIndex].rule}"
                </div>
                
                {/* Chamber Hint Toggle */}
                {chambers[chamberIndex].hint && (
                  <div className="pt-4">
                    <button 
                      onClick={() => setShowChamberHint(!showChamberHint)}
                      className="text-xs text-slate-600 hover:text-slate-400 underline decoration-dotted flex items-center gap-1 mx-auto"
                    >
                      <Lock size={10} />
                      {showChamberHint ? "HIDE HINT" : "REVEAL HINT"}
                    </button>
                    
                    <AnimatePresence>
                      {showChamberHint && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="text-xs text-amber-400 mt-2 overflow-hidden"
                        >
                          💡 {chambers[chamberIndex].hint}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-md mx-auto">
                {chambers[chamberIndex].pieces.map((piece) => (
                  <PieceCard 
                    key={piece.id} 
                    piece={piece} 
                    onClick={handlePieceClick}
                    disabled={false}
                  />
                ))}
              </div>
              
              {/* Collected Fragments Display */}
              {inventory.length > 0 && (
                <div className="flex items-center justify-center gap-2 pt-6 border-t border-slate-800">
                  <span className="text-xs text-slate-600 uppercase tracking-wider">Fragments:</span>
                  {inventory.map((item, idx) => (
                    <div 
                      key={idx}
                      className="w-8 h-8 flex items-center justify-center bg-slate-900 border border-green-900 text-green-500 text-sm font-bold rounded"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* FINAL CHAMBER */}
          {gameState === 'final' && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 text-center"
            >
              <div className="space-y-2">
                <h2 className="text-red-500 text-sm font-bold tracking-[0.2em] uppercase">
                  THE FINAL BOARD
                </h2>
                <p className="text-slate-400">
                  Arrange your collected fragments by strategic value.
                </p>
              </div>

              {/* Inventory Display */}
              <div className="flex justify-center gap-2 md:gap-4 mb-8">
                {inventory.map((item, idx) => (
                  <div key={idx} className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-slate-900 border border-slate-700 text-xl md:text-2xl font-bold rounded">
                    {item}
                  </div>
                ))}
              </div>

              {/* Interactive Area */}
              <div className="max-w-md mx-auto bg-slate-900/50 p-6 rounded-lg border border-slate-800 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-slate-500">
                    Enter Escape Code
                  </label>
                  <input 
                    type="text" 
                    value={finalCode}
                    onChange={(e) => setFinalCode(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && checkFinalCode()}
                    className="w-full bg-black border border-slate-700 p-4 text-center text-2xl tracking-[0.5em] text-white focus:border-red-500 focus:outline-none transition-colors uppercase"
                    placeholder="_____"
                    maxLength={10}
                  />
                </div>

                <button 
                  onClick={checkFinalCode}
                  className="w-full py-4 bg-slate-100 text-slate-900 font-bold hover:bg-white transition-colors"
                >
                  DECRYPT & ESCAPE
                </button>

                <div className="pt-4 border-t border-slate-800">
                  <button 
                    onClick={() => setShowHint(!showHint)}
                    className="text-xs text-slate-600 hover:text-slate-400 underline decoration-dotted"
                  >
                    {showHint ? "HIDE STRATEGIC ANALYSIS" : "ACCESS STRATEGIC ANALYSIS"}
                  </button>
                  
                  {showHint && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="text-left text-xs text-slate-400 font-mono mt-4 space-y-2 overflow-hidden"
                    >
                      <p>1. CONVERT LETTERS TO ALPHABET POSITIONS.</p>
                      <p>2. ARRANGE BY VALUE (LOWEST TO HIGHEST).</p>
                      <p>3. COMBINE DUPLICATES (SUM THEM).</p>
                      <p>4. CONVERT NUMBERS BACK TO LETTERS.</p>
                      <p>5. REARRANGE TO FORM A STRATEGIC WORD.</p>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* GAME OVER */}
          {gameState === 'gameover' && (
            <motion.div
              key="gameover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-6"
            >
              <Skull size={64} className="mx-auto text-red-600" />
              <h2 className="text-4xl font-bold text-red-600 tracking-widest">ELIMINATED</h2>
              <p className="text-slate-400">
                Strategic oversight detected.<br/>
                The sequence has been broken.
              </p>
              <button 
                onClick={startGame}
                className="mt-8 px-6 py-3 border border-red-900 text-red-500 hover:bg-red-900/20 hover:text-red-400 transition-colors flex items-center gap-2 mx-auto"
              >
                <RefreshCw size={16} /> RESTART PROTOCOL
              </button>
            </motion.div>
          )}

          {/* VICTORY */}
          {gameState === 'victory' && (
            <motion.div
              key="victory"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8"
            >
              <motion.div 
                className="inline-block p-4 border-2 border-green-500 rounded-full mb-4"
                animate={{ 
                  boxShadow: [
                    '0 0 0 0 rgba(34, 197, 94, 0.4)',
                    '0 0 0 10px rgba(34, 197, 94, 0)',
                    '0 0 0 0 rgba(34, 197, 94, 0)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Key size={48} className="text-green-500" />
              </motion.div>
              <h2 className="text-5xl font-black text-white tracking-tighter">
                MISSION<br/><span className="text-green-500">COMPLETE</span>
              </h2>
              <p className="text-slate-400 max-w-md mx-auto">
                You have demonstrated superior foresight.<br/>
                Welcome to the top 5%.
              </p>
              <div className="p-4 bg-slate-900 border border-slate-800 rounded font-mono text-sm text-slate-300 mt-8">
                CODE: <span className="text-green-400 font-bold">FIRST</span>
              </div>
               <button 
                onClick={startGame}
                className="mt-8 px-6 py-3 text-slate-500 hover:text-white transition-colors text-sm"
              >
                PLAY AGAIN
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
      </motion.div>

      {/* Footer */}
      <footer className="fixed bottom-4 text-xs text-slate-800 font-mono pointer-events-none">
        FIGMA MAKE // ELIMINATION WAR
      </footer>
    </div>
  );
}