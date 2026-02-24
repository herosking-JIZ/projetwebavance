import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, Brain, Trophy, TrendingUp, CheckCircle, XCircle, BarChart3, Star, Zap, Target, Flame } from 'lucide-react';

/* ─────────────────────────────────────────────
   STYLES GLOBAUX injectés une seule fois
───────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: #fafafa;
      color: #111;
    }

    :root {
      --ink:     #0f1117;
      --muted:   #6b7280;
      --border:  #e5e7eb;
      --surface: #ffffff;
      --accent:  #111827;
      --accent2: #4f46e5;
      --radius:  16px;
    }

    .font-serif { font-family: 'DM Serif Display', serif; }

    /* Entrée fluide */
    .fade-up { animation: fadeUp 0.45s cubic-bezier(0.22,1,0.36,1) both; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(18px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .delay-1 { animation-delay: 0.07s; }
    .delay-2 { animation-delay: 0.14s; }
    .delay-3 { animation-delay: 0.21s; }
    .delay-4 { animation-delay: 0.28s; }
    .delay-5 { animation-delay: 0.35s; }

    /* Hover carte */
    .card-hover { transition: box-shadow 0.2s ease, transform 0.2s ease; }
    .card-hover:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }

    /* Bounce feedback */
    .bounce-in { animation: bounceIn 0.5s cubic-bezier(.34,1.56,.64,1) both; }
    @keyframes bounceIn {
      from { opacity: 0; transform: scale(0.85); }
      to   { opacity: 1; transform: scale(1); }
    }

    /* Bouton pulsant */
    .btn-pulse { animation: subtlePulse 2.5s ease infinite; }
    @keyframes subtlePulse {
      0%, 100% { box-shadow: 0 4px 20px rgba(79,70,229,0.25); }
      50%       { box-shadow: 0 4px 32px rgba(79,70,229,0.45); }
    }

    /* Progress bar */
    .progress-bar { height: 6px; border-radius: 99px; background: #f3f4f6; overflow: hidden; }
    .progress-fill { height: 100%; border-radius: 99px; background: #111827; transition: width 0.7s cubic-bezier(.34,1.56,.64,1); }

    /* Chat scroll */
    .chat-scroll::-webkit-scrollbar { width: 3px; }
    .chat-scroll::-webkit-scrollbar-track { background: transparent; }
    .chat-scroll::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 99px; }

    /* Bouton flottant chat */
    .chat-fab {
      position: fixed; bottom: 24px; right: 24px; z-index: 1000;
      width: 54px; height: 54px; border-radius: 50%;
      background: #111827; border: none; cursor: pointer;
      box-shadow: 0 6px 24px rgba(0,0,0,0.22);
      display: flex; align-items: center; justify-content: center;
      font-size: 22px;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .chat-fab:hover { transform: scale(1.1); box-shadow: 0 10px 32px rgba(0,0,0,0.3); }

    /* Badge */
    .chat-badge {
      position: absolute; top: -3px; right: -3px;
      background: #ef4444; color: white;
      font-size: 9px; font-weight: 800;
      width: 17px; height: 17px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      border: 2px solid #fafafa;
    }

    /* Panneau chat — animation d'ouverture */
    .chat-panel-wrap {
      position: fixed; bottom: 88px; right: 24px; z-index: 999;
      width: 320px; height: 460px;
      background: white;
      border: 1px solid #e0e0de; border-radius: 22px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.14);
      display: flex; flex-direction: column; overflow: hidden;
      /* État fermé */
      opacity: 0; pointer-events: none;
      transform: translateY(16px) scale(0.96);
      transform-origin: bottom right;
      transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.34,1.56,0.64,1);
    }
    .chat-panel-wrap.open {
      opacity: 1; pointer-events: all;
      transform: translateY(0) scale(1);
    }

    /* Dots chat loading */
    .dot-bounce { animation: dotBounce 1.3s infinite ease-in-out; }
    .dot-bounce:nth-child(2) { animation-delay: 0.2s; }
    .dot-bounce:nth-child(3) { animation-delay: 0.4s; }
    @keyframes dotBounce {
      0%, 80%, 100% { transform: scale(0.7); opacity: 0.4; }
      40%           { transform: scale(1); opacity: 1; }
    }

    /* Ligne de séparation décorative */
    .divider { height: 1px; background: var(--border); }

    /* Tag pill */
    .pill {
      display: inline-flex; align-items: center; gap: 6px;
      background: #f3f4f6; border-radius: 99px;
      padding: 4px 12px; font-size: 12px; font-weight: 600; color: #374151;
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   DONNÉES
───────────────────────────────────────────── */
const subjects = [
  { id: 'maths',    name: 'Mathématiques', icon: '🔢', gradient: 'linear-gradient(135deg,#667eea,#764ba2)', shadow: 'rgba(102,126,234,0.4)' },
  { id: 'francais', name: 'Français',      icon: '📚', gradient: 'linear-gradient(135deg,#43e97b,#38f9d7)', shadow: 'rgba(67,233,123,0.4)' },
  { id: 'sciences', name: 'Sciences',      icon: '🔬', gradient: 'linear-gradient(135deg,#f093fb,#f5576c)', shadow: 'rgba(240,147,251,0.4)' },
  { id: 'histoire', name: 'Histoire',      icon: '🏛️', gradient: 'linear-gradient(135deg,#fda085,#f6d365)', shadow: 'rgba(253,160,133,0.4)' },
];

const levels = [
  { id: 'ce1',  name: 'CE1',  grade: 'Primaire', emoji: '🌱' },
  { id: 'ce2',  name: 'CE2',  grade: 'Primaire', emoji: '🌿' },
  { id: 'cm1',  name: 'CM1',  grade: 'Primaire', emoji: '🌳' },
  { id: 'cm2',  name: 'CM2',  grade: 'Primaire', emoji: '🌲' },
  { id: '6eme', name: '6ème', grade: 'Collège',  emoji: '⭐' },
  { id: '5eme', name: '5ème', grade: 'Collège',  emoji: '🚀' },
];

const lessons = {
  maths: {
    ce2: {
      title: 'Les Fractions - Introduction',
      content: `Une fraction représente une partie d'un tout divisé en parts égales.\n\n🔹 La fraction se compose de deux nombres :\n   • Le numérateur (en haut) : le nombre de parts prises\n   • Le dénominateur (en bas) : le nombre total de parts\n\n📊 Exemple : 3/4 signifie "3 parts sur 4 parts au total"\n\nImagine une pizza coupée en 4 parts égales. Si tu manges 3 parts, tu as mangé 3/4 de la pizza.\n\n💡 Astuce : Le dénominateur te dit en combien de morceaux le tout est divisé. Le numérateur te dit combien de morceaux tu prends.`,
      exercises: [
        { question:"Si une tarte est coupée en 8 parts et que tu en manges 3, quelle fraction as-tu mangée ?", options:["3/8","8/3","3/5","5/8"], correct:"3/8", explanation:"Tu as mangé 3 parts sur un total de 8 parts, donc 3/8 de la tarte." },
        { question:"Dans la fraction 5/6, quel est le dénominateur ?", options:["5","6","11","1"], correct:"6", explanation:"Le dénominateur est le nombre en bas de la fraction, ici c'est 6." },
        { question:"Si un gâteau est divisé en 10 parts égales et que j'en prends 7, combien de parts restent ?", options:["3","7","10","17"], correct:"3", explanation:"Il reste 10 - 7 = 3 parts. J'ai pris 7/10 du gâteau." },
      ]
    },
    cm1: {
      title: 'La Multiplication - Tables et techniques',
      content: `La multiplication est une addition répétée qui permet de calculer plus rapidement.\n\n🔹 Principe de base :\n   • 4 × 3 signifie "4 groupes de 3" ou "3 + 3 + 3 + 3"\n   • Le résultat s'appelle le produit\n\n📊 Propriétés importantes :\n   • Commutativité : 4 × 3 = 3 × 4\n   • Multiplication par 1 : tout nombre × 1 = ce nombre\n   • Multiplication par 0 : tout nombre × 0 = 0\n\n💡 Technique de la table de 9 avec les doigts :\nPour 9 × 6, baisse le 6ème doigt. À gauche = dizaines (5), à droite = unités (4). Réponse : 54!`,
      exercises: [
        { question:"Combien font 7 × 8 ?", options:["54","56","63","64"], correct:"56", explanation:"7 × 8 = 56. Astuce : (7 × 10) - (7 × 2) = 70 - 14 = 56" },
        { question:"Si j'ai 6 sachets de 9 bonbons chacun, combien de bonbons ai-je en tout ?", options:["45","54","63","72"], correct:"54", explanation:"6 × 9 = 54 bonbons au total." },
      ]
    }
  },
  francais: {
    ce2: {
      title: 'Le Pluriel des Noms',
      content: `Pour former le pluriel des noms, on ajoute généralement un "s" à la fin.\n\n🔹 Règle générale :\n  • un chat → des chats\n  • une table → des tables\n\n📊 Cas particuliers :\n  • Noms en -eau, -au, -eu → ajouter "x" : un bateau → des bateaux\n  • Noms en -al → changent en "aux" : un cheval → des chevaux\n  • Noms en -ou → généralement "s", sauf exceptions\n\n💡 Les 7 noms en -ou qui prennent "x" : bijou, caillou, chou, genou, hibou, joujou, pou`,
      exercises: [
        { question:"Quel est le pluriel de 'oiseau' ?", options:["oiseaus","oiseaux","oiseauxs","oiseau"], correct:"oiseaux", explanation:"Les noms en -eau prennent un 'x' au pluriel : oiseau → oiseaux" },
        { question:"Quel est le pluriel de 'journal' ?", options:["journals","journaux","journalx","journales"], correct:"journaux", explanation:"Les noms en -al se transforment en -aux au pluriel : journal → journaux" },
      ]
    }
  },
  sciences: {
    cm1: {
      title: "Le Cycle de l'Eau",
      content: `L'eau sur Terre effectue un cycle permanent entre la terre, les océans et l'atmosphère.\n\n🔹 Les étapes du cycle :\n  1. Évaporation : l'eau des océans et rivières se transforme en vapeur\n  2. Condensation : la vapeur se refroidit et forme des nuages\n  3. Précipitation : l'eau retombe sous forme de pluie ou neige\n  4. Ruissellement : l'eau retourne vers les rivières et océans\n\n💧 Importance :\n  • L'eau est recyclée naturellement\n  • La quantité totale d'eau sur Terre reste constante\n  • Ce cycle permet la vie sur notre planète`,
      exercises: [
        { question:"Comment s'appelle la transformation de l'eau liquide en vapeur ?", options:["Condensation","Évaporation","Précipitation","Ruissellement"], correct:"Évaporation", explanation:"L'évaporation est le passage de l'eau de l'état liquide à l'état gazeux (vapeur)." },
        { question:"Que forment les gouttelettes d'eau dans le ciel ?", options:["Des nuages","De la pluie","De la glace","Du vent"], correct:"Des nuages", explanation:"La vapeur d'eau se condense en gouttelettes qui forment les nuages." },
      ]
    }
  }
};

/* ─────────────────────────────────────────────
   COMPOSANT PRINCIPAL
───────────────────────────────────────────── */
const TuteurIntelligent = () => {
  const [currentView, setCurrentView]       = useState('home');
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedLevel, setSelectedLevel]   = useState(null);
  const [exerciseMode, setExerciseMode]     = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [userAnswer, setUserAnswer]         = useState('');
  const [score, setScore]                   = useState(0);
  const [attempts, setAttempts]             = useState(0);
  const [showFeedback, setShowFeedback]     = useState(false);
  const [feedbackCorrect, setFeedbackCorrect] = useState(false);
  const [studentProgress, setStudentProgress] = useState({
    mathsScore: 75, francaisScore: 82, sciencesScore: 68,
    totalExercises: 45, streak: 7
  });

  const [showChat, setShowChat]         = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput]       = useState('');
  const [chatLoading, setChatLoading]   = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatLoading]);

  const analyzePerformance = (correct, subject) => {
    setStudentProgress(prev => ({
      ...prev,
      [`${subject}Score`]: correct
        ? Math.min(100, prev[`${subject}Score`] + 2)
        : Math.max(0, prev[`${subject}Score`] - 1),
      totalExercises: correct ? prev.totalExercises + 1 : prev.totalExercises
    }));
  };

  const handleAnswerSubmit = () => {
    const lesson = lessons[selectedSubject]?.[selectedLevel];
    if (!lesson) return;
    const exercise = lesson.exercises[currentExercise];
    const isCorrect = userAnswer === exercise.correct;
    setFeedbackCorrect(isCorrect);
    setShowFeedback(true);
    setAttempts(a => a + 1);
    if (isCorrect) { setScore(s => s + 1); analyzePerformance(true, selectedSubject); }
    else { analyzePerformance(false, selectedSubject); }
  };

  const nextExercise = () => {
    const lesson = lessons[selectedSubject]?.[selectedLevel];
    if (currentExercise < lesson.exercises.length - 1) {
      setCurrentExercise(c => c + 1);
      setUserAnswer(''); setShowFeedback(false);
    } else {
      setExerciseMode(false); setCurrentExercise(0);
      alert(`Bravo ! Tu as terminé avec un score de ${score + (feedbackCorrect ? 1 : 0)}/${lesson.exercises.length} 🎉`);
    }
  };

  const startExercises = () => {
    setExerciseMode(true); setScore(0); setAttempts(0);
    setCurrentExercise(0); setUserAnswer(''); setShowFeedback(false);
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const lesson = lessons[selectedSubject]?.[selectedLevel];
    const userMsg = { role: 'user', content: chatInput };
    const updated = [...chatMessages, userMsg];
    setChatMessages(updated); setChatInput(''); setChatLoading(true);
    try {
      const res = await fetch('/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: chatInput, subject: selectedSubject, level: selectedLevel, lesson_title: lesson?.title || '', history: updated })
      });
      const data = await res.json();
      setChatMessages([...updated, { role: 'assistant', content: data.response }]);
    } catch {
      setChatMessages([...updated, { role: 'assistant', content: "Désolé, je rencontre un problème de connexion. Réessaie ! 🔄" }]);
    } finally { setChatLoading(false); }
  };

  /* ── CHAT PANEL ───────────────────────────── */
  const ChatPanel = () => {
    const assistantCount = chatMessages.filter(m => m.role === 'assistant').length;
    return (
      <div>
        {/* ── Panneau chat (monté en permanence, affiché via CSS) ── */}
        <div className={\`chat-panel-wrap\${showChat ? ' open' : ''}\`}>

          {/* Header */}
          <div style={{ background:'#111827', padding:'14px 18px', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:32, height:32, borderRadius:9, background:'rgba(255,255,255,0.12)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:17 }}>🤖</div>
              <div>
                <div style={{ fontFamily:"'DM Serif Display', serif", color:'white', fontSize:15, lineHeight:1.2 }}>Tuteur IA</div>
                <div style={{ color:'rgba(255,255,255,0.5)', fontSize:11, marginTop:1 }}>Toujours là pour toi !</div>
              </div>
            </div>
            <button
              onClick={() => setShowChat(false)}
              style={{ background:'rgba(255,255,255,0.1)', border:'none', color:'rgba(255,255,255,0.7)', borderRadius:7, width:28, height:28, cursor:'pointer', fontSize:13, fontWeight:700 }}
            >✕</button>
          </div>

          {/* Messages */}
          <div
            className="chat-scroll"
            style={{ flex:1, overflowY:'auto', padding:'14px', display:'flex', flexDirection:'column', gap:12, background:'#fafaf8' }}
          >
            {chatMessages.length === 0 && (
              <div style={{ textAlign:'center', marginTop:28, padding:'0 10px' }}>
                <div style={{ fontSize:36, marginBottom:10 }}>👋</div>
                <p style={{ color:'#9ca3af', fontSize:13, lineHeight:1.6, fontWeight:500 }}>
                  Bonjour ! Tu as une question sur la leçon ? Je suis là pour t'aider !
                </p>
              </div>
            )}

            {chatMessages.map((msg, i) => (
              <div key={i} style={{ display:'flex', justifyContent: msg.role==='user' ? 'flex-end' : 'flex-start', gap:8, alignItems:'flex-end' }}>
                {msg.role === 'assistant' && (
                  <div style={{ width:26, height:26, borderRadius:'50%', background:'#111827', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, flexShrink:0 }}>🤖</div>
                )}
                <div style={{
                  maxWidth: 215,
                  padding: '10px 13px',
                  borderRadius: msg.role==='user' ? '16px 16px 3px 16px' : '16px 16px 16px 3px',
                  background: msg.role==='user' ? '#111827' : 'white',
                  color: msg.role==='user' ? 'white' : '#333',
                  fontSize: 13, lineHeight: 1.55, fontWeight: 500,
                  border: msg.role==='user' ? 'none' : '1px solid #ebebea',
                  boxShadow: msg.role==='user' ? 'none' : '0 1px 4px rgba(0,0,0,0.06)',
                  wordBreak: 'break-word',
                }}>
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Indicateur de frappe */}
            {chatLoading && (
              <div style={{ display:'flex', gap:8, alignItems:'flex-end' }}>
                <div style={{ width:26, height:26, borderRadius:'50%', background:'#111827', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, flexShrink:0 }}>🤖</div>
                <div style={{ background:'white', border:'1px solid #ebebea', borderRadius:'16px 16px 16px 3px', padding:'12px 14px', boxShadow:'0 1px 4px rgba(0,0,0,0.06)', display:'flex', gap:4, alignItems:'center' }}>
                  {[0,1,2].map(i => (
                    <span key={i} className="dot-bounce" style={{ width:7, height:7, borderRadius:'50%', background:'#bbb', display:'block' }} />
                  ))}
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div style={{ padding:'12px 14px', borderTop:'1px solid #ebebea', background:'white', display:'flex', gap:8, flexShrink:0 }}>
            <input
              style={{
                flex:1, background:'#f5f5f3', border:'1px solid #ebebea',
                borderRadius:11, padding:'9px 13px', fontSize:13,
                fontFamily:"'DM Sans', sans-serif", fontWeight:500,
                outline:'none', color:'#111',
              }}
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key==='Enter' && !chatLoading && sendChatMessage()}
              placeholder="Pose ta question…"
              disabled={chatLoading}
            />
            <button
              onClick={sendChatMessage}
              disabled={chatLoading || !chatInput.trim()}
              style={{
                background: chatLoading || !chatInput.trim() ? '#e5e5e3' : '#111827',
                border:'none', borderRadius:11, width:38, height:38,
                cursor: chatLoading || !chatInput.trim() ? 'not-allowed' : 'pointer',
                color:'white', fontSize:13,
                display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
              }}
            >➤</button>
          </div>
        </div>

        {/* ── Bouton flottant ── */}
        <button
          className="chat-fab"
          onClick={() => setShowChat(v => !v)}
          style={{ position:'relative' }}
        >
          🤖
          {!showChat && assistantCount > 0 && (
            <div className="chat-badge">{assistantCount}</div>
          )}
        </button>
      </div>
    );
  };


  /* ── STAT ITEM ───────────────────────────── */
  const StatItem = ({ emoji, label, value, pct, delay }) => (
    <div className={`fade-up ${delay}`} style={{ display:'flex', flexDirection:'column', gap:8 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:15 }}>{emoji}</span>
          <span style={{ fontSize:13, fontWeight:500, color:'#6b7280' }}>{label}</span>
        </div>
        <span style={{ fontSize:13, fontWeight:700, color:'#111827' }}>{value}</span>
      </div>
      {pct !== undefined && (
        <div className="progress-bar">
          <div className="progress-fill" style={{ width:`${pct}%` }} />
        </div>
      )}
    </div>
  );

  /* ════════════════════════════════════════════
     VUE ACCUEIL — Moderne & Épuré
  ════════════════════════════════════════════ */
  if (currentView === 'home') return (
    <div style={{ minHeight:'100vh', background:'#fafafa', fontFamily:"'DM Sans', sans-serif" }}>
      <GlobalStyles />

      {/* TOPBAR */}
      <header className="fade-up" style={{
        background:'#fff', borderBottom:'1px solid #e5e7eb',
        padding:'0 40px', height:64,
        display:'flex', alignItems:'center', justifyContent:'space-between',
        position:'sticky', top:0, zIndex:100,
        boxShadow:'0 1px 0 #e5e7eb'
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:30, height:30, background:'#111827', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:15 }}>🎓</div>
          <span className="font-serif" style={{ fontSize:19, color:'#111827', letterSpacing:'-0.3px' }}>Tuteur Intelligent</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:6, background:'#f9fafb', border:'1px solid #e5e7eb', borderRadius:99, padding:'5px 12px' }}>
          <Flame size={13} color="#f59e0b" />
          <span style={{ fontSize:12, fontWeight:600, color:'#374151' }}>{studentProgress.streak} jours</span>
        </div>
      </header>

      <main style={{ maxWidth:1040, margin:'0 auto', padding:'52px 24px' }}>

        {/* HERO */}
        <div className="fade-up" style={{ marginBottom:60 }}>
          <span className="pill" style={{ marginBottom:18, display:'inline-flex' }}>✦ Assistant pédagogique IA</span>
          <h1 className="font-serif" style={{ fontSize:50, lineHeight:1.1, color:'#0f1117', letterSpacing:'-1.5px', maxWidth:580, margin:'0 0 18px' }}>
            Apprends mieux,<br />apprends plus vite.
          </h1>
          <p style={{ fontSize:16, color:'#6b7280', fontWeight:400, maxWidth:440, lineHeight:1.7, margin:0 }}>
            Des leçons adaptées à ton niveau, des exercices intelligents et un tuteur IA disponible à tout moment.
          </p>
        </div>

        {/* GRILLE — Matières + Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 290px', gap:20, alignItems:'start' }}>

          {/* Matières */}
          <div>
            <h2 style={{ fontSize:11, fontWeight:700, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.12em', margin:'0 0 16px' }}>Choisir une matière</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              {subjects.map((subj, idx) => (
                <button
                  key={subj.id}
                  className={`card-hover fade-up delay-${idx+1}`}
                  onClick={() => { setSelectedSubject(subj.id); setCurrentView('selectLevel'); }}
                  style={{
                    background:'#fff', border:'1px solid #e5e7eb',
                    borderRadius:14, padding:'22px 18px',
                    cursor:'pointer', textAlign:'left',
                    display:'flex', flexDirection:'column', gap:12,
                    boxShadow:'0 1px 3px rgba(0,0,0,0.04)',
                    transition:'all 0.18s ease'
                  }}
                >
                  <div style={{ fontSize:30 }}>{subj.icon}</div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:700, color:'#111827', marginBottom:3 }}>{subj.name}</div>
                    <div style={{ fontSize:11, color:'#9ca3af', fontWeight:500, display:'flex', alignItems:'center', gap:4 }}>
                      Commencer <span style={{ fontSize:10 }}>→</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Panneau progression */}
          <div className="fade-up delay-2" style={{
            background:'#fff', border:'1px solid #e5e7eb',
            borderRadius:14, padding:'22px',
            boxShadow:'0 1px 3px rgba(0,0,0,0.04)'
          }}>
            <h2 style={{ fontSize:11, fontWeight:700, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.12em', margin:'0 0 18px' }}>Progression</h2>

            <div style={{ marginBottom:20 }}>
              <span style={{ fontSize:40, fontWeight:700, color:'#111827', lineHeight:1 }}>{studentProgress.totalExercises}</span>
              <div style={{ fontSize:12, color:'#9ca3af', marginTop:4 }}>exercices complétés</div>
            </div>

            <div className="divider" style={{ marginBottom:18 }} />

            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              <StatItem emoji="🔢" label="Maths"    value={`${studentProgress.mathsScore} %`}    pct={studentProgress.mathsScore}    delay="delay-2" />
              <StatItem emoji="📚" label="Français"  value={`${studentProgress.francaisScore} %`}  pct={studentProgress.francaisScore}  delay="delay-3" />
              <StatItem emoji="🔬" label="Sciences"  value={`${studentProgress.sciencesScore} %`}  pct={studentProgress.sciencesScore}  delay="delay-4" />
            </div>

            <div className="divider" style={{ margin:'18px 0' }} />

            <div style={{ display:'flex', alignItems:'center', gap:8, background:'#fffbeb', border:'1px solid #fde68a', borderRadius:10, padding:'10px 12px' }}>
              <Flame size={13} color="#f59e0b" />
              <span style={{ fontSize:12, fontWeight:600, color:'#92400e' }}>{studentProgress.streak} jours consécutifs 🔥</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

     VUE SÉLECTION NIVEAU
  ════════════════════════════════════════════ */
  if (currentView === 'selectLevel') {
    const subjectData = subjects.find(s => s.id === selectedSubject);
    return (
      <div style={{ minHeight:'100vh', background:'#f0f4ff', padding:24, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <GlobalStyles />
        <div style={{ width:'100%', maxWidth:580 }}>
          <button onClick={() => setCurrentView('home')} style={{ background:'white', border:'2px solid #e0e7ff', borderRadius:12, padding:'8px 16px', cursor:'pointer', color:'#6366f1', fontWeight:700, fontSize:14, marginBottom:20, display:'flex', alignItems:'center', gap:6 }}>
            ← Retour
          </button>

          <div className="fade-up" style={{ background:'white', borderRadius:28, padding:36, boxShadow:'0 20px 50px rgba(0,0,0,0.08)', border:'2px solid #f1f5f9' }}>

            {/* Header matière */}
            <div style={{ background: subjectData?.gradient, borderRadius:20, padding:'20px 24px', marginBottom:28, display:'flex', alignItems:'center', gap:14 }}>
              <div style={{ fontSize:40 }}>{subjectData?.icon}</div>
              <div>
                <h2 className="font-display" style={{ color:'white', margin:0, fontSize:24 }}>{subjectData?.name}</h2>
                <p style={{ color:'rgba(255,255,255,0.8)', margin:'4px 0 0', fontWeight:600, fontSize:13 }}>Choisis ton niveau pour commencer</p>
              </div>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {levels.map((level, idx) => (
                <button
                  key={level.id}
                  className={`card-hover fade-up delay-${idx + 1}`}
                  onClick={() => { setSelectedLevel(level.id); setChatMessages([]); setCurrentView('lesson'); }}
                  style={{
                    background: '#f8f9ff', border:'2px solid #e0e7ff',
                    borderRadius:18, padding:'16px 22px', cursor:'pointer',
                    display:'flex', alignItems:'center', justifyContent:'space-between',
                    transition:'all 0.2s'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background='linear-gradient(135deg,#6366f1,#8b5cf6)'; e.currentTarget.style.borderColor='transparent'; e.currentTarget.querySelector('.lv-name').style.color='white'; e.currentTarget.querySelector('.lv-grade').style.color='rgba(255,255,255,0.75)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='#f8f9ff'; e.currentTarget.style.borderColor='#e0e7ff'; e.currentTarget.querySelector('.lv-name').style.color='#1e293b'; e.currentTarget.querySelector('.lv-grade').style.color='#94a3b8'; }}
                >
                  <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                    <div style={{ fontSize:28 }}>{level.emoji}</div>
                    <div style={{ textAlign:'left' }}>
                      <div className="lv-name" style={{ fontFamily:"'Baloo 2', cursive", fontSize:20, fontWeight:800, color:'#1e293b', transition:'color 0.2s' }}>{level.name}</div>
                      <div className="lv-grade" style={{ fontSize:12, fontWeight:700, color:'#94a3b8', transition:'color 0.2s' }}>{level.grade}</div>
                    </div>
                  </div>
                  <div style={{ fontSize:20 }}>→</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ════════════════════════════════════════════
  /* ════════════════════════════════════════════
     VUE LEÇON — Moderne & Épuré
  ════════════════════════════════════════════ */
  const lesson = lessons[selectedSubject]?.[selectedLevel];
  const subjectData = subjects.find(s => s.id === selectedSubject);
  const levelData   = levels.find(l => l.id === selectedLevel);

  if (currentView === 'lesson' && !exerciseMode) return (
    <div style={{ minHeight:'100vh', background:'#fafafa', fontFamily:"'DM Sans', sans-serif" }}>
      <GlobalStyles />

      {/* TOPBAR */}
      <header style={{
        background:'#fff', borderBottom:'1px solid #e5e7eb',
        padding:'0 40px', height:56,
        display:'flex', alignItems:'center', justifyContent:'space-between',
        position:'sticky', top:0, zIndex:100
      }}>
        <button
          onClick={() => setCurrentView('selectLevel')}
          style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:8, color:'#6b7280', fontSize:13, fontWeight:600, padding:0, fontFamily:"'DM Sans', sans-serif" }}
        >
          ← Changer de niveau
        </button>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:16 }}>{subjectData?.icon}</span>
          <span style={{ fontSize:13, fontWeight:600, color:'#374151' }}>{subjectData?.name}</span>
          <span style={{ color:'#d1d5db' }}>·</span>
          <span style={{ fontSize:13, color:'#9ca3af' }}>{levelData?.name}</span>
        </div>
      </header>

      <main style={{ maxWidth:700, margin:'0 auto', padding:'48px 24px' }}>

        {lesson ? (
          <>
            {/* Titre leçon */}
            <div className="fade-up" style={{ marginBottom:36 }}>
              <span className="pill" style={{ marginBottom:14, display:'inline-flex' }}>
                {levelData?.emoji} {levelData?.name} · {levelData?.grade}
              </span>
              <h1 className="font-serif" style={{ fontSize:36, color:'#0f1117', letterSpacing:'-0.8px', lineHeight:1.2, margin:'0 0 0' }}>
                {lesson.title}
              </h1>
            </div>

            {/* Contenu leçon */}
            <div className="fade-up delay-1" style={{
              background:'#fff', border:'1px solid #e5e7eb',
              borderRadius:16, padding:'32px 36px', marginBottom:20,
              boxShadow:'0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:24, paddingBottom:16, borderBottom:'1px solid #f3f4f6' }}>
                <BookOpen size={15} color="#9ca3af" />
                <span style={{ fontSize:11, fontWeight:700, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.1em' }}>Contenu de la leçon</span>
              </div>

              <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                {lesson.content.split('\n').map((line, i) => {
                  const isHeader = line.startsWith('🔹') || line.startsWith('📊') || line.startsWith('💡') || line.startsWith('💧');
                  const isEmpty  = line.trim() === '';
                  return (
                    <p key={i} style={{
                      color: isHeader ? '#111827' : '#4b5563',
                      fontSize: 15,
                      fontWeight: isHeader ? 600 : 400,
                      lineHeight: 1.75,
                      margin: isEmpty ? '8px 0' : '0',
                    }}>
                      {line || '\u00A0'}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Suggestion IA */}
            <div
              className="fade-up delay-2"
              onClick={() => setShowChat(true)}
              style={{
                background:'#f9fafb', border:'1px solid #e5e7eb',
                borderRadius:12, padding:'14px 18px', marginBottom:20,
                display:'flex', alignItems:'center', justifyContent:'space-between',
                cursor:'pointer', transition:'background 0.15s'
              }}
              onMouseEnter={e => e.currentTarget.style.background='#f3f4f6'}
              onMouseLeave={e => e.currentTarget.style.background='#f9fafb'}
            >
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ width:30, height:30, background:'#111827', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14 }}>🤖</div>
                <span style={{ fontSize:13, fontWeight:600, color:'#374151' }}>Une question sur la leçon ? Parler au Tuteur IA</span>
              </div>
              <span style={{ fontSize:13, color:'#9ca3af' }}>→</span>
            </div>

            {/* Bouton exercices */}
            <button
              className="fade-up delay-3 btn-pulse"
              onClick={startExercises}
              style={{
                width:'100%', background:'#111827',
                border:'none', borderRadius:14, padding:'18px',
                cursor:'pointer', color:'white',
                fontFamily:"'DM Sans', sans-serif", fontSize:15, fontWeight:700,
                display:'flex', alignItems:'center', justifyContent:'center', gap:10,
                letterSpacing:'-0.2px'
              }}
            >
              <Trophy size={18} />
              Commencer les exercices
            </button>
          </>
        ) : (
          <div className="fade-up" style={{
            background:'#fff', border:'1px solid #e5e7eb',
            borderRadius:16, padding:60, textAlign:'center'
          }}>
            <div style={{ fontSize:48, marginBottom:16 }}>📚</div>
            <p style={{ color:'#9ca3af', fontSize:16, fontWeight:500 }}>Cette leçon sera bientôt disponible.</p>
          </div>
        )}
      </main>
      <ChatPanel />
    </div>
  );

     VUE EXERCICES
  ════════════════════════════════════════════ */
  if (exerciseMode && lesson) {
    const exercise = lesson.exercises[currentExercise];
    const progress = ((currentExercise) / lesson.exercises.length) * 100;

    return (
      <div style={{ minHeight:'100vh', background:'#f0f4ff', padding:24, display:'flex', alignItems:'flex-start', justifyContent:'center' }}>
        <GlobalStyles />
        <div style={{ width:'100%', maxWidth:680, paddingTop:12 }}>

          {/* Barre de progression */}
          <div className="fade-up" style={{ background:'white', borderRadius:20, padding:'16px 24px', marginBottom:20, boxShadow:'0 4px 16px rgba(0,0,0,0.06)', display:'flex', alignItems:'center', gap:16 }}>
            <span style={{ fontWeight:800, color:'#6366f1', fontSize:14, whiteSpace:'nowrap' }}>
              {currentExercise + 1} / {lesson.exercises.length}
            </span>
            <div style={{ flex:1 }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width:`${progress}%` }} />
              </div>
            </div>
            <div style={{ background:'linear-gradient(135deg,#10b981,#059669)', borderRadius:12, padding:'6px 14px', display:'flex', alignItems:'center', gap:6 }}>
              <Star size={14} color="white" />
              <span style={{ color:'white', fontWeight:800, fontSize:14 }}>{score}</span>
            </div>
          </div>

          {/* Question */}
          <div className="fade-up delay-1" style={{ background:'white', borderRadius:24, padding:'32px 36px', marginBottom:20, boxShadow:'0 8px 24px rgba(0,0,0,0.06)', border:'2px solid #f1f5f9' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
              <div style={{ background:'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius:12, padding:'6px 14px' }}>
                <span style={{ color:'white', fontWeight:800, fontSize:13 }}>❓ Question</span>
              </div>
            </div>
            <p style={{ color:'#1e293b', fontSize:18, fontWeight:700, lineHeight:1.5, margin:'0 0 28px' }}>
              {exercise.question}
            </p>

            {/* Options */}
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {exercise.options.map((option, idx) => {
                const letters = ['A','B','C','D'];
                const isSelected = userAnswer === option;
                return (
                  <button
                    key={idx}
                    onClick={() => !showFeedback && setUserAnswer(option)}
                    disabled={showFeedback}
                    style={{
                      background: isSelected ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : '#f8f9ff',
                      border: isSelected ? '2px solid transparent' : '2px solid #e0e7ff',
                      borderRadius: 16, padding:'14px 20px', cursor: showFeedback ? 'not-allowed' : 'pointer',
                      display:'flex', alignItems:'center', gap:14, transition:'all 0.15s',
                      boxShadow: isSelected ? '0 8px 20px rgba(99,102,241,0.35)' : 'none',
                      transform: isSelected ? 'scale(1.01)' : 'scale(1)',
                    }}
                  >
                    <div style={{
                      width:32, height:32, borderRadius:10, flexShrink:0,
                      background: isSelected ? 'rgba(255,255,255,0.25)' : 'white',
                      border: isSelected ? '2px solid rgba(255,255,255,0.4)' : '2px solid #e0e7ff',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontFamily:"'Baloo 2', cursive", fontWeight:800, fontSize:14,
                      color: isSelected ? 'white' : '#6366f1'
                    }}>{letters[idx]}</div>
                    <span style={{ color: isSelected ? 'white' : '#334155', fontWeight:700, fontSize:15 }}>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bouton valider */}
          {!showFeedback ? (
            <button
              className="fade-up delay-2"
              onClick={handleAnswerSubmit}
              disabled={!userAnswer}
              style={{
                width:'100%', border:'none', borderRadius:20, padding:'18px',
                background: userAnswer ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : '#e2e8f0',
                color: userAnswer ? 'white' : '#94a3b8',
                fontFamily:"'Baloo 2', cursive", fontSize:18, fontWeight:800,
                cursor: userAnswer ? 'pointer' : 'not-allowed',
                boxShadow: userAnswer ? '0 12px 28px rgba(99,102,241,0.4)' : 'none',
                transition:'all 0.2s'
              }}
            >
              {userAnswer ? '✅ Valider ma réponse' : 'Choisis une réponse...'}
            </button>
          ) : (
            <div className={`bounce-in`} style={{
              borderRadius:24, padding:'28px 32px',
              background: feedbackCorrect ? 'linear-gradient(135deg,#d1fae5,#a7f3d0)' : 'linear-gradient(135deg,#fee2e2,#fecaca)',
              border: `3px solid ${feedbackCorrect ? '#10b981' : '#f43f5e'}`,
              boxShadow: feedbackCorrect ? '0 12px 30px rgba(16,185,129,0.2)' : '0 12px 30px rgba(244,63,94,0.2)'
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
                <div style={{ fontSize:36 }}>{feedbackCorrect ? '🎉' : '💪'}</div>
                <span className="font-display" style={{ fontSize:24, fontWeight:800, color: feedbackCorrect ? '#059669' : '#dc2626' }}>
                  {feedbackCorrect ? 'Bravo ! Excellent !' : 'Pas tout à fait...'}
                </span>
              </div>
              <p style={{ color: feedbackCorrect ? '#065f46' : '#991b1b', fontSize:14, fontWeight:600, lineHeight:1.6, marginBottom:16 }}>
                {exercise.explanation}
              </p>

              {!feedbackCorrect && (
                <div onClick={() => setShowChat(true)} style={{ background:'rgba(255,255,255,0.6)', border:'2px solid rgba(99,102,241,0.3)', borderRadius:14, padding:'10px 16px', marginBottom:16, display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}>
                  <span style={{ fontSize:18 }}>🤖</span>
                  <span style={{ color:'#5b21b6', fontWeight:700, fontSize:13 }}>Tu veux une explication du tuteur IA ? Clique ici !</span>
                </div>
              )}

              <button
                onClick={nextExercise}
                style={{
                  width:'100%', border:'none', borderRadius:16, padding:'16px',
                  background: feedbackCorrect ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                  color:'white', fontFamily:"'Baloo 2', cursive", fontSize:18, fontWeight:800, cursor:'pointer',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                }}
              >
                {currentExercise < lesson.exercises.length - 1 ? 'Exercice suivant →' : '🏆 Terminer !'}
              </button>
            </div>
          )}
        </div>
        <ChatPanel />
      </div>
    );
  }

  return null;
};

export default TuteurIntelligent;
