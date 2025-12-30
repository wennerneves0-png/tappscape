
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameStatus, GameMode, Position, ButtonState, Achievement } from './types';
import GameButton from './components/GameButton';
import Stats from './components/Stats';
import GameOver from './components/GameOver';
import Menu from './components/Menu';
import AchievementToast from './components/AchievementToast';
import AchievementScreen from './components/AchievementScreen';

const MONETAG_URL = 'https://otieu.com/4/10391615';

export const getMedalInfo = (score: number) => {
  if (score >= 1000) {
    const level = Math.floor((score - 1000) / 250) + 1;
    return { name: `Celestial ${level}`, icon: '🌌', color: 'text-orange-300', glow: 'shadow-[0_0_25px_rgba(251,146,60,0.7)]' };
  }
  if (score >= 500) return { name: 'Infinito', icon: '🌀', color: 'text-orange-400', glow: 'shadow-[0_0_20px_rgba(249,115,22,0.6)]' };
  if (score >= 300) return { name: 'Imortal', icon: '🛡️', color: 'text-orange-500', glow: 'shadow-[0_0_15px_rgba(234,88,12,0.5)]' };
  if (score >= 150) {
    const subLevel = Math.floor((score - 150) / 15) + 1;
    return { name: `Platina ${subLevel}`, icon: '🟣', color: 'text-purple-400', glow: 'shadow-[0_0_15px_rgba(192,132,252,0.5)]' };
  }
  if (score >= 125) return { name: 'Diamante', icon: '💎', color: 'text-cyan-300', glow: 'shadow-[0_0_15px_rgba(103,232,249,0.5)]' };
  if (score >= 85) return { name: 'Ouro', icon: '🥇', color: 'text-yellow-500', glow: '' };
  if (score >= 45) return { name: 'Prata', icon: '🥈', color: 'text-slate-300', glow: '' };
  if (score >= 15) return { name: 'Bronze', icon: '🥉', color: 'text-orange-700', glow: '' };
  return null;
};

export const translations: Record<string, any> = {
  'pt': {
    score_label: 'SCORE',
    time_label: 'TEMPO',
    nick_instruction: 'Identifique-se, Recruta!',
    nick_placeholder: 'Seu apelido...',
    save_nick: 'SALVAR PERFIL',
    agent_label: 'Agente',
    change_profile: '(Trocar)',
    mode_beginner_desc: '1 Botão • Tempo Estendido',
    mode_chaotic_desc: '2 Botões • Reflexo Médio',
    mode_expert_desc: '3 Botões • Morte Súbita',
    game_over: 'FIM DE JOGO',
    best_label: 'RECORDE',
    restart_mission: 'REINICIAR TUDO',
    continue_mission: 'CONTINUAR COM A MESMA PONTUAÇÃO (ASSISTIR ANÚNCIO)',
    back_to_menu: 'MENU PRINCIPAL',
    medal_label: 'PATENTE',
    achievement_unlocked: 'CONQUISTA!',
    achievements_title: 'CENTRAL DE CONQUISTAS',
    waiting_ad: 'VOLTE PARA O JOGO PARA RETOMAR...',
    chances_label: 'Chances restantes:',
    limit_reached: 'Limite de chances atingido',
    click_btn: 'CLICA AQUI',
    no_btn: 'NÃO CLICA',
    default_coach: 'O treinamento continua. Não desista agora.',
    ach_list: {
      start: { name: 'Recruta', desc: 'Iniciou sua jornada.' },
      bronze: { name: 'Bronze', desc: 'Alcançou 15 pontos.' },
      silver: { name: 'Prata', desc: 'Alcançou 45 pontos.' },
      gold: { name: 'Ouro', desc: 'Alcançou 85 pontos.' },
      diamond: { name: 'Diamante', desc: 'Alcançou 125 pontos.' },
      platinum: { name: 'Platina', desc: 'Alcançou 150 pontos.' },
      master: { name: 'Especialista', desc: 'Alcançou 250 pontos.' },
      infinite: { name: 'Infinito', desc: 'Alcançou 500 pontos!' },
      god: { name: 'Celestial', desc: 'Alcançou 1000 pontos!' },
      new_record: { name: 'Novo Recorde', desc: 'Superou seus limites.' }
    },
    ai_prompt: (s: number, m: string, b: number) => `Sou um jogador que fez ${s} pontos no modo ${m} do jogo "Clique & Fuga". Meu recorde é ${b}. Dê um comentário curto e sarcástico em português do Brasil.`
  },
  'en': {
    score_label: 'SCORE',
    time_label: 'TIME',
    nick_instruction: 'Identify yourself, Recruit!',
    nick_placeholder: 'Nickname...',
    save_nick: 'SAVE PROFILE',
    agent_label: 'Agent',
    change_profile: '(Change)',
    mode_beginner_desc: '1 Button • Extended Time',
    mode_chaotic_desc: '2 Buttons • Medium Reflex',
    mode_expert_desc: '3 Buttons • Sudden Death',
    game_over: 'GAME OVER',
    best_label: 'BEST',
    restart_mission: 'RESTART ALL',
    continue_mission: 'CONTINUE WITH SAME SCORE (WATCH AD)',
    back_to_menu: 'MAIN MENU',
    medal_label: 'RANK',
    achievement_unlocked: 'ACHIEVEMENT!',
    achievements_title: 'ACHIEVEMENT HUB',
    waiting_ad: 'RETURN TO GAME TO RESUME...',
    chances_label: 'Chances left:',
    limit_reached: 'Chances limit reached',
    click_btn: 'CLICK HERE',
    no_btn: 'DONT CLICK',
    default_coach: 'Training continues. Do not give up now.',
    ach_list: {
      start: { name: 'Recruit', desc: 'Started your journey.' },
      bronze: { name: 'Bronze', desc: 'Reached 15 points.' },
      silver: { name: 'Silver', desc: 'Reached 45 points.' },
      gold: { name: 'Gold', desc: 'Reached 85 points.' },
      diamond: { name: 'Diamond', desc: 'Reached 125 points.' },
      platinum: { name: 'Platinum', desc: 'Reached 150 points.' },
      master: { name: 'Expert', desc: 'Reached 250 points.' },
      infinite: { name: 'Infinite', desc: 'Reached 500 points!' },
      god: { name: 'Celestial', desc: 'Reached 1000 points!' },
      new_record: { name: 'New Record', desc: 'Surpassed your limits.' }
    },
    ai_prompt: (s: number, m: string, b: number) => `I am a player who scored ${s} points in ${m} mode in "Clique & Fuga". My record is ${b}. Give a short and sarcastic comment in English.`
  },
  'es': {
    score_label: 'PUNTAJE',
    time_label: 'TIEMPO',
    nick_instruction: '¡Identifícate, Recluta!',
    nick_placeholder: 'Tu apodo...',
    save_nick: 'GUARDAR PERFIL',
    agent_label: 'Agente',
    change_profile: '(Cambiar)',
    mode_beginner_desc: '1 Botón • Tiempo Extendido',
    mode_chaotic_desc: '2 Botones • Reflejo Medio',
    mode_expert_desc: '3 Botones • Muerte Súbita',
    game_over: 'FIN DEL JUEGO',
    best_label: 'RECORD',
    restart_mission: 'REINICIAR TODO',
    continue_mission: 'CONTINUAR CON LA MISMA PUNTUACIÓN (VER ANUNCIO)',
    back_to_menu: 'MENÚ PRINCIPAL',
    medal_label: 'RANGO',
    achievement_unlocked: '¡LOGRO!',
    achievements_title: 'CENTRAL DE LOGROS',
    waiting_ad: 'REGRESA AL JUEGO PARA REANUDAR...',
    chances_label: 'Chances restantes:',
    limit_reached: 'Límite de chances alcanzado',
    click_btn: 'CLIC AQUÍ',
    no_btn: 'NO CLIC',
    default_coach: 'El entrenamiento continúa. No te rindas ahora.',
    ach_list: {
      start: { name: 'Recluta', desc: 'Comenzó su viaje.' },
      bronze: { name: 'Bronce', desc: 'Alcanzó 15 puntos.' },
      silver: { name: 'Plata', desc: 'Alcanzó 45 puntos.' },
      gold: { name: 'Oro', desc: 'Alcanzó 85 puntos.' },
      diamond: { name: 'Diamante', desc: 'Alcanzó 125 puntos.' },
      platinum: { name: 'Platino', desc: 'Alcanzó 150 puntos.' },
      master: { name: 'Experto', desc: 'Alcanzó 250 puntos.' },
      infinite: { name: 'Infinito', desc: '¡Alcanzó 500 puntos!' },
      god: { name: 'Celestial', desc: '¡Alcanzó 1000 puntos!' },
      new_record: { name: 'Nuevo Récord', desc: 'Superó sus límites.' }
    },
    ai_prompt: (s: number, m: string, b: number) => `Soy un jugador que obtuvo ${s} puntos en el modo ${m} del juego "Clique & Fuga". Mi récord es ${b}. Dame un comentario corto y sarcástico en español.`
  }
};

const MODE_CONFIG = {
  [GameMode.PRINCIPIANTE]: { initialTime: 5000, reduction: 45, minTime: 900, buttons: 1, scale: 0.012, darkness: 0.01 },
  [GameMode.CAOTICO]:      { initialTime: 2500, reduction: 65, minTime: 500, buttons: 2, scale: 0.022, darkness: 0.03 },
  [GameMode.EXPERT]:       { initialTime: 1300, reduction: 85, minTime: 300, buttons: 3, scale: 0.040, darkness: 0.05 }
};

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.MENU);
  const [mode, setMode] = useState<GameMode>(GameMode.PRINCIPIANTE);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [maxTime, setMaxTime] = useState(0);
  const [buttons, setButtons] = useState<ButtonState[]>([]);
  const [buttonScale, setButtonScale] = useState(1);
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playerName, setPlayerName] = useState(localStorage.getItem('player-name') || '');
  const [isNameSaved, setIsNameSaved] = useState(!!localStorage.getItem('player-name'));
  const [continueCount, setContinueCount] = useState(0);
  const [language, setLanguage] = useState<'pt' | 'en' | 'es'>('pt');
  
  const [isWaitingForAd, setIsWaitingForAd] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [newAchievement, setNewAchievement] = useState<Achievement | null>(null);

  const timerRef = useRef<any>(null);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem('game-lang');
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang as any);
    } else {
      const browserLang = (navigator.language || 'pt').split('-')[0];
      const lang = translations[browserLang] ? browserLang : 'pt';
      setLanguage(lang as any);
      localStorage.setItem('game-lang', lang);
    }
  }, []);

  const t = translations[language] || translations['pt'];

  const initAudio = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  }, []);

  const playAchievementSound = useCallback(() => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
    osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.3);
    g.gain.setValueAtTime(0.05, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  }, []);

  const playSfx = useCallback((freq: number, type: OscillatorType = 'sine', vol = 0.08, dur = 0.1) => {
    if (isMuted || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state !== 'running') return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  }, [isMuted]);

  const checkAchievements = useCallback((finalScore: number) => {
    const saved = localStorage.getItem('cf-achievements');
    const achievements: Achievement[] = saved ? JSON.parse(saved) : [];
    const unlockedIds = new Set(achievements.map(a => a.id));
    
    const possibleAchievements = [
      { id: 'start', threshold: 1 },
      { id: 'bronze', threshold: 15 },
      { id: 'silver', threshold: 45 },
      { id: 'gold', threshold: 85 },
      { id: 'diamond', threshold: 125 },
      { id: 'platinum', threshold: 150 },
      { id: 'master', threshold: 250 },
      { id: 'infinite', threshold: 500 },
      { id: 'god', threshold: 1000 }
    ];

    let newlyUnlocked: Achievement | null = null;
    possibleAchievements.forEach(pa => {
      if (finalScore >= pa.threshold && !unlockedIds.has(pa.id)) {
        const ach = { 
          id: pa.id, 
          name: '', // Placeholder, rendered based on lang
          description: '', // Placeholder
          unlockedAt: Date.now(), 
          score: finalScore 
        };
        achievements.push(ach);
        unlockedIds.add(pa.id);
        newlyUnlocked = ach;
      }
    });

    if (finalScore > 0 && !unlockedIds.has('new_record')) {
      const bestKey = `cf-best-${mode}`;
      const previousBest = parseInt(localStorage.getItem(bestKey) || '0');
      if (finalScore > previousBest && previousBest > 0) {
        const ach = { id: 'new_record', name: '', description: '', unlockedAt: Date.now(), score: finalScore };
        achievements.push(ach);
        newlyUnlocked = ach;
      }
    }

    if (newlyUnlocked) {
      localStorage.setItem('cf-achievements', JSON.stringify(achievements));
      setNewAchievement(newlyUnlocked);
      playAchievementSound();
    }
  }, [playAchievementSound, mode]);

  const findSafePosition = useCallback((existing: Position[], scale: number) => {
    const HUD_RESERVED_Y = 28;
    const MARGIN = 12;
    const MIN_DIST_X = 20 * scale; 
    const MIN_DIST_Y = 16 * scale; 

    let attempts = 0;
    while (attempts < 250) {
      const candidate = {
        x: MARGIN + Math.random() * (100 - MARGIN * 2),
        y: HUD_RESERVED_Y + Math.random() * (100 - HUD_RESERVED_Y - MARGIN)
      };
      const collides = existing.some(p => {
        const dx = Math.abs(p.x - candidate.x);
        const dy = Math.abs(p.y - candidate.y);
        return dx < MIN_DIST_X && dy < MIN_DIST_Y;
      });
      if (!collides) return candidate;
      attempts++;
    }
    return scale > 0.4 ? findSafePosition(existing, scale * 0.8) : { x: 50, y: 50 };
  }, []);

  const generateButtons = useCallback((count: number, scale: number) => {
    const newButtons: ButtonState[] = [];
    const positions: Position[] = [];
    const correctIdx = Math.floor(Math.random() * count);
    for (let i = 0; i < count; i++) {
      const pos = findSafePosition(positions, scale);
      positions.push(pos);
      newButtons.push({ id: Date.now() + i, position: pos, isCorrect: i === correctIdx });
    }
    setButtons(newButtons);
  }, [findSafePosition]);

  const endGame = useCallback(() => {
    setStatus(GameStatus.GAMEOVER);
    if (timerRef.current) clearInterval(timerRef.current);
    checkAchievements(score);
    const key = `cf-best-${mode}`;
    const currentBest = parseInt(localStorage.getItem(key) || '0');
    if (score > currentBest) localStorage.setItem(key, score.toString());
  }, [score, mode, checkAchievements]);

  const startGame = (selectedMode: GameMode) => {
    initAudio();
    const config = MODE_CONFIG[selectedMode];
    setMode(selectedMode);
    setScore(0);
    setContinueCount(0);
    setMaxTime(config.initialTime);
    setTimeLeft(config.initialTime);
    setButtonScale(1.0);
    setOverlayOpacity(0);
    setStatus(GameStatus.PLAYING);
    generateButtons(config.buttons, 1.0);
  };

  const continueAfterAd = () => {
    if (continueCount >= 3) return;
    initAudio();
    window.open(MONETAG_URL, '_blank');
    setIsWaitingForAd(true);
    setPendingAction(() => () => {
      setContinueCount(prev => prev + 1);
      const config = MODE_CONFIG[mode];
      const safeTime = Math.max(config.minTime, config.initialTime - (score * config.reduction));
      setMaxTime(safeTime);
      setTimeLeft(safeTime);
      setStatus(GameStatus.PLAYING);
      generateButtons(config.buttons, buttonScale);
    });
  };

  useEffect(() => {
    const handleReturn = () => {
      if (document.visibilityState === 'visible' && isWaitingForAd && pendingAction) {
        setIsWaitingForAd(false);
        pendingAction();
        setPendingAction(null);
      }
    };
    window.addEventListener('visibilitychange', handleReturn);
    window.addEventListener('focus', handleReturn);
    return () => {
      window.removeEventListener('visibilitychange', handleReturn);
      window.removeEventListener('focus', handleReturn);
    };
  }, [isWaitingForAd, pendingAction]);

  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (status !== GameStatus.PLAYING || isWaitingForAd) return;
    if ((e.target as HTMLElement).closest('button')) return;
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 300);
    playSfx(110, 'sawtooth', 0.4, 0.3);
    endGame();
  };

  const handleButtonClick = (e: React.MouseEvent, isCorrect: boolean) => {
    e.stopPropagation();
    if (status !== GameStatus.PLAYING || isWaitingForAd) return;
    if (!isCorrect) {
      playSfx(110, 'sawtooth', 0.4, 0.3);
      endGame();
      return;
    }
    playSfx(880, 'sine', 0.05, 0.08);
    const config = MODE_CONFIG[mode];
    const newScore = score + 1;
    setScore(newScore);
    const newMaxTime = Math.max(config.minTime, config.initialTime - (newScore * config.reduction));
    const newScale = Math.max(0.4, 1.3 - (newScore * config.scale));
    setMaxTime(newMaxTime);
    setTimeLeft(newMaxTime);
    setButtonScale(newScale);
    if (mode !== GameMode.PRINCIPIANTE) setOverlayOpacity(Math.min(0.85, newScore * config.darkness));
    generateButtons(config.buttons, newScale);
  };

  useEffect(() => {
    if (status === GameStatus.PLAYING && !isWaitingForAd) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0) {
            endGame();
            return 0;
          }
          return prev - 10;
        });
      }, 10);
    }
    return () => clearInterval(timerRef.current);
  }, [status, endGame, isWaitingForAd]);

  return (
    <div 
      ref={gameAreaRef}
      className={`relative w-full h-screen bg-slate-950 overflow-hidden select-none touch-none transition-all duration-300 ${isShaking ? 'animate-shake' : ''}`}
      onClick={handleBackgroundClick}
    >
      <div className="absolute inset-0 bg-black pointer-events-none z-10 transition-opacity duration-300" style={{ opacity: overlayOpacity }} />

      {isWaitingForAd && (
        <div className="absolute inset-0 z-[200] bg-slate-950/90 backdrop-blur-3xl flex flex-col items-center justify-center p-8 text-center">
           <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-6 shadow-[0_0_20px_rgba(249,115,22,0.5)]"></div>
           <h2 className="text-orange-500 font-orbitron font-black text-2xl tracking-widest animate-pulse drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]">{t.waiting_ad}</h2>
        </div>
      )}

      {newAchievement && (
        <AchievementToast achievement={newAchievement} t={t} onClose={() => setNewAchievement(null)} />
      )}

      {status === GameStatus.MENU && (
        <Menu 
          onStart={startGame} 
          onOpenAchievements={() => setStatus(GameStatus.ACHIEVEMENTS)}
          playerName={playerName}
          isNameSaved={isNameSaved}
          onSaveName={(name) => {
            const val = name.trim().substring(0, 10);
            if (val) {
              setPlayerName(val);
              setIsNameSaved(true);
              localStorage.setItem('player-name', val);
              initAudio();
            }
          }}
          t={t}
        />
      )}

      {status === GameStatus.ACHIEVEMENTS && (
        <AchievementScreen t={t} onBack={() => setStatus(GameStatus.MENU)} />
      )}

      {status === GameStatus.PLAYING && (
        <>
          <Stats score={score} timeLeft={timeLeft} maxTime={maxTime} playerName={playerName} t={t} />
          {buttons.map(btn => (
            <GameButton 
              key={btn.id}
              position={btn.position} 
              scale={buttonScale} 
              isCorrect={btn.isCorrect}
              t={t}
              onClick={(e) => handleButtonClick(e, btn.isCorrect)} 
            />
          ))}
        </>
      )}

      {status === GameStatus.GAMEOVER && (
        <GameOver 
          score={score} 
          mode={mode}
          t={t}
          continueCount={continueCount}
          onRestart={() => startGame(mode)} 
          onContinue={continueAfterAd}
          onGoToMenu={() => setStatus(GameStatus.MENU)}
        />
      )}
    </div>
  );
};

export default App;
