import React, { useState, useEffect } from 'react';
import { 
  Tv, 
  Play, 
  BookOpen, 
  Users, 
  ChevronRight, 
  Sparkles, 
  Trophy, 
  RefreshCcw,
  Clapperboard,
  Film,
  MessageSquare,
  Coffee,
  Map,
  Key,
  Phone,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data ---

const CAST = [
  { name: "María", role: "Գլխավոր հերոսուհի", color: "bg-rose-500", icon: "👩‍🦰" },
  { name: "José", role: "Ընկեր", color: "bg-blue-500", icon: "🧔" },
  { name: "Pablo", role: "Ընկեր", color: "bg-emerald-500", icon: "👱‍♂️" },
  { name: "Ignacio", role: "Ընկեր", color: "bg-amber-500", icon: "👨‍💼" }
];

const EPISODE_SCRIPT = [
  {
    type: "action",
    text: "Al minuto, se abre la puerta otra vez y entra María Guadalupe. Parece un poco cansada, pero sonríe.",
    armenian: "Մեկ րոպե անց դուռը նորից բացվում է, և ներս է մտնում Մարիա Գուադալուպեն: Նա մի քիչ հոգնած տեսք ունի, բայց ժպտում է:"
  },
  {
    speaker: "María",
    spanish: "¡Hola a todos! Ignacio, ¿tienes mis llaves, verdad? ¡Hola, José! ¡Hola, Pablo!",
    armenian: "Ողջույն բոլորին: Իգնասիո՛, բանալիներս քեզ մոտ են, չէ՞: Ողջույն, Խոսե՛: Ողջույն, Պաբլո՛:",
    missing: "llaves",
    options: ["llaves", "casas", "libros"],
    hint: "բանալիներ"
  },
  {
    speaker: "José",
    spanish: "¡María! ¡Qué sorpresa! Estamos tomando tu té de Armenia. ¡Es excelente!",
    armenian: "Մարիա՛: Ինչ անակնկալ: Մենք քո հայկական թեյն ենք խմում: Այն հիանալի է:",
    missing: "té",
    options: ["té", "café", "agua"],
    hint: "թեյ"
  },
  {
    speaker: "María",
    spanish: "¡Qué bien! Yo también quiero un poco. Hace frío fuera y tengo mucho frío.",
    armenian: "Ինչ լավ է: Ես նույնպես մի քիչ ուզում եմ: Դրսում ցուրտ է, և ես շատ եմ մրսում:",
    missing: "frío",
    options: ["frío", "calor", "hambre"],
    hint: "ցուրտ"
  },
  {
    speaker: "Pablo",
    spanish: "Siéntate con nosotros, María. Ignacio dice que vamos a ir a Madrid el próximo mes. ¿Es verdad?",
    armenian: "Նստիր մեզ հետ, Մարիա՛: Իգնասիոն ասում է, որ հաջորդ ամիս պատրաստվում ենք գնալ Մադրիդ: Դա ճի՞շտ է:",
    missing: "Madrid",
    options: ["Madrid", "Ereván", "Barcelona"],
    hint: "Մադրիդ"
  },
  {
    speaker: "María",
    spanish: "¡Sí! Quiero ver los museos y las plazas. Pero primero tengo que terminar mi té.",
    armenian: "Այո՛: Ուզում եմ տեսնել թանգարաններն ու հրապարակները: Բայց նախ պետք է վերջացնեմ թեյս:",
    missing: "museos",
    options: ["museos", "perros", "coches"],
    hint: "թանգարաններ"
  },
  {
    speaker: "Ignacio",
    spanish: "Y yo tengo que llamar al hotel ahora. María, ¿tienes el número de teléfono?",
    armenian: "Իսկ ես հիմա պետք է զանգահարեմ հյյուրանոց: Մարիա՛, հեռախոսահամարը ունե՞ս:",
    missing: "teléfono",
    options: ["teléfono", "nombre", "té"],
    hint: "հեռախոս"
  },
  {
    speaker: "María",
    spanish: "Sí, aquí está. José, ¿tienes ganas de viajar con nosotros?",
    armenian: "Այո, ահա այն: Խոսե՛, մեզ հետ ճամփորդելու ցանկություն ունե՞ս:",
    missing: "viajar",
    options: ["viajar", "comer", "dormir"],
    hint: "ճամփորդել"
  },
  {
    speaker: "José",
    spanish: "¡Claro! Yo también voy. ¡Este té nos da mucha energía!",
    armenian: "Իհարկե: Ես նույնպես գնում եմ: Այս թեյը մեզ շատ էներգիա է տալիս:",
    missing: "energía",
    options: ["energía", "sed", "miedo"],
    hint: "էներգիա"
  },
  {
    type: "action",
    text: "De repente, María Guadalupe mira a la izquierda y se queda pensativa...",
    armenian: "Հանկարծ Մարիա Գուադալուպեն նայեց դեպի ձախ և ընկավ մտածմունքների մեջ..."
  }
];

// --- Components ---

export default function SpanishSeriesApp() {
  const [view, setView] = useState<'intro' | 'script' | 'play' | 'result'>('intro');
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentLine = EPISODE_SCRIPT[currentStep];
  const isAction = currentLine.type === 'action';

  const handleNext = () => {
    if (currentStep < EPISODE_SCRIPT.length - 1) {
      setCurrentStep(prev => prev + 1);
      setFeedback(null);
      setSelectedOption(null);
    } else {
      setView('result');
    }
  };

  const handleOptionClick = (option: string) => {
    if (feedback || isAction) return;
    setSelectedOption(option);
    
    if (option === currentLine.missing) {
      setFeedback('correct');
      setScore(prev => prev + 1);
      setTimeout(() => {
        handleNext();
      }, 1500);
    } else {
      setFeedback('wrong');
      setTimeout(() => {
        setFeedback(null);
        setSelectedOption(null);
      }, 1000);
    }
  };

  const reset = () => {
    setView('intro');
    setCurrentStep(0);
    setScore(0);
    setFeedback(null);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 font-sans selection:bg-sky-200 overflow-x-hidden relative">
      {/* Colorful Background Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-sky-400/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-500/20 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[50%] h-[50%] bg-orange-400/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto p-4 md:p-8 min-h-screen flex flex-col relative z-10">
        
        {/* TV Header */}
        <header className="flex justify-between items-center mb-8 border-b border-sky-100 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-900/20">
              <Film className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic text-sky-950">SPANISH SERIES</h1>
              <p className="text-[10px] font-bold text-sky-600 uppercase tracking-[0.3em]">Episode 01: El Té de Armenia</p>
            </div>
          </div>
          
          <nav className="hidden md:flex gap-1 bg-white p-1 rounded-xl border border-sky-100 shadow-sm">
            <button onClick={() => setView('intro')} className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${view === 'intro' ? 'bg-sky-100 text-sky-900' : 'text-slate-400 hover:text-slate-600'}`}>HOME</button>
            <button onClick={() => setView('script')} className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${view === 'script' ? 'bg-sky-100 text-sky-900' : 'text-slate-400 hover:text-slate-600'}`}>SCRIPT</button>
            <button onClick={() => setView('play')} className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${view === 'play' ? 'bg-sky-100 text-sky-900' : 'text-slate-400 hover:text-slate-600'}`}>PLAY</button>
          </nav>

          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-sky-100 shadow-sm">
            <Sparkles className="w-3 h-3 text-orange-500" />
            <span className="text-xs font-black text-sky-900">{score} PTS</span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {view === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col gap-8"
            >
              {/* Hero Section */}
              <div className="relative aspect-video rounded-[40px] overflow-hidden group shadow-2xl border border-sky-100">
                <img 
                  src="https://picsum.photos/seed/series/1200/675" 
                  alt="Series Cover" 
                  className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-950/80 via-sky-950/20 to-transparent" />
                
                <div className="absolute bottom-12 left-12 right-12 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-sky-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">PREMIERE</span>
                    <span className="text-sky-200 text-[10px] font-black uppercase tracking-widest">SEASON 1 • EPISODE 1</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase italic leading-none">
                    EL TÉ DE <br/> <span className="text-orange-400">ARMENIA</span>
                  </h2>
                  <p className="text-sky-100 max-w-xl text-sm font-medium leading-relaxed">
                    Մարիա Գուադալուպեն վերադառնում է տուն և գտնում իր ընկերներին՝ հայկական թեյ խմելիս: Ի՞նչ անակնկալներ են սպասվում նրանց Մադրիդում:
                  </p>
                  
                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setView('play')}
                      className="bg-white text-sky-900 px-8 py-4 rounded-2xl font-black text-sm hover:bg-sky-600 hover:text-white transition-all flex items-center gap-2 shadow-xl"
                    >
                      <Play className="fill-current w-4 h-4" /> WATCH NOW
                    </button>
                    <button 
                      onClick={() => setView('script')}
                      className="bg-sky-900/40 backdrop-blur text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-sky-800 transition-all flex items-center gap-2 border border-sky-700"
                    >
                      <BookOpen className="w-4 h-4" /> READ SCRIPT
                    </button>
                  </div>
                </div>
              </div>

              {/* Cast Section */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {CAST.map((actor) => (
                  <div key={actor.name} className="bg-white/60 backdrop-blur p-6 rounded-[32px] border border-sky-100 flex flex-col items-center text-center gap-3 hover:bg-white transition-all shadow-sm">
                    <div className={`w-16 h-16 ${actor.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                      {actor.icon}
                    </div>
                    <div>
                      <h3 className="font-black text-sky-950 text-sm uppercase tracking-tight">{actor.name}</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{actor.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'script' && (
            <motion.div 
              key="script"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-[40px] p-8 md:p-12 border border-sky-100 shadow-2xl space-y-12"
            >
              <div className="flex items-center justify-between border-b border-sky-100 pb-6">
                <div className="flex items-center gap-4">
                  <Clapperboard className="text-sky-600 w-8 h-8" />
                  <h2 className="text-3xl font-black tracking-tighter text-sky-950 uppercase italic">FULL SCRIPT</h2>
                </div>
                <button onClick={() => setView('play')} className="text-sky-600 font-black text-xs uppercase tracking-widest hover:underline">START SHOOTING →</button>
              </div>

              <div className="space-y-10 max-w-3xl mx-auto">
                {EPISODE_SCRIPT.map((line, i) => (
                  <div key={i} className="group">
                    {line.type === 'action' ? (
                      <div className="italic text-slate-400 text-sm border-l-2 border-sky-200 pl-6 py-2">
                        <p className="mb-1">{line.text}</p>
                        <p className="text-xs opacity-60">({line.armenian})</p>
                      </div>
                    ) : (
                      <div className="flex gap-6">
                        <div className="w-24 shrink-0">
                          <p className="font-black text-sky-600 text-xs uppercase tracking-[0.2em]">{line.speaker}:</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-lg font-bold text-slate-800 leading-tight group-hover:text-sky-600 transition-colors">{line.spanish}</p>
                          <p className="text-sm font-medium text-slate-500 italic">({line.armenian})</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'play' && (
            <motion.div 
              key="play"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col gap-8"
            >
              {/* TV Screen */}
              <div className="flex-1 bg-white rounded-[48px] border-8 border-sky-100 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center p-8 md:p-16">
                
                {/* Scene Background Elements */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="absolute top-10 left-10 text-sky-200"><Coffee className="w-32 h-32" /></div>
                  <div className="absolute bottom-10 right-10 text-blue-200"><Map className="w-32 h-32" /></div>
                  <div className="absolute top-1/2 right-20 text-orange-200"><Key className="w-24 h-24" /></div>
                </div>

                {/* Progress Bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-sky-50">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentStep / EPISODE_SCRIPT.length) * 100}%` }}
                    className="h-full bg-sky-600"
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div 
                    key={currentStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="w-full max-w-2xl flex flex-col items-center gap-12"
                  >
                    {isAction ? (
                      <div className="text-center space-y-6">
                        <div className="inline-block px-4 py-1 bg-sky-50 rounded text-[10px] font-black text-sky-400 uppercase tracking-widest">SCENE DIRECTION</div>
                        <h2 className="text-2xl md:text-3xl font-bold italic text-slate-600 leading-relaxed">
                          "{currentLine.text}"
                        </h2>
                        <p className="text-slate-400 italic">({currentLine.armenian})</p>
                        <button 
                          onClick={handleNext}
                          className="mt-8 bg-sky-600 text-white px-12 py-4 rounded-2xl font-black text-sm hover:bg-sky-700 transition-all shadow-lg"
                        >
                          CONTINUE SCENE
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-col items-center gap-4">
                          <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-2xl ${CAST.find(c => c.name === currentLine.speaker)?.color || 'bg-sky-100'}`}>
                            {CAST.find(c => c.name === currentLine.speaker)?.icon}
                          </div>
                          <p className="font-black text-sky-600 text-xs uppercase tracking-[0.3em]">{currentLine.speaker}</p>
                        </div>

                        <div className="bg-sky-50 p-10 rounded-[40px] border border-sky-100 shadow-inner text-center space-y-6 w-full relative">
                          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-800 leading-tight">
                            {currentLine.spanish.split(currentLine.missing).map((part, i, arr) => (
                              <React.Fragment key={i}>
                                {part}
                                {i < arr.length - 1 && (
                                  <span className={`inline-block min-w-[160px] border-b-4 mx-2 italic px-2 transition-all ${feedback === 'correct' ? 'text-green-600 border-green-500' : 'text-sky-600 border-sky-500'}`}>
                                    {selectedOption || "________"}
                                  </span>
                                )}
                              </React.Fragment>
                            ))}
                          </h2>
                          <div className="space-y-1">
                            <p className="text-lg font-bold text-slate-500 italic">({currentLine.armenian})</p>
                            <p className="text-[10px] font-black text-sky-400 uppercase tracking-widest">HINT: {currentLine.hint}</p>
                          </div>

                          {/* Success Sparkle */}
                          <AnimatePresence>
                            {feedback === 'correct' && (
                              <motion.div 
                                initial={{ scale: 0, rotate: -45 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="absolute -top-6 -right-6 bg-orange-500 text-white p-4 rounded-2xl shadow-2xl"
                              >
                                <Sparkles className="w-8 h-8" />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                          {currentLine.options?.map((opt) => (
                            <motion.button
                              key={opt}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleOptionClick(opt)}
                              className={`p-6 rounded-[24px] font-black text-lg transition-all border-2 ${
                                selectedOption === opt && feedback === 'correct'
                                  ? 'bg-green-600 border-green-400 text-white shadow-lg'
                                  : selectedOption === opt && feedback === 'wrong'
                                    ? 'bg-red-500 border-red-400 text-white animate-shake'
                                    : 'bg-white border-sky-100 text-sky-900 hover:border-sky-500 hover:bg-sky-50 shadow-sm'
                              }`}
                            >
                              {opt}
                            </motion.button>
                          ))}
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="relative">
                <div className="w-56 h-56 bg-sky-600 rounded-[48px] flex items-center justify-center shadow-2xl rotate-6 relative z-10 border-8 border-sky-400">
                  <Trophy className="w-28 h-28 text-white fill-white" />
                </div>
                <div className="absolute inset-0 bg-sky-600 blur-3xl opacity-40 animate-pulse" />
              </div>

              <div className="space-y-6">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic text-sky-950 leading-none">THAT'S A WRAP!</h2>
                <div className="p-10 bg-white rounded-[40px] border border-sky-100 shadow-2xl">
                  <p className="text-xs font-black text-sky-400 uppercase tracking-[0.4em] mb-4">EPISODE RATING</p>
                  <div className="flex items-center justify-center gap-1 mb-6">
                    {[1,2,3,4,5].map(s => <Sparkles key={s} className="w-8 h-8 text-orange-500 fill-orange-500" />)}
                  </div>
                  <p className="text-7xl font-black text-sky-900">{score} / 7</p>
                  <p className="mt-6 text-xl font-bold text-slate-600 max-w-md mx-auto">
                    Դուք հիանալի ավարտեցիք առաջին սերիան: Մարիան և նրա ընկերները պատրաստ են Մադրիդին:
                  </p>
                </div>
              </div>

              <button 
                onClick={reset}
                className="bg-sky-600 text-white px-16 py-6 rounded-3xl font-black text-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-4 border-b-8 border-sky-800"
              >
                <RefreshCcw /> REWATCH EPISODE
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-auto py-12 text-center border-t border-sky-100">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white rounded-full border border-sky-100 shadow-sm">
            <Film className="w-4 h-4 text-sky-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">
              NETFLIX STYLE • SPANISH LEARNING
            </span>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}} />
    </div>
  );
}
