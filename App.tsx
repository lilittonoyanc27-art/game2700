
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Gamepad2, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Home,
  Globe,
  Grid,
  Trophy,
  ArrowLeft
} from 'lucide-react';
import { 
  THEORY_POR_PARA, 
  QUESTIONS_POR_PARA, 
  PuzzleQuestion,
  TheoryItem,
  CAT_IMAGE
} from './constants';

type View = 'home' | 'theory' | 'puzzle';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [revealedCells, setRevealedCells] = useState<number[]>([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [gameFinished, setGameFinished] = useState(false);

  const currentQuestions = QUESTIONS_POR_PARA;
  const currentTheory = THEORY_POR_PARA;
  const currentImage = CAT_IMAGE;

  const handleOptionClick = (idx: number) => {
    if (feedback || activeQuestionIndex === null) return;
    
    setSelectedOption(idx);
    const currentQ = currentQuestions[activeQuestionIndex];
    
    if (idx === currentQ.correct) {
      setFeedback('correct');
      setTimeout(() => {
        const nextRevealed = [...revealedCells, activeQuestionIndex];
        setRevealedCells(nextRevealed);
        setActiveQuestionIndex(null);
        setSelectedOption(null);
        setFeedback(null);
        
        if (nextRevealed.length === currentQuestions.length) {
          setGameFinished(true);
        }
      }, 1000);
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        setSelectedOption(null);
        setFeedback(null);
      }, 1500);
    }
  };

  const resetGame = () => {
    setRevealedCells([]);
    setActiveQuestionIndex(null);
    setGameFinished(false);
    setView('home');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <header className="bg-white border-b border-slate-200 p-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => { setView('home'); }}
            className="flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Globe className="text-white w-6 h-6" />
            </div>
            <span className="font-black text-xl italic uppercase tracking-tighter text-indigo-900">POR vs PARA</span>
          </button>
          
          <nav className="flex gap-2">
            <NavButton icon={<Home size={18}/>} label="Գլխավոր" active={view === 'home'} onClick={() => setView('home')} />
            <NavButton icon={<BookOpen size={18}/>} label="Տեսություն" active={view === 'theory'} onClick={() => setView('theory')} />
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home-topic"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-12 text-center"
            >
              <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase italic leading-none text-slate-900">
                POR vs PARA
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mt-12">
                <MenuCard 
                  icon={<BookOpen className="w-10 h-10" />}
                  title="Տեսություն"
                  desc="Կանոնները պարզ լեզվով"
                  color="bg-indigo-100 text-indigo-600"
                  onClick={() => setView('theory')}
                />
                <MenuCard 
                  icon={<Gamepad2 className="w-10 h-10" />}
                  title="Փազլ Խաղ"
                  desc="Բացահայտիր պատկերը"
                  color="bg-indigo-600"
                  onClick={() => setView('puzzle')}
                />
              </div>
            </motion.div>
          )}

          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl mx-auto space-y-8 py-8"
            >
              <h2 className="text-4xl font-black text-center uppercase italic text-indigo-900 mb-12">Տեսություն</h2>
              <div className="grid gap-6">
                {currentTheory.map((item: TheoryItem, idx: number) => (
                  <div key={idx} className="bg-white p-8 rounded-3xl shadow-md border border-slate-100">
                    <h3 className="text-2xl font-black text-indigo-600 mb-2 uppercase">{item.title}</h3>
                    <p className="text-lg text-slate-700 font-medium mb-4">{item.description}</p>
                    {item.subrules && (
                      <ul className="mt-4 space-y-2">
                        {item.subrules.map((rule, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-600">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-1 flex-shrink-0" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-center pt-8">
                <button 
                  onClick={() => setView('puzzle')}
                  className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xl hover:bg-indigo-700 transition-all flex items-center gap-3 shadow-lg"
                >
                  Խաղալ Փազլ <ChevronRight />
                </button>
              </div>
            </motion.div>
          )}

          {view === 'puzzle' && (
            <motion.div 
              key="puzzle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-5xl mx-auto py-8"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-black uppercase italic text-indigo-900">
                  {gameFinished ? 'Շնորհավոր!' : 'Բացահայտիր պատկերը'}
                </h2>
                <div className="bg-white px-6 py-2 rounded-2xl shadow-sm border border-slate-200 font-bold text-indigo-600">
                  {revealedCells.length} / 15 Բացված
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="relative w-full aspect-video md:aspect-[4/3] lg:w-[600px] overflow-hidden rounded-[2rem] shadow-2xl bg-slate-200 border-4 border-white">
                  <img src={currentImage} className="absolute inset-0 w-full h-full object-cover" alt="Hidden" />
                  <div className="absolute inset-0 grid grid-cols-5 grid-rows-3 gap-1">
                    {currentQuestions.map((_, i) => (
                      <motion.button
                        key={i}
                        disabled={revealedCells.includes(i) || activeQuestionIndex !== null}
                        onClick={() => setActiveQuestionIndex(i)}
                        initial={false}
                        animate={{ opacity: revealedCells.includes(i) ? 0 : 1 }}
                        className={`relative w-full h-full border border-white/20 transition-colors flex items-center justify-center ${
                          revealedCells.includes(i) 
                          ? 'pointer-events-none' 
                          : activeQuestionIndex === i 
                            ? 'bg-indigo-500/90 text-white' 
                            : 'bg-indigo-900/80 hover:bg-indigo-800 text-white/50'
                        }`}
                      >
                         {!revealedCells.includes(i) && <span className="font-black text-2xl">{i + 1}</span>}
                      </motion.button>
                    ))}
                  </div>

                  {gameFinished && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute inset-0 bg-indigo-600/20 backdrop-blur-[2px] flex flex-col items-center justify-center pointer-events-none"
                    >
                       <Trophy className="w-24 h-24 text-yellow-400 mb-4 drop-shadow-2xl" />
                       <h3 className="text-4xl font-black text-white uppercase italic drop-shadow-lg">Հրաշալի է!</h3>
                    </motion.div>
                  )}
                </div>

                <div className="flex-1 w-full flex flex-col h-full">
                  <AnimatePresence mode="wait">
                    {activeQuestionIndex !== null ? (
                      <motion.div 
                        key="question-active"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 flex-1"
                      >
                        <div className="mb-6">
                           <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-xs font-black uppercase">Հարց {activeQuestionIndex + 1}</span>
                           <h3 className="text-2xl md:text-3xl font-black mt-4 leading-tight italic">
                              "{currentQuestions[activeQuestionIndex].text}"
                           </h3>
                           <p className="text-slate-400 font-bold italic mt-2 uppercase text-sm tracking-widest">
                             {currentQuestions[activeQuestionIndex].translation}
                           </p>
                        </div>

                        <div className="grid gap-3 mb-6">
                          {currentQuestions[activeQuestionIndex].options.map((opt, i) => (
                            <button
                              key={i}
                              disabled={!!feedback}
                              onClick={() => handleOptionClick(i)}
                              className={`py-4 px-6 rounded-2xl font-black text-xl transition-all text-left flex justify-between items-center ${
                                selectedOption === null
                                ? 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                                : i === currentQuestions[activeQuestionIndex!].correct
                                  ? 'bg-emerald-500 text-white scale-[1.02]'
                                  : i === selectedOption
                                    ? 'bg-rose-500 text-white'
                                    : 'bg-slate-50 text-slate-300 opacity-50'
                              }`}
                            >
                              {opt}
                              {selectedOption !== null && i === currentQuestions[activeQuestionIndex!].correct && <CheckCircle2 />}
                            </button>
                          ))}
                        </div>

                        {feedback && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-2xl font-bold flex items-center gap-3 ${feedback === 'correct' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}
                          >
                            {feedback === 'correct' ? <CheckCircle2 /> : <XCircle />}
                            {feedback === 'correct' ? 'Ճիշտ է!' : 'Սխալ է, փորձիր նորից:'}
                          </motion.div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="question-idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-indigo-900/5 border-2 border-dashed border-indigo-200 p-12 rounded-[2rem] flex flex-col items-center justify-center text-center flex-1 h-full min-h-[300px]"
                      >
                         {gameFinished ? (
                           <>
                             <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mb-6 text-white shadow-xl">
                               <RotateCcw size={32} />
                             </div>
                             <h3 className="text-2xl font-black text-indigo-900 mb-4 uppercase">Խաղն ավարտված է</h3>
                             <button onClick={resetGame} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-colors">Նորից</button>
                           </>
                         ) : (
                           <>
                             <Grid className="text-indigo-200 w-16 h-16 mb-4" />
                             <p className="text-indigo-400 font-bold text-lg max-w-xs uppercase italic tracking-widest">
                               Սեղմիր որևէ վանդակի վրա՝ հարցին պատասխանելու և փազլը բացելու համար
                             </p>
                           </>
                         )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <footer className="p-12 text-center text-slate-300 font-black italic uppercase tracking-[0.2em] text-[10px]">
        Spanish Learning System • Por vs Para Edition
      </footer>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button onClick={onClick} className={`px-5 py-2.5 rounded-xl flex items-center gap-2.5 font-black text-xs uppercase italic transition-all ${active ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

function MenuCard({ icon, title, desc, color, onClick }: { icon: React.ReactNode, title: string, desc: string, color: string, onClick: () => void }) {
  return (
    <button onClick={onClick} className="group bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col items-center text-center hover:scale-105 active:scale-95 transition-all overflow-hidden">
      <div className={`w-20 h-20 ${color} rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:rotate-6 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-2xl font-black text-slate-900 uppercase italic mb-1">{title}</h3>
      <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{desc}</p>
    </button>
  );
}
