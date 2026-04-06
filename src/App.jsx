import { useState, useRef, useCallback, useEffect } from "react";

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 22, color = "currentColor", strokeWidth = 1.8 }) => {
  const p = { fill:"none", stroke:color, strokeWidth, strokeLinecap:"round", strokeLinejoin:"round" };
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1H5a1 1 0 01-1-1V10.5z"/><path d="M9 22V12h6v10"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
    gear: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
    fire: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M12 2c0 5-5 7-5 12a5 5 0 0010 0c0-5-5-7-5-12z"/><path d="M12 14c0 2-1.5 3-1.5 4.5a1.5 1.5 0 003 0C13.5 17 12 16 12 14z"/></svg>,
    trophy: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M8 21h8M12 17v4M7 4H4v3a5 5 0 005 5h0a5 5 0 005-5V4h-3"/><path d="M17 4h3v3a5 5 0 01-3 4.6"/><path d="M7 4h10v5a5 5 0 01-5 5 5 5 0 01-5-5V4z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M5 13l4 4L19 7"/></svg>,
    clock: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z"/></svg>,
    target: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill={color}/></svg>,
    spin: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M21 12a9 9 0 11-9-9"/><path d="M21 3v9h-9"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" {...{...p,strokeWidth:2.5}}><path d="M12 5v14M5 12h14"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" {...{...p,strokeWidth:2}}><path d="M18 6L6 18M6 6l12 12"/></svg>,
    stop: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><rect x="5" y="5" width="14" height="14" rx="2"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M9 18l6-6-6-6"/></svg>,
    arrowLeft: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
    party: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M5.5 20.5L3 21l.5-2.5L16 6l2 2L5.5 20.5z"/><path d="M16 6l2-2 2 2-2 2-2-2z"/><circle cx="8" cy="4" r="1" fill={color}/><circle cx="20" cy="12" r="1" fill={color}/><circle cx="4" cy="14" r="1" fill={color}/></svg>,
    moon: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/></svg>,
    sun: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
    sort: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M3 6h18M7 12h10M11 18h2"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    grip: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><circle cx="9" cy="7" r="1" fill={color} stroke="none"/><circle cx="15" cy="7" r="1" fill={color} stroke="none"/><circle cx="9" cy="12" r="1" fill={color} stroke="none"/><circle cx="15" cy="12" r="1" fill={color} stroke="none"/><circle cx="9" cy="17" r="1" fill={color} stroke="none"/><circle cx="15" cy="17" r="1" fill={color} stroke="none"/></svg>,
    dice: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.2" fill={color} stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill={color} stroke="none"/><circle cx="12" cy="12" r="1.2" fill={color} stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill={color} stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill={color} stroke="none"/></svg>,
    work: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>,
    health: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
    book: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
    creative: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>,
    social: <svg width={size} height={size} viewBox="0 0 24 24" {...p}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
  };
  return icons[name] || null;
};

const CatIcon = ({ id, size=16, color }) => {
  const map = { work:"work", health:"health", learning:"book", life:"home", creative:"creative", social:"social" };
  return <Icon name={map[id]||"work"} size={size} color={color||"#888"} strokeWidth={1.7}/>;
};

const PersonaFace = ({ id, size=40 }) => {
  const cfg = { overthinker:{bg:"#E8F4FD",s:"#5B9BD5"}, perfectionist:{bg:"#FDF6E8",s:"#D4A843"}, avoider:{bg:"#FDE8E8",s:"#D46060"}, dreamer:{bg:"#EEE8FD",s:"#9B7DD4"} };
  const {bg,s} = cfg[id]||cfg.overthinker;
  const faces = {
    overthinker: <><circle cx="12" cy="12" r="8" fill={bg} stroke={s} strokeWidth="1.5"/><circle cx="9.5" cy="11" r="1" fill={s}/><circle cx="14.5" cy="11" r="1" fill={s}/><path d="M9 14.5s1 1 3 1 3-1 3-1" stroke={s} strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M10 8c1-1.5 4-1.5 5 0" stroke={s} strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    perfectionist: <><circle cx="12" cy="12" r="8" fill={bg} stroke={s} strokeWidth="1.5"/><circle cx="9.5" cy="11" r="1" fill={s}/><circle cx="14.5" cy="11" r="1" fill={s}/><path d="M9.5 14.5s1 1.5 2.5 1.5 2.5-1.5 2.5-1.5" stroke={s} strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M11 8h2M12 7v2" stroke={s} strokeWidth="1.5" strokeLinecap="round"/></>,
    avoider: <><circle cx="12" cy="12" r="8" fill={bg} stroke={s} strokeWidth="1.5"/><path d="M8.5 10.5l2 2-2 2M15.5 10.5l-2 2 2 2" stroke={s} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d="M9.5 15.5s1.5-1 2.5-1 2.5 1 2.5 1" stroke={s} strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    dreamer: <><circle cx="12" cy="12" r="8" fill={bg} stroke={s} strokeWidth="1.5"/><path d="M9 11q.5-1 1.5 0t1.5 0" stroke={s} strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M13.5 11q.5-1 1 0" stroke={s} strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M9.5 14.5s1 1.5 2.5 1.5 2.5-1.5 2.5-1.5" stroke={s} strokeWidth="1.5" strokeLinecap="round" fill="none"/><circle cx="17" cy="7" r="1" fill={s}/><circle cx="19" cy="10" r=".7" fill={s} opacity=".6"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24">{faces[id]}</svg>;
};

const PERSONAS = [
  { id:"overthinker", label:"The Overthinker", desc:"You plan instead of doing." },
  { id:"perfectionist", label:"The Perfectionist", desc:"You wait for perfect conditions." },
  { id:"avoider", label:"The Avoider", desc:"You find anything else to do." },
  { id:"dreamer", label:"The Dreamer", desc:"You think about it more than do it." },
];
const BLOCKERS = [
  { id:"fear", label:"Fear of failing", icon:"star", desc:"Worried it won't be good enough" },
  { id:"perfectionism", label:"It has to be perfect", icon:"target", desc:"Can't start until conditions are right" },
  { id:"overwhelm", label:"Too overwhelmed", icon:"sort", desc:"Don't know where to begin" },
  { id:"boredom", label:"It's just boring", icon:"zap", desc:"Hard to care enough to start" },
];
const WORK_STYLES = [
  { id:"sprints", label:"Quick sprints", icon:"zap", desc:"Short bursts, then break" },
  { id:"steady", label:"Slow & steady", icon:"clock", desc:"No pressure, just keep going" },
  { id:"deadline", label:"Deadline pressure", icon:"fire", desc:"I work best when it's urgent" },
  { id:"mood", label:"Mood-based", icon:"moon", desc:"Only when I feel like it" },
];
const LIST_STYLES = [
  { id:"one_big", label:"One big thing", icon:"target", desc:"Laser focus on what matters most" },
  { id:"chaos", label:"Scattered chaos", icon:"spin", desc:"Many tasks, no clear order" },
  { id:"organized_untouched", label:"Organized but untouched", icon:"sort", desc:"Lists everywhere, nothing done" },
  { id:"changing", label:"Constantly changing", icon:"edit", desc:"Priorities shift all the time" },
];
const PEAK_TIMES = [
  { id:"morning", label:"Morning bird", sub:"Before noon", icon:"sun" },
  { id:"afternoon", label:"Afternoon grind", sub:"12pm – 5pm", icon:"zap" },
  { id:"evening", label:"Evening focus", sub:"After 5pm", icon:"moon" },
  { id:"night", label:"Night owl", sub:"Late nights", icon:"star" },
];
const CATS = [
  { id:"work", label:"Work", keywords:["email","meeting","report","project","call","review","presentation","client","deadline"] },
  { id:"health", label:"Health", keywords:["workout","gym","run","exercise","yoga","walk","meditate","doctor","diet"] },
  { id:"learning", label:"Learning", keywords:["read","study","course","learn","practice","research","book","tutorial"] },
  { id:"life", label:"Life", keywords:["clean","cook","laundry","groceries","bills","appointment","errands","chores"] },
  { id:"creative", label:"Creative", keywords:["write","draw","design","build","create","art","music","code","develop"] },
  { id:"social", label:"Social", keywords:["friend","family","party","dinner","catch up","text","visit","date"] },
];
const BUDDY = {
  overthinker: {
    idle:["Still planning? Cute.","The plan IS the procrastination.","Analysis paralysis is fear in a blazer.","Big brain. Small output. Let's fix that.","You've thought enough. Just go."],
    start:["Oh wow, actually doing it!","LET'S GOOO","Put the spreadsheet DOWN and GO","No more research. Action time. NOW."],
    done:["Thinking less = doing more. See?","You just proved yourself wrong.","Fewer thoughts. More wins.","The plan worked because you skipped it."],
    streak:["{name}, {n} days?? Unstoppable.","Day {n}! The overthinker is COOKED","Who's overthinking now? Not {name}! {n} days!"],
  },
  perfectionist: {
    idle:["Good enough > perfect forever.","Done is better than done perfectly.","The perfect moment is a myth.","Even Michelangelo shipped eventually."],
    start:["Conditions are never perfect. You are. Go!","THIS IS YOUR MOMENT","Ship it! Fix it later. GO.","B+ effort beats A+ intention every time."],
    done:["Imperfect and DONE. Best combo.","Was it perfect? No. Done? YES.","No perfectionist could stop you today.","Done. Shipped. Legendary."],
    streak:["{n} days of imperfect action. Chef's kiss.","Day {n}! A perfectionist who ships — rare","{name}, {n} days straight. Future you is emotional."],
  },
  avoider: {
    idle:["That other thing can wait.","The fridge is fine. The task is not.","Avoidance is just fear doing cardio.","Stop cleaning. Start doing."],
    start:["You picked the real thing!","THE AVOIDER IS AVOIDING AVOIDANCE!!","FACING IT. DOING IT. LEGEND.","The thing you avoid most needs you most."],
    done:["You faced it!! I'm emotional","No more avoiding — {name}'s a doer now.","Avoidance: 0. {name}: 1.","THAT'S WHAT I'M TALKING ABOUT"],
    streak:["{n} days of facing things HEAD ON","Day {n}! {name} avoided avoiding for {n} days!!","{n} streak. You are not who you were."],
  },
  dreamer: {
    idle:["Dreams don't work unless you do.","The dream version of you already started.","Vision boards are cute. Results are better.","You can dream AND do. Pick up both."],
    start:["DREAM TO REALITY, LET'S GO","Future {name} is so proud right now!","Every big thing started with one small action.","The dream is becoming real RIGHT NOW"],
    done:["You made it real!","From dream to done — legend.","Manifestation? No. Action? YES.","One step closer to the life you dream about."],
    streak:["{n} days turning dreams into reality","Day {n}! The dreamer who DOES. Rare. Powerful.","{n} day streak. Your dreams are getting nervous."],
  },
};

const getRandom = arr => arr[Math.floor(Math.random()*arr.length)];
const todayStr = () => new Date().toISOString().slice(0,10);
const daysBetween = (a,b) => Math.round((new Date(b)-new Date(a))/86400000);
const formatDate = iso => new Date(iso).toLocaleDateString("en-US",{month:"short",day:"numeric"});
const guesscat = text => {
  const l = text.toLowerCase();
  const scores = {
    work:["email","meeting","report","project","client","deadline","presentation","invoice","review","slack","zoom","boss","manager","office","budget","proposal","contract","sprint","deploy","launch","feedback","agenda","conference","standup","hr","onboard"],
    health:["workout","gym","run","exercise","yoga","walk","meditate","meditation","doctor","diet","sleep","water","stretch","physical","therapy","mental","breathe","calories","vitamin","medicine","pills","dentist","weight","jog","swim","cycle","fitness","health","wellbeing","appointment"],
    learning:["read","study","course","learn","practice","research","book","tutorial","lesson","class","certificate","skill","podcast","notes","exam","quiz","language","spanish","french","math","programming","javascript","python"],
    life:["clean","cook","dinner","lunch","breakfast","laundry","groceries","grocery","bills","errands","chores","tidy","dishes","vacuum","trash","organize","declutter","repair","fix","buy","shop","pick up","drop off","dmv","bank","taxes","insurance","house","home","car","rent","mortgage","call a","call mom","call dad","call my","text","friend","family","mom","dad","sister","brother"],
    social:["catch up","hang out","party","date","wedding","birthday","anniversary","meet up","coffee with","lunch with","dinner with","game night","friends","visit","social"],
    creative:["write","draw","design","build","create","art","music","paint","sketch","compose","edit","photo","video","blog","story","poem","song","develop","prototype","record","film","animate"],
  };
  const catScores = Object.entries(scores).map(([cat, keywords]) => ({
    cat,
    score: keywords.reduce((acc, kw) => acc + (l.includes(kw) ? (kw.split(" ").length > 1 ? 3 : kw.length > 6 ? 2 : 1) : 0), 0)
  }));
  const best = catScores.reduce((a, b) => b.score > a.score ? b : a, {cat:"life", score:0});
  if (best.score === 0) {
    const workSignals = ["project","meeting","email","client","report","deadline","work"];
    return workSignals.some(w => l.includes(w)) ? "work" : "life";
  }
  return best.cat;
};
const applyVars = (msg,name,n) => msg.replace(/{name}/g,name||"you").replace(/{n}/g,n||"");

const seedLog = () => {
  const texts=["Finish quarterly report","Reply to client emails","30 min workout","Read 20 pages","Clean desk","Plan the week","Write blog post","Review PR","Meditation","Cook dinner","Study Spanish","Design mockup","Update resume","Meeting prep","Grocery run","Fix that bug","Send invoices","Declutter inbox","Call a friend","Read articles"];
  const base=new Date();
  return Array.from({length:14},(_,i)=>{
    if(Math.random()>0.28){
      const d=new Date(base); d.setDate(d.getDate()-i);
      const text=texts[Math.floor(Math.random()*texts.length)];
      const ad=new Date(base); ad.setDate(ad.getDate()-i-Math.floor(Math.random()*4)-1);
      return{id:Date.now()+i*37,text,completedAt:d.toISOString().slice(0,10),addedAt:ad.toISOString().slice(0,10),category:guesscat(text),priority:Math.floor(Math.random()*3)+1};
    }
    return null;
  }).filter(Boolean);
};

function useDragSort(items, setItems) {
  const dragIdx = useRef(null);
  const dragOverIdx = useRef(null);
  const ghostRef = useRef(null);
  const containerRef = useRef(null);

  const onDragStart = useCallback((e, idx) => {
    dragIdx.current = idx;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      const ghost = document.createElement("div");
      ghost.style.cssText = "position:fixed;top:-9999px;opacity:0;";
      document.body.appendChild(ghost);
      e.dataTransfer.setDragImage(ghost, 0, 0);
      ghostRef.current = ghost;
    }
  }, []);

  const onDragEnter = useCallback((idx) => {
    if (dragIdx.current === null || dragIdx.current === idx) return;
    dragOverIdx.current = idx;
    setItems(prev => {
      const next = [...prev];
      const [moved] = next.splice(dragIdx.current, 1);
      next.splice(idx, 0, moved);
      dragIdx.current = idx;
      return next;
    });
  }, [setItems]);

  const onDragEnd = useCallback(() => {
    dragIdx.current = null;
    dragOverIdx.current = null;
    if (ghostRef.current) { document.body.removeChild(ghostRef.current); ghostRef.current = null; }
  }, []);

  const touchStart = useRef(null);
  const touchDragIdx = useRef(null);

  const onTouchStart = useCallback((e, idx) => {
    touchDragIdx.current = idx;
    touchStart.current = { y: e.touches[0].clientY, idx };
  }, []);

  const onTouchMove = useCallback((e) => {
    if (touchDragIdx.current === null || !containerRef.current) return;
    e.preventDefault();
    const y = e.touches[0].clientY;
    const rows = containerRef.current.querySelectorAll("[data-sortrow]");
    let targetIdx = touchDragIdx.current;
    rows.forEach((row, i) => {
      const rect = row.getBoundingClientRect();
      if (y > rect.top && y < rect.bottom) targetIdx = i;
    });
    if (targetIdx !== touchDragIdx.current) {
      setItems(prev => {
        const next = [...prev];
        const [moved] = next.splice(touchDragIdx.current, 1);
        next.splice(targetIdx, 0, moved);
        return next;
      });
      touchDragIdx.current = targetIdx;
    }
  }, [setItems]);

  const onTouchEnd = useCallback(() => {
    touchDragIdx.current = null;
    touchStart.current = null;
  }, []);

  return { containerRef, onDragStart, onDragEnter, onDragEnd, onTouchStart, onTouchMove, onTouchEnd, draggingIdx: dragIdx };
}

const PRIORITY = {
  3: { label:"High", color:"#E05B2D", bg:"#FEF0E8", darkBg:"#2A1408", dot:"#E05B2D" },
  2: { label:"Med",  color:"#D4A843", bg:"#FFFBE8", darkBg:"#281E08", dot:"#D4A843" },
  1: { label:"Low",  color:"#888",    bg:"#F4EFE8", darkBg:"#252525", dot:"#AAA" },
};

// ── localStorage helpers ───────────────────────────────────────────────────
const ls = {
  get: (key, fallback) => {
    try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
};

export default function JustGo() {
  // ── Persisted state (survives refresh) ──────────────────────────────────
  const [userName,   setUserName]   = useState(() => ls.get("jg_userName", ""));
  const [persona,    setPersona]    = useState(() => ls.get("jg_persona", null));
  const [blocker,    setBlocker]    = useState(() => ls.get("jg_blocker", null));
  const [workStyle,  setWorkStyle]  = useState(() => ls.get("jg_workStyle", null));
  const [listStyle,  setListStyle]  = useState(() => ls.get("jg_listStyle", null));
  const [peakTime,   setPeakTime]   = useState(() => ls.get("jg_peakTime", null));
  const [screen,     setScreen]     = useState(() => ls.get("jg_screen", "onboarding"));
  const [tasks,      setTasks]      = useState(() => ls.get("jg_tasks", []));
  const [log,        setLog]        = useState(() => ls.get("jg_log", []));
  const [streak,     setStreak]     = useState(() => ls.get("jg_streak", {current:0,longest:0,lastDate:null}));
  const [darkMode,   setDarkMode]   = useState(() => ls.get("jg_darkMode", false));
  const [frictionLog,setFrictionLog]= useState(() => ls.get("jg_frictionLog", []));
  const [profilePhoto,setProfilePhoto]=useState(()=> ls.get("jg_profilePhoto", null));
  const [bestTime,   setBestTime]   = useState(() => ls.get("jg_bestTime", null));
  const [customDuration,setCustomDuration]=useState(()=>ls.get("jg_customDuration", 600));

  // Persist to localStorage whenever these change
  useEffect(() => ls.set("jg_userName",    userName),    [userName]);
  useEffect(() => ls.set("jg_persona",     persona),     [persona]);
  useEffect(() => ls.set("jg_blocker",     blocker),     [blocker]);
  useEffect(() => ls.set("jg_workStyle",   workStyle),   [workStyle]);
  useEffect(() => ls.set("jg_listStyle",   listStyle),   [listStyle]);
  useEffect(() => ls.set("jg_peakTime",    peakTime),    [peakTime]);
  useEffect(() => ls.set("jg_screen",      screen),      [screen]);
  useEffect(() => ls.set("jg_tasks",       tasks),       [tasks]);
  useEffect(() => ls.set("jg_log",         log),         [log]);
  useEffect(() => ls.set("jg_streak",      streak),      [streak]);
  useEffect(() => ls.set("jg_darkMode",    darkMode),    [darkMode]);
  useEffect(() => ls.set("jg_frictionLog", frictionLog), [frictionLog]);
  useEffect(() => ls.set("jg_profilePhoto",profilePhoto),[profilePhoto]);
  useEffect(() => ls.set("jg_bestTime",    bestTime),    [bestTime]);
  useEffect(() => ls.set("jg_customDuration",customDuration),[customDuration]);

  // ── Session-only state (resets on refresh — intentional) ─────────────────
  const [step,           setStep]           = useState(0);
  const [tab,            setTab]            = useState("home");
  const [newTask,        setNewTask]        = useState("");
  const [todayTask,      setTodayTask]      = useState(null);
  const [spinning,       setSpinning]       = useState(false);
  const [spinResult,     setSpinResult]     = useState(null);
  const [seconds,        setSeconds]        = useState(120);
  const [buddyMsg,       setBuddyMsg]       = useState("");
  const [buddyVisible,   setBuddyVisible]   = useState(false);
  const [streakBanner,   setStreakBanner]   = useState(false);
  const [editingName,    setEditingName]    = useState(false);
  const [editNameVal,    setEditNameVal]    = useState("");
  const [draggingId,     setDraggingId]     = useState(null);
  const [chartView,      setChartView]      = useState("week");
  const [catView,        setCatView]        = useState("week");
  const [historyExpanded,setHistoryExpanded]= useState(false);
  const [microSteps,     setMicroSteps]     = useState([]);
  const [currentStep,    setCurrentStep]    = useState(0);
  const [generatingSteps,setGeneratingSteps]= useState(false);
  const [challengeSeconds,setChallengeSeconds]=useState(0);
  const [challengeRunning,setChallengeRunning]=useState(false);
  const challengeRef = useRef(null);
  const [deadlineMinutes,setDeadlineMinutes]= useState(10);
  const [deadlineActive, setDeadlineActive] = useState(false);
  const [deadlineLeft,   setDeadlineLeft]   = useState(0);
  const deadlineRef = useRef(null);
  const [difficulty] = useState("medium");
  const [shieldAvailable,setShieldAvailable]= useState(true);
  const [shieldUsed,     setShieldUsed]     = useState(false);
  const [newTaskPriority,setNewTaskPriority]= useState(2);
  const [suggestion,     setSuggestion]     = useState("");
  const [suggestionSent, setSuggestionSent] = useState(false);
  const [commitText,     setCommitText]     = useState("");
  const [committed,      setCommitted]      = useState(false);
  const [showFrictionLog,setShowFrictionLog]= useState(false);
  const [frictionAnswer, setFrictionAnswer] = useState("");
  const [showPhotoPicker,setShowPhotoPicker]= useState(false);
  const [showConfetti,   setShowConfetti]   = useState(false);
  const photoInputRef = useRef(null);
  const [showDurationPicker,setShowDurationPicker]=useState(false);
  const [customInputVal, setCustomInputVal] = useState("");
  const [doneMessage,    setDoneMessage]    = useState("");

  const timerRef = useRef(null);
  const spinRef = useRef(null);

  const drag = useDragSort(tasks, setTasks);

  const T = darkMode ? {
    bg:"#141414",card:"#1E1E1E",border:"#2A2A2A",text:"#F0EBE0",sub:"#888",muted:"#555",
    input:"#252525",inputBorder:"#333",btnPbg:"#F0EBE0",btnPtext:"#141414",
    tabbar:"#1A1A1A",tabborder:"#2A2A2A",lbl:"#555",
    pill:"#252525",pillHover:"#2E2E2E",spinBg:"#1A1A2A",
  } : {
    bg:"#FAF7F2",card:"#FFFFFF",border:"#E8E0D4",text:"#1A1818",sub:"#8A827A",muted:"#C0B8B0",
    input:"#FFFFFF",inputBorder:"#DDD5C8",btnPbg:"#1A1818",btnPtext:"#FAF7F2",
    tabbar:"#FFFFFF",tabborder:"#E8E0D4",lbl:"#AFA8A0",
    pill:"#FAFAF7",pillHover:"#F4EFE8",spinBg:"#F0EBF8",
  };

  const buddy = msg => { setBuddyMsg(msg); setBuddyVisible(true); setTimeout(()=>setBuddyVisible(false),4500); };
  const bMsg = (type,n) => applyVars(getRandom(BUDDY[persona?.id||"avoider"][type]),userName,n);

  const finishOnboarding = () => {
    const seeded = seedLog();
    setLog(seeded);
    const dates=[...new Set(seeded.map(x=>x.completedAt))].sort();
    let cur=1,longest=1;
    for(let i=dates.length-2;i>=0;i--){
      if(daysBetween(dates[i],dates[i+1])===1){cur++;longest=Math.max(longest,cur);}else break;
    }
    const td=todayStr();
    setStreak({current:dates[dates.length-1]===td?cur:0,longest,lastDate:dates[dates.length-1]||null});
    setScreen("main");
    setTimeout(()=>buddy(bMsg("idle")),700);
  };

  const addTask = () => {
    if(!newTask.trim()) return;
    const t = {id:Date.now(),text:newTask.trim(),addedAt:todayStr(),category:guesscat(newTask),priority:newTaskPriority};
    setTasks(prev=>[...prev,t]);
    setNewTask("");
    setNewTaskPriority(2);
  };

  const spinWheel = () => {
    if (tasks.length === 0) return;
    const pool = tasks;
    setSpinning(true);
    let count=0;
    const max=14+Math.floor(Math.random()*8);
    spinRef.current = setInterval(()=>{
      count++;
      setSpinResult(pool[count%pool.length]);
      if(count>=max){
        clearInterval(spinRef.current); setSpinning(false);
        const chosen=pool[count%pool.length]||pool[0];
        setSpinResult(chosen); setTodayTask(chosen);
        buddy(`"${chosen.text}" — let's do this!`);
      }
    },70);
  };

  const startTimer = () => {
    const dur = customDuration;
    setScreen("timer"); setSeconds(dur);
    setShowDurationPicker(false);
    buddy(bMsg("start"));
    timerRef.current=setInterval(()=>{
      setSeconds(s=>{
        if(s<=1){clearInterval(timerRef.current);completeTask();setScreen("done");return 0;}
        return s-1;
      });
    },1000);
  };

  const quickDone = () => {
    completeTask();
    setScreen("done");
  };

  const markDoneEarly = () => {
    clearInterval(timerRef.current);
    completeTask();
    setScreen("done");
  };

  const apiHeaders = {
    "Content-Type": "application/json",
    "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY || "",
    "anthropic-version": "2023-06-01",
    "anthropic-dangerous-direct-browser-access": "true",
  };

  const generateMicroSteps = async (taskText) => {
    if (!taskText) return;
    setGeneratingSteps(true);
    setMicroSteps([]);
    setCurrentStep(0);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers: apiHeaders,
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:200,
          system:`You help people who fear failure start tasks by breaking them into tiny, anxiety-free micro-steps. Return ONLY a JSON array of exactly 3 strings. Each step should be so small it takes under 2 minutes and feels impossible to fail. No preamble, no markdown, just the JSON array.`,
          messages:[{role:"user",content:`Break this task into 3 tiny micro-steps: "${taskText}"`}]
        })
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || '["Open it up","Read the first line","Write one sentence"]';
      const clean = text.replace(/```json|```/g,"").trim();
      const steps = JSON.parse(clean);
      setMicroSteps(Array.isArray(steps)?steps.slice(0,3):["Open it up","Read the first line","Write one sentence"]);
    } catch {
      setMicroSteps(["Open the task","Do the first thing","Keep going for 1 min"]);
    }
    setGeneratingSteps(false);
  };

  const startChallenge = () => {
    setChallengeSeconds(0);
    setChallengeRunning(true);
    challengeRef.current = setInterval(()=>setChallengeSeconds(s=>s+1), 1000);
    buddy(bMsg("start"));
  };
  const stopChallenge = () => {
    clearInterval(challengeRef.current);
    setChallengeRunning(false);
    if (!bestTime || challengeSeconds > bestTime) {
      setBestTime(challengeSeconds);
      buddy(`New personal best: ${Math.floor(challengeSeconds/60)}m ${challengeSeconds%60}s! 🏆`);
    } else {
      buddy(`${Math.floor(challengeSeconds/60)}m ${challengeSeconds%60}s. Best is ${Math.floor(bestTime/60)}m ${bestTime%60}s — you'll beat it!`);
    }
    completeTask();
    setScreen("done");
  };

  const startDeadline = () => {
    const secs = deadlineMinutes * 60;
    setDeadlineLeft(secs);
    setDeadlineActive(true);
    buddy(bMsg("start"));
    deadlineRef.current = setInterval(()=>{
      setDeadlineLeft(s=>{
        if(s<=1){ clearInterval(deadlineRef.current); setDeadlineActive(false); completeTask(); setScreen("done"); return 0; }
        return s-1;
      });
    },1000);
  };

  const completeTask = () => {
    const td=todayStr();
    const entry={id:Date.now(),text:todayTask?.text||"Task",completedAt:td,addedAt:todayTask?.addedAt||td,category:todayTask?.category||"work",priority:todayTask?.priority||2,commitment:committed&&commitText.trim()?commitText.trim():null};
    setLog(prev=>[...prev,entry]);
    if(todayTask) setTasks(t=>t.filter(x=>x.id!==todayTask.id));
    setCommitted(false);
    setCommitText("");
    setDoneMessage(getRandom(BUDDY[persona?.id||"avoider"].done).replace(/{name}/g,userName));
    setShowConfetti(true);
    setTimeout(()=>setShowConfetti(false), 3000);
    setStreak(prev=>{
      const last=prev.lastDate;
      let cur=last===td?prev.current:(last&&daysBetween(last,td)===1?prev.current+1:1);
      const longest=Math.max(prev.longest,cur);
      if(cur>1){setTimeout(()=>{setStreakBanner(true);setTimeout(()=>setStreakBanner(false),3000);},800);}
      setTimeout(()=>buddy(bMsg("streak",cur)),1400);
      return{current:cur,longest,lastDate:td};
    });
  };

  const reset = () => {
    clearInterval(timerRef.current);
    setScreen("main");setTab("home");
    setTodayTask(null);setSpinResult(null);setSeconds(120);
    setMicroSteps([]);setCurrentStep(0);
    buddy(bMsg("idle"));
  };

  const fmt = s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;

  const total=log.length;
  const catCounts=CATS.map(c=>({...c,count:log.filter(x=>x.category===c.id).length})).filter(c=>c.count>0).sort((a,b)=>b.count-a.count);
  const avgWait=log.reduce((a,x)=>a+Math.max(0,daysBetween(x.addedAt,x.completedAt)),0)/(log.length||1);
  const last7=Array.from({length:7},(_,i)=>{
    const d=new Date(); d.setDate(d.getDate()-(6-i));
    const s=d.toISOString().slice(0,10);
    return{day:d.toLocaleDateString("en-US",{weekday:"short"}),count:log.filter(x=>x.completedAt===s).length,date:s};
  });
  const maxBar=Math.max(...last7.map(x=>x.count),1);
  const recent=[...log].reverse().slice(0,10);

  const p3done = log.filter(x=>x.priority===3).length;
  const p1done = log.filter(x=>x.priority===1).length;
  const p3wait = log.filter(x=>x.priority===3).reduce((a,x)=>a+Math.max(0,daysBetween(x.addedAt,x.completedAt)),0)/(log.filter(x=>x.priority===3).length||1);
  const p1wait = log.filter(x=>x.priority===1).reduce((a,x)=>a+Math.max(0,daysBetween(x.addedAt,x.completedAt)),0)/(log.filter(x=>x.priority===1).length||1);
  const tacklesHighFirst = p3wait <= p1wait;
  const dayTotals = Array.from({length:7},(_,i)=>{
    const dayName = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][i];
    const count = log.filter(x=>new Date(x.completedAt).getDay()===i).length;
    return {day:dayName,count};
  });
  const bestDay = dayTotals.reduce((a,b)=>b.count>a.count?b:a,{day:"—",count:0});
  const keptCommitments = log.filter(x=>x.commitment).length;
  const priorityDist = [3,2,1].map(p=>({p,count:log.filter(x=>x.priority===p).length}));
  const card = (extra={}) => ({background:T.card,borderRadius:22,padding:20,border:`1.5px solid ${T.border}`,...extra});
  const lbl = {fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase",marginBottom:12};
  const btnP = (extra={}) => ({background:T.btnPbg,color:T.btnPtext,border:"none",borderRadius:100,padding:"12px 26px",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:8,transition:"transform .15s",...extra});
  const btnS = (extra={}) => ({background:"transparent",color:T.text,border:`1.5px solid ${T.border}`,borderRadius:100,padding:"10px 22px",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:13,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:7,transition:"border-color .15s",...extra});

  const surveyProgress = step/6;
  const sortedTasks = [...tasks].sort((a,b)=>(b.priority||2)-(a.priority||2));

  const addTaskJSX = (placeholder="Add a task…") => (
    <div style={{marginBottom:12}}>
      <div style={{display:"flex",gap:8,marginBottom:8}}>
        <input placeholder={placeholder} value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()}/>
        <button style={{...btnP({}),padding:"10px 14px",flexShrink:0}} onClick={addTask}><Icon name="plus" size={18} color={T.btnPtext}/></button>
      </div>
      <div style={{display:"flex",gap:6,alignItems:"center"}}>
        <span style={{fontSize:10,color:T.muted,fontWeight:600,marginRight:2}}>PRIORITY:</span>
        {[3,2,1].map(p=>{
          const pr = PRIORITY[p];
          const active = newTaskPriority===p;
          return(
            <button key={p} className="p-btn" onClick={()=>setNewTaskPriority(p)}
              style={{background:active?(darkMode?pr.darkBg:pr.bg):"transparent",color:active?pr.color:T.muted,border:`1.5px solid ${active?pr.color:T.border}`}}>
              {p===3?"● High":p===2?"● Med":"● Low"}
            </button>
          );
        })}
      </div>
    </div>
  );

  const taskPillJSX = (t, idx, onSelect) => {
    const age = daysBetween(t.addedAt, todayStr());
    const isSelected = todayTask?.id===t.id;
    const pr = PRIORITY[t.priority||2];
    return(
      <div
        key={t.id}
        data-sortrow={idx}
        draggable
        className={`tpill${draggingId===t.id?" dragging":""}`}
        style={{borderColor:isSelected?"#FF6B35":undefined,boxShadow:isSelected?`0 0 0 2px #FF6B3522`:undefined,background:isSelected?(darkMode?"#2A1A10":"#FFF5F0"):T.pill,cursor:"pointer",borderLeft:`3px solid ${pr.color}`}}
        onClick={()=>onSelect ? onSelect(t) : setTodayTask(isSelected?null:t)}
        onDragStart={e=>{drag.onDragStart(e,idx);setDraggingId(t.id);}}
        onDragEnter={()=>drag.onDragEnter(idx)}
        onDragEnd={()=>{drag.onDragEnd();setDraggingId(null);}}
        onDragOver={e=>e.preventDefault()}
        onTouchStart={e=>drag.onTouchStart(e,idx)}
        onTouchMove={drag.onTouchMove}
        onTouchEnd={drag.onTouchEnd}
      >
        <div style={{flexShrink:0}}>
          {isSelected
            ? <div style={{width:20,height:20,borderRadius:"50%",background:"#FF6B35",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="check" size={11} color="white" strokeWidth={3}/></div>
            : <div style={{opacity:.45}}><CatIcon id={t.category} size={14} color={T.text}/></div>
          }
        </div>
        <div style={{overflow:"hidden",flex:1}}>
          <div style={{fontSize:13,fontWeight:isSelected?700:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:isSelected?"#FF6B35":T.text}}>{t.text}</div>
          <div style={{display:"flex",alignItems:"center",gap:6,marginTop:1}}>
            <span className="p-badge" style={{background:darkMode?pr.darkBg:pr.bg,color:pr.color}}>{pr.label}</span>
            {age>0&&<span style={{fontSize:10,color:age>4?"#D46060":T.muted}}>{age}d ago{age>4?" ⚠":""}</span>}
          </div>
        </div>
        <div style={{display:"flex",gap:2,flexShrink:0,alignItems:"center"}} onClick={e=>e.stopPropagation()}>
          <button className="task-select-btn" title="Cycle priority" style={{opacity:.6}} onClick={()=>{
            const next = t.priority===3?1:((t.priority||2)+1);
            setTasks(prev=>prev.map(x=>x.id===t.id?{...x,priority:next}:x));
            if(todayTask?.id===t.id) setTodayTask(tt=>({...tt,priority:next}));
          }}>
            <div style={{width:8,height:8,borderRadius:"50%",background:pr.color}}/>
          </button>
          {isSelected&&<span style={{fontSize:9,color:"#FF6B35",fontWeight:800,letterSpacing:.5}}>ON</span>}
          <button className="task-select-btn" style={{opacity:.35}} onClick={()=>{setTasks(tasks.filter(x=>x.id!==t.id));if(todayTask?.id===t.id)setTodayTask(null);}}>
            <Icon name="x" size={13} color={T.sub}/>
          </button>
        </div>
      </div>
    );
  };

  const QUICK_DURATIONS = [
    {label:"10 min", secs:600},
    {label:"30 min", secs:1800},
    {label:"1 hour", secs:3600},
  ];

  const durationPickerJSX = () => (
    <div style={{marginBottom:14}}>
      <div style={{fontSize:11,color:T.muted,fontWeight:700,letterSpacing:.5,marginBottom:10,textAlign:"center"}}>HOW LONG DO YOU WANT TO FOCUS?</div>
      <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:8,flexWrap:"wrap"}}>
        {QUICK_DURATIONS.map(d=>(
          <button key={d.secs} onClick={()=>{setCustomDuration(d.secs);setShowDurationPicker(false);}}
            style={{background:customDuration===d.secs&&!showDurationPicker?T.text:"transparent",color:customDuration===d.secs&&!showDurationPicker?T.bg:T.sub,border:`1.5px solid ${customDuration===d.secs&&!showDurationPicker?T.text:T.border}`,borderRadius:100,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .15s"}}>
            {d.label}
          </button>
        ))}
        <button onClick={()=>setShowDurationPicker(v=>!v)}
          style={{background:showDurationPicker?T.text:"transparent",color:showDurationPicker?T.bg:T.sub,border:`1.5px solid ${showDurationPicker?T.text:T.border}`,borderRadius:100,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .15s"}}>
          Custom
        </button>
      </div>
      {showDurationPicker&&(
        <div style={{display:"flex",gap:8,alignItems:"center",justifyContent:"center",marginBottom:8}}>
          <input type="number" placeholder="e.g. 45" value={customInputVal} onChange={e=>setCustomInputVal(e.target.value)}
            style={{width:90,textAlign:"center",borderRadius:12,fontSize:15,padding:"9px 12px"}}
            onKeyDown={e=>{if(e.key==="Enter"&&Number(customInputVal)>0){setCustomDuration(Number(customInputVal)*60);setShowDurationPicker(false);setCustomInputVal("");}}}/>
          <span style={{fontSize:13,color:T.sub}}>min</span>
          <button style={btnP({padding:"9px 14px",fontSize:12})} onClick={()=>{if(Number(customInputVal)>0){setCustomDuration(Number(customInputVal)*60);setShowDurationPicker(false);setCustomInputVal("");}}}>Set</button>
        </div>
      )}
      <div style={{textAlign:"center",fontSize:12,color:T.sub}}>
        Focus time: <strong style={{color:T.text}}>{customDuration>=3600?`${customDuration/3600}h`:customDuration>=60?`${Math.round(customDuration/60)} min`:`${customDuration}s`}</strong>
      </div>
    </div>
  );

  const commitmentJSX = () => (
    <div style={{marginTop:12}}>
      {!committed?(
        <>
          <div style={{fontSize:11,color:T.sub,marginBottom:6,textAlign:"center",letterSpacing:.3}}>Optional: commit before you start</div>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="I commit to…" value={commitText} onChange={e=>setCommitText(e.target.value)} style={{fontSize:13,borderRadius:12}} onKeyDown={e=>e.key==="Enter"&&commitText.trim()&&setCommitted(true)}/>
            <button style={{...btnP({}),padding:"9px 12px",flexShrink:0,fontSize:12}} onClick={()=>commitText.trim()&&setCommitted(true)}>✓</button>
          </div>
        </>
      ):(
        <div style={{background:darkMode?"#1A2818":"#EFF8EC",borderRadius:12,padding:"10px 14px",fontSize:13,color:darkMode?"#8BC88B":"#3A6A34",fontWeight:500,display:"flex",alignItems:"center",gap:8}}>
          <Icon name="check" size={14} color={darkMode?"#8BC88B":"#3A6A34"} strokeWidth={2.5}/>
          <span style={{flex:1,fontStyle:"italic"}}>{commitText}</span>
          <button onClick={()=>{setCommitted(false);setCommitText("");}} style={{background:"none",border:"none",cursor:"pointer",opacity:.5}}><Icon name="x" size={12} color={T.sub}/></button>
        </div>
      )}
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:T.bg,fontFamily:"'DM Sans',sans-serif",display:"flex",flexDirection:"column",alignItems:"center",padding:"0 0 72px",position:"relative",overflowX:"hidden",transition:"background .3s"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Syne:wght@700;800&family=Nunito:wght@700;800&family=Bebas+Neue&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .fade-up{animation:fu .38s ease forwards;}
        .pop-in{animation:pi .42s cubic-bezier(.34,1.56,.64,1) forwards;}
        @keyframes fu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pi{from{opacity:0;transform:scale(.78)}to{opacity:1;transform:scale(1)}}
        .jig{animation:jig .11s infinite alternate;}
        @keyframes jig{from{transform:translateX(-4px) rotate(-1deg)}to{transform:translateX(4px) rotate(1deg)}}
        .bar{border-radius:4px 4px 0 0;transition:height .7s cubic-bezier(.34,1.56,.64,1);}
        ::-webkit-scrollbar{width:0;}
        .opt-card{border:1.5px solid ${T.border};border-radius:16px;padding:14px 16px;cursor:pointer;background:${T.card};transition:border-color .2s,transform .15s;display:flex;align-items:center;gap:12px;}
        .opt-card:hover{border-color:${T.text};transform:translateY(-1px);}
        .opt-card.sel{border-color:${T.text};background:${darkMode?"#252525":"#F0EBE0"};}
        input{border:1.5px solid ${T.inputBorder};border-radius:100px;padding:11px 18px;font-family:'DM Sans',sans-serif;font-size:14px;background:${T.input};color:${T.text};outline:none;transition:border-color .2s;width:100%;}
        input:focus{border-color:${T.text};}
        ::placeholder{color:${T.muted};}
        .tabbtn{flex:1;padding:13px 0 11px;background:none;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:10px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:3px;color:${T.muted};transition:color .2s;letter-spacing:.5px;text-transform:uppercase;}
        .tabbtn.on{color:${T.text};}
        .tpill{background:${T.pill};border:1.5px solid ${T.border};border-radius:14px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;transition:border-color .15s,box-shadow .15s;}
        .tpill:hover{border-color:${T.sub};}
        .tpill.dragging{opacity:.4;border-style:dashed;}
        .tpill.dragover{border-color:${T.text};box-shadow:0 0 0 2px ${T.text}22;}
        .p-badge{border-radius:6px;padding:2px 7px;font-size:10px;font-weight:800;letter-spacing:.5px;display:inline-flex;align-items:center;gap:3px;}
        .p-btn{border:none;border-radius:8px;padding:5px 10px;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:800;cursor:pointer;transition:opacity .15s,transform .1s;letter-spacing:.3px;}
        .p-btn:hover{transform:scale(1.05);}
        .grip-handle{cursor:grab;touch-action:none;padding:2px 4px;color:${T.muted};display:flex;align-items:center;}
        .grip-handle:active{cursor:grabbing;}
        .confetti-piece{position:fixed;width:10px;height:10px;top:-10px;animation:confetti-fall linear forwards;border-radius:2px;z-index:500;pointer-events:none;}
        @keyframes confetti-fall{0%{transform:translateY(0) rotate(0deg);opacity:1;}100%{transform:translateY(110vh) rotate(720deg);opacity:0;}}
        @keyframes strikethrough{from{width:0}to{width:100%}}
        .strike{position:relative;display:inline-block;}
        .strike::after{content:'';position:absolute;left:0;top:50%;height:3px;background:#4CAF50;border-radius:2px;animation:strikethrough .5s ease forwards;animation-delay:.2s;width:0;}
        .toggle{width:44px;height:24px;border-radius:100px;border:none;cursor:pointer;position:relative;transition:background .3s;flex-shrink:0;}
        .toggle-thumb{width:18px;height:18px;border-radius:50%;background:white;position:absolute;top:3px;transition:left .3s;}
        .task-select-btn{background:none;border:none;cursor:pointer;padding:4px 6px;border-radius:8px;display:flex;align-items:center;transition:background .15s;}
        .task-select-btn:hover{background:${darkMode?"#333":"#F0EBE0"};}
      `}</style>

      <div style={{position:"fixed",top:20,left:"50%",transform:`translateX(-50%) translateY(${streakBanner?"0":"-90px"})`,opacity:streakBanner?1:0,transition:"transform .5s cubic-bezier(.34,1.56,.64,1),opacity .3s",background:"#FF6B35",color:"white",padding:"10px 22px",borderRadius:100,fontWeight:700,fontSize:13,zIndex:300,whiteSpace:"nowrap",pointerEvents:"none",display:"flex",alignItems:"center",gap:7}}>
        <Icon name="fire" size={15} color="white" strokeWidth={2}/>{streak.current} day streak!
      </div>

      <div style={{position:"fixed",bottom:82,left:"50%",transform:`translateX(-50%) translateY(${buddyVisible&&screen!=="done"?"0":"90px"})`,opacity:buddyVisible&&screen!=="done"?1:0,transition:"transform .4s cubic-bezier(.34,1.56,.64,1),opacity .3s",background:T.text,color:T.bg,padding:"11px 18px",borderRadius:16,fontSize:13,fontWeight:500,maxWidth:300,textAlign:"center",zIndex:200,pointerEvents:"none",whiteSpace:"nowrap"}}>
        {buddyMsg}
      </div>

      <div style={{position:"relative",zIndex:1,width:"100%",maxWidth:440,padding:"24px 18px 0"}}>

        {screen==="onboarding"&&(
          <div className="fade-up">
            {step>0&&step<7&&(
              <div style={{marginBottom:22}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <button onClick={()=>setStep(s=>s-1)} style={{background:"none",border:"none",cursor:"pointer",color:T.sub,display:"flex",alignItems:"center",gap:4,fontSize:13,fontWeight:600}}>
                    <Icon name="arrowLeft" size={16} color={T.sub}/> Back
                  </button>
                  <div style={{fontSize:12,color:T.sub}}>{step} of 6</div>
                </div>
                <div style={{height:4,background:T.border,borderRadius:100,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${surveyProgress*100}%`,background:T.text,borderRadius:100,transition:"width .4s ease"}}/>
                </div>
              </div>
            )}

            {step===0&&(
              <div style={{textAlign:"center",paddingTop:20}}>
                <div style={{width:64,height:64,background:T.text,borderRadius:20,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 18px"}}>
                  <Icon name="zap" size={32} color={T.bg} strokeWidth={2}/>
                </div>
                <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:72,fontWeight:400,color:T.text,lineHeight:1,marginBottom:10,letterSpacing:2}}>Just Go.</h1>
                <p style={{color:T.sub,fontSize:15,lineHeight:1.7,marginBottom:32}}>Stop thinking. Start doing.<br/>Let's get to know you first.</p>
                <div style={{...card(),textAlign:"left",marginBottom:16}}>
                  <div style={lbl}>What should we call you?</div>
                  <input autoFocus placeholder="Your name or nickname…" value={userName} onChange={e=>setUserName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&userName.trim()&&setStep(1)} style={{fontSize:18,padding:"14px 20px",borderRadius:16}}/>
                </div>
                <button style={btnP({width:"100%",justifyContent:"center",padding:"14px"})} onClick={()=>userName.trim()&&setStep(1)} disabled={!userName.trim()}>
                  Let's go, {userName||"…"} <Icon name="arrow" size={16} color={T.btnPtext}/>
                </button>
              </div>
            )}

            {[
              {s:1,q:`Hey ${userName}! What kind of procrastinator are you?`,sub:"Be honest — no judgment here.",opts:PERSONAS,val:persona?.id,set:v=>{setPersona(PERSONAS.find(p=>p.id===v));setStep(2);}},
              {s:2,q:"What actually stops you?",sub:"This shapes how your home screen works.",opts:BLOCKERS,val:blocker,set:v=>{setBlocker(v);setStep(3);}},
              {s:3,q:"How do you work best?",sub:"This sets how your timer behaves.",opts:WORK_STYLES,val:workStyle,set:v=>{setWorkStyle(v);setStep(4);}},
              {s:4,q:"What does your task list look like?",sub:"This shapes how we show your tasks.",opts:LIST_STYLES,val:listStyle,set:v=>{setListStyle(v);setStep(5);}},
            ].map(({s,q,sub,opts,val,set})=>step===s&&(
              <div key={s}>
                <div style={{marginBottom:22}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:800,color:T.text,lineHeight:1.2,marginBottom:6}}>{q}</div>
                  <div style={{fontSize:13,color:T.sub}}>{sub}</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {opts.map(o=>(
                    <div key={o.id} className={`opt-card${val===o.id?" sel":""}`} onClick={()=>set(o.id)}>
                      {s===1?<PersonaFace id={o.id} size={44}/>:<div style={{width:44,height:44,borderRadius:14,background:darkMode?"#2A2A2A":"#F4EFE8",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={o.icon} size={22} color={T.text}/></div>}
                      <div style={{flex:1}}>
                        <div style={{fontWeight:700,fontSize:15,color:T.text}}>{o.label}</div>
                        <div style={{fontSize:12,color:T.sub,marginTop:2}}>{o.desc}</div>
                      </div>
                      <Icon name="arrow" size={16} color={T.muted}/>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {step===5&&(
              <div>
                <div style={{marginBottom:22}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:800,color:T.text,lineHeight:1.2,marginBottom:6}}>When are you most productive?</div>
                  <div style={{fontSize:13,color:T.sub}}>We'll time buddy check-ins around your peak.</div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
                  {PEAK_TIMES.map(t=>(
                    <div key={t.id} className={`opt-card${peakTime===t.id?" sel":""}`} style={{flexDirection:"column",alignItems:"flex-start",gap:8}} onClick={()=>{setPeakTime(t.id);setStep(6);}}>
                      <div style={{width:40,height:40,borderRadius:12,background:darkMode?"#2A2A2A":"#F4EFE8",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <Icon name={t.icon} size={20} color={T.text}/>
                      </div>
                      <div>
                        <div style={{fontWeight:700,fontSize:14,color:T.text}}>{t.label}</div>
                        <div style={{fontSize:11,color:T.sub,marginTop:2}}>{t.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step===6&&(
              <div style={{textAlign:"center",paddingTop:12}}>
                <div style={{width:72,height:72,background:T.text,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 18px"}}>
                  <PersonaFace id={persona?.id} size={52}/>
                </div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:42,fontWeight:400,color:T.text,marginBottom:8,letterSpacing:1}}>You're all set, {userName}!</div>
                <div style={{fontSize:14,color:T.sub,lineHeight:1.75,marginBottom:24}}>
                  We've customized Just Go for <b style={{color:T.text}}>{persona?.label}</b><br/>who {blocker==="fear"?"fears failing":blocker==="perfectionism"?"needs things perfect":blocker==="overwhelm"?"gets overwhelmed":"gets bored easily"}.
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",marginBottom:28}}>
                  {[WORK_STYLES.find(w=>w.id===workStyle),LIST_STYLES.find(l=>l.id===listStyle),PEAK_TIMES.find(t=>t.id===peakTime)].filter(Boolean).map((x,i)=>(
                    <span key={i} style={{background:darkMode?"#252525":"#EAE4DA",borderRadius:100,padding:"6px 14px",fontSize:12,fontWeight:600,color:T.sub,display:"inline-flex",alignItems:"center",gap:5}}>
                      <Icon name={x.icon} size={12} color={T.sub}/>{x.label}
                    </span>
                  ))}
                </div>
                <button style={btnP({width:"100%",justifyContent:"center",padding:"15px",fontSize:16})} onClick={finishOnboarding}>
                  <Icon name="zap" size={18} color={T.btnPtext} strokeWidth={2}/> Let's Just Go
                </button>
              </div>
            )}
          </div>
        )}

        {screen==="main"&&tab==="home"&&(
          <div className="fade-up">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
              <div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:38,fontWeight:400,color:T.text,lineHeight:1,letterSpacing:1}}>Just Go.</div>
                <div style={{fontSize:12,color:T.sub,marginTop:4,display:"flex",alignItems:"center",gap:5}}>
                  {profilePhoto
                    ? <img src={profilePhoto} alt="" style={{width:16,height:16,borderRadius:"50%",objectFit:"cover"}}/>
                    : <PersonaFace id={persona?.id} size={16}/>
                  } {userName||persona?.label}
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                {streak.current>0&&(
                  <div style={{background:"#FF6B35",color:"white",borderRadius:100,padding:"6px 12px",fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:5}}>
                    <Icon name="fire" size={13} color="white" strokeWidth={2}/> {streak.current}d
                    {shieldAvailable&&!shieldUsed&&<span style={{marginLeft:3}}>🛡</span>}
                  </div>
                )}
              </div>
            </div>

            {blocker==="fear"&&(
              <>
                <div style={{...card({marginBottom:14}),background:darkMode?"#1A2818":"#EFF8EC",border:`1.5px solid ${darkMode?"#2A4228":"#B8DFB0"}`}}>
                  <div style={{fontSize:11,fontWeight:700,letterSpacing:1.5,color:darkMode?"#7AAA70":"#4A8A40",textTransform:"uppercase",marginBottom:6}}>Tiny Win Mode</div>
                  <div style={{fontSize:14,color:darkMode?"#A8D4A0":"#3A6A34",lineHeight:1.65}}>
                    No judgment here, {userName}. We break every task into 3 tiny steps so small you literally cannot fail.
                  </div>
                </div>

                {!todayTask?(
                  <div style={card({marginBottom:14})}>
                    <div style={lbl}>Pick a task to start</div>
                    {addTaskJSX("Or add a new task…")}
                    <div style={{display:"flex",flexDirection:"column",gap:7}}>
                      {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center"}}>Add a task above to begin</div>}
                      {sortedTasks.map((t,idx)=>taskPillJSX(t,idx,(t)=>{setTodayTask(t);generateMicroSteps(t.text);}))}
                    </div>
                  </div>
                ):(
                  <div style={card({marginBottom:14})}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
                      <div style={{flex:1}}>
                        <div style={{fontSize:10,color:darkMode?"#7AAA70":"#4A8A40",fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>Breaking down</div>
                        <div style={{fontSize:16,fontWeight:700,color:T.text,lineHeight:1.3}}>{todayTask.text}</div>
                      </div>
                      <button onClick={()=>{setTodayTask(null);setMicroSteps([]);setCurrentStep(0);}} style={{background:"none",border:"none",cursor:"pointer",opacity:.4,flexShrink:0,marginLeft:8}}>
                        <Icon name="x" size={16} color={T.sub}/>
                      </button>
                    </div>

                    {generatingSteps?(
                      <div style={{textAlign:"center",padding:"24px 0"}}>
                        <div style={{fontSize:22,marginBottom:8}}>✨</div>
                        <div style={{fontSize:14,color:T.sub,fontWeight:600}}>Making it tiny…</div>
                        <div style={{fontSize:12,color:T.muted,marginTop:4}}>Each step takes under 2 minutes</div>
                      </div>
                    ):microSteps.length>0?(
                      <>
                        <div style={{fontSize:12,color:T.sub,marginBottom:14,lineHeight:1.6}}>
                          Check off each step as you go. You only need to focus on the one in front of you.
                        </div>
                        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
                          {microSteps.map((stepText,i)=>{
                            const done = i < currentStep;
                            const active = i === currentStep;
                            return (
                              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 14px",borderRadius:14,
                                background: done?(darkMode?"#1A2818":"#EFF8EC") : active?(darkMode?"#252525":T.card) : (darkMode?"#1E1E1E":"#F8F4EE"),
                                border:`1.5px solid ${done?(darkMode?"#2A4228":"#B8DFB0") : active?T.text : (darkMode?"#2A2A2A":T.border)}`,
                                opacity: i > currentStep ? .45 : 1, transition:"opacity .3s"
                              }}>
                                <div
                                  style={{width:26,height:26,borderRadius:"50%",flexShrink:0,cursor:active?"pointer":"default",
                                    background:done?"#4CAF50":active?"transparent":(darkMode?"#2A2A2A":"#EAE4DA"),
                                    border:`2px solid ${done?"#4CAF50":active?T.text:(darkMode?"#3A3A3A":"#C8C0B8")}`,
                                    display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}
                                  onClick={()=>{
                                    if(!active) return;
                                    if(i < microSteps.length-1){
                                      setCurrentStep(s=>s+1);
                                      buddy(i===0?"First step done — you started! That's the hardest part.":"Keep going, almost there!");
                                    }
                                  }}
                                >
                                  {done && <Icon name="check" size={13} color="white" strokeWidth={3}/>}
                                  {active && <div style={{width:10,height:10,borderRadius:"50%",background:T.text}}/>}
                                </div>
                                <div style={{flex:1}}>
                                  {active && <div style={{fontSize:10,fontWeight:700,color:T.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:2}}>Current step</div>}
                                  <div style={{fontSize:14,fontWeight:active?600:400,color:done?T.sub:T.text,lineHeight:1.45,textDecoration:done?"line-through":"none"}}>{stepText}</div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        {currentStep === microSteps.length - 1 ? (
                          <>
                            <div style={{fontSize:12,color:T.sub,marginBottom:10,lineHeight:1.6,textAlign:"center"}}>
                              Last step — set your focus time and go.
                            </div>
                            {durationPickerJSX()}
                            {commitmentJSX()}
                            <button style={btnP({width:"100%",justifyContent:"center",marginTop:12})} onClick={()=>{
                              startTimer();
                              setMicroSteps([]);
                              setCurrentStep(0);
                            }}>
                              <Icon name="clock" size={15} color={T.btnPtext} strokeWidth={2}/> Start & Complete
                            </button>
                            <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={()=>{setMicroSteps([]);setCurrentStep(0);quickDone();}}>
                              <Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done — mark complete
                            </button>
                          </>
                        ) : currentStep < microSteps.length - 1 ? (
                          <div style={{fontSize:12,color:T.muted,textAlign:"center",padding:"4px 0"}}>
                            Tap the circle to check off the current step
                          </div>
                        ) : null}
                      </>
                    ):(
                      <button style={btnP({width:"100%",justifyContent:"center"})} onClick={()=>generateMicroSteps(todayTask.text)}>
                        ✨ Break into tiny steps
                      </button>
                    )}
                  </div>
                )}
              </>
            )}

            {blocker==="overwhelm"&&(
              <>
                <div style={{...card({marginBottom:14}),background:darkMode?"#141E2A":"#EBF4FF",border:`1.5px solid ${darkMode?"#1E3050":"#B0CFEF"}`}}>
                  <div style={{fontSize:11,fontWeight:700,letterSpacing:1.5,color:darkMode?"#70A0D4":"#3A70A0",textTransform:"uppercase",marginBottom:6}}>Just One Mode</div>
                  <div style={{fontSize:14,color:darkMode?"#A0C0E0":"#2A5A80",lineHeight:1.65}}>
                    One task at a time, {userName}. The rest don't exist right now. Focus is your superpower.
                  </div>
                </div>

                {todayTask?(
                  <div style={{...card({marginBottom:14}),textAlign:"center",padding:28}}>
                    <div style={{fontSize:13,color:T.sub,marginBottom:8,letterSpacing:1,textTransform:"uppercase",fontWeight:700}}>Your Only Task Right Now</div>
                    <div style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:800,color:T.text,lineHeight:1.3,marginBottom:8}}>{todayTask.text}</div>
                    <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:8,marginBottom:20}}>
                      <span style={{background:darkMode?"#252525":"#F4EFE8",borderRadius:100,padding:"4px 12px",fontSize:11,fontWeight:700,display:"inline-flex",alignItems:"center",gap:5,color:T.sub}}>
                        <CatIcon id={todayTask.category} size={12} color={T.sub}/>{CATS.find(c=>c.id===todayTask.category)?.label}
                      </span>
                      <span className="p-badge" style={{background:darkMode?PRIORITY[todayTask.priority||2].darkBg:PRIORITY[todayTask.priority||2].bg,color:PRIORITY[todayTask.priority||2].color}}>
                        P{todayTask.priority||2}
                      </span>
                    </div>
                    {durationPickerJSX()}
                    <button style={btnP({width:"100%",justifyContent:"center"})} onClick={startTimer}>
                      <Icon name="clock" size={15} color={T.btnPtext} strokeWidth={2}/> Start Focus Sprint
                    </button>
                    <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={quickDone}>
                      <Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done — mark complete
                    </button>
                    {commitmentJSX()}
                    <button onClick={()=>setTodayTask(null)} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,marginTop:12,display:"block",width:"100%"}}>← show my tasks</button>
                  </div>
                ):(
                  <div style={card({marginBottom:14})}>
                    <div style={lbl}>Pick your ONE thing</div>
                    {addTaskJSX()}
                    {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center"}}>Add a task to begin</div>}
                    <div style={{display:"flex",flexDirection:"column",gap:7}}>
                      {sortedTasks.map((t,idx)=>taskPillJSX(t,idx))}
                    </div>
                  </div>
                )}
              </>
            )}

            {blocker==="boredom"&&(
              <>
                <div style={{...card({marginBottom:14}),background:darkMode?"#1A1028":"#F3EEFF",border:`1.5px solid ${darkMode?"#3A2060":"#C4A8E8"}`}}>
                  <div style={{fontSize:11,fontWeight:700,letterSpacing:1.5,color:darkMode?"#C4A8E8":"#7A40C0",textTransform:"uppercase",marginBottom:6}}>Challenge Mode</div>
                  <div style={{fontSize:14,color:darkMode?"#C4A8E8":"#5A2A90",lineHeight:1.65}}>
                    Make it a game, {userName}. Timer counts up — beat your personal best every session.
                  </div>
                </div>

                {bestTime&&(
                  <div style={{...card({marginBottom:14}),display:"flex",alignItems:"center",gap:14}}>
                    <div style={{width:44,height:44,borderRadius:14,background:darkMode?"#252525":"#FFFBE8",display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <Icon name="trophy" size={22} color="#D4A843"/>
                    </div>
                    <div>
                      <div style={{fontSize:11,color:T.sub,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>Personal Best</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:T.text,lineHeight:1.2}}>
                        {Math.floor(bestTime/60)}m {bestTime%60}s
                      </div>
                    </div>
                    <div style={{marginLeft:"auto",fontSize:12,color:T.muted}}>Can you beat it?</div>
                  </div>
                )}

                {!todayTask?(
                  <div style={card({marginBottom:14})}>
                    <div style={lbl}>What are you challenging yourself on?</div>
                    {addTaskJSX()}
                    <div style={{display:"flex",flexDirection:"column",gap:7}}>
                      {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center"}}>Add a task to begin</div>}
                      {sortedTasks.map((t,idx)=>taskPillJSX(t,idx))}
                    </div>
                  </div>
                ):(
                  <div style={{...card({marginBottom:14}),textAlign:"center",padding:24}}>
                    <div style={{fontSize:12,color:T.sub,marginBottom:6,fontWeight:600}}>CHALLENGE</div>
                    <div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:800,color:T.text,marginBottom:20,lineHeight:1.3}}>{todayTask.text}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:56,fontWeight:800,color:challengeRunning?(darkMode?"#C4A8E8":"#7A40C0"):T.text,lineHeight:1,marginBottom:20,transition:"color .3s"}}>
                      {Math.floor(challengeSeconds/60).toString().padStart(2,"0")}:{(challengeSeconds%60).toString().padStart(2,"0")}
                    </div>
                    {bestTime&&<div style={{fontSize:12,color:T.muted,marginBottom:16}}>Best: {Math.floor(bestTime/60)}m {bestTime%60}s {challengeRunning&&challengeSeconds>bestTime?"🔥 NEW RECORD!":""}</div>}
                    {!challengeRunning?(
                      <>
                        <button style={btnP({justifyContent:"center",width:"100%"})} onClick={startChallenge}>
                          <Icon name="zap" size={15} color={T.btnPtext} strokeWidth={2}/> Start Challenge
                        </button>
                        <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={quickDone}>
                          <Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done — mark complete
                        </button>
                      </>
                    ):(
                      <button style={{...btnS({justifyContent:"center",width:"100%"}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={stopChallenge}>
                        <Icon name="check" size={15} color="#4CAF50"/> Done — Stop Timer
                      </button>
                    )}
                    {!challengeRunning&&commitmentJSX()}
                    <button onClick={()=>{clearInterval(challengeRef.current);setChallengeRunning(false);setChallengeSeconds(0);setTodayTask(null);}} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,marginTop:10}}>← cancel</button>
                  </div>
                )}

                {tasks.length>1&&!todayTask&&(
                  <div style={card({textAlign:"center"})}>
                    <div style={lbl}>Random Challenge</div>
                    <div className={spinning?"jig":""} style={{background:darkMode?"#252525":"#F3EEFF",border:`1.5px solid ${darkMode?"#3A2060":"#C4A8E8"}`,borderRadius:14,padding:"12px 18px",marginBottom:12,display:"flex",alignItems:"center",justifyContent:"center",gap:10,fontSize:14,fontWeight:700,color:T.text,minHeight:48}}>
                      {spinResult?<><CatIcon id={spinResult.category} size={16} color={T.text}/>{spinResult.text}</>:<span style={{color:T.muted,fontSize:13}}>Spin for a random challenge</span>}
                    </div>
                    <button style={btnS({justifyContent:"center",width:"100%"})} onClick={spinWheel} disabled={spinning}>
                      <Icon name="dice" size={14} color={T.text}/>{spinning?"Spinning…":"Random challenge"}
                    </button>
                  </div>
                )}
              </>
            )}

            {blocker==="perfectionism"&&(
              <>
                <div style={{...card({marginBottom:14}),background:darkMode?"#1C1808":"#FFFBE8",border:`1.5px solid ${darkMode?"#3A3010":"#E0CC70"}`}}>
                  <div style={{fontSize:11,fontWeight:700,letterSpacing:1.5,color:darkMode?"#D4C060":"#A08010",textTransform:"uppercase",marginBottom:6}}>Ship It Mode</div>
                  <div style={{fontSize:14,color:darkMode?"#D4C060":"#806000",lineHeight:1.65}}>
                    Set a deadline and ship it, {userName}. It doesn't need to be perfect — it needs to be done.
                  </div>
                </div>

                {!todayTask?(
                  <div style={card({marginBottom:14})}>
                    <div style={lbl}>What are you shipping today?</div>
                    {addTaskJSX()}
                    <div style={{display:"flex",flexDirection:"column",gap:7}}>
                      {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center"}}>Add a task to begin</div>}
                      {sortedTasks.map((t,idx)=>taskPillJSX(t,idx))}
                    </div>
                  </div>
                ):(
                  <div style={{...card({marginBottom:14}),textAlign:"center",padding:24}}>
                    <div style={{fontSize:12,color:T.sub,marginBottom:6,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Shipping</div>
                    <div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:800,color:T.text,marginBottom:16,lineHeight:1.3}}>{todayTask.text}</div>

                    {!deadlineActive?(
                      <>
                        <div style={{fontSize:13,color:T.sub,marginBottom:12}}>Set your deadline — when does this ship?</div>
                        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:12,flexWrap:"wrap"}}>
                          {[{label:"10 min",val:10},{label:"30 min",val:30},{label:"1 hour",val:60}].map(({label,val})=>(
                            <button key={val} onClick={()=>{setDeadlineMinutes(val);setShowDurationPicker(false);}}
                              style={{background:deadlineMinutes===val&&!showDurationPicker?T.text:"transparent",color:deadlineMinutes===val&&!showDurationPicker?T.bg:T.sub,border:`1.5px solid ${deadlineMinutes===val&&!showDurationPicker?T.text:T.border}`,borderRadius:100,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .15s"}}>
                              {label}
                            </button>
                          ))}
                          <button onClick={()=>setShowDurationPicker(v=>!v)}
                            style={{background:showDurationPicker?T.text:"transparent",color:showDurationPicker?T.bg:T.sub,border:`1.5px solid ${showDurationPicker?T.text:T.border}`,borderRadius:100,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .15s"}}>
                            Custom
                          </button>
                        </div>
                        {showDurationPicker&&(
                          <div style={{display:"flex",gap:8,alignItems:"center",justifyContent:"center",marginBottom:12}}>
                            <input type="number" placeholder="e.g. 45" value={customInputVal} onChange={e=>setCustomInputVal(e.target.value)}
                              style={{width:90,textAlign:"center",borderRadius:12,fontSize:15,padding:"9px 12px"}}
                              onKeyDown={e=>{if(e.key==="Enter"&&Number(customInputVal)>0){setDeadlineMinutes(Number(customInputVal));setShowDurationPicker(false);setCustomInputVal("");}}}/>
                            <span style={{fontSize:13,color:T.sub}}>min</span>
                            <button style={btnP({padding:"9px 14px",fontSize:12})} onClick={()=>{if(Number(customInputVal)>0){setDeadlineMinutes(Number(customInputVal));setShowDurationPicker(false);setCustomInputVal("");}}}>Set</button>
                          </div>
                        )}
                        {deadlineMinutes>0&&<div style={{textAlign:"center",fontSize:12,color:T.sub,marginBottom:14}}>
                          Deadline: <strong style={{color:T.text}}>{deadlineMinutes>=60?`${deadlineMinutes/60}h`:`${deadlineMinutes} min`}</strong>
                        </div>}
                        <button style={btnP({justifyContent:"center",width:"100%"})} onClick={startDeadline}>
                          <Icon name="clock" size={15} color={T.btnPtext} strokeWidth={2}/> Ship in {deadlineMinutes>=60?`${deadlineMinutes/60}h`:`${deadlineMinutes} min`}
                        </button>
                        <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={quickDone}>
                          <Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done — mark complete
                        </button>
                        {commitmentJSX()}
                      </>
                    ):(
                      <>
                        <div style={{fontSize:12,color:darkMode?"#D4C060":"#A08010",fontWeight:700,marginBottom:8}}>TIME LEFT TO SHIP</div>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:52,fontWeight:800,color:deadlineLeft<120?"#E05B2D":T.text,lineHeight:1,marginBottom:6,transition:"color .5s"}}>
                          {Math.floor(deadlineLeft/60).toString().padStart(2,"0")}:{(deadlineLeft%60).toString().padStart(2,"0")}
                        </div>
                        <div style={{fontSize:12,color:T.muted,marginBottom:20}}>
                          {deadlineLeft>deadlineMinutes*60*.5?"Plenty of time. Stay focused.":deadlineLeft>60?"Getting close — wrap it up.":"SHIP IT NOW. Done is better than perfect."}
                        </div>
                        <button style={{...btnP({justifyContent:"center",width:"100%"}),background:"#4CAF50"}} onClick={()=>{clearInterval(deadlineRef.current);setDeadlineActive(false);completeTask();setScreen("done");}}>
                          <Icon name="check" size={15} color="white" strokeWidth={2.5}/> Shipped! ✈️
                        </button>
                      </>
                    )}
                    <button onClick={()=>{clearInterval(deadlineRef.current);setDeadlineActive(false);setTodayTask(null);}} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,marginTop:10}}>← cancel</button>
                  </div>
                )}
              </>
            )}

            {streak.current>0&&shieldAvailable&&!shieldUsed&&(
              <div style={{...card({marginBottom:14}),display:"flex",alignItems:"center",gap:14}}>
                <div style={{width:44,height:44,borderRadius:14,background:darkMode?"#252525":"#EEF4FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>🛡</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:700,color:T.text}}>Streak Shield active</div>
                  <div style={{fontSize:12,color:T.sub,marginTop:2}}>Miss a day this week? Your streak is protected.</div>
                </div>
              </div>
            )}
          </div>
        )}

        {screen==="main"&&tab==="profile"&&(
          <div className="fade-up" style={{paddingBottom:16}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{position:"relative",flexShrink:0}}>
                  <div
                    style={{width:62,height:62,borderRadius:"50%",overflow:"hidden",border:`2px solid ${T.border}`,cursor:"pointer",background:darkMode?"#252525":"#EAE4DA",display:"flex",alignItems:"center",justifyContent:"center"}}
                    onClick={()=>setShowPhotoPicker(v=>!v)}>
                    {profilePhoto
                      ? <img src={profilePhoto} alt="profile" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                      : <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="8" r="4" fill={darkMode?"#444":"#C4BCB4"}/>
                          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={darkMode?"#444":"#C4BCB4"}/>
                        </svg>
                    }
                  </div>
                  <div
                    style={{position:"absolute",bottom:0,right:0,width:20,height:20,background:T.text,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",border:`2px solid ${T.bg}`}}
                    onClick={()=>setShowPhotoPicker(v=>!v)}>
                    <Icon name="edit" size={10} color={T.bg} strokeWidth={2}/>
                  </div>
                </div>
                <div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,fontWeight:400,color:T.text,letterSpacing:1}}>{userName}</div>
                  <div style={{fontSize:11,color:T.sub,marginTop:1}}>{persona?.label} · {total} done</div>
                </div>
              </div>
              <button onClick={()=>setTab("settings")} style={{width:38,height:38,background:T.card,border:`1.5px solid ${T.border}`,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                <Icon name="gear" size={18} color={T.sub}/>
              </button>
            </div>

            <input ref={photoInputRef} type="file" accept="image/*" style={{display:"none"}}
              onChange={e=>{
                const file = e.target.files?.[0];
                if(!file) return;
                const reader = new FileReader();
                reader.onload = ev=>{setProfilePhoto(ev.target.result);setShowPhotoPicker(false);};
                reader.readAsDataURL(file);
                e.target.value="";
              }}
            />

            {showPhotoPicker&&(
              <div style={{...card({marginBottom:14}),textAlign:"center"}}>
                <div style={{...lbl,textAlign:"left"}}>Profile Picture</div>
                {profilePhoto&&<div style={{marginBottom:16}}><img src={profilePhoto} alt="current" style={{width:80,height:80,borderRadius:"50%",objectFit:"cover",border:`3px solid ${T.border}`}}/></div>}
                {!profilePhoto&&(
                  <div style={{width:80,height:80,borderRadius:"50%",background:darkMode?"#252525":"#EAE4DA",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="8" r="4" fill={darkMode?"#444":"#C4BCB4"}/>
                      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={darkMode?"#444":"#C4BCB4"}/>
                    </svg>
                  </div>
                )}
                <button style={btnP({width:"100%",justifyContent:"center",marginBottom:profilePhoto?10:0})} onClick={()=>photoInputRef.current?.click()}>
                  <Icon name="edit" size={15} color={T.btnPtext} strokeWidth={2}/>{profilePhoto?"Change photo":"Choose a photo"}
                </button>
                {profilePhoto&&<button onClick={()=>{setProfilePhoto(null);setShowPhotoPicker(false);}} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,marginTop:4,display:"block",width:"100%",textAlign:"center"}}>Remove photo</button>}
              </div>
            )}

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              {[
                {icon:"fire",iconColor:streak.current>0?"#FF6B35":T.muted,bg:streak.current>0?"#FFF0E8":T.card,val:streak.current,label:"Day streak"},
                {icon:"trophy",iconColor:"#D4A843",bg:"#FFFBE8",val:streak.longest,label:"Best streak"},
                {icon:"check",iconColor:"#4CAF50",bg:"#E8F8EE",val:total,label:"Completed"},
                {icon:"clock",iconColor:avgWait>2?"#E05B2D":"#5B9BD5",bg:avgWait>2?"#FEF0E8":"#F0F8FE",val:`${avgWait<1?"<1":Math.round(avgWait)}d`,label:"Avg. to act"},
                {icon:"star",iconColor:"#9B7DD4",bg:"#EEE8FD",val:keptCommitments,label:"Commitments kept"},
              ].map((s,i)=>(
                <div key={i} style={{background:T.card,borderRadius:18,border:`1.5px solid ${T.border}`,padding:"14px 16px",display:"flex",alignItems:"center",gap:12,gridColumn:i===4?"1/-1":"auto"}}>
                  <div style={{width:40,height:40,borderRadius:13,background:darkMode?"#252525":s.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <Icon name={s.icon} size={20} color={s.iconColor} strokeWidth={1.9}/>
                  </div>
                  <div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:24,fontWeight:800,lineHeight:1,color:T.text}}>{s.val}</div>
                    <div style={{fontSize:11,color:T.sub,fontWeight:600,marginTop:3}}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              <div style={{background:T.card,borderRadius:18,border:`1.5px solid ${T.border}`,padding:"14px 16px",gridColumn:"1/-1"}}>
                <div style={{...lbl,marginBottom:10}}>Priority Breakdown</div>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  {priorityDist.map(({p,count})=>{
                    const pr=PRIORITY[p];
                    const pct = total>0?Math.round((count/total)*100):0;
                    return(
                      <div key={p} style={{flex:1,textAlign:"center"}}>
                        <div style={{height:6,background:T.border,borderRadius:100,overflow:"hidden",marginBottom:6}}>
                          <div style={{height:"100%",width:`${pct}%`,background:pr.color,borderRadius:100,transition:"width .8s ease"}}/>
                        </div>
                        <div style={{fontSize:18,fontWeight:800,fontFamily:"'Nunito',sans-serif",color:pr.color}}>{count}</div>
                        <div style={{fontSize:10,color:T.sub,fontWeight:700,marginTop:2}}>{pr.label} (P{p})</div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{background:T.card,borderRadius:18,border:`1.5px solid ${T.border}`,padding:"14px 16px"}}>
                <div style={{fontSize:11,color:T.sub,fontWeight:700,marginBottom:6}}>Best Day</div>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:26,fontWeight:800,color:T.text,lineHeight:1}}>{bestDay.day}</div>
                <div style={{fontSize:11,color:T.muted,marginTop:4}}>{bestDay.count} tasks avg</div>
              </div>
              <div style={{background:T.card,borderRadius:18,border:`1.5px solid ${T.border}`,padding:"14px 16px"}}>
                <div style={{fontSize:11,color:T.sub,fontWeight:700,marginBottom:6}}>High-P Focus</div>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:26,fontWeight:800,color:tacklesHighFirst?"#4CAF50":"#E05B2D",lineHeight:1}}>
                  {p3done>0?`${Math.round(p3wait*10)/10}d`:"—"}
                </div>
                <div style={{fontSize:11,color:T.muted,marginTop:4}}>{tacklesHighFirst?"You tackle P3s fast":"P3s sit longest"}</div>
              </div>
            </div>

            <div style={card({marginBottom:14})}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                <div style={lbl}>Tasks completed</div>
                <div style={{display:"flex",gap:4}}>
                  {["week","month","year"].map(v=>(
                    <button key={v} onClick={()=>setChartView(v)} style={{
                      background:chartView===v?T.text:"transparent",color:chartView===v?T.bg:T.muted,
                      border:`1.5px solid ${chartView===v?T.text:T.border}`,
                      borderRadius:100,padding:"4px 10px",fontSize:10,fontWeight:700,
                      cursor:"pointer",textTransform:"uppercase",letterSpacing:.5,transition:"all .15s"
                    }}>{v==="week"?"7d":v==="month"?"30d":"Year"}</button>
                  ))}
                </div>
              </div>
              {chartView==="week"&&(()=>{
                const weekTotal=last7.reduce((a,d)=>a+d.count,0);
                const activeDays=last7.filter(d=>d.count>0).length;
                const todayCount=last7.find(d=>d.date===todayStr())?.count||0;
                let insight="";
                if(weekTotal===0) insight="No tasks completed yet this week. Today's a good day to start.";
                else if(activeDays===7) insight=`Perfect week! You showed up every single day — ${weekTotal} tasks done.`;
                else if(todayCount>0) insight=`${todayCount} done today, ${weekTotal} this week across ${activeDays} day${activeDays!==1?"s":""}.`;
                else if(activeDays>=4) insight=`${weekTotal} tasks across ${activeDays} days this week. You've been consistent.`;
                else insight=`${weekTotal} tasks this week. ${activeDays} active day${activeDays!==1?"s":""}. Let's build on that.`;
                return(
                  <>
                    <div style={{fontSize:12,color:T.sub,lineHeight:1.6,marginBottom:14}}>{insight}</div>
                    <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",height:76,gap:5}}>
                      {last7.map(d=>(
                        <div key={d.date} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                          <div style={{width:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-end",height:54}}>
                            {d.count>0&&<div style={{fontSize:9,textAlign:"center",color:d.date===todayStr()?"#FF6B35":T.sub,fontWeight:700,marginBottom:2}}>{d.count}</div>}
                            <div className="bar" style={{width:"100%",height:d.count===0?3:`${(d.count/maxBar)*46}px`,background:d.date===todayStr()?"#FF6B35":T.text,opacity:d.count===0?0.1:1}}/>
                          </div>
                          <div style={{fontSize:10,color:d.date===todayStr()?"#FF6B35":T.muted,fontWeight:700}}>{d.day}</div>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
              {chartView==="month"&&(()=>{
                const now = new Date();
                const weeks = Array.from({length:4},(_,i)=>{
                  const weekEnd = new Date(now); weekEnd.setDate(now.getDate() - (i*7));
                  const weekStart = new Date(weekEnd); weekStart.setDate(weekEnd.getDate() - 6);
                  const count = log.filter(x=>x.completedAt>=weekStart.toISOString().slice(0,10)&&x.completedAt<=weekEnd.toISOString().slice(0,10)).length;
                  return { label:`W${4-i}`, count, isCurrentWeek: i===0 };
                }).reverse();
                const monthTotal = weeks.reduce((a,w)=>a+w.count,0);
                const maxCount = Math.max(...weeks.map(w=>w.count),1);
                return(
                  <>
                    <div style={{fontSize:12,color:T.sub,marginBottom:18}}>{monthTotal} tasks completed this month.</div>
                    <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-around",height:100,gap:12,paddingBottom:4}}>
                      {weeks.map((w,i)=>(
                        <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
                          {w.count>0&&<div style={{fontSize:12,fontWeight:700,color:w.isCurrentWeek?"#FF6B35":T.sub}}>{w.count}</div>}
                          <div style={{width:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-end",flex:1}}>
                            <div className="bar" style={{width:"100%",height:w.count===0?4:`${(w.count/maxCount)*72}px`,background:w.isCurrentWeek?"#FF6B35":T.text,opacity:w.count===0?0.1:1,borderRadius:"6px 6px 0 0"}}/>
                          </div>
                          <div style={{fontSize:12,fontWeight:700,color:w.isCurrentWeek?"#FF6B35":T.muted}}>{w.label}</div>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
              {chartView==="year"&&(()=>{
                const months12=Array.from({length:12},(_,i)=>{
                  const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()-(11-i));
                  const year=d.getFullYear(); const month=d.getMonth();
                  const label=d.toLocaleDateString("en-US",{month:"short"});
                  const count=log.filter(x=>{const xd=new Date(x.completedAt);return xd.getFullYear()===year&&xd.getMonth()===month;}).length;
                  const isThisMonth=new Date().getFullYear()===year&&new Date().getMonth()===month;
                  return{label,count,isThisMonth};
                });
                const yearTotal=months12.reduce((a,m)=>a+m.count,0);
                const bestMonth=months12.reduce((a,b)=>b.count>a.count?b:a,{label:"—",count:0});
                const maxCount=Math.max(...months12.map(m=>m.count),1);
                return(
                  <>
                    <div style={{fontSize:12,color:T.sub,marginBottom:14}}>
                      {yearTotal} tasks this year. Best month: <strong style={{color:T.text}}>{bestMonth.label}</strong> ({bestMonth.count} tasks).
                    </div>
                    <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",height:100,gap:5}}>
                      {months12.map((m,i)=>(
                        <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                          <div style={{width:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-end",height:76}}>
                            {m.count>0&&<div style={{fontSize:9,textAlign:"center",color:m.isThisMonth?"#FF6B35":T.sub,fontWeight:700,marginBottom:2}}>{m.count}</div>}
                            <div className="bar" style={{width:"100%",height:m.count===0?3:`${(m.count/maxCount)*68}px`,background:m.isThisMonth?"#FF6B35":m.count===bestMonth.count&&bestMonth.count>0?"#D4A843":T.text,opacity:m.count===0?0.1:1}}/>
                          </div>
                          <div style={{fontSize:9,color:m.isThisMonth?"#FF6B35":T.muted,fontWeight:700}}>{m.label}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{display:"flex",gap:12,marginTop:10,flexWrap:"wrap"}}>
                      <span style={{fontSize:10,color:T.muted,display:"flex",alignItems:"center",gap:4}}><div style={{width:8,height:8,borderRadius:2,background:"#FF6B35"}}/> This month</span>
                      <span style={{fontSize:10,color:T.muted,display:"flex",alignItems:"center",gap:4}}><div style={{width:8,height:8,borderRadius:2,background:"#D4A843"}}/> Best month</span>
                    </div>
                  </>
                );
              })()}
            </div>

            {(()=>{
              const now = new Date();
              const filteredLog = catView==="week"
                ? log.filter(x=>{ const d=new Date(now); d.setDate(d.getDate()-6); return x.completedAt>=d.toISOString().slice(0,10); })
                : catView==="month"
                ? log.filter(x=>{ const d=new Date(now); d.setDate(d.getDate()-29); return x.completedAt>=d.toISOString().slice(0,10); })
                : log.filter(x=>{ const d=new Date(now); d.setFullYear(d.getFullYear()-1); return x.completedAt>=d.toISOString().slice(0,10); });
              const filteredTotal = filteredLog.length;
              const filteredCatCounts = CATS.map(c=>({...c,count:filteredLog.filter(x=>x.category===c.id).length})).filter(c=>c.count>0).sort((a,b)=>b.count-a.count);
              return filteredTotal>0||true ? (
                <div style={card({marginBottom:14})}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                    <div style={lbl}>What You Work On</div>
                    <div style={{display:"flex",gap:4}}>
                      {["week","month","year"].map(v=>(
                        <button key={v} onClick={()=>setCatView(v)} style={{
                          background:catView===v?T.text:"transparent",color:catView===v?T.bg:T.muted,
                          border:`1.5px solid ${catView===v?T.text:T.border}`,
                          borderRadius:100,padding:"4px 10px",fontSize:10,fontWeight:700,
                          cursor:"pointer",textTransform:"uppercase",letterSpacing:.5,transition:"all .15s"
                        }}>{v==="week"?"7d":v==="month"?"30d":"Year"}</button>
                      ))}
                    </div>
                  </div>
                  {filteredCatCounts.length===0?(
                    <div style={{color:T.muted,fontSize:13,textAlign:"center",padding:"8px 0"}}>
                      No tasks completed in this period.
                    </div>
                  ):(
                    <div style={{display:"flex",flexDirection:"column",gap:11}}>
                      {filteredCatCounts.map(c=>(
                        <div key={c.id}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
                            <span style={{fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:7,color:T.text}}><CatIcon id={c.id} size={13} color={T.sub}/>{c.label}</span>
                            <span style={{fontSize:12,color:T.sub,fontWeight:600}}>{c.count}</span>
                          </div>
                          <div style={{height:5,background:T.border,borderRadius:100,overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${(c.count/filteredTotal)*100}%`,background:T.text,borderRadius:100,transition:"width .8s ease"}}/>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : null;
            })()}

            <div style={{...card({marginBottom:14}),background:T.text,border:"none"}}>
              <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:darkMode?"#555":"#666",textTransform:"uppercase",marginBottom:8}}>Buddy's Take</div>
              <div style={{fontSize:14,color:T.bg,lineHeight:1.7,fontStyle:"italic"}}>
                {(()=>{
                  const weekTotal=last7.reduce((a,d)=>a+d.count,0);
                  const activeDays=last7.filter(d=>d.count>0).length;
                  const todayCount=last7.find(d=>d.date===todayStr())?.count||0;
                  if(total===0) return `Hey ${userName}, nothing completed yet — but you're here. That already puts you ahead of yesterday's version of you.`;
                  if(weekTotal===0&&total>0) return `${userName}, you've done ${total} tasks total but nothing this week. Time to wake that streak back up.`;
                  if(p3done>0&&!tacklesHighFirst&&p3wait>2) return `${userName}, your high priority tasks are sitting for ${Math.round(p3wait)} days on average. You're doing the easy stuff first. Let's flip that.`;
                  if(p3done>0&&tacklesHighFirst&&p3wait<1) return `${userName}, you tackle your high-priority tasks fast — less than a day on average. That's the discipline. Keep it.`;
                  if(activeDays===7) return `7 days straight, ${userName}. You don't just have goals anymore — you have a system.`;
                  if(todayCount>=3) return `${todayCount} tasks already today, ${userName}? We might be working ourselves out of a job here. Keep going.`;
                  if(bestDay.count>0) return `${bestDay.day} is your best day — ${bestDay.count} tasks on average. Whatever you do that day, do more of it.`;
                  return avgWait>1.5?`Tasks sit for ~${Math.round(avgWait)} days before you tackle them. Decent — but you can go faster, ${userName}.`:`You're moving fast, ${userName}. Tasks barely settle before you're done.`;
                })()}
              </div>
            </div>

            <div style={card()}>
              <button onClick={()=>setHistoryExpanded(e=>!e)} style={{width:"100%",background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",padding:0}}>
                <div style={{...lbl,marginBottom:0}}>Completion History</div>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:12,color:T.sub,fontWeight:600}}>{[...log].reverse().length} tasks</span>
                  <div style={{transform:historyExpanded?"rotate(90deg)":"rotate(0deg)",transition:"transform .25s"}}><Icon name="arrow" size={16} color={T.sub}/></div>
                </div>
              </button>
              {historyExpanded&&(
                <div style={{marginTop:14}}>
                  {recent.length===0
                    ? <div style={{color:T.muted,fontSize:13}}>Complete something first!</div>
                    : <div style={{display:"flex",flexDirection:"column",gap:9}}>
                        {[...log].reverse().map((entry,i)=>{
                          const waited=daysBetween(entry.addedAt,entry.completedAt);
                          return(
                            <div key={entry.id} style={{display:"flex",alignItems:"flex-start",gap:11,paddingBottom:12,borderBottom:i<log.length-1?`1px solid ${T.border}`:"none"}}>
                              <div style={{width:34,height:34,borderRadius:11,background:darkMode?"#252525":"#F4EFE8",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
                                <CatIcon id={entry.category} size={15} color={T.sub}/>
                              </div>
                              <div style={{flex:1,overflow:"hidden"}}>
                                <div style={{fontSize:13,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:T.text}}>{entry.text}</div>
                                <div style={{display:"flex",alignItems:"center",gap:6,marginTop:2,flexWrap:"wrap"}}>
                                  <span className="p-badge" style={{background:darkMode?PRIORITY[entry.priority||2].darkBg:PRIORITY[entry.priority||2].bg,color:PRIORITY[entry.priority||2].color}}>{PRIORITY[entry.priority||2].label}</span>
                                  <span style={{fontSize:11,color:T.muted}}>{formatDate(entry.completedAt)} · {waited===0?"same day":`waited ${waited}d`}</span>
                                </div>
                                {entry.commitment&&(
                                  <div style={{marginTop:6,display:"flex",alignItems:"flex-start",gap:6,background:darkMode?"#1A2818":"#EFF8EC",borderRadius:8,padding:"6px 10px"}}>
                                    <Icon name="check" size={11} color={darkMode?"#6BAA60":"#4A8A40"} strokeWidth={2.5}/>
                                    <span style={{fontSize:11,color:darkMode?"#7ABB70":"#3A6A34",fontStyle:"italic",lineHeight:1.5}}>"{entry.commitment}"</span>
                                  </div>
                                )}
                              </div>
                              <div style={{width:22,height:22,borderRadius:"50%",background:darkMode?"#1A3A1A":"#E8F8EE",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
                                <Icon name="check" size={12} color="#4CAF50" strokeWidth={2.8}/>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                  }
                </div>
              )}
            </div>
          </div>
        )}

        {screen==="main"&&tab==="settings"&&(
          <div className="fade-up" style={{paddingBottom:32}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:24}}>
              <button onClick={()=>setTab("profile")} style={{width:36,height:36,background:T.card,border:`1.5px solid ${T.border}`,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
                <Icon name="arrowLeft" size={18} color={T.sub}/>
              </button>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,fontWeight:400,color:T.text,letterSpacing:1,lineHeight:1.1}}>Settings</div>
            </div>

            <div style={card({marginBottom:14})}>
              <div style={lbl}>Profile</div>
              {editingName?(
                <div style={{display:"flex",gap:8}}>
                  <input value={editNameVal} onChange={e=>setEditNameVal(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&editNameVal.trim()){setUserName(editNameVal.trim());setEditingName(false);}}} autoFocus/>
                  <button style={{...btnP({}),padding:"10px 16px",flexShrink:0}} onClick={()=>{if(editNameVal.trim()){setUserName(editNameVal.trim());setEditingName(false);}}}><Icon name="check" size={16} color={T.btnPtext} strokeWidth={2.5}/></button>
                  <button style={{...btnS({}),padding:"10px 14px",flexShrink:0}} onClick={()=>setEditingName(false)}><Icon name="x" size={15} color={T.text}/></button>
                </div>
              ):(
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div>
                    <div style={{fontSize:16,fontWeight:700,color:T.text}}>{userName}</div>
                    <div style={{fontSize:12,color:T.sub,marginTop:2}}>{persona?.label}</div>
                  </div>
                  <button onClick={()=>{setEditNameVal(userName);setEditingName(true);}} style={{background:darkMode?"#252525":"#F4EFE8",border:"none",borderRadius:10,padding:"8px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,fontSize:13,fontWeight:600,color:T.text}}>
                    <Icon name="edit" size={14} color={T.text}/>Edit
                  </button>
                </div>
              )}
            </div>

            <div style={card({marginBottom:14})}>
              <div style={lbl}>Appearance</div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:40,height:40,borderRadius:13,background:darkMode?"#252525":"#F4EFE8",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Icon name={darkMode?"moon":"sun"} size={20} color={T.text}/>
                  </div>
                  <div>
                    <div style={{fontSize:15,fontWeight:600,color:T.text}}>Dark Mode</div>
                    <div style={{fontSize:12,color:T.sub}}>Easy on the eyes at night</div>
                  </div>
                </div>
                <button className="toggle" style={{background:darkMode?"#3A3A3A":"#E0D8CE",border:`1.5px solid ${darkMode?"#555":T.border}`}} onClick={()=>setDarkMode(d=>!d)}>
                  <div className="toggle-thumb" style={{left:darkMode?"23px":"3px",background:darkMode?"#F6F1EA":"white"}}/>
                </button>
              </div>
            </div>

            <div style={card({marginBottom:14})}>
              <div style={lbl}>Your Profile</div>
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                {[
                  {label:"Procrastinator type",val:persona?.label,icon:"user"},
                  {label:"Biggest blocker",val:BLOCKERS.find(b=>b.id===blocker)?.label,icon:"stop"},
                  {label:"Work style",val:WORK_STYLES.find(w=>w.id===workStyle)?.label,icon:"zap"},
                  {label:"Task style",val:LIST_STYLES.find(l=>l.id===listStyle)?.label,icon:"sort"},
                  {label:"Peak time",val:PEAK_TIMES.find(t=>t.id===peakTime)?.label,icon:"clock"},
                ].map((row,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:12,paddingBottom:12,borderBottom:i<4?`1px solid ${T.border}`:"none"}}>
                    <div style={{width:34,height:34,borderRadius:10,background:darkMode?"#252525":"#F4EFE8",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <Icon name={row.icon} size={16} color={T.sub}/>
                    </div>
                    <div>
                      <div style={{fontSize:11,color:T.muted,fontWeight:600}}>{row.label}</div>
                      <div style={{fontSize:14,fontWeight:600,color:T.text,marginTop:1}}>{row.val||"—"}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={card({marginBottom:14})}>
              <div style={lbl}>Send a Suggestion</div>
              <div style={{fontSize:13,color:T.sub,marginBottom:12,lineHeight:1.6}}>Have an idea that would make Just Go better? Tell us — we read every single one.</div>
              {suggestionSent?(
                <div style={{textAlign:"center",padding:"16px 0"}}>
                  <div style={{fontSize:28,marginBottom:8}}>✉️</div>
                  <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:4}}>Thanks, {userName}!</div>
                  <div style={{fontSize:13,color:T.sub}}>Your suggestion is on its way.</div>
                  <button onClick={()=>{setSuggestionSent(false);setSuggestion("");}} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,marginTop:12,textDecoration:"underline"}}>Send another</button>
                </div>
              ):(
                <>
                  <textarea value={suggestion} onChange={e=>setSuggestion(e.target.value)} placeholder="e.g. I wish there was a way to set recurring tasks…" rows={4}
                    style={{border:`1.5px solid ${T.inputBorder}`,borderRadius:16,padding:"12px 16px",fontFamily:"'DM Sans',sans-serif",fontSize:14,background:T.input,color:T.text,outline:"none",width:"100%",resize:"none",transition:"border-color .2s"}}/>
                  <button style={btnP({width:"100%",justifyContent:"center",marginTop:10,opacity:suggestion.trim()?1:.5})} disabled={!suggestion.trim()}
                    onClick={()=>{const subject=encodeURIComponent("Just Go App Suggestion");const body=encodeURIComponent(`Hi,\n\nHere's my suggestion for Just Go:\n\n${suggestion}\n\n— ${userName}`);window.open(`mailto:hello@justgoapp.com?subject=${subject}&body=${body}`);setSuggestionSent(true);}}>
                    <Icon name="social" size={15} color={T.btnPtext}/> Send suggestion
                  </button>
                </>
              )}
            </div>

            <div style={card({marginBottom:14})}>
              <div style={lbl}>About</div>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {[{label:"App",val:"Just Go"},{label:"Version",val:"1.0.0 (beta)"},{label:"Made for",val:"People who struggle to start"}].map((r,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingBottom:i<2?10:0,borderBottom:i<2?`1px solid ${T.border}`:"none"}}>
                    <span style={{fontSize:13,color:T.sub}}>{r.label}</span>
                    <span style={{fontSize:13,fontWeight:600,color:T.text}}>{r.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={card({marginBottom:14,border:`1.5px solid ${darkMode?"#3A1A1A":"#F0D8D8"}`})}>
              <div style={{...lbl,color:"#D46060"}}>Danger Zone</div>
              <button style={{...btnS({width:"100%",justifyContent:"center"}),color:"#D46060",borderColor:"#D46060",marginBottom:10}} onClick={()=>{setScreen("onboarding");setStep(0);setPersona(null);setBlocker(null);setWorkStyle(null);setListStyle(null);setPeakTime(null);}}>
                Retake the survey
              </button>
              <button style={{...btnS({width:"100%",justifyContent:"center"}),color:"#D46060",borderColor:"#D46060"}} onClick={()=>{
                if(window.confirm("Reset all your data? This can't be undone.")){
                  ["jg_userName","jg_persona","jg_blocker","jg_workStyle","jg_listStyle","jg_peakTime","jg_screen","jg_tasks","jg_log","jg_streak","jg_darkMode","jg_frictionLog","jg_profilePhoto","jg_bestTime","jg_customDuration"].forEach(k=>localStorage.removeItem(k));
                  setLog([]);setTasks([]);setStreak({current:0,longest:0,lastDate:null});setFrictionLog([]);setTodayTask(null);setProfilePhoto(null);setBestTime(null);
                  setScreen("onboarding");setStep(0);setPersona(null);setBlocker(null);setWorkStyle(null);setListStyle(null);setPeakTime(null);setUserName("");
                  buddy("Fresh start. Let's build something better.");
                }
              }}>Reset all data</button>
            </div>
          </div>
        )}

        {showConfetti && Array.from({length:40},(_,i)=>{
          const colors=["#FF6B35","#4CAF50","#5B9BD5","#D4A843","#9B7DD4","#D46060","#F6F1EA"];
          const left = Math.random()*100;
          const delay = Math.random()*0.8;
          const dur = 1.8+Math.random()*1.2;
          const size = 6+Math.random()*10;
          const shape = Math.random()>0.5?"50%":"2px";
          return <div key={i} className="confetti-piece" style={{left:`${left}vw`,width:size,height:size,background:colors[i%colors.length],borderRadius:shape,animationDuration:`${dur}s`,animationDelay:`${delay}s`}}/>;
        })}

        {screen==="timer"&&(()=>{
          const cat = todayTask?.category||"work";
          const catColors = {work:"#5B9BD5",health:"#D46060",learning:"#D4A843",life:"#4CAF50",creative:"#9B7DD4",social:"#FF6B35"};
          const ringColor = seconds<30?"#FF6B35":seconds<customDuration*.25?"#D4A843":(catColors[cat]||"#5B9BD5");
          const bgColor = darkMode?"#252525":{work:"#E8F4FD",health:"#FDE8E8",learning:"#FDF6E8",life:"#E8F8EE",creative:"#EEE8FD",social:"#FFF0E8"}[cat]||"#F4EFE8";
          const pct = seconds/customDuration;
          const r = 100;
          const circ = 2*Math.PI*r;
          return(
            <div className="pop-in" style={{textAlign:"center",paddingTop:40,paddingBottom:32}}>
              <div style={{fontSize:10,color:T.muted,fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Focus Sprint</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,fontWeight:400,color:T.text,marginBottom:28,lineHeight:1.1,letterSpacing:.5,maxWidth:280,margin:"0 auto 28px"}}>{todayTask?.text}</div>
              <div style={{position:"relative",width:240,height:240,margin:"0 auto 14px"}}>
                <div style={{position:"absolute",inset:20,borderRadius:"50%",background:bgColor,transition:"background .5s"}}/>
                <svg width="240" height="240" style={{position:"absolute",inset:0,transform:"rotate(-90deg)"}}>
                  <circle cx="120" cy="120" r={r} fill="none" stroke={darkMode?"#2A2A2A":"#E8E0D4"} strokeWidth="14"/>
                  <circle cx="120" cy="120" r={r} fill="none" stroke={ringColor} strokeWidth="14" strokeDasharray={circ} strokeDashoffset={circ*(1-pct)} strokeLinecap="round" style={{transition:"stroke-dashoffset 1s linear,stroke .5s"}}/>
                </svg>
                <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6}}>
                  <div style={{opacity:.7}}>
                    <Icon name={{work:"work",health:"health",learning:"book",life:"home",creative:"creative",social:"social"}[cat]||"work"} size={32} color={ringColor} strokeWidth={1.5}/>
                  </div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:44,fontWeight:800,color:seconds<30?"#FF6B35":T.text,lineHeight:1,transition:"color .5s"}}>{fmt(seconds)}</div>
                  <div style={{fontSize:10,color:T.muted,fontWeight:700,letterSpacing:1}}>REMAINING</div>
                </div>
                {[0,60,120,180,240,300].map((deg,i)=>(
                  <div key={i} style={{position:"absolute",width:6,height:6,borderRadius:"50%",background:ringColor,opacity:pct>i/6?.6:.15,top:"50%",left:"50%",transform:`rotate(${deg}deg) translate(0,-115px)`,transformOrigin:"0 0",transition:"opacity .5s"}}/>
                ))}
              </div>
              <div style={{fontSize:13,color:T.muted,marginBottom:28,height:20}}>
                {pct>=.75?"Just getting started — stay with it.":pct>=.5?"Making progress — keep going.":pct>=.25?"More than halfway — don't stop now!":"Almost done — finish strong! 💪"}
              </div>
              <button style={btnP({width:"100%",justifyContent:"center",marginBottom:10,background:"#4CAF50",fontSize:15})} onClick={markDoneEarly}>
                <Icon name="check" size={17} color="white" strokeWidth={2.5}/> Task Complete — Mark Done
              </button>
              <button style={btnS({width:"100%",justifyContent:"center"})} onClick={reset}>
                <Icon name="stop" size={14} color={T.text}/> Stop & go back
              </button>
            </div>
          );
        })()}

        {screen==="done"&&(
          <div className="pop-in" style={{textAlign:"center",paddingTop:46}}>
            <div style={{width:80,height:80,borderRadius:"50%",overflow:"hidden",border:`2px solid ${T.border}`,margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",background:darkMode?"#252525":T.bg}}>
              {profilePhoto
                ? <img src={profilePhoto} alt="you" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                : <Icon name="party" size={40} color="#FF6B35" strokeWidth={1.6}/>
              }
            </div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:52,fontWeight:400,color:T.text,marginBottom:8,lineHeight:1,letterSpacing:1}}>You did it, {userName}!</div>
            {todayTask&&(
              <div style={{marginBottom:16,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:"#4CAF50",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Icon name="check" size={11} color="white" strokeWidth={3}/>
                </div>
                <span className="strike" style={{fontSize:15,color:T.muted,fontWeight:500}}>{todayTask.text}</span>
              </div>
            )}
            <div style={{color:T.sub,fontSize:15,marginBottom:16,lineHeight:1.7}}>Task complete.<br/>Keep going or call it a win.</div>
            {streak.current>1&&(
              <div style={{background:"#FF6B35",color:"white",borderRadius:100,padding:"9px 20px",marginBottom:14,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",gap:7}}>
                <Icon name="fire" size={14} color="white" strokeWidth={2}/> {streak.current} day streak!
              </div>
            )}
            <div style={{background:T.text,color:T.bg,borderRadius:16,padding:"13px 18px",marginBottom:20,fontSize:14,fontWeight:500,lineHeight:1.6,fontStyle:"italic"}}>
              {doneMessage}
            </div>
            {!showFrictionLog?(
              <button onClick={()=>setShowFrictionLog(true)} style={{background:"none",border:`1.5px dashed ${T.border}`,borderRadius:14,padding:"11px 20px",cursor:"pointer",fontSize:13,color:T.sub,marginBottom:20,width:"100%"}}>
                What almost stopped you? (optional)
              </button>
            ):(
              <div style={{...card({marginBottom:20,textAlign:"left"})}}>
                <div style={{fontSize:12,color:T.sub,fontWeight:600,marginBottom:8}}>What almost stopped you from starting?</div>
                <input placeholder="e.g. I kept checking my phone first…" value={frictionAnswer} onChange={e=>setFrictionAnswer(e.target.value)} style={{borderRadius:12,marginBottom:8}}/>
                <button style={btnP({width:"100%",justifyContent:"center",fontSize:13,padding:"10px"})} onClick={()=>{
                  if(frictionAnswer.trim()){setFrictionLog(prev=>[...prev,{text:frictionAnswer.trim(),date:todayStr(),task:todayTask?.text||""}]);setFrictionAnswer("");}
                  setShowFrictionLog(false);
                  buddy("Self-awareness is the first step. You're building it.");
                }}>Save & continue</button>
              </div>
            )}
            <div style={{display:"flex",gap:10,justifyContent:"center"}}>
              <button style={btnP({})} onClick={()=>{setShowFrictionLog(false);startTimer();}}><Icon name="clock" size={15} color={T.btnPtext} strokeWidth={2}/> Keep Going</button>
              <button style={btnS({})} onClick={()=>{setShowFrictionLog(false);reset();}}>Done for now</button>
            </div>
          </div>
        )}
      </div>

      {screen==="main"&&tab!=="settings"&&(
        <div style={{position:"fixed",bottom:0,left:0,right:0,background:T.tabbar,borderTop:`1.5px solid ${T.tabborder}`,display:"flex",zIndex:100,transition:"background .3s"}}>
          {[{id:"home",icon:"home",label:"Home"},{id:"profile",icon:"user",label:"Profile"}].map(t=>(
            <button key={t.id} className={`tabbtn${tab===t.id?" on":""}`} onClick={()=>setTab(t.id)} style={{color:tab===t.id?T.text:T.muted}}>
              <Icon name={t.icon} size={22} color={tab===t.id?T.text:T.muted} strokeWidth={tab===t.id?2.2:1.8}/>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
