import React, { useState, useRef, useCallback, useEffect } from "react";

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

// ── Zenr Logo ─────────────────────────────────────────────────────────────────
const ZenrLogo = ({ size = 72, dark = false }) => {
  const c = dark
    ? { shadow:"#1c1c1c", s1:"#ebe7d4", s2:"#2a2a2a", accent:"#12c6ff", s3:"#ebe7d4", top:"#fff9f9", text:"#fff9f9" }
    : { shadow:"#d8d2c6", s1:"#111", s2:"#e8e4da", accent:"#12c6ff", s3:"#111", top:"#e8e4da", text:"#111" };
  const w = size * 0.72;
  const h = size * 1.3;
  return (
    <svg width={w} height={h} viewBox="0 0 72 130" style={{display:"block"}}>
      <ellipse cx="36" cy="92" rx="30" ry="7"   fill={c.shadow}/>
      <ellipse cx="36" cy="81" rx="26" ry="10"  fill={c.s1}/>
      <ellipse cx="36" cy="63" rx="20" ry="9"   fill={c.s2} stroke={dark?"#383838":"#c8c4ba"} strokeWidth="0.9"/>
      <ellipse cx="36" cy="46" rx="14" ry="8"   fill={c.accent}/>
      <ellipse cx="36" cy="31" rx="9"  ry="7"   fill={c.s3}/>
      <ellipse cx="36" cy="18" rx="5"  ry="5"   fill={c.top} stroke={dark?"#383838":"#c8c4ba"} strokeWidth="0.8"/>
      <text x="36" y="120" dx="4" textAnchor="middle" fontFamily="'DM Sans',sans-serif" fontSize="16" fontWeight="300" fill={c.text} letterSpacing="8">zenr</text>
    </svg>
  );
};

export default function App() {
  const [step, setStep] = useState(0);
  const [userName, setUserName] = useState("");
  const [persona, setPersona] = useState(null);
  const [blocker, setBlocker] = useState(null);
  const [workStyle, setWorkStyle] = useState(null);
  const [listStyle, setListStyle] = useState(null);
  const [peakTime, setPeakTime] = useState(null);

  const [screen, setScreen] = useState("splash");
  const [showSplash, setShowSplash] = useState(true);
  const [tab, setTab] = useState("home");
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [todayTask, setTodayTask] = useState(null);

  const [spinning, setSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState(null);
  const [seconds, setSeconds] = useState(120);
  const [buddyMsg, setBuddyMsg] = useState("");
  const [buddyVisible, setBuddyVisible] = useState(false);
  const [log, setLog] = useState([]);
  const [streak, setStreak] = useState({current:0,longest:0,lastDate:null});
  const [streakBanner, setStreakBanner] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [editNameVal, setEditNameVal] = useState("");
  const [draggingId, setDraggingId] = useState(null);
  const [chartView, setChartView] = useState("week");
  const [focusView, setFocusView] = useState("week");
  const [historyExpanded, setHistoryExpanded] = useState(false);
  const [microSteps, setMicroSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [generatingSteps, setGeneratingSteps] = useState(false);
  const [challengeSeconds, setChallengeSeconds] = useState(0);
  const [bestTime, setBestTime] = useState(null);
  const [challengeRunning, setChallengeRunning] = useState(false);
  const challengeRef = useRef(null);
  const [deadlineMinutes, setDeadlineMinutes] = useState(10);
  const [deadlineActive, setDeadlineActive] = useState(false);
  const [deadlineLeft, setDeadlineLeft] = useState(0);
  const deadlineRef = useRef(null);
  const [difficulty] = useState("medium");
  const [shieldAvailable, setShieldAvailable] = useState(true);
  const [shieldUsed, setShieldUsed] = useState(false);
  const [newTaskPriority, setNewTaskPriority] = useState(2);
  const [suggestion, setSuggestion] = useState("");
  const [suggestionSent, setSuggestionSent] = useState(false);
  const [commitText, setCommitText] = useState("");
  const [committed, setCommitted] = useState(false);
  const [showFrictionLog, setShowFrictionLog] = useState(false);
  const [tinyWinEnabled, setTinyWinEnabled] = useState(true);
  const [showLevelModal, setShowLevelModal] = useState(false);
  const [profileTab, setProfileTab] = useState("profile");
  const [catView, setCatView] = useState("all");
  const [weeklyGoalMins, setWeeklyGoalMins] = useState(360);
  const [editingWeeklyGoal, setEditingWeeklyGoal] = useState(false);
  const [weeklyGoalInput, setWeeklyGoalInput] = useState("");
  const [frictionAnswer, setFrictionAnswer] = useState("");
  const [frictionLog, setFrictionLog] = useState([]);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const photoInputRef = useRef(null);
  const [customDuration, setCustomDuration] = useState(600);
  const [showDurationPicker, setShowDurationPicker] = useState(false);
  const [customInputVal, setCustomInputVal] = useState("");
  const [doneMessage, setDoneMessage] = useState("");
  const [lastSessionMins, setLastSessionMins] = useState(0);

  const timerRef = useRef(null);
  const spinRef = useRef(null);

  const drag = useDragSort(tasks, setTasks);

  // ── Splash screen auto-dismiss ─────────────────────────────────────────────
  // ── localStorage persistence ───────────────────────────────────────────────
  useEffect(() => {
    try {
      const saved = localStorage.getItem("zenr_state");
      if (saved) {
        const s = JSON.parse(saved);
        if (s.userName) setUserName(s.userName);
        if (s.persona) setPersona(s.persona);
        if (s.blocker) setBlocker(s.blocker);
        if (s.workStyle) setWorkStyle(s.workStyle);
        if (s.listStyle) setListStyle(s.listStyle);
        if (s.peakTime) setPeakTime(s.peakTime);
        if (s.log) setLog(s.log);
        if (s.tasks) setTasks(s.tasks);
        if (s.streak) setStreak(s.streak);
        if (s.darkMode !== undefined) setDarkMode(s.darkMode);
        if (s.frictionLog) setFrictionLog(s.frictionLog);
        if (s.bestTime !== undefined) setBestTime(s.bestTime);
        if (s.weeklyGoalMins) setWeeklyGoalMins(s.weeklyGoalMins);
        if (s.tinyWinEnabled !== undefined) setTinyWinEnabled(s.tinyWinEnabled);
        if (s.screen && s.screen !== "splash") setScreen(s.screen === "onboarding" ? "onboarding" : "main");
      }
    } catch(e) { console.error("Failed to load state", e); }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("zenr_state", JSON.stringify({
        userName, persona, blocker, workStyle, listStyle, peakTime,
        log, tasks, streak, darkMode, frictionLog, bestTime,
        weeklyGoalMins, tinyWinEnabled,
        screen: screen === "splash" ? "onboarding" : screen,
      }));
    } catch(e) {}
  }, [userName, persona, blocker, workStyle, listStyle, peakTime, log, tasks, streak, darkMode, frictionLog, bestTime, weeklyGoalMins, tinyWinEnabled, screen]);

  useEffect(() => {
    const t = setTimeout(() => setScreen(s => s === "splash" ? "onboarding" : s), 2200);
    return () => clearTimeout(t);
  }, []);

  const T = darkMode ? {
    bg:"#0a0a0a",card:"#141414",border:"#222222",text:"#fff9f9",sub:"#888",muted:"#444",
    input:"#1a1a1a",inputBorder:"#2a2a2a",btnPbg:"#12c6ff",btnPtext:"#000000",
    tabbar:"#0a0a0a",tabborder:"#1e1e1e",lbl:"#444",
    pill:"#141414",pillHover:"#1e1e1e",spinBg:"#0a0a14",
    accent:"#12c6ff",accentText:"#000",
  } : {
    bg:"#fff9f9",card:"#ffffff",border:"#ebe7d4",text:"#111111",sub:"#8A827A",muted:"#C0B8B0",
    input:"#ffffff",inputBorder:"#ebe7d4",btnPbg:"#111111",btnPtext:"#fff9f9",
    tabbar:"#ffffff",tabborder:"#ebe7d4",lbl:"#AFA8A0",
    pill:"#fff9f9",pillHover:"#f4f0e8",spinBg:"#f0f8ff",
    accent:"#12c6ff",accentText:"#000",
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
        if(s<=1){clearInterval(timerRef.current);completeTask(dur);setScreen("done");try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch{}return 0;}
        return s-1;
      });
    },1000);
  };

  const quickDone = () => {
    completeTask(customDuration);
    try{navigator.vibrate&&navigator.vibrate([100,50,100]);}catch{}
    setScreen("done");
  };

  const markDoneEarly = () => {
    clearInterval(timerRef.current);
    const elapsed = customDuration - seconds;
    completeTask(elapsed);
    try{navigator.vibrate&&navigator.vibrate([100,50,100]);}catch{}
    setScreen("done");
  };

  const apiHeaders = { "Content-Type":"application/json", "anthropic-dangerous-direct-browser-access":"true" };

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
          system:`You help people who fear failure start tasks by breaking them into 3 tiny, concrete, anxiety-free first steps. Return ONLY a JSON array of exactly 3 strings. Rules: each step must be specific to the ACTUAL task (not generic), physically doable in under 2 minutes, and feel impossible to fail. Think about what the task literally requires — a workout task needs physical actions, a reading task needs reading actions, a work task needs work actions. Never suggest steps from the wrong domain. No preamble, no markdown, just the JSON array.`,
          messages:[{role:"user",content:`Break this task into 3 tiny concrete first steps: "${taskText}"`}]
        })
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || '["Get set up","Take the first action","Keep going for 1 min"]';
      const clean = text.replace(/```json|```/g,"").trim();
      const steps = JSON.parse(clean);
      setMicroSteps(Array.isArray(steps)?steps.slice(0,3):["Get set up","Take the first action","Keep going for 1 min"]);
    } catch {
      setMicroSteps(["Get set up","Take the first action","Keep going for 1 min"]);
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
    completeTask(challengeSeconds);
    setScreen("done");
  };

  const startDeadline = () => {
    const secs = deadlineMinutes * 60;
    setDeadlineLeft(secs);
    setDeadlineActive(true);
    buddy(bMsg("start"));
    deadlineRef.current = setInterval(()=>{
      setDeadlineLeft(s=>{
        if(s<=1){ clearInterval(deadlineRef.current); setDeadlineActive(false); completeTask(secs); setScreen("done"); return 0; }
        return s-1;
      });
    },1000);
  };

  const completeTask = (usedSeconds) => {
    const td=todayStr();
    const focusMins = usedSeconds != null ? Math.max(0, Math.round(usedSeconds / 60)) : 0;
    const entry={id:Date.now(),text:todayTask?.text||"Task",completedAt:td,addedAt:todayTask?.addedAt||td,category:todayTask?.category||"work",priority:todayTask?.priority||2,commitment:committed&&commitText.trim()?commitText.trim():null,focusMins};
    setLastSessionMins(focusMins);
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

  // ── Focus time helpers ─────────────────────────────────────────────────────
  const fmtFocus = (mins) => {
    if (mins < 60) return { num: mins, unit: "min" };
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (m === 0) return { num: h, unit: h === 1 ? "hr" : "hrs" };
    return { num: `${h}h ${m}m`, unit: "" };
  };
  const now = new Date();
  const focusMinsForPeriod = (period) => {
    const filtered = log.filter(x => {
      if (period === "day") return x.completedAt === todayStr();
      if (period === "week") { const d=new Date(now); d.setDate(d.getDate()-6); return x.completedAt>=d.toISOString().slice(0,10); }
      if (period === "month") { const d=new Date(now); d.setDate(d.getDate()-29); return x.completedAt>=d.toISOString().slice(0,10); }
      return true;
    });
    return filtered.reduce((a,x)=>a+(x.focusMins||0),0);
  };
  const focusDisplay = fmtFocus(focusMinsForPeriod(focusView));
  const focusSessionCount = log.filter(x => {
    if (focusView === "day") return x.completedAt === todayStr();
    if (focusView === "week") { const d=new Date(now); d.setDate(d.getDate()-6); return x.completedAt>=d.toISOString().slice(0,10); }
    if (focusView === "month") { const d=new Date(now); d.setDate(d.getDate()-29); return x.completedAt>=d.toISOString().slice(0,10); }
    return true;
  }).length;
  const focusViewLabel = {day:"today",week:"this week",month:"this month",total:"all time"}[focusView];
  const focusPctChange = (() => {
    if (focusView === "total") return null;
    const curr = focusMinsForPeriod(focusView);
    const days = focusView==="day"?1:focusView==="week"?7:30;
    const prevFiltered = log.filter(x => {
      const d1=new Date(now); d1.setDate(d1.getDate()-(days*2));
      const d2=new Date(now); d2.setDate(d2.getDate()-days);
      return x.completedAt>=d1.toISOString().slice(0,10) && x.completedAt<d2.toISOString().slice(0,10);
    });
    const prev = prevFiltered.reduce((a,x)=>a+(x.focusMins||0),0);
    if (prev===0) return null;
    return Math.round(((curr-prev)/prev)*100);
  })();
  const hourOfDay = new Date().getHours();
  const greetingText = hourOfDay < 12 ? "Good morning" : hourOfDay < 17 ? "Good afternoon" : "Good evening";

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
  const p2done = log.filter(x=>x.priority===2).length;
  const p3wait = log.filter(x=>x.priority===3).reduce((a,x)=>a+Math.max(0,daysBetween(x.addedAt,x.completedAt)),0)/(log.filter(x=>x.priority===3).length||1);
  const p2wait = log.filter(x=>x.priority===2).reduce((a,x)=>a+Math.max(0,daysBetween(x.addedAt,x.completedAt)),0)/(log.filter(x=>x.priority===2).length||1);
  const p1wait = log.filter(x=>x.priority===1).reduce((a,x)=>a+Math.max(0,daysBetween(x.addedAt,x.completedAt)),0)/(log.filter(x=>x.priority===1).length||1);
  const fastestPriority = p3done>0&&(p3wait<=p2wait||p2done===0)&&(p3wait<=p1wait||p1done===0)?"high":p2done>0&&(p2wait<=p3wait||p3done===0)&&(p2wait<=p1wait||p1done===0)?"medium":"low";
  const tacklesHighFirst = fastestPriority==="high";
  const dayTotals = Array.from({length:7},(_,i)=>{
    const dayName = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][i];
    const dayFull = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][i];
    const count = log.filter(x=>new Date(x.completedAt).getDay()===i).length;
    return {day:dayName,dayFull,count};
  });
  const bestDay = dayTotals.reduce((a,b)=>b.count>a.count?b:a,{day:"—",dayFull:"—",count:0});
  const keptCommitments = log.filter(x=>x.commitment).length;
  const longestSessionMins = log.reduce((max,x)=>Math.max(max,x.focusMins||0),0);
  const priorityDist = [3,2,1].map(p=>({p,count:log.filter(x=>x.priority===p).length}));

  // ── XP system ─────────────────────────────────────────────────────────────
  const XP_LEVELS = [
    {level:1,name:"Rookie",xp:0,badge:null},
    {level:2,name:"Wanderer",xp:500,badge:"🌱"},
    {level:3,name:"Apprentice",xp:1500,badge:"⚡"},
    {level:4,name:"Warrior",xp:3000,badge:"🛡"},
    {level:5,name:"Challenger",xp:6000,badge:"🎯"},
    {level:6,name:"Elite",xp:10000,badge:"💎"},
    {level:7,name:"Veteran",xp:15000,badge:"🔥"},
    {level:8,name:"Champion",xp:22000,badge:"🏆"},
    {level:9,name:"Legend",xp:32000,badge:"⭐"},
    {level:10,name:"Zenr Master",xp:50000,badge:"👑"},
  ];
  const totalXP = log.reduce((acc,x)=> acc + 100 + (x.focusMins||0) + (streak.current*10), 0);
  const currentLevelObj = [...XP_LEVELS].reverse().find(l=>totalXP>=l.xp) || XP_LEVELS[0];
  const nextLevelObj = XP_LEVELS.find(l=>l.level===currentLevelObj.level+1);
  const xpIntoLevel = totalXP - currentLevelObj.xp;
  const xpNeeded = nextLevelObj ? nextLevelObj.xp - currentLevelObj.xp : 1;
  const xpPct = nextLevelObj ? Math.min(100, Math.round((xpIntoLevel/xpNeeded)*100)) : 100;
  const sessionsToNextLevel = nextLevelObj ? Math.ceil((nextLevelObj.xp - totalXP) / 150) : 0;

  // ── Weekly goal & best week ────────────────────────────────────────────────
  const thisWeekMins = focusMinsForPeriod("week");
  const lastWeekMins = (() => {
    const d1=new Date(now); d1.setDate(d1.getDate()-14);
    const d2=new Date(now); d2.setDate(d2.getDate()-7);
    return log.filter(x=>x.completedAt>=d1.toISOString().slice(0,10)&&x.completedAt<d2.toISOString().slice(0,10)).reduce((a,x)=>a+(x.focusMins||0),0);
  })();
  const bestWeekMins = (() => {
    let best = 0;
    for(let w=0; w<52; w++){
      const wEnd = new Date(now); wEnd.setDate(now.getDate()-(w*7));
      const wStart = new Date(wEnd); wStart.setDate(wEnd.getDate()-6);
      const mins = log.filter(x=>x.completedAt>=wStart.toISOString().slice(0,10)&&x.completedAt<=wEnd.toISOString().slice(0,10)).reduce((a,x)=>a+(x.focusMins||0),0);
      if(mins>best) best=mins;
    }
    return best;
  })();
  const weekGoalPct = Math.min(100, Math.round((thisWeekMins/weeklyGoalMins)*100));
  const fmtMins = (m) => { if(m<60) return `${m}m`; const h=Math.floor(m/60); const min=m%60; return min===0?`${h}h`:`${h}h ${min}m`; };

  // ── Sparkline data (last 6 weeks focus mins per week) ─────────────────────
  const sparkWeeks = Array.from({length:7},(_,i)=>{
    const wEnd=new Date(now); wEnd.setDate(now.getDate()-(6-i)*7);
    const wStart=new Date(wEnd); wStart.setDate(wEnd.getDate()-6);
    return log.filter(x=>x.completedAt>=wStart.toISOString().slice(0,10)&&x.completedAt<=wEnd.toISOString().slice(0,10)).reduce((a,x)=>a+(x.focusMins||0),0);
  });
  const sparkMax = Math.max(...sparkWeeks, 1);
  const sparkPoints = sparkWeeks.map((v,i)=>`${(i/6)*186},${44-Math.round((v/sparkMax)*40)}`).join(" ");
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
        style={{background:isSelected?(darkMode?"#001a2a":"#edfaff"):undefined,cursor:"pointer",borderLeft:`3px solid ${pr.color}`,paddingLeft:8}}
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
            ? <div style={{width:20,height:20,borderRadius:"50%",background:"#12c6ff",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="check" size={11} color="#000" strokeWidth={3}/></div>
            : <div style={{opacity:.45}}><CatIcon id={t.category} size={14} color={T.text}/></div>
          }
        </div>
        <div style={{overflow:"hidden",flex:1}}>
          <div style={{fontSize:13,fontWeight:isSelected?700:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:isSelected?"#12c6ff":T.text}}>{t.text}</div>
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
          {isSelected&&<span style={{fontSize:9,color:"#12c6ff",fontWeight:800,letterSpacing:.5}}>ON</span>}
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
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@200;300;400;500;600;700&family=Syne:wght@700;800&family=Nunito:wght@700;800&family=Bebas+Neue&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .fade-up{animation:fu .38s ease forwards;}
        .pop-in{animation:pi .42s cubic-bezier(.34,1.56,.64,1) forwards;}
        @keyframes fu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pi{from{opacity:0;transform:scale(.78)}to{opacity:1;transform:scale(1)}}
        .jig{animation:jig .11s infinite alternate;}
        @keyframes jig{from{transform:translateX(-4px) rotate(-1deg)}to{transform:translateX(4px) rotate(1deg)}}
        .bar{border-radius:4px 4px 0 0;transition:height .7s cubic-bezier(.34,1.56,.64,1);}
        ::-webkit-scrollbar{width:0;}
        .opt-card{border:1.5px solid ${T.border};border-radius:14px;padding:14px 18px;cursor:pointer;background:${T.card};transition:border-color .15s,background .15s;display:flex;align-items:center;gap:12px;}
        .opt-card:hover{border-color:${T.text};}
        .opt-card.sel{border-color:${T.text};background:${darkMode?"#1a1a1a":"#f4f0e8"};}
        .opt-dot{width:8px;height:8px;border-radius:50%;border:1.5px solid ${T.muted};flex-shrink:0;transition:background .15s,border-color .15s;}
        input{border:1.5px solid ${T.inputBorder};border-radius:100px;padding:11px 18px;font-family:'DM Sans',sans-serif;font-size:14px;background:${T.input};color:${T.text};outline:none;transition:border-color .2s;width:100%;}
        input:focus{border-color:${T.text};}
        ::placeholder{color:${T.muted};}
        .tabbtn{flex:1;padding:13px 0 11px;background:none;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:10px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:3px;color:${T.muted};transition:color .2s;letter-spacing:.5px;text-transform:uppercase;}
        .tabbtn.on{color:${T.text};}
        .tpill{background:transparent;border:none;border-bottom:1px solid ${T.border};border-radius:0;padding:11px 0;display:flex;align-items:center;justify-content:space-between;gap:8px;transition:none;}
        .tpill:hover{background:${darkMode?"#1a1a1a":"#f9f6f0"};}
        .tpill:last-child{border-bottom:none;}
        .tpill.dragging{opacity:.4;}
        .tpill.dragover{background:${darkMode?"#222":"#f0ece4"};}
        .p-badge{border-radius:6px;padding:2px 7px;font-size:10px;font-weight:800;letter-spacing:.5px;display:inline-flex;align-items:center;gap:3px;}
        .p-btn{border:none;border-radius:8px;padding:5px 10px;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:800;cursor:pointer;transition:opacity .15s,transform .1s;letter-spacing:.3px;}
        .p-btn:hover{transform:scale(1.05);}
        .grip-handle{cursor:grab;touch-action:none;padding:2px 4px;color:${T.muted};display:flex;align-items:center;}
        .grip-handle:active{cursor:grabbing;}
        .confetti-piece{position:fixed;width:10px;height:10px;top:-10px;animation:confetti-fall linear forwards;border-radius:2px;z-index:500;pointer-events:none;}
        @keyframes confetti-fall{0%{transform:translateY(0) rotate(0deg);opacity:1;}100%{transform:translateY(110vh) rotate(720deg);opacity:0;}}
        @keyframes strikethrough{from{width:0}to{width:100%}}
        .strike{position:relative;display:inline-block;}
        .strike::after{content:'';position:absolute;left:0;top:50%;height:3px;background:#12c6ff;border-radius:2px;animation:strikethrough .5s ease forwards;animation-delay:.2s;width:0;}
        .toggle{width:44px;height:24px;border-radius:100px;border:none;cursor:pointer;position:relative;transition:background .3s;flex-shrink:0;}
        .toggle-thumb{width:18px;height:18px;border-radius:50%;background:white;position:absolute;top:3px;transition:left .3s;}
        .task-select-btn{background:none;border:none;cursor:pointer;padding:4px 6px;border-radius:8px;display:flex;align-items:center;transition:background .15s;}
        .task-select-btn:hover{background:${darkMode?"#1e1e1e":"#f4f0e8"};}
        .splash-logo{animation:splash-in .9s cubic-bezier(.34,1.56,.64,1) forwards;}
        .splash-text{animation:splash-text 1s ease forwards;animation-delay:.3s;opacity:0;}
        .splash-fade{animation:splash-out .6s ease forwards;}
        @keyframes splash-in{from{opacity:0;transform:translateY(20px) scale(0.85)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes splash-text{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes splash-out{from{opacity:1}to{opacity:0}}
      `}</style>

      {/* ── SPLASH SCREEN ── */}
      {showSplash&&(
        <div
          className={screen!=="splash"?"splash-fade":""}
          onAnimationEnd={()=>{ if(screen!=="splash") setShowSplash(false); }}
          style={{position:"fixed",inset:0,background:"#fff9f9",zIndex:1000,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:0}}>
          <div className="splash-logo">
            <ZenrLogo size={100} dark={false}/>
          </div>
          <div className="splash-text" style={{fontSize:11,color:"#C0B8B0",fontWeight:600,letterSpacing:2,textTransform:"uppercase",marginTop:8}}>
            stop thinking. start doing.
          </div>
        </div>
      )}

      <div style={{position:"fixed",top:20,left:"50%",transform:`translateX(-50%) translateY(${streakBanner?"0":"-90px"})`,opacity:streakBanner?1:0,transition:"transform .5s cubic-bezier(.34,1.56,.64,1),opacity .3s",background:"#12c6ff",color:"#000",padding:"10px 22px",borderRadius:100,fontWeight:700,fontSize:13,zIndex:300,whiteSpace:"nowrap",pointerEvents:"none",display:"flex",alignItems:"center",gap:7}}>
        <Icon name="fire" size={15} color="#000" strokeWidth={2}/>{streak.current} day streak!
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
                <div style={{display:"flex",justifyContent:"center",marginBottom:18}}>
                  <ZenrLogo size={80} dark={darkMode}/>
                </div>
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
                <div style={{marginBottom:28}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:26,fontWeight:800,color:T.text,lineHeight:1.25,marginBottom:6,paddingBottom:2}}>{q}</div>
                  <div style={{fontSize:13,color:T.muted}}>{sub}</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {opts.map(o=>(
                    <div key={o.id} className={`opt-card${val===o.id?" sel":""}`} onClick={()=>set(o.id)}>
                      <div className="opt-dot" style={{borderColor:val===o.id?T.text:T.muted,background:val===o.id?"#12c6ff":"transparent"}}/>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:700,fontSize:15,color:T.text,marginBottom:1}}>{o.label}</div>
                        <div style={{fontSize:12,color:T.muted}}>{o.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {step===5&&(
              <div>
                <div style={{marginBottom:28}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:26,fontWeight:800,color:T.text,lineHeight:1.25,marginBottom:6}}>When are you most productive?</div>
                  <div style={{fontSize:13,color:T.muted}}>We'll time buddy check-ins around your peak.</div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
                  {PEAK_TIMES.map(t=>(
                    <div key={t.id} className={`opt-card${peakTime===t.id?" sel":""}`} style={{flexDirection:"column",alignItems:"flex-start",gap:6,padding:"16px 18px"}} onClick={()=>{setPeakTime(t.id);setStep(6);}}>
                      <div style={{fontWeight:700,fontSize:15,color:T.text}}>{t.label}</div>
                      <div style={{fontSize:11,color:T.muted}}>{t.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step===6&&(
              <div style={{textAlign:"center",paddingTop:12}}>
                <div style={{display:"flex",justifyContent:"center",margin:"0 auto 18px"}}>
                  <ZenrLogo size={64} dark={darkMode}/>
                </div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:42,fontWeight:400,color:T.text,marginBottom:8,letterSpacing:1}}>You're all set, {userName}!</div>
                <div style={{fontSize:14,color:T.sub,lineHeight:1.75,marginBottom:24}}>
                  We've customized Zenr for <b style={{color:T.text}}>{persona?.label}</b><br/>who {blocker==="fear"?"fears failing":blocker==="perfectionism"?"needs things perfect":blocker==="overwhelm"?"gets overwhelmed":"gets bored easily"}.
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",marginBottom:28}}>
                  {[WORK_STYLES.find(w=>w.id===workStyle),LIST_STYLES.find(l=>l.id===listStyle),PEAK_TIMES.find(t=>t.id===peakTime)].filter(Boolean).map((x,i)=>(
                    <span key={i} style={{background:darkMode?"#252525":"#EAE4DA",borderRadius:100,padding:"6px 14px",fontSize:12,fontWeight:600,color:T.sub,display:"inline-flex",alignItems:"center",gap:5}}>
                      <Icon name={x.icon} size={12} color={T.sub}/>{x.label}
                    </span>
                  ))}
                </div>
                <button style={btnP({width:"100%",justifyContent:"center",padding:"15px",fontSize:16})} onClick={finishOnboarding}>
                  <Icon name="zap" size={18} color={T.btnPtext} strokeWidth={2}/> Let's Zenr
                </button>
              </div>
            )}
          </div>
        )}

        {screen==="main"&&tab==="home"&&(
          <div className="fade-up">

            {/* Shared header */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
              <div>
                <div style={{fontSize:12,color:T.sub,fontWeight:500,marginBottom:2}}>{greetingText} 👋</div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,fontWeight:400,color:T.text,letterSpacing:1,lineHeight:1}}>{userName}</div>
              </div>
              <div style={{background:"#12c6ff",color:"#000",borderRadius:100,padding:"6px 12px",fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
                <Icon name="fire" size={13} color="#000" strokeWidth={2}/> {streak.current}d
                {shieldAvailable&&!shieldUsed&&<span style={{marginLeft:3}}>🛡</span>}
              </div>
            </div>

            {/* OVERTHINKER (fear) */}
            {persona?.id==="overthinker"&&(
              <>
                <div style={card({marginBottom:16})}>
                  <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase",marginBottom:8}}>Focus This Week</div>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:38,fontWeight:900,color:T.text,lineHeight:1}}>{fmtMins(thisWeekMins)}</div>
                    {focusPctChange!==null&&(
                      <div style={{background:focusPctChange>=0?(darkMode?"#0d2a0d":"#e8f8e8"):(darkMode?"#2a0d0d":"#fde8e8"),borderRadius:20,padding:"4px 9px"}}>
                        <span style={{fontSize:11,fontWeight:700,color:focusPctChange>=0?"#2a7a2a":"#c0392b"}}>{focusPctChange>=0?"↑":"↓"} {Math.abs(focusPctChange)}%</span>
                      </div>
                    )}
                  </div>
                  <svg width="100%" height="44" viewBox="0 0 186 44" preserveAspectRatio="none" style={{marginBottom:4}}>
                    <polyline points={sparkPoints} fill="none" stroke="#12c6ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="186" cy={44-Math.round((sparkWeeks[6]/sparkMax)*40)} r="3" fill="#12c6ff"/>
                  </svg>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                    <span style={{fontSize:8,color:T.muted}}>6 weeks ago</span>
                    <span style={{fontSize:8,color:T.muted}}>today</span>
                  </div>
                  <div style={{borderTop:`1px solid ${T.border}`,paddingTop:10,fontSize:11,color:T.sub,lineHeight:1.6,fontStyle:"italic"}}>
                    {focusPctChange===null?"Log your first session to start tracking growth.":focusPctChange>=0?`Up ${focusPctChange}% vs last week.`:`Down ${Math.abs(focusPctChange)}% vs last week. Time to change that.`}
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16,borderLeft:"3px solid #4CAF50",paddingLeft:12}}>
                  <div>
                    <div style={{fontSize:10,fontWeight:700,letterSpacing:1.5,color:"#4CAF50",textTransform:"uppercase",marginBottom:2}}>Tiny Win Mode</div>
                    <div style={{fontSize:12,color:T.sub,lineHeight:1.5}}>{tinyWinEnabled?"Break tasks into 3 tiny steps.":"Tap a task to start directly."}</div>
                  </div>
                  <button
                    onClick={()=>{setTinyWinEnabled(v=>!v);setMicroSteps([]);setCurrentStep(0);setTodayTask(null);}}
                    style={{width:40,height:22,borderRadius:100,border:"none",cursor:"pointer",position:"relative",flexShrink:0,background:tinyWinEnabled?"#4CAF50":(darkMode?"#333":"#ddd"),transition:"background .25s",marginLeft:12}}>
                    <div style={{width:16,height:16,borderRadius:"50%",background:"white",position:"absolute",top:3,left:tinyWinEnabled?"21px":"3px",transition:"left .25s"}}/>
                  </button>
                </div>
                <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:8}}>Tasks</div>
                {addTaskJSX("Add a task...")}
                {!todayTask?(
                  <div style={{display:"flex",flexDirection:"column",gap:7}}>
                    {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center",padding:"16px 0"}}>Add a task above to begin</div>}
                    {tinyWinEnabled
                      ? sortedTasks.map((t,idx)=>taskPillJSX(t,idx,(t)=>{setTodayTask(t);generateMicroSteps(t.text);}))
                      : sortedTasks.map((t,idx)=>taskPillJSX(t,idx))
                    }
                  </div>
                ):(
                  !tinyWinEnabled?(
                    <div style={card({marginBottom:14,textAlign:"center",padding:24})}>
                      <div style={{fontSize:10,color:T.lbl,fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Ready to go</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:20,fontWeight:800,color:T.text,lineHeight:1.3,marginBottom:16}}>{todayTask.text}</div>
                      {durationPickerJSX()}
                      {commitmentJSX()}
                      <button style={btnP({width:"100%",justifyContent:"center",marginTop:12})} onClick={startTimer}>
                        <Icon name="clock" size={15} color={T.btnPtext} strokeWidth={2}/> Start Focus Session
                      </button>
                      <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={quickDone}>
                        <Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done
                      </button>
                      <button onClick={()=>setTodayTask(null)} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,marginTop:10,display:"block",width:"100%"}}>← back</button>
                    </div>
                  ):(
                  <div style={card({marginBottom:14})}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
                      <div style={{flex:1}}>
                        <div style={{fontSize:10,color:"#4CAF50",fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>Breaking down</div>
                        <div style={{fontSize:16,fontWeight:700,color:T.text,lineHeight:1.3}}>{todayTask.text}</div>
                      </div>
                      <button onClick={()=>{setTodayTask(null);setMicroSteps([]);setCurrentStep(0);}} style={{background:"none",border:"none",cursor:"pointer",opacity:.4,flexShrink:0,marginLeft:8}}><Icon name="x" size={16} color={T.sub}/></button>
                    </div>
                    {generatingSteps?(
                      <div style={{textAlign:"center",padding:"24px 0"}}>
                        <div style={{fontSize:22,marginBottom:8}}>✨</div>
                        <div style={{fontSize:14,color:T.sub,fontWeight:600}}>Making it tiny...</div>
                        <div style={{fontSize:12,color:T.muted,marginTop:4}}>Each step takes under 2 minutes</div>
                      </div>
                    ):microSteps.length>0?(
                      <>
                        <div style={{fontSize:12,color:T.sub,marginBottom:14,lineHeight:1.6}}>Check off each step. Focus only on the one in front of you.</div>
                        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
                          {microSteps.map((stepText,i)=>{
                            const done=i<currentStep; const active=i===currentStep;
                            return(
                              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 14px",borderRadius:14,background:done?(darkMode?"#1A2818":"#EFF8EC"):active?(darkMode?"#252525":T.card):(darkMode?"#1E1E1E":"#F8F4EE"),border:`1.5px solid ${done?(darkMode?"#2A4228":"#B8DFB0"):active?T.text:(darkMode?"#2A2A2A":T.border)}`,opacity:i>currentStep?.45:1,transition:"opacity .3s"}}>
                                <div style={{width:26,height:26,borderRadius:"50%",flexShrink:0,cursor:active?"pointer":"default",background:done?"#4CAF50":active?"transparent":(darkMode?"#2A2A2A":"#EAE4DA"),border:`2px solid ${done?"#4CAF50":active?T.text:(darkMode?"#3A3A3A":"#C8C0B8")}`,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}
                                  onClick={()=>{if(!active)return;if(i<microSteps.length-1){setCurrentStep(s=>s+1);buddy(i===0?"First step done. That's the hardest part.":"Keep going, almost there!");}}}>
                                  {done&&<Icon name="check" size={13} color="white" strokeWidth={3}/>}
                                  {active&&<div style={{width:10,height:10,borderRadius:"50%",background:T.text}}/>}
                                </div>
                                <div style={{flex:1}}>
                                  {active&&<div style={{fontSize:10,fontWeight:700,color:T.sub,letterSpacing:1,textTransform:"uppercase",marginBottom:2}}>Current step</div>}
                                  <div style={{fontSize:14,fontWeight:active?600:400,color:done?T.sub:T.text,lineHeight:1.45,textDecoration:done?"line-through":"none"}}>{stepText}</div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        {currentStep===microSteps.length-1?(
                          <>{durationPickerJSX()}{commitmentJSX()}
                            <button style={btnP({width:"100%",justifyContent:"center",marginTop:12})} onClick={()=>{startTimer();setMicroSteps([]);setCurrentStep(0);}}><Icon name="clock" size={15} color={T.btnPtext} strokeWidth={2}/> Start & Complete</button>
                            <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={()=>{setMicroSteps([]);setCurrentStep(0);quickDone();}}><Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done</button>
                          </>
                        ):<div style={{fontSize:12,color:T.muted,textAlign:"center",padding:"4px 0"}}>Tap the circle to check off the current step</div>}
                      </>
                    ):(
                      <button style={btnP({width:"100%",justifyContent:"center"})} onClick={()=>generateMicroSteps(todayTask.text)}>Break into tiny steps</button>
                    )}
                  </div>
                  )
                )}
              </>
            )}

            {/* PERFECTIONIST (perfectionism) */}
            {persona?.id==="perfectionist"&&(
              <>
                <div style={card({marginBottom:10})}>
                  <div style={{display:"flex",alignItems:"center",gap:16}}>
                    <div style={{position:"relative",width:72,height:72,flexShrink:0}}>
                      <svg width="72" height="72" style={{transform:"rotate(-90deg)"}}>
                        <circle cx="36" cy="36" r="30" fill="none" stroke={darkMode?"#2a2a2a":T.border} strokeWidth="6"/>
                        <circle cx="36" cy="36" r="30" fill="none" stroke="#12c6ff" strokeWidth="6" strokeDasharray="188" strokeDashoffset={188-(188*(weekGoalPct/100))} strokeLinecap="round"/>
                      </svg>
                      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:16,fontWeight:900,color:T.text,lineHeight:1}}>{weekGoalPct}%</div>
                      </div>
                    </div>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}>
                        <div style={{fontSize:9,color:T.lbl,textTransform:"uppercase",letterSpacing:1.5}}>Weekly Goal</div>
                        <button onClick={()=>{setEditingWeeklyGoal(true);setWeeklyGoalInput(String(Math.round(weeklyGoalMins/60)));}} style={{background:"none",border:"none",cursor:"pointer",padding:"2px 4px",opacity:.5,display:"flex",alignItems:"center"}}>
                          <Icon name="edit" size={12} color={T.sub}/>
                        </button>
                      </div>
                      {editingWeeklyGoal?(
                        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                          <input
                            autoFocus
                            type="number"
                            min="1"
                            max="100"
                            value={weeklyGoalInput}
                            onChange={e=>setWeeklyGoalInput(e.target.value)}
                            onKeyDown={e=>{
                              if(e.key==="Enter"&&Number(weeklyGoalInput)>0){setWeeklyGoalMins(Number(weeklyGoalInput)*60);setEditingWeeklyGoal(false);}
                              if(e.key==="Escape") setEditingWeeklyGoal(false);
                            }}
                            style={{width:52,textAlign:"center",fontSize:14,padding:"4px 8px",borderRadius:8}}
                          />
                          <span style={{fontSize:11,color:T.muted}}>hrs</span>
                          <button style={{...btnP({}),padding:"4px 10px",fontSize:11}} onClick={()=>{if(Number(weeklyGoalInput)>0){setWeeklyGoalMins(Number(weeklyGoalInput)*60);setEditingWeeklyGoal(false);}}}>✓</button>
                          <button onClick={()=>setEditingWeeklyGoal(false)} style={{background:"none",border:"none",cursor:"pointer",opacity:.4,padding:"4px"}}><Icon name="x" size={12} color={T.sub}/></button>
                        </div>
                      ):(
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:20,fontWeight:900,color:T.text,lineHeight:1}}>{fmtMins(thisWeekMins)} <span style={{fontSize:12,color:T.muted,fontWeight:400}}>/ {fmtMins(weeklyGoalMins)}</span></div>
                      )}
                      <div style={{height:3,background:T.border,borderRadius:2,overflow:"hidden",marginTop:6}}><div style={{height:"100%",width:`${weekGoalPct}%`,background:"#12c6ff",borderRadius:2,transition:"width .5s ease"}}/></div>
                      <div style={{fontSize:9,color:"#2a7a2a",fontWeight:700,marginTop:4}}>{weekGoalPct>=100?"Goal reached this week!":`${fmtMins(Math.max(0,weeklyGoalMins-thisWeekMins))} to hit your goal`}</div>
                    </div>
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
                  <div style={card({padding:"12px 14px"})}>
                    <div style={{fontSize:9,color:T.lbl,textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>Best Week</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:20,fontWeight:900,color:T.text,lineHeight:1}}>{bestWeekMins>0?fmtMins(bestWeekMins):"--"}</div>
                    <div style={{fontSize:9,color:"#D4A843",fontWeight:700,marginTop:3}}>your record</div>
                  </div>
                  <div style={card({padding:"12px 14px"})}>
                    <div style={{fontSize:9,color:T.lbl,textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>Last Week</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:20,fontWeight:900,color:T.text,lineHeight:1}}>{lastWeekMins>0?fmtMins(lastWeekMins):"--"}</div>
                    <div style={{fontSize:9,fontWeight:700,marginTop:3,color:thisWeekMins>lastWeekMins&&lastWeekMins>0?"#2a7a2a":thisWeekMins<lastWeekMins?"#c0392b":T.muted}}>
                      {lastWeekMins===0?"no data yet":thisWeekMins>lastWeekMins?`↑ ${fmtMins(thisWeekMins-lastWeekMins)} ahead`:thisWeekMins<lastWeekMins?`↓ ${fmtMins(lastWeekMins-thisWeekMins)} behind`:"same as last week"}
                    </div>
                  </div>
                </div>
                <div style={{borderLeft:"3px solid #D4A843",paddingLeft:12,marginBottom:16}}>
                  <div style={{fontSize:10,fontWeight:700,letterSpacing:1.5,color:"#D4A843",textTransform:"uppercase",marginBottom:2}}>Ship It Mode</div>
                  <div style={{fontSize:12,color:T.sub,lineHeight:1.5}}>Set a deadline. Done beats perfect every time.</div>
                </div>
                <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:8}}>Tasks</div>
                {addTaskJSX()}
                {!todayTask?(
                  <div style={{display:"flex",flexDirection:"column",gap:7}}>
                    {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center",padding:"16px 0"}}>Add a task to begin</div>}
                    {sortedTasks.map((t,idx)=>taskPillJSX(t,idx))}
                  </div>
                ):(
                  <div style={{...card({marginBottom:14}),textAlign:"center",padding:24}}>
                    <div style={{fontSize:10,color:T.lbl,fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:6}}>Shipping</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:T.text,marginBottom:16,lineHeight:1.3}}>{todayTask.text}</div>
                    {!deadlineActive?(
                      <>
                        <div style={{fontSize:13,color:T.sub,marginBottom:12}}>Set your deadline</div>
                        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:12,flexWrap:"wrap"}}>
                          {[{label:"10 min",val:10},{label:"30 min",val:30},{label:"1 hour",val:60}].map(({label,val})=>(
                            <button key={val} onClick={()=>{setDeadlineMinutes(val);setShowDurationPicker(false);}} style={{background:deadlineMinutes===val&&!showDurationPicker?T.text:"transparent",color:deadlineMinutes===val&&!showDurationPicker?T.bg:T.sub,border:`1.5px solid ${deadlineMinutes===val&&!showDurationPicker?T.text:T.border}`,borderRadius:100,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .15s"}}>{label}</button>
                          ))}
                          <button onClick={()=>setShowDurationPicker(v=>!v)} style={{background:showDurationPicker?T.text:"transparent",color:showDurationPicker?T.bg:T.sub,border:`1.5px solid ${showDurationPicker?T.text:T.border}`,borderRadius:100,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .15s"}}>Custom</button>
                        </div>
                        {showDurationPicker&&(
                          <div style={{display:"flex",gap:8,alignItems:"center",justifyContent:"center",marginBottom:12}}>
                            <input type="number" placeholder="e.g. 45" value={customInputVal} onChange={e=>setCustomInputVal(e.target.value)} style={{width:90,textAlign:"center",borderRadius:12,fontSize:15,padding:"9px 12px"}} onKeyDown={e=>{if(e.key==="Enter"&&Number(customInputVal)>0){setDeadlineMinutes(Number(customInputVal));setShowDurationPicker(false);setCustomInputVal("");}}}/>
                            <span style={{fontSize:13,color:T.sub}}>min</span>
                            <button style={btnP({padding:"9px 14px",fontSize:12})} onClick={()=>{if(Number(customInputVal)>0){setDeadlineMinutes(Number(customInputVal));setShowDurationPicker(false);setCustomInputVal("");}}}>Set</button>
                          </div>
                        )}
                        {deadlineMinutes>0&&<div style={{fontSize:12,color:T.sub,marginBottom:14}}>Deadline: <strong style={{color:T.text}}>{deadlineMinutes>=60?`${deadlineMinutes/60}h`:`${deadlineMinutes} min`}</strong></div>}
                        <button style={btnP({justifyContent:"center",width:"100%"})} onClick={startDeadline}><Icon name="clock" size={15} color={T.btnPtext} strokeWidth={2}/> Ship in {deadlineMinutes>=60?`${deadlineMinutes/60}h`:`${deadlineMinutes} min`}</button>
                        <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={quickDone}><Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done</button>
                        {commitmentJSX()}
                      </>
                    ):(
                      <>
                        <div style={{fontSize:12,color:"#D4A843",fontWeight:700,marginBottom:8}}>TIME LEFT TO SHIP</div>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:52,fontWeight:800,color:deadlineLeft<120?"#c0392b":T.text,lineHeight:1,marginBottom:6,transition:"color .5s"}}>{Math.floor(deadlineLeft/60).toString().padStart(2,"0")}:{(deadlineLeft%60).toString().padStart(2,"0")}</div>
                        <div style={{fontSize:12,color:T.muted,marginBottom:20}}>{deadlineLeft>deadlineMinutes*60*.5?"Plenty of time. Stay focused.":deadlineLeft>60?"Getting close.":"SHIP IT NOW."}</div>
                        <button style={{...btnP({justifyContent:"center",width:"100%"}),background:"#4CAF50"}} onClick={()=>{const elapsed=(deadlineMinutes*60)-deadlineLeft;clearInterval(deadlineRef.current);setDeadlineActive(false);completeTask(elapsed);setScreen("done");}}><Icon name="check" size={15} color="white" strokeWidth={2.5}/> Shipped!</button>
                      </>
                    )}
                    <button onClick={()=>{clearInterval(deadlineRef.current);setDeadlineActive(false);setTodayTask(null);}} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,marginTop:10}}>cancel</button>
                  </div>
                )}
              </>
            )}

            {/* AVOIDER (overwhelm) */}
            {persona?.id==="avoider"&&(
              <>
                <div style={{borderLeft:"3px solid #5B9BD5",paddingLeft:12,marginBottom:16}}>
                  <div style={{fontSize:10,fontWeight:700,letterSpacing:1.5,color:"#5B9BD5",textTransform:"uppercase",marginBottom:2}}>Just One Mode</div>
                  <div style={{fontSize:12,color:T.sub,lineHeight:1.5}}>{todayTask?"Tap Start Now when you're ready. Or pick a different task below.":"Tap any task to focus on it. Everything else fades."}</div>
                </div>

                {/* Spotlight — shows when a task is selected, but list stays live */}
                {todayTask&&(
                  <div style={{...card({marginBottom:16}),borderLeft:"4px solid #12c6ff"}}>
                    <div style={{fontSize:9,color:"#12c6ff",fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Your one thing</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:T.text,lineHeight:1.3,marginBottom:10}}>{todayTask.text}</div>
                    <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:16}}>
                      <span style={{background:darkMode?"#252525":"#f4efe8",borderRadius:20,padding:"3px 10px",fontSize:9,color:T.sub,fontWeight:600,display:"inline-flex",alignItems:"center",gap:4}}>
                        <CatIcon id={todayTask.category} size={10} color={T.sub}/>{CATS.find(c=>c.id===todayTask.category)?.label}
                      </span>
                      <span className="p-badge" style={{background:darkMode?PRIORITY[todayTask.priority||2].darkBg:PRIORITY[todayTask.priority||2].bg,color:PRIORITY[todayTask.priority||2].color}}>{PRIORITY[todayTask.priority||2].label}</span>
                    </div>
                    {durationPickerJSX()}
                    <button style={{...btnP({width:"100%",justifyContent:"center"}),background:"#12c6ff",color:"#000"}} onClick={startTimer}>
                      <Icon name="clock" size={15} color="#000" strokeWidth={2}/> Start Now
                    </button>
                    <button style={{...btnS({width:"100%",justifyContent:"center",marginTop:8}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={quickDone}>
                      <Icon name="check" size={15} color="#4CAF50" strokeWidth={2.5}/> Already done
                    </button>
                  </div>
                )}

                {/* Full task list — always visible and clickable */}
                <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:8}}>Tasks</div>
                {addTaskJSX()}
                {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center",padding:"16px 0"}}>Add a task to begin</div>}
                <div style={{display:"flex",flexDirection:"column",gap:7}}>
                  {sortedTasks.map((t,idx)=>taskPillJSX(t,idx))}
                </div>
              </>
            )}

            {/* DREAMER (boredom) */}
            {persona?.id==="dreamer"&&(
              <>
                <div style={card({marginBottom:10})}>
                  <div style={{display:"flex",alignItems:"center",gap:14}}>
                    <div style={{position:"relative",width:72,height:72,flexShrink:0}}>
                      <svg width="72" height="72" style={{transform:"rotate(-90deg)"}}>
                        <circle cx="36" cy="36" r="30" fill="none" stroke={darkMode?"#2a2a2a":T.border} strokeWidth="6"/>
                        <circle cx="36" cy="36" r="30" fill="none" stroke="#12c6ff" strokeWidth="6" strokeDasharray="188" strokeDashoffset={188-(188*(xpPct/100))} strokeLinecap="round"/>
                      </svg>
                      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                        <div style={{fontSize:8,color:T.muted,textTransform:"uppercase",letterSpacing:.5}}>lvl</div>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:900,color:T.text,lineHeight:1}}>{currentLevelObj.level}</div>
                      </div>
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:14,fontWeight:700,color:T.text,marginBottom:2}}>{currentLevelObj.name}</div>
                      <div style={{fontSize:10,color:T.sub,marginBottom:6}}>{nextLevelObj?<>{sessionsToNextLevel} session{sessionsToNextLevel!==1?"s":""} to <strong style={{color:"#12c6ff"}}>{nextLevelObj.name}</strong></>:"You've reached the top."}</div>
                      <div style={{height:4,background:T.border,borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${xpPct}%`,background:"#12c6ff",borderRadius:3,transition:"width .8s ease"}}/></div>
                      <div style={{display:"flex",justifyContent:"space-between",marginTop:2}}>
                        <span style={{fontSize:8,color:T.muted}}>{totalXP.toLocaleString()} xp</span>
                        {nextLevelObj&&<span style={{fontSize:8,color:T.muted}}>{nextLevelObj.xp.toLocaleString()} xp</span>}
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{...card({marginBottom:16,padding:"12px 16px"}),cursor:"pointer"}} onClick={()=>setShowLevelModal(true)}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                    <div style={{fontSize:9,color:T.lbl,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase"}}>Your Journey</div>
                    <div style={{fontSize:9,color:"#12c6ff",fontWeight:700}}>See all levels →</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center"}}>
                    {XP_LEVELS.slice(Math.max(0,currentLevelObj.level-3),Math.min(10,currentLevelObj.level+2)).map((l,i,arr)=>{
                      const isCurrent=l.level===currentLevelObj.level;
                      const isPast=l.level<currentLevelObj.level;
                      const opacity=isPast?1:isCurrent?1:Math.max(0.2,1-(i-arr.findIndex(x=>x.level===currentLevelObj.level))*0.3);
                      return(
                        <React.Fragment key={l.level}>
                          {i>0&&<div style={{flex:1,height:1.5,background:isPast||isCurrent?"#12c6ff":T.border,opacity}}/>}
                          <div style={{textAlign:"center",flexShrink:0,opacity}}>
                            <div style={{width:isCurrent?26:20,height:isCurrent?26:20,borderRadius:"50%",background:isCurrent?T.text:isPast?"#12c6ff":T.border,border:isCurrent?"2px solid #12c6ff":"none",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 3px"}}>
                              <span style={{fontSize:isCurrent?9:8,fontWeight:900,color:isCurrent?"#12c6ff":isPast?T.bg:T.muted}}>{l.level}</span>
                            </div>
                            <div style={{fontSize:6,color:isCurrent?"#12c6ff":T.muted,fontWeight:isCurrent?700:400,whiteSpace:"nowrap"}}>{isCurrent?"You":l.name.split(" ")[0]}</div>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
                <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:8}}>Tasks</div>
                {addTaskJSX()}
                {tasks.length===0&&<div style={{color:T.muted,fontSize:13,textAlign:"center",padding:"16px 0"}}>Add a task to begin</div>}
                {todayTask&&(
                  <div style={{...card({marginBottom:12}),borderLeft:"3px solid #12c6ff"}}>
                    <div style={{fontSize:9,color:"#12c6ff",fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:6}}>Selected</div>
                    <div style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:10,lineHeight:1.3}}>{todayTask.text}</div>
                    {!challengeRunning?(
                      <div style={{display:"flex",gap:8}}>
                        <button style={{...btnP({flex:1,justifyContent:"center",padding:"10px"}),background:"#12c6ff",color:"#000",fontSize:12}} onClick={startChallenge}>
                          <Icon name="zap" size={13} color="#000" strokeWidth={2}/> Start & Earn XP
                        </button>
                        <button style={{...btnS({justifyContent:"center",padding:"10px 14px"}),borderColor:"#4CAF50",color:"#4CAF50",fontSize:12}} onClick={quickDone}>
                          <Icon name="check" size={13} color="#4CAF50" strokeWidth={2.5}/>
                        </button>
                      </div>
                    ):(
                      <>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:40,fontWeight:800,color:"#12c6ff",lineHeight:1,textAlign:"center",marginBottom:8}}>
                          {Math.floor(challengeSeconds/60).toString().padStart(2,"0")}:{(challengeSeconds%60).toString().padStart(2,"0")}
                        </div>
                        {bestTime&&<div style={{fontSize:11,color:T.muted,marginBottom:10,textAlign:"center"}}>Best: {Math.floor(bestTime/60)}m {bestTime%60}s {challengeSeconds>bestTime?"🔥 NEW RECORD!":""}</div>}
                        <button style={{...btnS({width:"100%",justifyContent:"center"}),borderColor:"#4CAF50",color:"#4CAF50"}} onClick={stopChallenge}>
                          <Icon name="check" size={14} color="#4CAF50"/> Done — Stop Timer
                        </button>
                      </>
                    )}
                    {!challengeRunning&&<button onClick={()=>{setTodayTask(null);}} style={{background:"none",border:"none",cursor:"pointer",fontSize:11,color:T.muted,marginTop:8,display:"block",width:"100%",textAlign:"center"}}>deselect</button>}
                  </div>
                )}
                <div style={{display:"flex",flexDirection:"column",gap:7}}>
                  {sortedTasks.map((t,idx)=>{
                    const estXP=100+Math.round(customDuration/60);
                    const isSelected=todayTask?.id===t.id;
                    const pr=PRIORITY[t.priority||2];
                    const age=daysBetween(t.addedAt,todayStr());
                    return(
                      <div key={t.id} data-sortrow={idx} draggable className={`tpill${draggingId===t.id?" dragging":""}`}
                        style={{background:isSelected?(darkMode?"#1a2a2a":"#edfaff"):undefined,cursor:"pointer",borderLeft:`3px solid ${pr.color}`,paddingLeft:8}}
                        onClick={()=>setTodayTask(isSelected?null:t)}
                        onDragStart={e=>{drag.onDragStart(e,idx);setDraggingId(t.id);}}
                        onDragEnter={()=>drag.onDragEnter(idx)} onDragEnd={()=>{drag.onDragEnd();setDraggingId(null);}}
                        onDragOver={e=>e.preventDefault()}
                        onTouchStart={e=>drag.onTouchStart(e,idx)} onTouchMove={drag.onTouchMove} onTouchEnd={drag.onTouchEnd}>
                        <div style={{flexShrink:0,opacity:.45}}><CatIcon id={t.category} size={14} color={T.text}/></div>
                        <div style={{overflow:"hidden",flex:1}}>
                          <div style={{fontSize:13,fontWeight:isSelected?700:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:isSelected?"#12c6ff":T.text}}>{t.text}</div>
                          <div style={{display:"flex",alignItems:"center",gap:6,marginTop:1}}>
                            <span className="p-badge" style={{background:darkMode?pr.darkBg:pr.bg,color:pr.color}}>{pr.label}</span>
                            {age>0&&<span style={{fontSize:10,color:age>4?"#D46060":T.muted}}>{age}d ago{age>4?" !":""}</span>}
                          </div>
                        </div>
                        <div style={{fontSize:10,color:"#12c6ff",fontWeight:700,flexShrink:0,paddingLeft:4}}>~{estXP} xp</div>
                        <div style={{display:"flex",gap:2,flexShrink:0,alignItems:"center"}} onClick={e=>e.stopPropagation()}>
                          <button className="task-select-btn" title="Cycle priority" style={{opacity:.6}} onClick={()=>{const next=t.priority===3?1:((t.priority||2)+1);setTasks(prev=>prev.map(x=>x.id===t.id?{...x,priority:next}:x));if(todayTask?.id===t.id)setTodayTask(tt=>({...tt,priority:next}));}}><div style={{width:8,height:8,borderRadius:"50%",background:pr.color}}/></button>
                          {isSelected&&<span style={{fontSize:9,color:"#12c6ff",fontWeight:800,letterSpacing:.5}}>ON</span>}
                          <button className="task-select-btn" style={{opacity:.35}} onClick={()=>{setTasks(tasks.filter(x=>x.id!==t.id));if(todayTask?.id===t.id)setTodayTask(null);}}><Icon name="x" size={13} color={T.sub}/></button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* Streak shield */}
            {streak.current>0&&shieldAvailable&&!shieldUsed&&(
              <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderTop:`1px solid ${T.border}`,marginTop:8}}>
                <span style={{fontSize:18}}>🛡</span>
                <div>
                  <div style={{fontSize:13,fontWeight:700,color:T.text}}>Streak Shield active</div>
                  <div style={{fontSize:11,color:T.muted}}>Miss a day this week? Your streak is protected.</div>
                </div>
              </div>
            )}
          </div>
        )}


        {screen==="main"&&tab==="profile"&&(
          <div className="fade-up" style={{paddingBottom:80}}>

            {/* ── Photo picker (hidden) ── */}
            <input ref={photoInputRef} type="file" accept="image/*" style={{display:"none"}}
              onChange={e=>{const file=e.target.files?.[0];if(!file)return;const r=new FileReader();r.onload=ev=>{setProfilePhoto(ev.target.result);setShowPhotoPicker(false);};r.readAsDataURL(file);e.target.value="";}}/>

            {/* ── Centered profile header ── */}
            <div style={{textAlign:"center",padding:"20px 20px 0",position:"relative"}}>
              <button onClick={()=>setTab("settings")} style={{position:"absolute",top:20,right:20,width:36,height:36,background:T.card,border:`1.5px solid ${T.border}`,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                <Icon name="gear" size={17} color={T.sub}/>
              </button>

              {/* Profile picture — centered, larger */}
              <div style={{position:"relative",width:88,height:88,margin:"0 auto 14px"}}>
                <div style={{width:88,height:88,borderRadius:"50%",overflow:"hidden",border:`3px solid ${T.border}`,cursor:"pointer",background:darkMode?"#252525":"#EAE4DA",display:"flex",alignItems:"center",justifyContent:"center"}}
                  onClick={()=>setShowPhotoPicker(v=>!v)}>
                  {profilePhoto
                    ? <img src={profilePhoto} alt="profile" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                    : <svg width="50" height="50" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill={darkMode?"#444":"#C4BCB4"}/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={darkMode?"#444":"#C4BCB4"}/></svg>
                  }
                </div>
                {currentLevelObj.badge&&(
                  <div style={{position:"absolute",bottom:0,left:0,width:26,height:26,background:T.bg,borderRadius:"50%",border:`2px solid ${T.bg}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,lineHeight:1}}>
                    {currentLevelObj.badge}
                  </div>
                )}
                <div style={{position:"absolute",bottom:0,right:0,width:24,height:24,background:T.text,borderRadius:"50%",border:`2px solid ${T.bg}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}
                  onClick={()=>setShowPhotoPicker(v=>!v)}>
                  <Icon name="edit" size={10} color={T.bg} strokeWidth={2}/>
                </div>
              </div>

              {showPhotoPicker&&(
                <div style={{...card({marginBottom:14,textAlign:"left"})}}>
                  <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase",marginBottom:12}}>Profile Picture</div>
                  {profilePhoto&&<img src={profilePhoto} alt="current" style={{width:60,height:60,borderRadius:"50%",objectFit:"cover",border:`2px solid ${T.border}`,display:"block",margin:"0 auto 12px"}}/>}
                  <button style={btnP({width:"100%",justifyContent:"center",marginBottom:8})} onClick={()=>photoInputRef.current?.click()}>
                    <Icon name="edit" size={14} color={T.btnPtext}/>{profilePhoto?"Change photo":"Choose a photo"}
                  </button>
                  {profilePhoto&&<button onClick={()=>{setProfilePhoto(null);setShowPhotoPicker(false);}} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.muted,width:"100%",textAlign:"center"}}>Remove photo</button>}
                </div>
              )}

              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,color:T.text,letterSpacing:1,lineHeight:1}}>{userName}</div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:6}}>
                <span style={{background:darkMode?"#252525":"#EAE4DA",borderRadius:20,padding:"3px 12px",fontSize:10,fontWeight:600,color:T.sub}}>{persona?.label}</span>
                <span style={{color:T.muted,fontSize:10}}>{total} done</span>
              </div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:10}}>
                {/* Streak pill — left */}
                <div style={{display:"inline-flex",alignItems:"center",gap:4,background:streak.current>0?"#12c6ff":(darkMode?"#252525":"#EAE4DA"),borderRadius:100,padding:"5px 13px",fontSize:11,fontWeight:700,color:streak.current>0?"#000":T.muted}}>
                  <Icon name="fire" size={11} color={streak.current>0?"#000":T.muted} strokeWidth={2}/>
                  {streak.current>0?`${streak.current} day streak`:"Start your streak"}
                  {streak.current>0&&shieldAvailable&&!shieldUsed&&<span style={{fontSize:10,marginLeft:2}}>🛡</span>}
                </div>
                {/* Status pill — right */}
                {(()=>{
                  const weekTotal=last7.reduce((a,d)=>a+d.count,0);
                  const thisWeekFocus=focusMinsForPeriod("week");
                  let msg="Let's get going"; let bg=darkMode?"#252525":"#EAE4DA"; let color=T.muted;
                  if(streak.current>=7){msg="Unstoppable";bg="#FF6B35";color="white";}
                  else if(thisWeekFocus>=(bestWeekMins*0.9)&&bestWeekMins>0){msg="Best week yet";bg="#D4A843";color="white";}
                  else if(weekTotal>=7){msg="On fire";bg="#FF6B35";color="white";}
                  else if(weekTotal>=5){msg="Crushing it";bg="#12c6ff";color="#000";}
                  else if(weekTotal>=3){msg="On a roll";bg="#12c6ff";color="#000";}
                  else if(weekTotal>=2){msg="Keep it up";bg=darkMode?"#1a2a1a":"#e8f8e8";color=darkMode?"#6BAA60":"#2a7a2a";}
                  else if(weekTotal===1){msg="Good start";bg=darkMode?"#1a2a1a":"#e8f8e8";color=darkMode?"#6BAA60":"#2a7a2a";}
                  return(
                    <div style={{display:"inline-flex",alignItems:"center",gap:4,background:bg,borderRadius:100,padding:"5px 13px",fontSize:11,fontWeight:700,color}}>
                      {msg}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* ── Inner tab bar ── */}
            <div style={{display:"flex",borderBottom:`1.5px solid ${T.border}`,margin:"18px 0 0"}}>
              {["profile","activity"].map(t=>(
                <button key={t} onClick={()=>setProfileTab(t)}
                  style={{flex:1,padding:"11px 0",background:"none",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:700,color:profileTab===t?T.text:T.muted,borderBottom:profileTab===t?`2px solid #12c6ff`:"2px solid transparent",transition:"color .2s",textTransform:"capitalize",letterSpacing:.3}}>
                  {t==="profile"?"Profile":"Activity"}
                </button>
              ))}
            </div>

            {/* ════ PROFILE TAB ════ */}
            {profileTab==="profile"&&(
              <div>

                {/* Weekly Recap card */}
                {(()=>{
                  const weekTotal=last7.reduce((a,d)=>a+d.count,0);
                  const lastWeekTotal=log.filter(x=>{const d=new Date(now);d.setDate(d.getDate()-14);const d2=new Date(now);d2.setDate(d2.getDate()-7);return x.completedAt>=d.toISOString().slice(0,10)&&x.completedAt<d2.toISOString().slice(0,10);}).length;
                  const activeDays=last7.filter(d=>d.count>0).length;
                  const topCat=CATS.map(c=>({...c,count:last7.reduce((a,d)=>a+log.filter(x=>x.completedAt===d.date&&x.category===c.id).length,0)})).filter(c=>c.count>0).sort((a,b)=>b.count-a.count)[0];
                  const diff=weekTotal-lastWeekTotal;
                  return(
                    <div style={{margin:"16px 16px 0",background:T.text,borderRadius:18,padding:"16px 18px"}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                        <div style={{fontSize:9,fontWeight:700,letterSpacing:2,color:darkMode?"#444":"#555",textTransform:"uppercase"}}>This week's recap</div>
                        <div style={{fontSize:9,color:darkMode?"#444":"#555"}}>{new Date(now).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</div>
                      </div>
                      <div style={{display:"flex",alignItems:"baseline",gap:6,marginBottom:12}}>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:40,fontWeight:900,color:T.bg,lineHeight:1}}>{weekTotal}</div>
                        <div style={{fontSize:13,color:darkMode?"#777":"#888"}}>tasks done this week</div>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:12}}>
                        <div style={{background:darkMode?"#1a1a1a":"#1a1a1a",borderRadius:10,padding:"8px 10px"}}>
                          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:900,color:"#12c6ff",lineHeight:1}}>{fmtMins(thisWeekMins)}</div>
                          <div style={{fontSize:9,color:"#555",marginTop:3}}>focused</div>
                        </div>
                        <div style={{background:darkMode?"#1a1a1a":"#1a1a1a",borderRadius:10,padding:"8px 10px"}}>
                          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:900,color:"#4CAF50",lineHeight:1}}>{activeDays}/7</div>
                          <div style={{fontSize:9,color:"#555",marginTop:3}}>active days</div>
                        </div>
                        <div style={{background:darkMode?"#1a1a1a":"#1a1a1a",borderRadius:10,padding:"8px 10px"}}>
                          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:900,color:"#D4A843",lineHeight:1,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{topCat?topCat.label:"—"}</div>
                          <div style={{fontSize:9,color:"#555",marginTop:3}}>top category</div>
                        </div>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:6,paddingTop:10,borderTop:`1px solid ${darkMode?"#222":"#222"}`}}>
                        <div style={{width:5,height:5,borderRadius:"50%",background:"#12c6ff",flexShrink:0}}/>
                        <div style={{fontSize:11,color:darkMode?"#666":"#666",fontStyle:"italic"}}>
                          {weekTotal===0?"Nothing yet this week — today's a great day to start."
                            :diff>0?`Up ${diff} from last week. Keep building.`
                            :diff<0?`Down ${Math.abs(diff)} from last week. Time to push.`
                            :"Same as last week. Time to push further."}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Stats rows */}
                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase",padding:"16px 20px 6px"}}>Stats</div>
                {[
                  {label:"Tasks done",sub:"all time",val:total,valColor:T.text},
                  {label:"Focus time",sub:"total logged",val:fmtMins(focusMinsForPeriod("total")),valColor:T.text,extra:focusPctChange!==null?<span style={{background:focusPctChange>=0?(darkMode?"#0d2a0d":"#e8f8e8"):(darkMode?"#2a0d0d":"#fde8e8"),borderRadius:20,padding:"3px 8px",fontSize:10,fontWeight:700,color:focusPctChange>=0?"#2a7a2a":"#c0392b",marginLeft:8}}>{focusPctChange>=0?"↑":"↓"}{Math.abs(focusPctChange)}%</span>:null},
                  {label:"Best streak",sub:"personal best",val:streak.longest,valColor:"#D4A843"},
                  {label:"Avg. to act",sub:"days to start",val:`${avgWait<1?"<1":Math.round(avgWait)}d`,valColor:avgWait>2?"#E05B2D":T.text},
                  {label:"Commitments kept",sub:"with intention",val:keptCommitments,valColor:"#9B7DD4"},
                ].map((s,i,arr)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"13px 20px",borderBottom:i<arr.length-1?`1px solid ${T.border}`:"none"}}>
                    <div>
                      <div style={{fontSize:12,fontWeight:600,color:T.text}}>{s.label}</div>
                      <div style={{fontSize:10,color:T.muted,marginTop:1}}>{s.sub}</div>
                    </div>
                    <div style={{display:"flex",alignItems:"center"}}>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:900,color:s.valColor,lineHeight:1}}>{s.val}</div>
                      {s.extra||null}
                    </div>
                  </div>
                ))}

                {/* Heatmap — current month, Sun→Sat */}
                <div style={{padding:"16px 20px 4px"}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                    <div style={{fontSize:9,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase"}}>Activity — tasks per day</div>
                    <div style={{fontSize:9,color:T.muted}}>{new Date(now).toLocaleDateString("en-US",{month:"long",year:"numeric"})}</div>
                  </div>
                  {/* Day labels Sun→Sat */}
                  <div style={{display:"flex",gap:4,marginBottom:4}}>
                    {["S","M","T","W","T","F","S"].map((d,i)=>(
                      <div key={i} style={{width:32,fontSize:9,fontWeight:700,color:T.muted,textAlign:"center",flexShrink:0}}>{d}</div>
                    ))}
                  </div>
                  {/* Calendar grid */}
                  {(()=>{
                    const year=now.getFullYear();
                    const month=now.getMonth();
                    const daysInMonth=new Date(year,month+1,0).getDate();
                    const firstDow=new Date(year,month,1).getDay(); // 0=Sun
                    const cells=[];
                    // Empty cells before month start
                    for(let i=0;i<firstDow;i++) cells.push(null);
                    for(let d=1;d<=daysInMonth;d++) cells.push(d);
                    // Pad to complete last row
                    while(cells.length%7!==0) cells.push(null);
                    const weeks=[];
                    for(let i=0;i<cells.length;i+=7) weeks.push(cells.slice(i,i+7));
                    return(
                      <div style={{display:"flex",flexDirection:"column",gap:4}}>
                        {weeks.map((week,wi)=>(
                          <div key={wi} style={{display:"flex",gap:4}}>
                            {week.map((day,di)=>{
                              if(!day) return <div key={di} style={{width:32,height:32,flexShrink:0}}/>;
                              const ds=`${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
                              const count=log.filter(x=>x.completedAt===ds).length;
                              const isToday=ds===todayStr();
                              const isFuture=new Date(ds)>now;
                              const bg=isFuture?(darkMode?"#1a1a1a":T.bg):count===0?(darkMode?"#2a2a2a":"#ece8de"):count===1?"#7dd8ee":count===2?"#12c6ff":"#0090bb";
                              return(
                                <div key={di} style={{width:32,height:32,borderRadius:8,background:bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,outline:isToday?"2px solid #12c6ff":"none",outlineOffset:1.5,opacity:isFuture?.25:1}}>
                                  <span style={{fontSize:10,fontWeight:isToday?800:500,color:isToday?"#12c6ff":count>0?"#fff":T.muted}}>{day}</span>
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                  {/* Legend */}
                  <div style={{display:"flex",alignItems:"center",gap:5,marginTop:10,justifyContent:"flex-end"}}>
                    <span style={{fontSize:9,color:T.muted}}>0</span>
                    {[darkMode?"#2a2a2a":"#ece8de","#7dd8ee","#12c6ff","#0090bb"].map((c,i)=>(
                      <div key={i} style={{width:12,height:12,borderRadius:3,background:c}}/>
                    ))}
                    <span style={{fontSize:9,color:T.muted}}>3+</span>
                  </div>
                </div>

                {/* Growth insight */}
                <div style={{...card({margin:"12px 16px 16px"}),background:T.text,border:"none"}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
                    <div style={{width:6,height:6,borderRadius:"50%",background:"#12c6ff"}}/>
                    <div style={{fontSize:9,fontWeight:700,letterSpacing:2,color:darkMode?"#444":"#555",textTransform:"uppercase"}}>Your Growth Insight</div>
                  </div>
                  <div style={{fontSize:13,color:T.bg,lineHeight:1.75,fontStyle:"italic"}}>
                    {(()=>{
                      const weekTotal=last7.reduce((a,d)=>a+d.count,0);
                      const activeDays=last7.filter(d=>d.count>0).length;
                      if(total===0) return `Hey ${userName}, nothing logged yet — but you're here. That already puts you ahead.`;
                      if(weekTotal===0&&total>0) return `${userName}, you've done ${total} tasks total but nothing this week. Time to wake that streak back up.`;
                      if(p3done>0&&!tacklesHighFirst&&p3wait>2) return `${userName}, your high priority tasks sit for ${Math.round(p3wait)} days on average. You're doing the easy stuff first. Let's flip that.`;
                      if(p3done>0&&tacklesHighFirst&&p3wait<1) return `You tackle high-priority tasks in under a day on average, ${userName}. That's the discipline. Keep it.`;
                      if(activeDays===7) return `7 days straight, ${userName}. You don't just have goals — you have a system.`;
                      if(bestDay.count>0) return `${bestDay.dayFull||bestDay.day} is your best day — ${bestDay.count} tasks on average. Whatever you do that day, do more of it.`;
                      return avgWait>1.5?`Tasks sit for ~${Math.round(avgWait)} days before you tackle them. You can go faster, ${userName}.`:`You're moving fast, ${userName}. Tasks barely settle before you're done.`;
                    })()}
                  </div>
                </div>
              </div>
            )}

            {/* ════ ACTIVITY TAB ════ */}
            {profileTab==="activity"&&(
              <div>

                {/* Tasks completed chart */}
                <div style={{padding:"16px 20px 0"}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                    <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase"}}>Tasks Completed</div>
                    <div style={{display:"flex",gap:6}}>
                      {[{v:"week",l:"7D"},{v:"month",l:"30D"},{v:"year",l:"Year"}].map(({v,l})=>(
                        <button key={v} onClick={()=>setChartView(v)}
                          style={{background:chartView===v?T.text:"transparent",color:chartView===v?T.bg:T.muted,border:`1.5px solid ${chartView===v?T.text:T.border}`,borderRadius:100,padding:"5px 14px",fontSize:11,fontWeight:700,cursor:"pointer",transition:"all .15s",fontFamily:"'DM Sans',sans-serif"}}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Fixed height chart container */}
                  <div style={{height:100,display:"flex",alignItems:"flex-end",gap:chartView==="year"?3:chartView==="month"?16:5,marginBottom:6}}>
                    {chartView==="week"&&last7.map(d=>{
                      const h=d.count===0?2:Math.max(6,Math.round((d.count/maxBar)*88));
                      return(
                        <div key={d.date} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:0}}>
                          {d.count>0&&<div style={{fontSize:9,fontWeight:700,color:d.date===todayStr()?"#12c6ff":T.sub,marginBottom:3}}>{d.count}</div>}
                          <div style={{width:"100%",height:h,background:d.date===todayStr()?"#12c6ff":T.text,opacity:d.count===0?.12:1,borderRadius:"3px 3px 0 0",transition:"height .4s ease"}}/>
                        </div>
                      );
                    })}
                    {chartView==="month"&&(()=>{
                      const weeks=Array.from({length:4},(_,i)=>{
                        const wEnd=new Date(now); wEnd.setDate(now.getDate()-(i*7));
                        const wStart=new Date(wEnd); wStart.setDate(wEnd.getDate()-6);
                        const count=log.filter(x=>x.completedAt>=wStart.toISOString().slice(0,10)&&x.completedAt<=wEnd.toISOString().slice(0,10)).length;
                        return{label:`W${4-i}`,count,isCurrent:i===0};
                      }).reverse();
                      const maxC=Math.max(...weeks.map(w=>w.count),1);
                      return weeks.map((w,i)=>{
                        const h=w.count===0?2:Math.max(6,Math.round((w.count/maxC)*88));
                        return(
                          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:0}}>
                            {w.count>0&&<div style={{fontSize:10,fontWeight:700,color:w.isCurrent?"#12c6ff":T.sub,marginBottom:3}}>{w.count}</div>}
                            <div style={{width:"100%",height:h,background:w.isCurrent?"#12c6ff":T.text,opacity:w.count===0?.12:1,borderRadius:"4px 4px 0 0",transition:"height .4s ease"}}/>
                          </div>
                        );
                      });
                    })()}
                    {chartView==="year"&&(()=>{
                      const months12=Array.from({length:12},(_,i)=>{
                        const year=new Date(now).getFullYear();
                        const d=new Date(year, i, 1);
                        const label=d.toLocaleDateString("en-US",{month:"short"}).slice(0,1);
                        const count=log.filter(x=>{const xd=new Date(x.completedAt);return xd.getFullYear()===year&&xd.getMonth()===i;}).length;
                        const isThisMonth=new Date().getFullYear()===year&&new Date().getMonth()===i;
                        return{label,count,isThisMonth,month:i};
                      });
                      const maxC=Math.max(...months12.map(m=>m.count),1);
                      const bestMonth=months12.reduce((a,b)=>b.count>a.count?b:a,{label:"—",count:0});
                      return months12.map((m,i)=>{
                        const h=m.count===0?2:Math.max(4,Math.round((m.count/maxC)*88));
                        return(
                          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:0}}>
                            {m.count>0&&<div style={{fontSize:9,fontWeight:700,color:m.isThisMonth?"#12c6ff":T.sub,marginBottom:2}}>{m.count}</div>}
                            <div style={{width:"100%",height:h,background:m.isThisMonth?"#12c6ff":m.count===bestMonth.count&&bestMonth.count>0?"#D4A843":T.text,opacity:m.count===0?.12:1,borderRadius:"2px 2px 0 0",transition:"height .4s ease"}}/>
                          </div>
                        );
                      });
                    })()}
                  </div>

                  {/* X-axis labels */}
                  <div style={{display:"flex",gap:chartView==="year"?3:chartView==="month"?16:5,marginBottom:16,borderTop:`1px solid ${T.border}`,paddingTop:5}}>
                    {chartView==="week"&&last7.map(d=>(
                      <div key={d.date} style={{flex:1,textAlign:"center",fontSize:9,fontWeight:700,color:d.date===todayStr()?"#12c6ff":T.muted}}>{d.day}</div>
                    ))}
                    {chartView==="month"&&(()=>{
                      const weeks=Array.from({length:4},(_,i)=>({label:`W${4-i}`,isCurrent:i===0})).reverse();
                      return weeks.map((w,i)=><div key={i} style={{flex:1,textAlign:"center",fontSize:10,fontWeight:700,color:w.isCurrent?"#12c6ff":T.muted}}>{w.label}</div>);
                    })()}
                    {chartView==="year"&&(()=>{
                      const months12=Array.from({length:12},(_,i)=>{
                        const year=new Date(now).getFullYear();
                        const d=new Date(year, i, 1);
                        const isThisMonth=new Date().getFullYear()===year&&new Date().getMonth()===i;
                        return{label:d.toLocaleDateString("en-US",{month:"short"}).slice(0,1),isThisMonth};
                      });
                      return months12.map((m,i)=><div key={i} style={{flex:1,textAlign:"center",fontSize:8,fontWeight:700,color:m.isThisMonth?"#12c6ff":T.muted}}>{m.label}</div>);
                    })()}
                  </div>
                </div>

                <div style={{height:1,background:T.border}}/>

                {/* What you work on — with filter */}
                {catCounts.length>0&&(
                  <>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px 8px"}}>
                      <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase"}}>What You Work On</div>
                      <div style={{display:"flex",gap:2}}>
                        {["all","week","month"].map(v=>(
                          <button key={v} onClick={()=>setCatView(v)} style={{background:catView===v?T.text:"transparent",color:catView===v?T.bg:T.muted,border:`1px solid ${catView===v?T.text:T.border}`,borderRadius:100,padding:"3px 9px",fontSize:9,fontWeight:700,cursor:"pointer",textTransform:"uppercase",letterSpacing:.5,transition:"all .15s"}}>
                            {v==="all"?"All":v==="week"?"7d":"30d"}
                          </button>
                        ))}
                      </div>
                    </div>
                    {(()=>{
                      const filtered = catView==="all" ? log : catView==="week"
                        ? log.filter(x=>{const d=new Date(now);d.setDate(d.getDate()-6);return x.completedAt>=d.toISOString().slice(0,10);})
                        : log.filter(x=>{const d=new Date(now);d.setDate(d.getDate()-29);return x.completedAt>=d.toISOString().slice(0,10);});
                      const filtTotal = filtered.length||1;
                      const filtCats = CATS.map(c=>({...c,count:filtered.filter(x=>x.category===c.id).length})).filter(c=>c.count>0).sort((a,b)=>b.count-a.count);
                      const catColors = {work:"#5B9BD5",health:"#D46060",learning:"#D4A843",life:"#4CAF50",creative:"#9B7DD4",social:"#FF6B35"};
                      // Largest remainder method — guarantees exactly 100%
                      const exactPcts = filtCats.map(c=>(c.count/filtTotal)*100);
                      const floored = exactPcts.map(p=>Math.floor(p));
                      const remainders = exactPcts.map((p,i)=>({i,r:p-floored[i]})).sort((a,b)=>b.r-a.r);
                      const deficit = 100 - floored.reduce((a,b)=>a+b,0);
                      const pcts = [...floored];
                      remainders.slice(0,deficit).forEach(({i})=>pcts[i]++);
                      return filtCats.length===0
                        ? <div style={{fontSize:12,color:T.muted,padding:"8px 20px 16px"}}>No tasks in this period.</div>
                        : filtCats.map((c,i)=>(
                            <div key={c.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 20px",borderBottom:i<filtCats.length-1?`1px solid ${T.border}`:"none"}}>
                              <div style={{width:8,height:8,borderRadius:"50%",background:catColors[c.id]||"#888",flexShrink:0}}/>
                              <div style={{flex:1}}>
                                <div style={{fontSize:13,fontWeight:600,color:T.text}}>{c.label}</div>
                                <div style={{fontSize:10,color:T.muted,marginTop:1}}>{c.count} task{c.count!==1?"s":""}</div>
                              </div>
                              <div style={{display:"flex",alignItems:"center",gap:8}}>
                                <div style={{width:56,height:3,background:T.border,borderRadius:2,overflow:"hidden"}}>
                                  <div style={{height:"100%",width:`${pcts[i]}%`,background:catColors[c.id]||"#888",borderRadius:2}}/>
                                </div>
                                <span style={{fontSize:11,color:T.muted,fontWeight:600,minWidth:28,textAlign:"right"}}>{pcts[i]}%</span>
                              </div>
                            </div>
                          ));
                    })()}
                    <div style={{height:1,background:T.border}}/>
                  </>
                )}

                {/* Best Day + Longest Session */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",padding:"0 20px"}}>
                  <div style={{padding:"14px 0",borderRight:`1px solid ${T.border}`}}>
                    <div style={{fontSize:10,color:T.lbl,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:6}}>Best Day</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:26,fontWeight:900,color:T.text,lineHeight:1}}>{bestDay.dayFull||bestDay.day}</div>
                    <div style={{fontSize:11,color:T.muted,marginTop:4}}>{bestDay.count>0?`${bestDay.count} tasks avg`:"no data yet"}</div>
                  </div>
                  <div style={{padding:"14px 0 14px 16px"}}>
                    <div style={{fontSize:10,color:T.lbl,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:6}}>Longest Session</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:26,fontWeight:900,color:longestSessionMins>0?"#12c6ff":T.muted,lineHeight:1}}>
                      {longestSessionMins>0?fmtMins(longestSessionMins):"—"}
                    </div>
                    <div style={{fontSize:11,color:T.muted,marginTop:4}}>{longestSessionMins>0?"your longest focus block":"log a session to track"}</div>
                  </div>
                </div>

                <div style={{height:1,background:T.border}}/>

                {/* Priority Breakdown */}
                <div style={{padding:"16px 20px 14px"}}>
                  <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase",marginBottom:12}}>Priority Breakdown</div>
                  <div style={{display:"flex",gap:10,marginBottom:10}}>
                    {priorityDist.map(({p,count})=>{
                      const pr=PRIORITY[p];
                      const pct=total>0?Math.round((count/total)*100):0;
                      return(
                        <div key={p} style={{flex:1}}>
                          <div style={{height:4,background:T.border,borderRadius:100,overflow:"hidden",marginBottom:8}}>
                            <div style={{height:"100%",width:`${pct}%`,background:pr.color,borderRadius:100,transition:"width .8s ease"}}/>
                          </div>
                          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:900,color:pr.color,lineHeight:1}}>{count}</div>
                          <div style={{fontSize:10,color:T.muted,marginTop:3}}>{pr.label} (P{p})</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={{height:1,background:T.border}}/>

                {/* Priority speed */}
                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase",padding:"16px 20px 10px"}}>Priority Speed</div>
                <div style={{padding:"0 20px 16px"}}>
                  {[
                    {label:"High",p:3,color:"#E05B2D",wait:p3wait,count:p3done},
                    {label:"Med",p:2,color:"#D4A843",wait:p2wait,count:p2done},
                    {label:"Low",p:1,color:"#888",wait:p1wait,count:p1done},
                  ].map(({label,color,wait,count},i,arr)=>(
                    <div key={label} style={{display:"flex",alignItems:"center",gap:10,marginBottom:i<arr.length-1?10:0}}>
                      <span style={{fontSize:9,fontWeight:700,color,minWidth:24}}>{label}</span>
                      <div style={{flex:1,height:3,background:T.border,borderRadius:2,overflow:"hidden"}}>
                        <div style={{height:"100%",width:count>0?`${Math.min(100,Math.round((wait/7)*100))}%`:"0%",background:color,borderRadius:2}}/>
                      </div>
                      <span style={{fontSize:11,fontWeight:700,color:T.text,minWidth:32,textAlign:"right"}}>{count>0?`${Math.round(wait*10)/10}d`:"—"}</span>
                    </div>
                  ))}
                  <div style={{fontSize:10,color:T.muted,marginTop:10}}>
                    {fastestPriority==="high"?"high priority moves fastest":fastestPriority==="medium"?"medium priority moves fastest — consider tackling highs sooner":"low priority moves fastest — highs and meds are sitting too long"}
                  </div>
                </div>

                <div style={{height:1,background:T.border}}/>

                {/* What almost stopped you */}
                {frictionLog.length>0&&(
                  <>
                    <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase",padding:"16px 20px 8px"}}>What Almost Stopped You</div>
                    <div style={{padding:"0 20px",marginBottom:4}}>
                      <div style={{fontSize:12,color:T.sub,lineHeight:1.6,marginBottom:12}}>
                        <strong style={{color:T.text}}>{frictionLog.length}</strong> obstacle{frictionLog.length!==1?"s":""} logged — and pushed through every one.
                      </div>
                      {(()=>{
                        const words=frictionLog.flatMap(f=>f.text.toLowerCase().split(/\s+/)).filter(w=>w.length>3&&!["that","this","with","just","like","from","they","have","what","when","were","then","than","been","will","your","more","also","into","over","some","such","only","very","back","even","want","kept","keep","felt","feel","made","make","before","always","every","start","started"].includes(w));
                        const freq={};words.forEach(w=>{freq[w]=(freq[w]||0)+1;});
                        const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,4);
                        return top.length>0?(
                          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:12}}>
                            {top.map(([word,count])=>(
                              <div key={word} style={{background:darkMode?"#252525":"#F4EFE8",borderRadius:100,padding:"4px 12px",display:"flex",alignItems:"center",gap:5}}>
                                <span style={{fontSize:12,fontWeight:600,color:T.text}}>{word}</span>
                                <span style={{fontSize:9,color:T.muted,fontWeight:700}}>×{count}</span>
                              </div>
                            ))}
                          </div>
                        ):null;
                      })()}
                    </div>
                    {[...frictionLog].reverse().slice(0,5).map((f,i)=>(
                      <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"10px 20px",borderTop:`1px solid ${T.border}`}}>
                        <div style={{width:6,height:6,borderRadius:"50%",background:"#12c6ff",flexShrink:0,marginTop:5}}/>
                        <div style={{flex:1}}>
                          <div style={{fontSize:13,color:T.text,lineHeight:1.5,fontStyle:"italic"}}>"{f.text}"</div>
                          {f.task&&<div style={{fontSize:10,color:T.muted,marginTop:2}}>while doing: {f.task}</div>}
                          <div style={{fontSize:10,color:T.muted,marginTop:1}}>{formatDate(f.date)}</div>
                        </div>
                      </div>
                    ))}
                    <div style={{height:1,background:T.border,marginTop:4}}/>
                  </>
                )}

                {/* Completion history */}
                <div>
                  <button onClick={()=>setHistoryExpanded(e=>!e)}
                    style={{width:"100%",background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px 12px"}}>
                    <div style={{fontSize:10,fontWeight:700,letterSpacing:2,color:T.lbl,textTransform:"uppercase"}}>Completion History</div>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:11,color:T.sub,fontWeight:600}}>{log.length} tasks</span>
                      <div style={{transform:historyExpanded?"rotate(90deg)":"rotate(0deg)",transition:"transform .25s"}}>
                        <Icon name="arrow" size={15} color={T.sub}/>
                      </div>
                    </div>
                  </button>
                  {historyExpanded&&(
                    log.length===0
                      ? <div style={{color:T.muted,fontSize:13,padding:"0 20px 16px"}}>Complete something first!</div>
                      : [...log].reverse().map((entry,i)=>{
                          const waited=daysBetween(entry.addedAt,entry.completedAt);
                          const catColor={work:"#5B9BD5",health:"#D46060",learning:"#D4A843",life:"#4CAF50",creative:"#9B7DD4",social:"#FF6B35"}[entry.category]||"#888";
                          return(
                            <div key={entry.id} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"10px 20px",borderTop:`1px solid ${T.border}`}}>
                              <div style={{width:3,height:36,borderRadius:2,background:catColor,flexShrink:0,marginTop:2}}/>
                              <div style={{flex:1,overflow:"hidden"}}>
                                <div style={{fontSize:13,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:T.text}}>{entry.text}</div>
                                <div style={{display:"flex",alignItems:"center",gap:6,marginTop:3,flexWrap:"wrap"}}>
                                  <span className="p-badge" style={{background:darkMode?PRIORITY[entry.priority||2].darkBg:PRIORITY[entry.priority||2].bg,color:PRIORITY[entry.priority||2].color}}>{PRIORITY[entry.priority||2].label}</span>
                                  <span style={{fontSize:10,color:T.muted}}>{formatDate(entry.completedAt)} · {waited===0?"same day":`waited ${waited}d`}</span>
                                  {entry.focusMins>0&&<span style={{fontSize:10,color:"#12c6ff",fontWeight:600}}>{fmtMins(entry.focusMins)}</span>}
                                </div>
                                {entry.commitment&&(
                                  <div style={{marginTop:5,fontSize:11,color:darkMode?"#7ABB70":"#3A6A34",fontStyle:"italic",background:darkMode?"#1A2818":"#EFF8EC",borderRadius:6,padding:"4px 8px"}}>"{entry.commitment}"</div>
                                )}
                              </div>
                            </div>
                          );
                        })
                  )}
                </div>

              </div>
            )}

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
              <div style={{fontSize:13,color:T.sub,marginBottom:12,lineHeight:1.6}}>Have an idea that would make Zenr better? Tell us — we read every single one.</div>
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
                    onClick={()=>{const subject=encodeURIComponent("Zenr App Suggestion");const body=encodeURIComponent(`Hi,\n\nHere's my suggestion for Zenr:\n\n${suggestion}\n\n— ${userName}`);window.open(`mailto:hello@zenrapp.com?subject=${subject}&body=${body}`);setSuggestionSent(true);}}>
                    <Icon name="social" size={15} color={T.btnPtext}/> Send suggestion
                  </button>
                </>
              )}
            </div>

            <div style={card({marginBottom:14})}>
              <div style={lbl}>About</div>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {[{label:"App",val:"Zenr"},{label:"Version",val:"1.0.0 (beta)"},{label:"Made for",val:"People who struggle to start"}].map((r,i)=>(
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
                  setLog([]);setTasks([]);setStreak({current:0,longest:0,lastDate:null});setFrictionLog([]);setTodayTask(null);localStorage.removeItem("zenr_state");
                  buddy("Fresh start. Let's build something better.");
                }
              }}>Reset all data</button>
            </div>
          </div>
        )}

        {showConfetti && Array.from({length:40},(_,i)=>{
          const colors=["#12c6ff","#000000","#ebe7d4","#4CAF50","#9B7DD4","#fff9f9","#0099cc"];
          const left = Math.random()*100;
          const delay = Math.random()*0.8;
          const dur = 1.8+Math.random()*1.2;
          const size = 6+Math.random()*10;
          const shape = Math.random()>0.5?"50%":"2px";
          return <div key={i} className="confetti-piece" style={{left:`${left}vw`,width:size,height:size,background:colors[i%colors.length],borderRadius:shape,animationDuration:`${dur}s`,animationDelay:`${delay}s`}}/>;
        })}

        {screen==="timer"&&(()=>{
          const cat = todayTask?.category||"work";
          const catColors = {work:"#5B9BD5",health:"#D46060",learning:"#D4A843",life:"#4CAF50",creative:"#9B7DD4",social:"#12c6ff"};
          const ringColor = seconds<30?"#12c6ff":seconds<customDuration*.25?"#D4A843":(catColors[cat]||"#5B9BD5");
          const bgColor = darkMode?"#252525":{work:"#E8F4FD",health:"#FDE8E8",learning:"#FDF6E8",life:"#E8F8EE",creative:"#EEE8FD",social:"#FFF0E8"}[cat]||"#F4EFE8";
          const pct = seconds/customDuration;
          const r = 100;
          const circ = 2*Math.PI*r;
          return(
            <div className="pop-in" style={{textAlign:"center",paddingTop:40,paddingBottom:32}}>
              <div style={{fontSize:10,color:T.muted,fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Focus Sprint</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:T.text,marginBottom:28,lineHeight:1.2,maxWidth:280,margin:"0 auto 28px",textAlign:"center"}}>{todayTask?.text}</div>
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
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:44,fontWeight:800,color:seconds<30?"#12c6ff":T.text,lineHeight:1,transition:"color .5s"}}>{fmt(seconds)}</div>
                  <div style={{fontSize:10,color:T.muted,fontWeight:700,letterSpacing:1}}>REMAINING</div>
                </div>
                {[0,60,120,180,240,300].map((deg,i)=>(
                  <div key={i} style={{position:"absolute",width:6,height:6,borderRadius:"50%",background:ringColor,opacity:pct>i/6?.6:.15,top:"50%",left:"50%",transform:`rotate(${deg}deg) translate(0,-115px)`,transformOrigin:"0 0",transition:"opacity .5s"}}/>
                ))}
              </div>
              <div style={{fontSize:13,color:T.muted,marginBottom:28,height:20}}>
                {(()=>{
                  if(pct>=.9) return "just getting started — stay with it.";
                  if(pct>=.75) return "you're in the zone now. don't break it.";
                  if(pct>=.5) return "halfway there. the hard part is behind you.";
                  if(pct>=.25) return "almost done — this is where it counts. 💪";
                  return "finish strong. you're so close.";
                })()}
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
                : <Icon name="party" size={40} color="#12c6ff" strokeWidth={1.6}/>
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
            {lastSessionMins>0&&(
              <div style={{background:darkMode?"#1A2818":"#EFF8EC",border:`1.5px solid ${darkMode?"#2A4228":"#B8DFB0"}`,borderRadius:16,padding:"12px 20px",marginBottom:14,display:"flex",alignItems:"center",gap:12}}>
                <div style={{fontSize:22}}>⚡</div>
                <div>
                  <div style={{fontSize:15,fontWeight:700,color:darkMode?"#8BC88B":"#2A6A24"}}>
                    +{lastSessionMins} min of focus time
                  </div>
                  <div style={{fontSize:12,color:darkMode?"#6BAA60":"#4A8A44",marginTop:2}}>logged to your stats</div>
                </div>
              </div>
            )}
            {streak.current>1&&(
              <div style={{background:"#12c6ff",color:"#000",borderRadius:100,padding:"9px 20px",marginBottom:14,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",gap:7}}>
                <Icon name="fire" size={14} color="white" strokeWidth={2}/> {streak.current} day streak!
              </div>
            )}
            <div style={{background:T.text,color:T.bg,borderRadius:16,padding:"13px 18px",marginBottom:20,fontSize:14,fontWeight:500,lineHeight:1.6,fontStyle:"italic"}}>
              {doneMessage}
            </div>
            {!showFrictionLog?(
              frictionAnswer.trim()?(
                <div style={{background:darkMode?"#1a2818":"#eff8ec",border:`1px solid ${darkMode?"#2a4228":"#b8dfb0"}`,borderRadius:14,padding:"12px 16px",marginBottom:20,display:"flex",alignItems:"center",gap:10}}>
                  <Icon name="check" size={14} color="#4CAF50" strokeWidth={2.5}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,color:"#4CAF50",fontWeight:700,marginBottom:2}}>Saved</div>
                    <div style={{fontSize:12,color:darkMode?"#7abb70":"#3a6a34",fontStyle:"italic"}}>"{frictionAnswer}"</div>
                  </div>
                </div>
              ):(
                <button onClick={()=>setShowFrictionLog(true)} style={{background:"none",border:`1.5px dashed ${T.border}`,borderRadius:14,padding:"11px 20px",cursor:"pointer",fontSize:13,color:T.sub,marginBottom:20,width:"100%"}}>
                  What almost stopped you? (optional)
                </button>
              )
            ):(
              <div style={{...card({marginBottom:20,textAlign:"left"})}}>
                <div style={{fontSize:12,color:T.sub,fontWeight:600,marginBottom:8}}>What almost stopped you from starting?</div>
                <input autoFocus placeholder="e.g. I kept checking my phone first…" value={frictionAnswer} onChange={e=>setFrictionAnswer(e.target.value)} onKeyDown={e=>e.key==="Enter"&&frictionAnswer.trim()&&(()=>{setFrictionLog(prev=>[...prev,{text:frictionAnswer.trim(),date:todayStr(),task:todayTask?.text||""}]);setShowFrictionLog(false);buddy("Self-awareness is the first step. You're building it.");})()}  style={{borderRadius:12,marginBottom:8}}/>
                <button style={btnP({width:"100%",justifyContent:"center",fontSize:13,padding:"10px"})} onClick={()=>{
                  if(frictionAnswer.trim()){setFrictionLog(prev=>[...prev,{text:frictionAnswer.trim(),date:todayStr(),task:todayTask?.text||""}]);}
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

      {/* Level path modal */}
      {showLevelModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.55)",zIndex:400,display:"flex",alignItems:"flex-end"}} onClick={()=>setShowLevelModal(false)}>
          <div style={{background:T.card,borderRadius:"24px 24px 0 0",width:"100%",maxHeight:"80vh",overflowY:"auto",padding:"24px 20px 40px"}} onClick={e=>e.stopPropagation()}>
            <div style={{width:36,height:4,background:T.border,borderRadius:2,margin:"0 auto 20px"}}/>
            <div style={{fontSize:16,fontWeight:700,color:T.text,marginBottom:4}}>All Levels</div>
            <div style={{fontSize:12,color:T.muted,marginBottom:20}}>Complete tasks and log focus time to earn XP and level up.</div>
            <div style={{display:"flex",flexDirection:"column",gap:0}}>
              {XP_LEVELS.map((l,i)=>{
                const isCurrent=l.level===currentLevelObj.level;
                const isPast=l.level<currentLevelObj.level;
                const isNext=l.level===currentLevelObj.level+1;
                return(
                  <div key={l.level} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 0",borderBottom:i<9?`1px solid ${T.border}`:"none",opacity:!isPast&&!isCurrent&&!isNext?.6:1}}>
                    <div style={{width:40,height:40,borderRadius:"50%",background:isCurrent?"#12c6ff":isPast?(darkMode?"#1a2a1a":"#e8f8e8"):T.border,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,border:isCurrent?"2px solid #12c6ff":isPast?"2px solid #4CAF50":"none"}}>
                      {l.badge
                        ? <span style={{fontSize:18}}>{l.badge}</span>
                        : <span style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:900,color:isCurrent?"#000":isPast?"#2a7a2a":T.muted}}>{l.level}</span>
                      }
                    </div>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <span style={{fontSize:14,fontWeight:700,color:isCurrent?"#12c6ff":T.text}}>{l.name}</span>
                        {isCurrent&&<span style={{background:"#12c6ff",color:"#000",fontSize:9,fontWeight:700,borderRadius:20,padding:"2px 8px",letterSpacing:.5}}>YOU</span>}
                        {isPast&&<span style={{background:darkMode?"#1a2a1a":"#e8f8e8",color:"#2a7a2a",fontSize:9,fontWeight:700,borderRadius:20,padding:"2px 8px"}}>✓ done</span>}
                      </div>
                      <div style={{fontSize:11,color:T.muted,marginTop:2}}>
                        {l.xp===0?"Starting level":`${l.xp.toLocaleString()} XP to unlock`}
                        {isCurrent&&nextLevelObj&&<span style={{color:"#12c6ff"}}> · {(nextLevelObj.xp-totalXP).toLocaleString()} XP to go</span>}
                      </div>
                    </div>
                    <div style={{fontSize:11,fontWeight:700,color:isPast?"#4CAF50":isCurrent?"#12c6ff":T.muted}}>{l.level}/10</div>
                  </div>
                );
              })}
            </div>
            <button style={{...btnP({width:"100%",justifyContent:"center",marginTop:20}),background:T.text,color:T.bg}} onClick={()=>setShowLevelModal(false)}>Close</button>
          </div>
        </div>
      )}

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
