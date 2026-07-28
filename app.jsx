// ───────────────────────────────────────────────────────────────────────────
// app.jsx — SOURCE OF TRUTH for the dashboard app (JSX).
// Edit THIS file, not app.js. Before pushing run:  node build.js  (or: npm run build)
// build.js compiles this -> app.js using the pinned in-browser Babel (identical output).
// (A git pre-commit hook auto-rebuilds app.js when this file is staged.)
// ───────────────────────────────────────────────────────────────────────────
const { useState, useEffect, useRef } = React;
// Usage tracking helper — safe wrapper around window.UsageTracker.track. No-op if module not loaded.
function trk(name){try{if(window.UsageTracker)window.UsageTracker.track(name);}catch(_){}}
// LightPillar background effect from light-pillar.js (loads three.js from CDN on demand)
const LightPillar = window.LightPillar;
// glassAttach previously wired up glass-surface.js's SVG feDisplacementMap backdrop-filter
// on every .card-rim div. Measured: that filter alone halved frame rate (60fps -> 30fps),
// since SVG-referenced backdrop-filter isn't GPU-accelerated in WebKit and was recomputed
// every frame against the animated LightPillar background behind it.
// Replaced with a cheap CSS-only "liquid glass" approximation (see dashboard.css
// ".card-sheen"): a static gradient-mesh border ring, no filter/backdrop-filter
// involved. This appends the .card-sheen child span once per card (plain DOM
// write, not per-frame work) — cards keep their existing plain blur(24px)
// backdrop-filter.
function glassAttach(el){
  if(!el||el.__sheenAttached)return;
  el.__sheenAttached=true;
  var sheen=document.createElement('span');
  sheen.className='card-sheen';
  sheen.setAttribute('aria-hidden','true');
  el.appendChild(sheen);
}
// Use the enhanced ErrorBoundary from error-boundary.js if it loaded, otherwise inline fallback
const ErrorBoundary = window.ErrorBoundary || class extends React.Component {
  constructor(props) { super(props); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err: err }; }
  componentDidCatch(err, info) {
    if (window.ErrorHandler) ErrorHandler.critical((err&&err.message)||'Component crash','error-boundary',{error:err,data:{componentStack:info&&info.componentStack}});
    var el = document.getElementById('app-error');
    if (el) {
      el.style.display = 'block';
      el.innerHTML = '<h2 style="color:#ff6b6b;margin-bottom:16px">Render Error</h2>' +
        '<pre style="background:rgba(255,255,255,0.05);padding:12px;border-radius:8px;font-size:12px;white-space:pre-wrap;color:#ffd166">' +
        (err ? err.message : 'Unknown') + '</pre>';
    }
  }
  render() {
    if (this.state.err) return null;
    return this.props.children;
  }
};

const T={bg:"#0a0a0a",bg2:"rgba(225,234,255,0.07)",bg3:"rgba(225,234,255,0.04)",border:"rgba(255,255,255,0.10)",border2:"rgba(255,255,255,0.16)",text:"#e6ecf5",text2:"#9aa2b2",text3:"rgba(255,255,255,0.30)",accent:"#FF9FFC",accentBg:"rgba(255,159,252,0.15)",danger:"#ff6b6b",dangerBg:"rgba(255,107,107,0.15)",success:"#69f0ae",successBg:"rgba(105,240,174,0.15)",warn:"#ffd166",warnBg:"rgba(255,209,102,0.15)",orange:"#ff9a3c",orangeBg:"rgba(255,154,60,0.15)"};
// DAYS, TASK_CATS, SYLLABUS_ASSESSMENTS, WX_MAP, WX_DAYS → data.js
// Subjects, their colours, and assessment types are user data now (uni.subjectDefs / uni.typeDefs)

// ── Navigation glyphs — consistent stroke-based line icons (replaces emoji) ──
const NAV_PAGES=["Dashboard","Uni","Personal","Finance","Shopping"];
function NavGlyph(props){
  const n=props.name;const s=props.size||18;
  const a={width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:props.sw||1.7,strokeLinecap:"round",strokeLinejoin:"round"};
  const g={
    Dashboard:<g><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></g>,
    Uni:<g><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5"/></g>,
    Work:<g><rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7"/><path d="M2.5 12.5h19"/></g>,
    Gym:<g><path d="M6.5 6.5v11M17.5 6.5v11M4 9v6M20 9v6M6.5 12h11"/></g>,
    Personal:<g><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></g>,
    Finance:<g><circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-1-1.5-1.5-2.7-1.5-1.6 0-2.8.9-2.8 2.2 0 1.4 1.2 1.9 2.8 2.3 1.6.4 2.8.9 2.8 2.3 0 1.3-1.2 2.2-2.8 2.2-1.3 0-2.3-.6-2.8-1.6M12 6v1.7M12 16.3V18"/></g>,
    Invest:<g><path d="M3 17l5-5 3 3 7-7"/><path d="M15 8h5v5"/><path d="M3 21h18"/></g>,
    Journal:<g><path d="M5 4h11a2 2 0 0 1 2 2v14l-4-2.2L10 20l-4-2.2V6a2 2 0 0 1 2-2Z"/><path d="M9 8h6M9 11.5h6"/></g>,
    Boardroom:<g><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5.5-5.5 2 2-5.5 5.5-2Z"/></g>,
    Projects:<g><path d="M4 5h13a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4Z"/><path d="M8 4.5v3M8 12l1.6 1.6L12.5 10M8 17h6"/></g>,
    Shopping:<g><path d="M4 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h7.3a1.5 1.5 0 0 0 1.5-1.2L21 8H7"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></g>
  };
  return <svg {...a}>{g[n]||null}</svg>;
}

// ── Utility glyphs — stroke-based line icons that replace functional emoji ──
function UIcon(props){
  const n=props.name;const s=props.size||16;
  const a={width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:props.sw||1.7,strokeLinecap:"round",strokeLinejoin:"round"};
  const g={
    bolt:<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>,
    pencil:<g><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></g>,
    calendar:<g><rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9h18M8 2.5v4M16 2.5v4"/></g>,
    gear:<g><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M21.5 12h-2.6M5.1 12H2.5M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8M18.7 18.7l-1.8-1.8M7.1 7.1 5.3 5.3"/></g>,
    phone:<g><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></g>,
    desktop:<g><rect x="2.5" y="4" width="19" height="12" rx="2"/><path d="M9 20h6M12 16v4"/></g>,
    moon:<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>,
    flag:<g><path d="M5 21V4"/><path d="M5 4h11l-2 3 2 3H5"/></g>,
    clock:<g><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></g>,
    drag:<g fill="currentColor" stroke="none"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></g>,
    restore:<g><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></g>,
    upload:<g><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></g>,
    sparkle:<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3Z"/>,
    target:<g><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/></g>,
    droplet:<path d="M12 3.5s6 6.3 6 10.2a6 6 0 0 1-12 0C6 9.8 12 3.5 12 3.5Z"/>,
    wind:<g><path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5M3 16h15a2.5 2.5 0 1 1-2.5 2.5M3 12h7"/></g>,
    thermometer:<g><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z"/><path d="M12 9v6.5"/></g>,
    cloudrain:<g><path d="M7 16h9.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1A3.6 3.6 0 0 0 7 16Z"/><path d="M9 19l-1 2.5M13 19l-1 2.5M17 19l-1 2.5"/></g>,
    sync:<g><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 4v4h-4M3 20v-4h4"/></g>,
    pin:<g><path d="M12 21s7-6.3 7-11a7 7 0 0 0-14 0c0 4.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></g>,
    bulb:<g><path d="M9.2 17.5a6 6 0 1 1 5.6 0"/><path d="M9.5 18.5h5M10.2 21h3.6"/><path d="M9.2 17.5h5.6"/></g>,
    chart:<g><path d="M4 20V4M4 20h16"/><rect x="7" y="11" width="3" height="6"/><rect x="12" y="7" width="3" height="10"/><rect x="17" y="13" width="3" height="4"/></g>,
    trend:<g><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></g>,
    eye:<g><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></g>,
    warn:<g><path d="M12 3.5 22 20H2L12 3.5Z"/><path d="M12 10v4.5M12 17.2v.1"/></g>
  };
  return <svg {...a}>{g[n]||null}</svg>;
}

// ── Weather glyphs — line icons keyed to Open-Meteo weather codes ──
function wxGlyph(code,size){
  const s=size||30;
  const a={width:s,height:s,viewBox:"0 0 32 32",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};
  function kind(c){
    if(c===0)return"clear";
    if(c===1||c===2)return"partly";
    if(c===3)return"cloud";
    if(c===45||c===48)return"fog";
    if(c>=51&&c<=55)return"drizzle";
    if((c>=61&&c<=65)||c===80||c===81)return"rain";
    if(c===82)return"heavy";
    if(c>=71&&c<=75)return"snow";
    if(c>=95)return"storm";
    return"cloud";
  }
  const cloud=<path d="M9.5 23.5h13a4.8 4.8 0 0 0 .4-9.6 6.6 6.6 0 0 0-12.7-1.3 4.9 4.9 0 0 0-.7 10.9Z"/>;
  const k=kind(code);
  if(k==="clear")return <svg {...a}><circle cx="16" cy="16" r="6"/><path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5l2.1 2.1M22.4 22.4l2.1 2.1M24.5 7.5l-2.1 2.1M9.6 22.4l-2.1 2.1"/></svg>;
  if(k==="partly")return <svg {...a}><circle cx="11" cy="11" r="4"/><path d="M11 4v2M4 11h2M6 6l1.4 1.4M16 6l-1.4 1.4"/><path d="M12 26h11a4 4 0 0 0 .3-8 5.6 5.6 0 0 0-10.8-1.1A4.2 4.2 0 0 0 12 26Z"/></svg>;
  if(k==="cloud")return <svg {...a}>{cloud}</svg>;
  if(k==="fog")return <svg {...a}>{cloud}<path d="M8 27h16M10 30h13"/></svg>;
  if(k==="drizzle")return <svg {...a}>{cloud}<path d="M12 26l-.8 2M16 26l-.8 2M20 26l-.8 2"/></svg>;
  if(k==="rain")return <svg {...a}>{cloud}<path d="M12 26l-1.4 3.2M16.5 26l-1.4 3.2M21 26l-1.4 3.2"/></svg>;
  if(k==="heavy")return <svg {...a}>{cloud}<path d="M11 25.5l-1.8 4M16 25.5l-1.8 4M21 25.5l-1.8 4"/></svg>;
  if(k==="snow")return <svg {...a}>{cloud}<g fill="currentColor" stroke="none"><circle cx="11.5" cy="27.5" r="1"/><circle cx="16" cy="27.5" r="1"/><circle cx="20.5" cy="27.5" r="1"/></g></svg>;
  if(k==="storm")return <svg {...a}>{cloud}<path d="M16.5 25l-3 4.5h3.2l-2.4 3.5"/></svg>;
  return <svg {...a}>{cloud}</svg>;
}

// ── Shared button textures (white glass — matches the mock pill, no blue) ──
const whitePill={appearance:"none",border:"1px solid rgba(255,255,255,0.30)",cursor:"pointer",background:"linear-gradient(135deg,rgba(255,255,255,0.22),rgba(255,255,255,0.08))",backdropFilter:"blur(14px) saturate(1.3)",WebkitBackdropFilter:"blur(14px) saturate(1.3)",color:"#f3f7fd",fontWeight:600,fontSize:13,padding:"11px 18px",borderRadius:999,boxShadow:"0 6px 22px rgba(0,0,0,0.40),inset 0 1px 0 rgba(255,255,255,0.28),inset 0 -1px 0 rgba(255,255,255,0.05)",display:"flex",alignItems:"center",gap:8,letterSpacing:0.2};
const editPill={appearance:"none",border:"1px solid rgba(255,255,255,0.22)",cursor:"pointer",background:"linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.05))",color:"#dce4f0",fontWeight:600,fontSize:11,padding:"4px 12px",borderRadius:999,boxShadow:"inset 0 1px 0 rgba(255,255,255,0.20)",display:"inline-flex",alignItems:"center",gap:5,lineHeight:1.5,whiteSpace:"nowrap"};
// ── Canonical button textures (white frosted glass) — secondary + primary ──
const btnGlass={appearance:"none",padding:"6px 13px",borderRadius:999,border:"1px solid rgba(255,159,252,0.35)",background:"rgba(255,159,252,0.14)",color:"rgba(255,210,250,0.92)",cursor:"pointer",fontSize:12,fontWeight:500,boxShadow:"inset 0 1px 0 rgba(255,159,252,0.18)",whiteSpace:"nowrap"};
const btnGlassP={appearance:"none",padding:"6px 14px",borderRadius:999,border:"1px solid rgba(255,159,252,0.55)",background:"linear-gradient(135deg,rgba(255,159,252,0.88),rgba(178,58,168,0.92))",color:"#ffffff",cursor:"pointer",fontSize:12,fontWeight:600,boxShadow:"0 2px 12px rgba(178,58,168,0.40),inset 0 1px 0 rgba(255,255,255,0.22)",whiteSpace:"nowrap"};
// ── Card surface: soft white "aurora" bloom from the TOP-RIGHT corner + elevated shadow so cards pop ──
const cardBg="radial-gradient(ellipse 108% 72px at 0% 0%,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.06) 40%,transparent 65%),radial-gradient(ellipse 108% 60px at 100% 100%,rgba(255,255,255,0.09) 0%,rgba(255,255,255,0.02) 40%,transparent 65%),rgba(58,28,54,0.70)";
const cardShadow="0 18px 46px rgba(0,0,0,0.52),0 6px 16px rgba(0,0,0,0.34),inset 0 1px 0 rgba(255,255,255,0.22)";
const cardShadowSoft="0 10px 26px rgba(0,0,0,0.44),inset 0 1px 0 rgba(255,255,255,0.18)";

// Subject colour swatches — spaced around the wheel and clear of the pink accent
// so subject dots stay distinguishable from the UI's own highlight colour.
const SUBJ_SWATCHES=["#F2994A","#7F77DD","#1D9E75","#D4537E","#378ADD","#C6A15B","#E0574A","#3FB6C2","#9B6BD6","#84B54A"];

const INIT={
  // subjectDefs/typeDefs are user-editable (Uni tab). They replaced the static
  // SUBJECTS/SC/type lists that used to live in data.js, so they sync per-user.
  uni:{subjects:[],completedEvents:[],subjectDefs:[],typeDefs:[],assessments:SYLLABUS_ASSESSMENTS.map(function(a){return{...a};})},
  personal:{
    tasks:[],
    archived:[],
  },
  finance:{
    financeVersion:2,
    sources:[{id:1,name:"Casual role",amount:0}],
    monthlyBudget:0,
    monthlyIncome:{},
    recurringTemplates:[],
    monthlyRecurringOverrides:{},
    expenses:[],
    hourlyRate:0
  },
  shopping:[],
};

// Recursively remove undefined values — Firestore rejects any undefined in the document
function stripUndefined(v){
  if(Array.isArray(v))return v.map(stripUndefined);
  if(v&&typeof v==="object"){var o={};Object.keys(v).forEach(function(k){if(v[k]!==undefined)o[k]=stripUndefined(v[k]);});return o;}
  return v;
}
// Reconcile saved assessments with the latest SYLLABUS_ASSESSMENTS defaults.
// Always uses the canonical date from defaults; preserves done status and custom entries.
function reconcileAssessments(saved,defaults){
  var defMap={};defaults.forEach(function(a){defMap[a.id]=a;});
  var result=defaults.map(function(a){
    var s=saved.filter(function(x){return x.id===a.id;})[0];
    return s?{...a,done:!!s.done}:{...a};
  });
  saved.forEach(function(s){if(!defMap[s.id])result.push(s);});
  return result;
}

// Merge cloud/localStorage data with INIT defaults so no field is ever undefined
function mergeWithDefaults(cloud){
  if(!cloud||typeof cloud!=="object")return{...INIT};
  var p=cloud.personal||{};var u=cloud.uni||{};
  return{
    ...INIT,...cloud,
    personal:{...INIT.personal,...p,
      tasks:Array.isArray(p.tasks)?p.tasks:(INIT.personal.tasks||[]),
      archived:Array.isArray(p.archived)?p.archived:[],
    },
    uni:{...INIT.uni,...u,
      subjects:Array.isArray(u.subjects)?u.subjects:INIT.uni.subjects,
      completedEvents:Array.isArray(u.completedEvents)?u.completedEvents:[],
      subjectDefs:Array.isArray(u.subjectDefs)?u.subjectDefs:[],
      typeDefs:Array.isArray(u.typeDefs)?u.typeDefs:[],
      assessments:Array.isArray(u.assessments)&&u.assessments.length>0?reconcileAssessments(u.assessments,SYLLABUS_ASSESSMENTS):SYLLABUS_ASSESSMENTS.map(function(a){return{...a};}),
    },
    shopping:Array.isArray(cloud.shopping)?cloud.shopping:[],
  };
}
// Returns true if `d` looks like a freshly-seeded state with no user-generated content.
// Used as a safety net to refuse Firestore writes that would wipe real cloud data.
// Add fields here if you introduce new user-generated arrays elsewhere in INIT.
function isLikelySeedState(d){
  if(!d||typeof d!=="object")return true;
  var n=function(arr){return Array.isArray(arr)?arr.length:0;};
  return n(d.personal&&d.personal.tasks)===0
      && n(d.personal&&d.personal.archived)===0
      && n(d.finance&&d.finance.expenses)===0
      && n(d.finance&&d.finance.recurringTemplates)===0
      && n(d.uni&&d.uni.completedEvents)===0
      && n(d.uni&&d.uni.subjects)===0
      && n(d.uni&&d.uni.assessments)===0
      && n(d.shopping)===0;
}
function localDateStr(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function todayStr(){return localDateStr(new Date());}
function futureDateStr(n){const d=new Date();d.setDate(d.getDate()+n);return localDateStr(d);}
function weekMonday(){const n=new Date();const d=n.getDay();const off=d===0?-6:1-d;const m=new Date(n);m.setDate(n.getDate()+off);return localDateStr(m);}
function daysBetween(s){const d=new Date(s+'T00:00:00');const now=new Date();const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());return Math.round((d-today)/864e5);}
function fmtDate(s){if(!s)return"";return new Date(s).toLocaleDateString("en-AU",{day:"numeric",month:"short"});}
function toMins(s){const parts=(s||"0:00").split(":");return parseInt(parts[0])*60+parseInt(parts[1]||0);}
function parseTimes(t){if(!t)return{start:480,end:540};const norm=t.replace(/[–-]/g,"|");const parts=norm.split("|");return{start:toMins(parts[0].trim()),end:toMins(parts[1].trim())};}
function getWeekDates(ref){const now=ref||new Date();const dow=now.getDay();const off=dow===0?-6:1-dow;return DAYS.map(function(_,i){const d=new Date(now);d.setDate(now.getDate()+off+i);return d;});}
function dStr(d){return localDateStr(d);}
function taskUrg(t){if(t.done)return"done";const od=t.due?daysBetween(t.due)*-1:0;const ref=t.editedAt||t.addedAt||todayStr();const age=Math.floor((new Date()-new Date(ref))/864e5);if(od>7)return"red";if(od>3)return"yellow";if(od>0)return"orange";if(age>7)return"yellow";return t.priority==="urgent"?"urgent":"normal";}
const TUC={red:T.danger,yellow:T.warn,orange:T.orange,urgent:T.danger,normal:T.text2,done:T.success};
function taskLabel(t){if(t.done)return"done";const od=t.due?daysBetween(t.due)*-1:0;const ref=t.editedAt||t.addedAt||todayStr();const age=Math.floor((new Date()-new Date(ref))/864e5);if(od>0)return od+"d overdue";if(age>7)return"untouched "+age+"d";if(t.due)return"due "+fmtDate(t.due);return"";}


// ── Assessment detection (module-level so generateCheckinFallback can use it) ─
const DEFINITE_ASSESS_MARKERS=["🔴","🔵","SUPERVISED ASSESSMENT","assessment due","submission due","submit by","due date","AT1 due","AT2 due","AT3 due","AT4 due","AT5 due"];
const ASSESS_KEYWORDS=["AT1","AT2","AT3","AT4","AT5","exam","final exam","quiz","mid-sem","midsem","submission","assignment","due","assessment","supervised","test","prac exam","lab exam"];
function isWeeklyClass(title){return /^Wk\s*\d/i.test(title)||/^Week\s*\d/i.test(title)||/^Lecture/i.test(title)||/^Tutorial/i.test(title)||/^Lab\s/i.test(title)||/^Seminar/i.test(title)||/^Workshop/i.test(title);}
function isAssessmentEvent(ev){
  var title=ev.title||"";
  if(isWeeklyClass(title))return false;
  var desc=ev.description||"";
  var combined=title+" "+desc;
  var combinedLower=combined.toLowerCase();
  // Definite markers (emoji + key phrases) — checked case-sensitively for emoji support
  if(DEFINITE_ASSESS_MARKERS.some(function(m){return combined.includes(m);}))return true;
  // Keyword list — checked in combined title+description
  if(ASSESS_KEYWORDS.some(function(k){return combinedLower.includes(k.toLowerCase());}))return true;
  return false;
}

function dedupeEvents(evs){
  var seen=new Map();
  var sorted=evs.slice().sort(function(a,b){
    var aP=(a._email||"").includes("jaydenpineda30")?0:1;
    var bP=(b._email||"").includes("jaydenpineda30")?0:1;
    return aP-bP;
  });
  for(var i=0;i<sorted.length;i++){var ev=sorted[i];var key=(ev.title||"")+"||"+(ev.date||"")+"||"+(ev.time||"");if(!seen.has(key))seen.set(key,ev);}
  return Array.from(seen.values());
}

function renderMd(text){
  if(!text)return null;
  var lines=text.split('\n');
  var elements=[];
  var listItems=[];
  function flushList(){
    if(listItems.length>0){
      elements.push(<ul key={'ul'+elements.length} style={{margin:'4px 0 4px 4px',paddingLeft:14}}>{listItems}</ul>);
      listItems=[];
    }
  }
  lines.forEach(function(line,i){
    var trimmed=line.trim();
    if(!trimmed){flushList();return;}
    var isBullet=trimmed.startsWith('* ')||trimmed.startsWith('- ');
    var content=isBullet?trimmed.slice(2):trimmed;
    var boldParts=content.split(/\*\*(.*?)\*\*/);
    var inline=[];
    boldParts.forEach(function(p,j){
      if(j%2===1){inline.push(<strong key={'b'+i+'_'+j}>{p}</strong>);return;}
      var wlParts=p.split(/\[\[([^\]]+)\]\]/);
      wlParts.forEach(function(wp,k){
        if(k%2===1){
          inline.push(<span key={'w'+i+'_'+j+'_'+k} style={{color:'#FF9FFC',background:'rgba(255,159,252,0.10)',padding:'1px 6px',borderRadius:4,fontWeight:500,fontSize:'0.96em'}}>{wp}</span>);
        }else if(wp){
          inline.push(wp);
        }
      });
    });
    if(isBullet){
      listItems.push(<li key={i} style={{marginBottom:1}}>{inline}</li>);
    }else{
      flushList();
      elements.push(<div key={i} style={{marginBottom:2}}>{inline}</div>);
    }
  });
  flushList();
  return elements;
}

function useIsMob(){const [m,setM]=useState(typeof window!=="undefined"&&window.innerWidth<768);useEffect(function(){function h(){setM(window.innerWidth<768);}window.addEventListener("resize",h);return function(){window.removeEventListener("resize",h);};},[]);return m;}

// ── Weather widget ────────────────────────────────────────────────────────────
// WX_MAP, WX_DAYS → data.js
const WX_STALE=30*60*1000;
const WX_URL="https://api.open-meteo.com/v1/forecast?latitude=-37.8136&longitude=144.9631&current=temperature_2m,apparent_temperature,weather_code,precipitation_probability,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max&timezone=Australia/Melbourne&forecast_days=8";

function wxOpenDB(){return new Promise(function(res,rej){const r=indexedDB.open("dash_weather",1);r.onupgradeneeded=function(e){const db=e.target.result;if(!db.objectStoreNames.contains("c"))db.createObjectStore("c",{keyPath:"k"});};r.onsuccess=function(e){res(e.target.result);};r.onerror=function(){rej(r.error);};});}
function wxGet(db){return new Promise(function(res){const r=db.transaction("c","readonly").objectStore("c").get("wx");r.onsuccess=function(){res(r.result||null);};r.onerror=function(){res(null);};});}
function wxPut(db,payload){return new Promise(function(res){const tx=db.transaction("c","readwrite");tx.objectStore("c").put({k:"wx",...payload});tx.oncomplete=res;tx.onerror=res;});}

function WeatherWidget(props){
  const mob=props.mob||false;
  const [wx,setWx]=useState(null);
  const [status,setStatus]=useState("loading");
  const [open,setOpen]=useState(false);
  const [selDay,setSelDay]=useState(null);

  async function load(){
    try{
      const db=await wxOpenDB();
      const cached=await wxGet(db);
      const stale=!cached||!cached.current||(Date.now()-cached.fetchedAt)>WX_STALE;
      if(cached&&cached.current)setWx(cached);
      if(!navigator.onLine){setStatus(cached&&cached.current?"offline":"error");return;}
      if(stale){
        try{
          const resp=await fetch(WX_URL);
          if(!resp.ok)throw new Error("HTTP "+resp.status);
          const json=await resp.json();
          const c=json.current;
          const pad=function(n){return String(n).padStart(2,"0");};
          const now=new Date();
          const curKey=now.getFullYear()+"-"+pad(now.getMonth()+1)+"-"+pad(now.getDate())+"T"+pad(now.getHours())+":00";
          let hStart=json.hourly.time.indexOf(curKey);
          if(hStart<0)hStart=0;
          const hourly=json.hourly.time.slice(hStart,hStart+25).map(function(t,i){return{time:t,temp:Math.round(json.hourly.temperature_2m[hStart+i]),code:json.hourly.weather_code[hStart+i]||0,rain:json.hourly.precipitation_probability[hStart+i]||0};});
          const daily=json.daily.time.map(function(date,i){return{date,high:Math.round(json.daily.temperature_2m_max[i]),low:Math.round(json.daily.temperature_2m_min[i]),code:json.daily.weather_code[i]||0,rain:json.daily.precipitation_probability_max[i]||0};});
          const fresh={current:{temp:Math.round(c.temperature_2m),feelsLike:Math.round(c.apparent_temperature),code:c.weather_code,rain:c.precipitation_probability||0,humidity:c.relative_humidity_2m,wind:Math.round(c.wind_speed_10m)},hourly,daily,fetchedAt:Date.now()};
          await wxPut(db,fresh);
          setWx(fresh);setStatus("ok");
        }catch(e){
          if(window.ErrorHandler)ErrorHandler.log("Weather fetch failed: "+e.message,"error","weather");
          setStatus(cached&&cached.current?"offline":"error");
        }
      }else{setStatus("ok");}
    }catch(e){
      if(window.ErrorHandler)ErrorHandler.log("WeatherWidget error: "+e.message,"error","weather");
      setStatus("error");
    }
  }

  useEffect(function(){
    load();
    const timer=setInterval(load,WX_STALE);
    window.addEventListener("online",load);
    return function(){clearInterval(timer);window.removeEventListener("online",load);};
  },[]);

  const cur=wx&&wx.current;
  const desc=cur?(WX_MAP[cur.code]||"Unknown"):"--";
  const ageMin=wx?Math.floor((Date.now()-wx.fetchedAt)/60000):null;
  const ageStr=ageMin===null?null:ageMin<2?"just now":ageMin<60?ageMin+"m ago":Math.floor(ageMin/60)+"h ago";

  function fmtHour(t){const h=parseInt((t||"T0").split("T")[1]);return h===0?"12am":h<12?h+"am":h===12?"12pm":(h-12)+"pm";}
  function fmtDayLabel(dateStr,i){if(i===0)return"Today";if(i===1)return"Tomorrow";const d=new Date(dateStr+"T00:00");return WX_DAYS[d.getDay()];}
  function fmtFullDate(dateStr){const d=new Date(dateStr+"T00:00");return WX_DAYS[d.getDay()]+" "+d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()];}

  return(
    <>
      {/* ── Compact dashboard widget ── */}
      <div className="card-rim" ref={glassAttach} style={{background:cardBg,backdropFilter:"blur(24px) saturate(1.4)",WebkitBackdropFilter:"blur(24px) saturate(1.4)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:16,padding:"14px 16px",boxShadow:cardShadow}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div style={{fontSize:10,color:T.text3}}>Melbourne</div>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            {status==="offline"&&<div style={{fontSize:9,padding:"1px 6px",borderRadius:99,background:T.warnBg,color:T.warn}}>cached</div>}
            {status==="loading"&&!wx&&<div style={{fontSize:9,color:T.text3}}>loading...</div>}
            <button style={editPill} onClick={function(){trk("weather.refresh");setOpen(true);}}>Forecast →</button>
          </div>
        </div>
        {status==="error"&&!cur
          ?<div style={{fontSize:11,color:T.text3,padding:"8px 0"}}>Weather unavailable</div>
          :<>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{color:"#aebfe0",display:"flex",alignItems:"center"}}>{cur?wxGlyph(cur.code,40):<span style={{fontSize:26,color:T.text3}}>--</span>}</div>
              <div>
                <div style={{fontSize:26,fontWeight:700,color:T.text,lineHeight:1}}>{cur?cur.temp+"°":"--"}</div>
                <div style={{fontSize:11,color:T.text2,marginTop:3}}>{desc}</div>
              </div>
            </div>
            {cur&&cur.rain>0&&<div style={{fontSize:11,color:T.warn,marginTop:6}}>{cur.rain}% rain</div>}
            {ageStr&&<div style={{fontSize:9,color:T.text3,marginTop:6}}>Updated {ageStr}</div>}
          </>
        }
      </div>

      {/* ── Full detail modal ── */}
      {open&&<div style={{position:"fixed",inset:0,background:"rgba(5,7,26,0.9)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",zIndex:300,overflowY:"auto",padding:mob?"0":"20px"}} onClick={function(){setOpen(false);setSelDay(null);}}>
        <div style={{maxWidth:700,margin:mob?"56px auto 0":"24px auto",background:"rgba(11,14,40,0.99)",borderRadius:mob?"16px 16px 0 0":"20px",border:"0.5px solid rgba(255,159,252,0.3)",boxShadow:"0 20px 60px rgba(0,0,0,0.85)",overflow:"hidden",minHeight:mob?"calc(100vh - 56px)":"auto"}} onClick={function(e){e.stopPropagation();}}>

          {/* Header */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 22px 0"}}>
            <div>
              <div style={{fontSize:20,fontWeight:700,color:T.text}}>Melbourne</div>
              <div style={{fontSize:11,color:T.text3,marginTop:1}}>Victoria, Australia{ageStr?" · Updated "+ageStr:""}</div>
            </div>
            <button style={{background:"rgba(255,255,255,0.07)",border:"0.5px solid "+T.border,borderRadius:8,color:T.text2,cursor:"pointer",fontSize:15,padding:"5px 11px",lineHeight:1}} onClick={function(){setOpen(false);setSelDay(null);}}>✕</button>
          </div>

          {/* Current conditions */}
          {cur&&<div style={{padding:"18px 22px 20px",borderBottom:"0.5px solid "+T.border}}>
            <div style={{display:"flex",alignItems:"flex-end",gap:18,marginBottom:18}}>
              <div style={{color:"#aebfe0",display:"flex",alignItems:"flex-end"}}>{cur&&wxGlyph(cur.code,72)}</div>
              <div>
                <div style={{fontSize:60,fontWeight:800,color:T.text,lineHeight:1,letterSpacing:"-2px"}}>{cur.temp}°</div>
                <div style={{fontSize:17,color:T.text2,marginTop:6}}>{desc}</div>
                <div style={{fontSize:12,color:T.text3,marginTop:3}}>Feels like {cur.feelsLike}°C</div>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
              {[["droplet","Humidity",cur.humidity+"%"],["wind","Wind",cur.wind+" km/h"],["cloudrain","Rain chance",cur.rain+"%"]].map(function(row){return(
                <div key={row[1]} style={{background:"rgba(255,255,255,0.04)",borderRadius:12,padding:"12px 14px",border:"0.5px solid "+T.border,textAlign:"center"}}>
                  <div style={{color:"#aebfe0",display:"flex",justifyContent:"center",marginBottom:5}}><UIcon name={row[0]} size={22}/></div>
                  <div style={{fontSize:10,color:T.text3,marginBottom:3}}>{row[1]}</div>
                  <div style={{fontSize:16,fontWeight:700,color:T.text}}>{row[2]}</div>
                </div>
              );})}
            </div>
          </div>}

          {/* 24-hour timeline */}
          {wx&&wx.hourly&&wx.hourly.length>0&&<div style={{padding:"18px 22px 20px",borderBottom:"0.5px solid "+T.border}}>
            <div style={{fontSize:11,fontWeight:700,color:T.text2,marginBottom:12,letterSpacing:0.3}}>24-hour forecast</div>
            <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4}}>
              {wx.hourly.map(function(h,i){const isNow=i===0;return(
                <div key={h.time} style={{flexShrink:0,textAlign:"center",padding:"12px 8px",borderRadius:12,background:isNow?"rgba(255,159,252,0.18)":"rgba(255,255,255,0.03)",border:"0.5px solid "+(isNow?T.accent+"":(T.border)),minWidth:64,position:"relative"}}>
                  {isNow&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:24,height:2,borderRadius:1,background:T.accent}}/>}
                  <div style={{fontSize:10,color:isNow?T.accent:T.text3,fontWeight:isNow?700:400,marginBottom:6}}>{isNow?"Now":fmtHour(h.time)}</div>
                  <div style={{color:"#aebfe0",display:"flex",justifyContent:"center",marginBottom:6}}>{wxGlyph(h.code,24)}</div>
                  <div style={{fontSize:14,fontWeight:700,color:T.text}}>{h.temp}°</div>
                  {h.rain>0&&<div style={{fontSize:10,color:T.warn,marginTop:4,fontWeight:600}}>{h.rain}%</div>}
                </div>
              );})}
            </div>
          </div>}

          {/* 7-day forecast */}
          {wx&&wx.daily&&wx.daily.length>0&&<div style={{padding:"18px 22px 24px"}}>
            <div style={{fontSize:11,fontWeight:700,color:T.text2,marginBottom:12,letterSpacing:0.3}}>7-day forecast</div>
            {wx.daily.slice(0,7).map(function(d,i){const dDesc=WX_MAP[d.code]||"Unknown";const isSel=selDay===i;return(
              <React.Fragment key={d.date}>
                <div onClick={function(){setSelDay(isSel?null:i);}} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",borderRadius:12,background:isSel?"rgba(255,159,252,0.1)":"rgba(255,255,255,0.02)",border:"0.5px solid "+(isSel?T.accent:T.border),cursor:"pointer",marginBottom:6,transition:"background 0.12s,border 0.12s"}}>
                  <div style={{width:80,fontSize:13,fontWeight:i===0?700:400,color:i===0?T.accent:T.text}}>{fmtDayLabel(d.date,i)}</div>
                  <div style={{color:"#aebfe0",display:"flex",flexShrink:0}}>{wxGlyph(d.code,24)}</div>
                  <div style={{flex:1,fontSize:12,color:T.text2}}>{dDesc}</div>
                  {d.rain>0&&<div style={{fontSize:11,color:T.warn,fontWeight:600,minWidth:34,textAlign:"right"}}>{d.rain}%</div>}
                  <div style={{display:"flex",gap:8,alignItems:"center",minWidth:70,justifyContent:"flex-end"}}>
                    <span style={{fontSize:13,fontWeight:700,color:T.text}}>{d.high}°</span>
                    <span style={{fontSize:11,color:T.text3}}>{d.low}°</span>
                  </div>
                  <div style={{fontSize:12,color:T.text3,marginLeft:2}}>{isSel?"▴":"▾"}</div>
                </div>
                {isSel&&<div style={{padding:"14px 16px",marginBottom:6,borderRadius:10,background:"rgba(255,159,252,0.06)",border:"0.5px solid rgba(255,159,252,0.2)"}}>
                  <div style={{fontSize:13,fontWeight:600,color:T.text,marginBottom:10}}>{fmtFullDate(d.date)}</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                    {[["thermometer","High",d.high+"°C"],["thermometer","Low",d.low+"°C"],["cloudrain","Rain",d.rain+"%"]].map(function(row){return(
                      <div key={row[1]} style={{background:"rgba(255,255,255,0.04)",borderRadius:8,padding:"10px 12px",border:"0.5px solid "+T.border,textAlign:"center"}}>
                        <div style={{color:"#aebfe0",display:"flex",justifyContent:"center",marginBottom:4}}><UIcon name={row[0]} size={18}/></div>
                        <div style={{fontSize:9,color:T.text3,marginBottom:2}}>{row[1]}</div>
                        <div style={{fontSize:14,fontWeight:700,color:T.text}}>{row[2]}</div>
                      </div>
                    );})}
                  </div>
                </div>}
              </React.Fragment>
            );})}
          </div>}

        </div>
      </div>}
    </>
  );
}

function FinanceSection({data,onUpdate,mob}){
  mob=mob||false;
  const [month,setMonth]=useState(todayStr().slice(0,7));
  const [editExpId,setEditExpId]=useState(null);
  const [editExpForm,setEditExpForm]=useState({name:"",amount:"",cat:"Other"});
  const [editSrc,setEditSrc]=useState(false);
  const [editRecId,setEditRecId]=useState(null);
  const [editRecForm,setEditRecForm]=useState({name:"",amount:"",cat:"Bills",dueDay:""});
  const [showAddForm,setShowAddForm]=useState(false);
  const [addForm,setAddForm]=useState({name:"",amount:"",cat:"Other",repeats:false,dueDay:""});
  const [showDetails,setShowDetails]=useState(false);
  const fBtnP={...btnGlassP};
  const fInp={width:"100%",padding:"7px 10px",borderRadius:8,border:"0.5px solid rgba(255,255,255,0.14)",background:"rgba(255,255,255,0.05)",color:T.text,fontSize:12,boxSizing:"border-box"};
  function fCard(ex){return{position:"relative",background:cardBg,backdropFilter:"blur(24px) saturate(1.4)",WebkitBackdropFilter:"blur(24px) saturate(1.4)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:20,padding:"18px 20px",marginBottom:12,boxShadow:cardShadow,...(ex||{})};}
  const fGlassMini={background:cardBg,backdropFilter:"blur(24px) saturate(1.4)",WebkitBackdropFilter:"blur(24px) saturate(1.4)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:14,boxShadow:cardShadowSoft};
  const fStatLabel={fontSize:10,fontWeight:600,color:"#8f97a6",textTransform:"uppercase",letterSpacing:"0.05em"};
  const fST={fontSize:13,fontWeight:600,marginBottom:0,color:"#cdd5e2",letterSpacing:"-0.01em"};
  function fmtNum(n){return n.toLocaleString("en-AU",{minimumFractionDigits:2,maximumFractionDigits:2});}
  function fmtRound(n){return Math.round(n).toLocaleString("en-AU");}
  const CATS=["Bills","Food","Fun","Other"];
  const CAT_COL={Bills:T.accent,Food:T.success,Fun:"#b3acff",Other:T.warn};
  const sources=(Array.isArray(data.sources)&&data.sources.length)?data.sources:[{id:1,name:"Casual role",amount:0}];
  // One source is "main" — its rate drives the savings-goal shifts maths.
  const mainSourceId=(data.mainSourceId!==undefined&&sources.some(function(s){return s.id===data.mainSourceId;}))?data.mainSourceId:(sources[0]&&sources[0].id);
  // Falls back to the legacy single finance.hourlyRate for data saved before per-source rates.
  function srcRate(s){return Number(s.rate!==undefined?s.rate:(s.id===mainSourceId?(data.hourlyRate||0):0))||0;}
  const monthlyIncome=data.monthlyIncome||{};
  const allExpenses=data.expenses||[];
  const recurringTemplates=data.recurringTemplates||[];
  const monthlyRecurringOverrides=data.monthlyRecurringOverrides||{};
  const monthOverrides=monthlyRecurringOverrides[month]||{};
  const recurringThisMonth=recurringTemplates.filter(function(t){return !(monthOverrides[t.id]&&monthOverrides[t.id].excluded);}).map(function(t){const ov=monthOverrides[t.id];return{...t,amount:ov&&ov.amount!==undefined?ov.amount:t.amount,isRecurring:true};});
  const skippedThisMonth=recurringTemplates.filter(function(t){return monthOverrides[t.id]&&monthOverrides[t.id].excluded;});
  const oneOffThisMonth=allExpenses.filter(function(e){return e.month===month;});
  const allThisMonth=recurringThisMonth.concat(oneOffThisMonth);
  const srcAmounts=monthlyIncome[month]||{};
  const mainSource=sources.filter(function(s){return s.id===mainSourceId;})[0];
  const hourlyRate=mainSource?srcRate(mainSource):0;
  const totalIncome=sources.reduce(function(a,s){var amt=srcAmounts[s.id]!==undefined?Number(srcAmounts[s.id]):Number(s.amount)||0;return a+amt;},0);
  const totalExpenses=allThisMonth.reduce(function(a,e){return a+Number(e.amount);},0);
  const net=totalIncome-totalExpenses;
  function updateSourceRate(id,val){onUpdate({...data,sources:sources.map(function(s){return s.id===id?{...s,rate:Number(val)||0}:s;})});}
  function setMainSource(id){trk("finance.source_main");onUpdate({...data,mainSourceId:id});}
  function addSource(){trk("finance.source_add");const nid=Date.now();onUpdate({...data,sources:sources.concat([{id:nid,name:"",amount:0,rate:0}])});}
  function deleteSource(id){
    if(sources.length<=1)return;                       // always keep at least one
    trk("finance.source_delete");
    const next=sources.filter(function(s){return s.id!==id;});
    // Drop this source's per-month income entries so deleted roles stop counting.
    const mi={};Object.keys(monthlyIncome).forEach(function(m){const row={...monthlyIncome[m]};delete row[id];mi[m]=row;});
    const patch={...data,sources:next,monthlyIncome:mi};
    if(mainSourceId===id)patch.mainSourceId=next[0].id;
    onUpdate(patch);
  }
  const billsRecurring=recurringThisMonth.filter(function(e){return e.cat==="Bills";});
  const billsMonthlyTotal=billsRecurring.reduce(function(a,e){return a+Number(e.amount);},0);
  const weeklyBills=billsMonthlyTotal*12/52;
  const oneOffTotal=oneOffThisMonth.reduce(function(a,e){return a+Number(e.amount);},0);
  const disposableBudget=totalIncome-billsMonthlyTotal;
  const _sgCommit=(function(){var _sg=data.savingsGoal||{};var _t=Number(_sg.target)||0;var _c=Number(_sg.current)||0;var _r=Math.max(0,_t-_c);var _dl=_sg.deadline||"";if(!_dl||!_t)return 0;var fp=month.split("-").map(Number);var tp=_dl.split("-").map(Number);var ml=Math.max(0,(tp[0]-fp[0])*12+(tp[1]-fp[1]));return ml>0?_r/ml:0;})();
  const disposableLeft=disposableBudget-oneOffTotal-_sgCommit;
  const weeklyDisposable=disposableLeft/4.33;
  function shiftMonth(n){const d=new Date(month+"-15");d.setMonth(d.getMonth()+n);return d.toISOString().slice(0,7);}
  function fmtM(m){return new Date(m+"-15").toLocaleDateString("en-AU",{month:"long",year:"numeric"});}
  function totalForMonth(m){const mo=monthlyRecurringOverrides[m]||{};const rec=recurringTemplates.filter(function(t){return !(mo[t.id]&&mo[t.id].excluded);}).reduce(function(a,t){return a+Number(mo[t.id]&&mo[t.id].amount!==undefined?mo[t.id].amount:t.amount);},0);const oo=allExpenses.filter(function(e){return e.month===m;}).reduce(function(a,e){return a+Number(e.amount);},0);return rec+oo;}
  function avgExp(){const past=[-3,-2,-1].map(function(o){return totalForMonth(shiftMonth(o));});const nz=past.filter(function(v){return v>0;});return nz.length>0?nz.reduce(function(a,b){return a+b;},0)/nz.length:totalExpenses;}
  const avgE=avgExp();
  const forecast=[1,2,3,4,5,6].map(function(i){const m=shiftMonth(i);return{month:m,income:totalIncome,expenses:avgE,net:totalIncome-avgE};});
  const curDate=new Date(month+"-15");
  const futureMonthsInYear=11-curDate.getMonth();
  function removeOneOff(id){onUpdate({...data,expenses:allExpenses.filter(function(e){return e.id!==id;})});}
  function saveEditExp(){if(!editExpForm.name||!editExpForm.amount)return;trk("finance.expense_edit");onUpdate({...data,expenses:allExpenses.map(function(e){return e.id===editExpId?{...e,name:editExpForm.name,amount:Number(editExpForm.amount),cat:editExpForm.cat}:e;})});setEditExpId(null);}
  function skipRecurring(tId){const mo={...monthOverrides,[tId]:{...(monthOverrides[tId]||{}),excluded:true}};onUpdate({...data,monthlyRecurringOverrides:{...monthlyRecurringOverrides,[month]:mo}});}
  function restoreRecurring(tId){const mo={...monthOverrides};if(mo[tId]){const n={...mo[tId]};delete n.excluded;mo[tId]=n;}onUpdate({...data,monthlyRecurringOverrides:{...monthlyRecurringOverrides,[month]:mo}});}
  function deleteTemplate(tId){if(editRecId===tId)setEditRecId(null);onUpdate({...data,recurringTemplates:recurringTemplates.filter(function(t){return t.id!==tId;})});}
  function saveEditRec(){if(!editRecForm.name||!editRecForm.amount)return;trk("finance.recurring_edit");onUpdate({...data,recurringTemplates:recurringTemplates.map(function(t){return t.id===editRecId?{...t,name:editRecForm.name,amount:Number(editRecForm.amount),cat:editRecForm.cat,dueDay:Number(editRecForm.dueDay)||null}:t;})});setEditRecId(null);}
  // Unified add — one form for both one-off transactions and recurring bills,
  // toggled via addForm.repeats. Replaces the old separate addExpense/addRecurring
  // forms (one always-visible, one hidden behind a "Manage" toggle).
  function submitAdd(){
    if(addForm.repeats){
      if(window.DataValidator){
        const r=DataValidator.validate("financeEntry",{amount:Number(addForm.amount),category:addForm.cat||"Bills",date:month+"-01"});
        if(!r.valid){if(window.showToast)showToast(r.firstError);return;}
      }else if(!addForm.name||!addForm.amount)return;
      onUpdate({...data,recurringTemplates:recurringTemplates.concat([{id:"r"+Date.now(),name:addForm.name,amount:Number(addForm.amount),cat:addForm.cat,dueDay:Number(addForm.dueDay)||null}])});
      if(window.showToast)showToast("Recurring bill added!","success");
    }else{
      if(window.DataValidator){
        const r=DataValidator.validate("financeEntry",{amount:Number(addForm.amount),category:addForm.cat||"Other",date:month+"-01"});
        if(!r.valid){if(window.showToast)showToast(r.firstError);return;}
      }else if(!addForm.name||!addForm.amount)return;
      trk("finance.expense_add");
      onUpdate({...data,expenses:allExpenses.concat([{id:Date.now(),name:addForm.name,amount:Number(addForm.amount),cat:addForm.cat,month:month}])});
      if(window.showToast)showToast("Expense added!","success");
    }
    setAddForm({name:"",amount:"",cat:"Other",repeats:false,dueDay:""});
    setShowAddForm(false);
  }
  function updateSourceIncome(srcId,val){const mi={...monthlyIncome,[month]:{...(monthlyIncome[month]||{}),[srcId]:Number(val)}};onUpdate({...data,monthlyIncome:mi});}
  function updateSourceName(id,val){onUpdate({...data,sources:sources.map(function(s){return s.id===id?{...s,name:val}:s;})});}
  function updateBudget(val){onUpdate({...data,monthlyBudget:Number(val)});}
  function updateDueDay(tId,val){onUpdate({...data,recurringTemplates:recurringTemplates.map(function(t){return t.id===tId?{...t,dueDay:Number(val)||null}:t;})});}
  function daysUntilDue(dueDay,monthStr){if(!dueDay)return null;var td=new Date();var d=Number(dueDay);var pad=d<10?"0"+d:String(d);var due=new Date(monthStr+"-"+pad+"T12:00:00");return Math.round((due-td)/864e5);}
  function updateSavingsGoal(patch){onUpdate({...data,savingsGoal:{...(data.savingsGoal||{}),  ...patch}});}
  const todayStr_=todayStr();
  const isCurrentMonth=month===todayStr_.slice(0,7);
  const daysInMonth=new Date(Number(month.slice(0,4)),Number(month.slice(5,7)),0).getDate();
  const daysElapsed=Math.max(1,isCurrentMonth?Number(todayStr_.slice(8,10)):daysInMonth);
  const dailyRate=totalExpenses/daysElapsed;
  const projectedMonthly=dailyRate*daysInMonth;
  const burnDiff=projectedMonthly-totalIncome;
  const sg=data.savingsGoal||{};
  const sgTarget=Number(sg.target)||0;
  const sgCurrent=Number(sg.current)||0;
  const sgDeadline=sg.deadline||"";
  const sgRemaining=Math.max(0,sgTarget-sgCurrent);
  function monthsDiff(from,to){if(!to)return 0;var fp=from.split("-").map(Number);var tp=to.split("-").map(Number);return Math.max(0,(tp[0]-fp[0])*12+(tp[1]-fp[1]));}
  const sgMonthsLeft=monthsDiff(month,sgDeadline);
  const sgPerMonth=sgMonthsLeft>0?sgRemaining/sgMonthsLeft:null;
  const sgShiftsNeeded=sgPerMonth&&hourlyRate>0?Math.ceil(sgPerMonth/(hourlyRate*6)):null;
  const sgProgress=sgTarget>0?Math.min(100,Math.round(sgCurrent/sgTarget*100)):0;
  // One-time migration: legacy "Addiction" category (carried over from Jayden's own
  // setup) becomes "Other". Runs only when a stale entry is actually found.
  useEffect(function(){
    const hasStale=allExpenses.some(function(e){return e.cat==="Addiction";})||recurringTemplates.some(function(t){return t.cat==="Addiction";});
    if(hasStale){
      onUpdate({...data,
        expenses:allExpenses.map(function(e){return e.cat==="Addiction"?{...e,cat:"Other"}:e;}),
        recurringTemplates:recurringTemplates.map(function(t){return t.cat==="Addiction"?{...t,cat:"Other"}:t;})
      });
    }
  },[allExpenses,recurringTemplates]);
  // Merged Bills & Expenses list — recurring bills (soonest due first), then
  // one-off transactions (most recent first).
  const sortedRows=recurringThisMonth.slice().sort(function(a,b){return (a.dueDay||99)-(b.dueDay||99);}).concat(oneOffThisMonth.slice().sort(function(a,b){return b.id-a.id;}));
  function renderExpenseRow(item){
    const isRec=!!item.isRecurring;
    const editing=isRec?editRecId===item.id:editExpId===item.id;
    if(editing&&isRec){
      return(
        <div key={item.id} style={mob?{display:"flex",flexDirection:"column",gap:6,marginBottom:8,padding:"10px 12px",borderRadius:8,background:T.bg3,border:"0.5px solid "+T.border}:{display:"grid",gridTemplateColumns:"1fr 90px 100px 50px 36px 36px 50px",gap:5,marginBottom:6,alignItems:"center"}}>
          <input style={fInp} placeholder="Name" value={editRecForm.name} onChange={function(ev){setEditRecForm(function(f){return{...f,name:ev.target.value};});}}/>
          <input style={fInp} type="number" step="0.01" placeholder="$/mo" value={editRecForm.amount} onChange={function(ev){setEditRecForm(function(f){return{...f,amount:ev.target.value};});}}/>
          <select style={fInp} value={editRecForm.cat} onChange={function(ev){setEditRecForm(function(f){return{...f,cat:ev.target.value};});}}>{CATS.map(function(c){return<option key={c}>{c}</option>;})}</select>
          <input style={fInp} type="number" min={1} max={31} placeholder="due day" value={editRecForm.dueDay||""} onChange={function(ev){setEditRecForm(function(f){return{...f,dueDay:ev.target.value};});}}/>
          <div style={mob?{display:"flex",gap:6}:{display:"contents"}}>
            <button style={mob?{...fBtnP,flex:1}:fBtnP} onClick={saveEditRec}>{mob?"Save ✓":"✓"}</button>
            <button style={mob?{...editPill,flex:1,textAlign:"center"}:editPill} onClick={function(){setEditRecId(null);}}>{mob?"Cancel":"✕"}</button>
            <button style={mob?{...editPill,flex:1,textAlign:"center",color:T.danger}:{...editPill,color:T.danger}} onClick={function(){deleteTemplate(item.id);}}>Delete</button>
          </div>
        </div>
      );
    }
    if(editing){
      return(
        <div key={item.id} style={mob?{display:"flex",flexDirection:"column",gap:8,marginBottom:8,padding:"10px 12px",borderRadius:8,background:T.bg3,border:"0.5px solid "+T.border}:{display:"grid",gridTemplateColumns:"1fr 90px 105px 44px 36px",gap:5,marginBottom:6,alignItems:"center"}}>
          <input style={mob?{...fInp,padding:"10px 12px",fontSize:14}:fInp} value={editExpForm.name} onChange={function(ev){setEditExpForm(function(f){return{...f,name:ev.target.value};});}}/>
          <input style={mob?{...fInp,padding:"10px 12px",fontSize:14}:fInp} type="number" step="0.01" value={editExpForm.amount} onChange={function(ev){setEditExpForm(function(f){return{...f,amount:ev.target.value};});}}/>
          <select style={mob?{...fInp,padding:"10px 12px",fontSize:14}:fInp} value={editExpForm.cat} onChange={function(ev){setEditExpForm(function(f){return{...f,cat:ev.target.value};});}}>{CATS.map(function(c){return<option key={c}>{c}</option>;})}</select>
          <div style={mob?{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}:{display:"contents"}}>
            <button style={mob?{...fBtnP,padding:"10px",fontSize:14,borderRadius:10}:fBtnP} onClick={saveEditExp}>{mob?"Save ✓":"✓"}</button>
            <button style={mob?{...editPill,padding:"10px",fontSize:14,borderRadius:10,textAlign:"center"}:editPill} onClick={function(){setEditExpId(null);}}>{mob?"Cancel":"✕"}</button>
          </div>
        </div>
      );
    }
    const dd=isRec?daysUntilDue(item.dueDay,month):null;
    const dueLbl=dd===null?null:dd===0?"due today":dd<0?Math.abs(dd)+"d ago":"in "+dd+"d";
    const glow=isRec?(dd===null?"none":dd<0?"0 0 12px rgba(255,107,107,0.35)":dd<=5?"0 0 8px rgba(255,209,102,0.28)":"none"):"none";
    return(
      <div key={item.id||item.name} style={{position:"relative",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 12px",paddingLeft:14,borderRadius:8,background:T.bg3,border:"0.5px solid "+T.border,boxShadow:glow,marginBottom:6,overflow:"hidden"}}>
        <div style={{position:"absolute",left:0,top:6,bottom:6,width:2,borderRadius:1,background:isRec?(dd!==null&&dd<0?T.danger:T.accent):T.warn,opacity:isRec?(dd!==null&&dd<=5?1:0.6):0.6}}/>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:12,fontWeight:600,color:T.text}}>{item.name}</div>
          <div style={{fontSize:9,color:CAT_COL[item.cat]}}>{item.cat}{isRec&&dueLbl?" · "+dueLbl:isRec&&item.dueDay?" · due "+item.dueDay+"th":""}</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
          <span style={{fontSize:12,fontWeight:600,color:T.text}}>−${fmtNum(Number(item.amount))}</span>
          <button onClick={function(){if(isRec){const base=recurringTemplates.find(function(t){return t.id===item.id;})||item;setEditRecId(item.id);setEditRecForm({name:base.name,amount:base.amount,cat:base.cat,dueDay:base.dueDay||""});}else{setEditExpId(item.id);setEditExpForm({name:item.name,amount:item.amount,cat:item.cat});}}} style={{background:"none",border:"none",color:T.text3,cursor:"pointer",display:"flex",alignItems:"center",padding:2}}><UIcon name="pencil" size={13}/></button>
          {isRec?<button onClick={function(){skipRecurring(item.id);}} style={{background:"none",border:"none",color:T.text3,cursor:"pointer",fontSize:10}}>skip</button>:<button onClick={function(){removeOneOff(item.id);}} style={{background:"none",border:"none",color:T.text3,cursor:"pointer",fontSize:16,lineHeight:1}}>×</button>}
        </div>
      </div>
    );
  }
  return(
    <div style={{maxWidth:700}}>
      {/* Month nav */}
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
        <button style={editPill} onClick={function(){setEditRecId(null);setMonth(shiftMonth(-1));}}>← prev</button>
        <div style={{flex:1,textAlign:"center",fontSize:15,fontWeight:700,color:T.text}}>{fmtM(month)}</div>
        <button style={editPill} onClick={function(){setEditRecId(null);setMonth(shiftMonth(1));}}>next →</button>
      </div>
      {/* Hero card — the two numbers she needs daily: what she's paid, and what's
          left after bills + the random one-off transactions she logs in between. */}
      {(function(){
        const leftThisMonth=net;
        const overBudget=isCurrentMonth&&totalExpenses>0&&projectedMonthly>totalIncome;
        const pctSpent=totalIncome>0?Math.min(100,Math.round(totalExpenses/totalIncome*100)):0;
        const pctMonthElapsed=Math.round(daysElapsed/daysInMonth*100);
        const glowRgb=leftThisMonth<0?"255,107,107":overBudget?"255,209,102":"105,240,174";
        return(
          <div className="card-rim" ref={glassAttach} style={{...fCard(),borderBottom:"1.5px solid rgba("+glowRgb+",0.45)",boxShadow:"inset 0 -10px 26px rgba("+glowRgb+",0.14),"+cardShadow}}>
            <div style={{fontSize:10,fontWeight:600,color:T.text3,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:4}}>Paid this month</div>
            <div style={{fontSize:16,fontWeight:600,color:T.text2,marginBottom:14}}>${fmtNum(totalIncome)}</div>
            <div style={{fontSize:10,fontWeight:600,color:T.text3,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:4}}>Left to spend</div>
            <div style={{fontSize:mob?32:38,fontWeight:600,letterSpacing:"-0.02em",color:T.text,lineHeight:1.05,fontVariantNumeric:"tabular-nums",marginBottom:6}}>{leftThisMonth>=0?"$":"−$"}{fmtNum(Math.abs(leftThisMonth))}</div>
            <div style={{fontSize:11,color:T.text3,marginBottom:14}}>${fmtNum(totalExpenses)} spent across {allThisMonth.length} transaction{allThisMonth.length===1?"":"s"} this month</div>
            <div style={{height:6,borderRadius:99,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
              <div className="bar-reveal" style={{width:pctSpent+"%",height:"100%",borderRadius:99,background:"linear-gradient(90deg,"+T.accent+",#bf10fe)",transition:"width 0.4s cubic-bezier(0.23,1,0.32,1)"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
              <span style={{fontSize:9,color:T.text3}}>{pctSpent}% of pay spent</span>
              <span style={{fontSize:9,color:T.text3}}>{pctMonthElapsed}% of month elapsed</span>
            </div>
            {overBudget&&<div style={{marginTop:10,fontSize:10,color:T.warn,fontWeight:600}}>▲ On track to go ${fmtRound(burnDiff)} over by month end</div>}
          </div>
        );
      })()}
      {/* Bills & Expenses — merged list (was two separate cards: Upcoming Bills,
          and Expenses containing its own duplicate Recurring section), one Add flow
          for both one-off transactions and recurring bills. */}
      <div className="card-rim" ref={glassAttach} style={fCard()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div>
            <div style={fST}>Bills & Expenses</div>
            <div style={{fontSize:10,color:T.text3,marginTop:3}}>{fmtM(month)}</div>
          </div>
          <button style={editPill} onClick={function(){setShowAddForm(function(s){return !s;});}}>{showAddForm?"Cancel":"+ Add"}</button>
        </div>
        {showAddForm&&<div style={{padding:"10px 12px",borderRadius:8,background:T.bg3,border:"0.5px solid "+T.border,marginBottom:14}}>
          <div style={mob?{display:"flex",flexDirection:"column",gap:8}:{display:"grid",gridTemplateColumns:"1fr 90px 105px",gap:6,alignItems:"center"}}>
            <input style={mob?{...fInp,padding:"10px 12px",fontSize:14}:fInp} placeholder="e.g. KFC Brimbank" value={addForm.name} onChange={function(ev){setAddForm(function(f){return{...f,name:ev.target.value};});}}/>
            <input style={mob?{...fInp,padding:"10px 12px",fontSize:14}:fInp} type="number" step="0.01" placeholder="Amount $" value={addForm.amount} onChange={function(ev){setAddForm(function(f){return{...f,amount:ev.target.value};});}}/>
            <select style={mob?{...fInp,padding:"10px 12px",fontSize:14}:fInp} value={addForm.cat} onChange={function(ev){setAddForm(function(f){return{...f,cat:ev.target.value};});}}>{CATS.map(function(c){return<option key={c}>{c}</option>;})}</select>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:14,marginTop:10,flexWrap:"wrap"}}>
            <label style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:T.text2,cursor:"pointer"}}>
              <input type="radio" name="addRepeats" checked={!addForm.repeats} onChange={function(){setAddForm(function(f){return{...f,repeats:false};});}}/> One-off
            </label>
            <label style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:T.text2,cursor:"pointer"}}>
              <input type="radio" name="addRepeats" checked={addForm.repeats} onChange={function(){setAddForm(function(f){return{...f,repeats:true,cat:f.cat==="Other"?"Bills":f.cat};});}}/> Repeats monthly
            </label>
            {addForm.repeats&&<input type="number" min={1} max={31} placeholder="due day" style={{...fInp,width:90,padding:"6px 8px",fontSize:12}} value={addForm.dueDay} onChange={function(ev){setAddForm(function(f){return{...f,dueDay:ev.target.value};});}}/>}
          </div>
          <button style={{...fBtnP,marginTop:10,width:"100%",justifyContent:"center"}} onClick={submitAdd}>{addForm.repeats?"+ Add recurring bill":"+ Add expense"}</button>
        </div>}
        {skippedThisMonth.length>0&&<div style={{marginBottom:10,padding:"6px 10px",borderRadius:8,background:T.bg3,border:"0.5px solid "+T.border}}>
          <div style={{fontSize:9,color:T.text3,marginBottom:6}}>SKIPPED THIS MONTH — tap to restore</div>
          {skippedThisMonth.map(function(t){return(<button key={t.id} onClick={function(){restoreRecurring(t.id);}} style={{...editPill,marginRight:4,marginBottom:4,fontSize:10,textDecoration:"line-through",color:T.text3}}>{t.name}</button>);})}
        </div>}
        {allThisMonth.length===0&&<div style={{fontSize:12,color:T.text2}}>Nothing added yet — use + Add above</div>}
        {sortedRows.map(function(item){return renderExpenseRow(item);})}
        {allThisMonth.length>0&&<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",marginTop:8,borderTop:"0.5px solid "+T.border}}>
          <span style={{fontSize:11,fontWeight:700,color:T.text}}>Total this month</span>
          <span style={{fontSize:14,fontWeight:700,color:T.text}}>−${fmtNum(totalExpenses)}</span>
        </div>}
      </div>
      {/* Savings Goal */}
      <div className="card-rim" ref={glassAttach} style={fCard()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div>
            <div style={fST}>{sg.name||"Savings Goal"}</div>
            {sg.name&&<div style={{fontSize:10,color:T.text3,marginTop:2}}>savings goal</div>}
          </div>
          {sgTarget>0&&<button style={editPill} onClick={function(){updateSavingsGoal({target:0,deadline:"",current:0,target_draft:"",name:""});}}>Clear</button>}
        </div>
        {sgTarget===0
          ?<div>
            <div style={{fontSize:11,color:T.text3,marginBottom:12}}>Name your goal and set a target — we'll show how much to put away each month and how many shifts that takes.</div>
            <div style={{marginBottom:8}}><div style={{...fStatLabel,marginBottom:4}}>Goal name</div><input style={fInp} placeholder="e.g. Europe trip, Car, Emergency fund" value={sg.name||""} onChange={function(ev){updateSavingsGoal({name:ev.target.value});}}/></div>
            <div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr 1fr",gap:8}}>
              <div><div style={{...fStatLabel,marginBottom:4}}>Target $</div><input style={fInp} type="number" step="50" placeholder="e.g. 5000" value={sg.target_draft||""} onChange={function(ev){updateSavingsGoal({target_draft:ev.target.value});}}/></div>
              <div><div style={{...fStatLabel,marginBottom:4}}>By month</div><input style={{...fInp,colorScheme:"dark"}} type="month" value={sgDeadline} onChange={function(ev){updateSavingsGoal({deadline:ev.target.value});}}/></div>
              <div><div style={{...fStatLabel,marginBottom:4}}>Have now $</div><input style={fInp} type="number" step="50" placeholder="0" value={sg.current||""} onChange={function(ev){updateSavingsGoal({current:Number(ev.target.value)||0});}}/></div>
            </div>
            {sg.target_draft&&sgDeadline&&<button style={{...fBtnP,marginTop:10,width:"100%",justifyContent:"center"}} onClick={function(){updateSavingsGoal({target:Number(sg.target_draft)||0,target_draft:""});}}>Set goal →</button>}
          </div>
          :<div>
            <div style={{display:"grid",gridTemplateColumns:mob?"1fr 1fr":"repeat(3,1fr)",gap:10,marginBottom:14}}>
              <div style={{...fGlassMini,padding:"14px 16px",borderBottom:"1.5px solid rgba(255,159,252,0.45)",boxShadow:"inset 0 -10px 22px rgba(255,159,252,0.14),"+cardShadowSoft}}>
                <div style={{...fStatLabel,marginBottom:4}}>Remaining</div>
                <div style={{fontSize:mob?18:22,fontWeight:500,letterSpacing:"-0.02em",color:T.text,lineHeight:1.05,fontVariantNumeric:"tabular-nums"}}>${fmtRound(sgRemaining)}</div>
                <div style={{fontSize:10,color:T.text3,marginTop:4}}>${fmtRound(sgCurrent)} of ${fmtRound(sgTarget)} saved</div>
              </div>
              <div style={{...fGlassMini,padding:"14px 16px",borderBottom:"1.5px solid rgba(255,209,102,0.45)",boxShadow:"inset 0 -10px 22px rgba(255,209,102,0.14),"+cardShadowSoft}}>
                <div style={{...fStatLabel,marginBottom:4}}>Per month</div>
                <div style={{fontSize:mob?18:22,fontWeight:500,letterSpacing:"-0.02em",color:T.text,lineHeight:1.05,fontVariantNumeric:"tabular-nums"}}>{sgPerMonth!=null?"$"+fmtRound(sgPerMonth):"—"}</div>
                <div style={{fontSize:10,color:T.text3,marginTop:4}}>{sgMonthsLeft>0?sgMonthsLeft+" months left":"set a deadline"}</div>
              </div>
              <div style={{...fGlassMini,padding:"14px 16px"}}>
                <div style={{...fStatLabel,marginBottom:4}}>Shifts/mo</div>
                <div style={{fontSize:mob?18:22,fontWeight:500,letterSpacing:"-0.02em",color:sgShiftsNeeded!=null?T.text:T.text3,lineHeight:1.05,fontVariantNumeric:"tabular-nums"}}>{sgShiftsNeeded!=null?sgShiftsNeeded:"—"}</div>
                <div style={{fontSize:10,color:T.text3,marginTop:4}}>{hourlyRate>0?"@ $"+hourlyRate+"/hr · 6h avg"+(mainSource&&mainSource.name?" · "+mainSource.name:""):"set a rate on your main role ↑"}</div>
              </div>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:10,color:T.text3}}>Progress toward ${fmtRound(sgTarget)}</span><span style={{fontSize:10,fontWeight:700,color:T.accent}}>{sgProgress}%</span></div>
              <div style={{height:4,borderRadius:2,background:"rgba(255,255,255,0.06)"}}><div className="bar-reveal" style={{width:sgProgress+"%",height:"100%",borderRadius:2,background:T.accent,transition:"width 0.4s cubic-bezier(0.23,1,0.32,1)"}}/></div>
            </div>
            <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
              <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:11,color:T.text3}}>Have $</span><input style={{...fInp,width:90,padding:"3px 8px",fontSize:11}} type="number" step="50" placeholder="0" value={sgCurrent||""} onChange={function(ev){updateSavingsGoal({current:Number(ev.target.value)||0});}}/></div>
              <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:11,color:T.text3}}>By</span><input style={{...fInp,width:120,padding:"3px 8px",fontSize:11,colorScheme:"dark"}} type="month" value={sgDeadline} onChange={function(ev){updateSavingsGoal({deadline:ev.target.value});}}/></div>
            </div>
          </div>
        }
      </div>
      {/* Details — income sources, hourly rate, burn rate, full disposable-income
          breakdown. Collapsed by default; everything a power user wants without
          it being on-screen every day. */}
      <div className="card-rim" ref={glassAttach} style={fCard()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}} onClick={function(){setShowDetails(function(s){return !s;});}}>
          <div style={fST}>Details</div>
          <span style={{fontSize:11,color:T.text3}}>{showDetails?"Hide ▲":"Show ▼"}</span>
        </div>
        {showDetails&&<div style={{marginTop:14}}>
          <div style={{marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div style={fStatLabel}>Income sources</div>
              <button style={editSrc?{...editPill,color:T.accent,border:"1px solid rgba(255,159,252,0.5)",background:"rgba(255,159,252,0.14)"}:editPill} onClick={function(){setEditSrc(function(s){return !s;});}}><UIcon name="pencil" size={11}/>{editSrc?"Done":"Edit"}</button>
            </div>
            {sources.map(function(s){
              const val=srcAmounts[s.id]!==undefined?srcAmounts[s.id]:(s.amount||"");
              const isMain=s.id===mainSourceId;
              return(
              <div key={s.id} style={{position:"relative",padding:"9px 12px",paddingLeft:14,borderRadius:8,background:T.bg3,border:"0.5px solid "+(isMain?"rgba(105,240,174,0.28)":T.border),marginBottom:6,overflow:"hidden"}}>
                <div style={{position:"absolute",left:0,top:6,bottom:6,width:2,borderRadius:1,background:T.success,opacity:isMain?0.9:0.35}}/>
                {editSrc
                  ?<div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
                    <input style={{...fInp,fontSize:11}} placeholder="Role name" value={s.name} onChange={function(ev){updateSourceName(s.id,ev.target.value);}}/>
                    {sources.length>1&&<button title="Remove this source" style={{...editPill,padding:"3px 8px",flexShrink:0,color:T.danger,border:"1px solid rgba(255,107,107,0.35)"}} onClick={function(){deleteSource(s.id);}}>✕</button>}
                  </div>
                  :<div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                    <div style={{fontSize:11,color:T.text2}}>{s.name||"Untitled role"}</div>
                    {isMain&&<span style={{fontSize:8.5,fontWeight:700,letterSpacing:"0.06em",color:T.success,background:"rgba(105,240,174,0.12)",border:"0.5px solid rgba(105,240,174,0.3)",borderRadius:5,padding:"1px 5px"}}>MAIN</span>}
                  </div>}
                <div style={{display:"flex",gap:6,alignItems:"flex-end"}}>
                  <div style={{flex:1.4,minWidth:0}}>
                    <div style={{fontSize:9,color:T.text3,marginBottom:2}}>Paid this month</div>
                    <input style={{...fInp,padding:"4px 8px",fontSize:13,fontWeight:600}} type="number" step="0.01" placeholder="0.00" value={val} onBlur={function(){trk("finance.income_edit");}} onChange={function(ev){updateSourceIncome(s.id,ev.target.value);}}/>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:9,color:T.text3,marginBottom:2}}>Rate $/hr</div>
                    <input style={{...fInp,padding:"4px 8px",fontSize:12}} type="number" step="0.01" placeholder="0.00" value={s.rate!==undefined?(s.rate||""):(isMain?(data.hourlyRate||""):"")} onChange={function(ev){updateSourceRate(s.id,ev.target.value);}}/>
                  </div>
                  {!isMain&&<button title="Use this role's rate for the savings maths" style={{...editPill,padding:"4px 9px",flexShrink:0}} onClick={function(){setMainSource(s.id);}}>Set main</button>}
                </div>
              </div>
            );})}
            <button style={{...editPill,width:"100%",justifyContent:"center",padding:"7px 10px"}} onClick={addSource}>+ Add income source</button>
          </div>
          {isCurrentMonth&&totalExpenses>0&&(function(){
            var over=burnDiff>0;
            var edgeRgb=over?"255,107,107":"105,240,174";
            var edgeSt={borderBottom:"1.5px solid rgba("+edgeRgb+",0.45)",boxShadow:"inset 0 -10px 22px rgba("+edgeRgb+",0.13),"+cardShadowSoft};
            var divV={width:1,flexShrink:0,alignSelf:"stretch",background:"rgba(255,255,255,0.07)"};
            var seg={padding:mob?"10px 12px":"11px 18px"};
            var lbl={fontSize:9,fontWeight:600,color:T.text3,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:4};
            return(
              <div style={{display:"flex",...fGlassMini,overflow:"hidden",marginBottom:16,...edgeSt}}>
                <div style={{...seg,flex:1}}>
                  <div style={lbl}>Daily avg</div>
                  <div style={{fontSize:mob?13:15,fontWeight:500,color:T.text,letterSpacing:"-0.01em"}}>${fmtRound(dailyRate)}/day</div>
                </div>
                <div style={divV}/>
                <div style={{...seg,flex:2}}>
                  <div style={lbl}>Projected spend</div>
                  <div style={{fontSize:mob?13:15,fontWeight:500,color:T.text,letterSpacing:"-0.01em"}}>${fmtRound(projectedMonthly)} <span style={{fontSize:10,fontWeight:400,color:T.text3}}>of ${fmtRound(totalIncome)}</span></div>
                </div>
                <div style={divV}/>
                <div style={{...seg,flexShrink:0}}>
                  <div style={lbl}>Month end</div>
                  <div style={{fontSize:mob?13:15,fontWeight:500,color:over?T.danger:T.success,letterSpacing:"-0.01em"}}>{over?"▲ $"+fmtRound(burnDiff)+" over":"✓ $"+fmtRound(Math.abs(burnDiff))+" to spare"}</div>
                </div>
              </div>
            );
          })()}
          <div style={{paddingTop:12,borderTop:"0.5px solid "+T.border}}>
            <div style={{...fStatLabel,marginBottom:8}}>Breakdown</div>
            {[{label:"Income",val:totalIncome},{label:"Bills",val:-billsMonthlyTotal},{label:"One-off spending",val:-oneOffTotal}].concat(_sgCommit>0?[{label:"Savings commitment",val:-_sgCommit}]:[]).map(function(row){return(
              <div key={row.label} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",fontSize:12,color:T.text2}}>
                <span>{row.label}</span><span style={{fontWeight:600,color:row.val<0?T.text2:T.text}}>{row.val<0?"−":""}${fmtNum(Math.abs(row.val))}</span>
              </div>
            );})}
            <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0 0",marginTop:4,borderTop:"0.5px solid "+T.border,fontSize:12,fontWeight:700,color:T.text}}>
              <span>Disposable left</span><span>{disposableLeft>=0?"$":"−$"}{fmtNum(Math.abs(disposableLeft))}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0 0",fontSize:11,color:T.text3}}>
              <span>Weekly disposable</span><span>{weeklyDisposable>=0?"$":"−$"}{fmtNum(Math.abs(weeklyDisposable))}/wk</span>
            </div>
          </div>
        </div>}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// Invest tab — personal "mini-Bloomberg": watchlist, cost-basis lots, portfolio
// P&L in a base currency (AUD), allocation, valuation, analyst ratings,
// benchmark overlay, and AI portfolio review. Market data via

// ─────────────────────────────────────────────────────────────────────────────
// Projects (baby-steps goal breakdowns) + Shopping list
// ─────────────────────────────────────────────────────────────────────────────
function nid(pref){return (pref||"i")+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
const PCARD={position:"relative",background:cardBg,backdropFilter:"blur(24px) saturate(1.4)",WebkitBackdropFilter:"blur(24px) saturate(1.4)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:20,padding:"18px 20px",marginBottom:12,boxShadow:cardShadow};
const PINP={width:"100%",padding:"9px 12px",borderRadius:10,border:"0.5px solid rgba(255,255,255,0.14)",background:"rgba(255,255,255,0.05)",color:T.text,fontSize:13,boxSizing:"border-box",outline:"none"};
const MONO="ui-monospace,Menlo,Consolas,monospace";

// Pull a leading emoji off a title string ("🔑 Anime Keychain" -> {emoji,title}).
// Detect astral emoji (surrogate pairs) or common BMP symbol/dingbat ranges via \u escapes.
function TickCircle(props){
  var done=props.done;var size=props.size||26;
  return <button onClick={props.onClick} aria-label={done?"Mark not done":"Mark done"} style={{flexShrink:0,width:size,height:size,borderRadius:"50%",border:"2px solid "+(done?T.success:props.accent||"rgba(255,255,255,0.28)"),background:done?T.success:"transparent",cursor:"pointer",display:"grid",placeItems:"center",padding:0,transition:"all .18s"}}>
    {done&&<svg width={size*0.5} height={size*0.5} viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>}
  </button>;
}

function ShopRow(props){
  var x=props.item;
  return <div style={{display:"flex",gap:11,alignItems:"center",padding:"9px 2px"}}>
    <TickCircle done={x.done} size={22} onClick={props.onToggle}/>
    <div style={{flex:1,minWidth:0}}>
      <div style={{fontSize:13,fontWeight:500,color:x.done?T.text3:T.text,textDecoration:x.done?"line-through":"none"}}>{x.text}</div>
      {(x.detail||x.source)&&<div style={{fontSize:10.5,color:T.text3,marginTop:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.detail}{x.detail&&x.source?" · ":""}{x.source?"from "+x.source:""}</div>}
    </div>
    <button onClick={props.onRemove} aria-label="Remove" style={{background:"none",border:"none",color:T.text3,cursor:"pointer",fontSize:18,lineHeight:1,padding:"0 4px",flexShrink:0}}>×</button>
  </div>;
}

function ShoppingSection({data,onUpdate,mob}){
  var items=Array.isArray(data)?data:[];
  var [inp,setInp]=useState("");
  function toast(m,t){if(window.showToast)window.showToast(m,t);}
  function add(){var v=inp.trim();if(!v)return;onUpdate(items.concat([{id:nid("shp"),key:null,text:v,detail:"",source:"",done:false,addedAt:todayStr()}]));setInp("");}
  function toggle(id){onUpdate(items.map(function(x){return x.id!==id?x:{...x,done:!x.done};}));}
  function remove(id){onUpdate(items.filter(function(x){return x.id!==id;}));}
  function clearBought(){onUpdate(items.filter(function(x){return !x.done;}));toast("Cleared bought items","success");}
  var todo=items.filter(function(x){return !x.done;});
  var bought=items.filter(function(x){return x.done;});
  return <div>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16,gap:10}}>
      <div>
        <div style={{fontSize:mob?20:23,fontWeight:800,letterSpacing:"-0.02em",color:"#eef3fb"}}>Shopping</div>
        <div style={{fontSize:12,color:T.text3,marginTop:2}}>{todo.length} to buy{bought.length?" · "+bought.length+" in cart":""}</div>
      </div>
      {bought.length>0&&<button style={editPill} onClick={clearBought}>Clear bought</button>}
    </div>
    <div className="card-rim" ref={glassAttach} style={PCARD}>
      <div style={{display:"flex",gap:8,marginBottom:(todo.length||bought.length)?14:0}}>
        <input value={inp} onChange={function(e){setInp(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")add();}} placeholder="Add an item…" style={PINP}/>
        <button style={btnGlassP} onClick={add}>Add</button>
      </div>
      {todo.length===0&&bought.length===0&&<div style={{fontSize:12,color:T.text2,paddingTop:2}}>Nothing on the list yet.</div>}
      {todo.map(function(x){return <ShopRow key={x.id} item={x} onToggle={function(){toggle(x.id);}} onRemove={function(){remove(x.id);}}/>;})}
      {bought.length>0&&<div style={{marginTop:14,paddingTop:12,borderTop:"0.5px solid "+T.border}}>
        <div style={{fontSize:9,fontWeight:700,color:T.text3,textTransform:"uppercase",letterSpacing:0.6,marginBottom:8}}>In cart</div>
        {bought.map(function(x){return <ShopRow key={x.id} item={x} onToggle={function(){toggle(x.id);}} onRemove={function(){remove(x.id);}}/>;})}
      </div>}
    </div>
  </div>;
}

function ShoppingHomeCard({items,onUpdate,onOpen,cardStyle,mob}){
  var list=Array.isArray(items)?items:[];
  var [inp,setInp]=useState("");
  var todo=list.filter(function(x){return !x.done;});
  function add(){var v=inp.trim();if(!v)return;onUpdate(list.concat([{id:nid("shp"),key:null,text:v,detail:"",source:"",done:false,addedAt:todayStr()}]));setInp("");}
  function toggle(id){onUpdate(list.map(function(x){return x.id!==id?x:{...x,done:!x.done};}));}
  return <div className="card-rim" ref={glassAttach} style={{...(cardStyle||PCARD),breakInside:"avoid"}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
      <div style={{display:"flex",alignItems:"center",gap:7}}>
        <span style={{color:T.accent,display:"flex"}}><NavGlyph name="Shopping" size={15}/></span>
        <span style={{fontSize:12,fontWeight:700,color:"#eef3fb",letterSpacing:0.2}}>Shopping</span>
        {todo.length>0&&<span style={{fontSize:10,fontWeight:700,color:T.accent,background:T.accentBg,borderRadius:99,padding:"1px 8px"}}>{todo.length}</span>}
      </div>
      <button style={editPill} onClick={onOpen}>Open →</button>
    </div>
    {todo.length===0&&<div style={{fontSize:11.5,color:T.text2,marginBottom:10}}>Nothing to buy right now.</div>}
    {todo.slice(0,5).map(function(x){return <div key={x.id} style={{display:"flex",gap:9,alignItems:"center",padding:"6px 0"}}>
      <TickCircle done={false} size={20} onClick={function(){toggle(x.id);}}/>
      <div style={{flex:1,minWidth:0,fontSize:12.5,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.text}{x.detail?<span style={{color:T.text3,fontSize:10.5}}> · {x.detail}</span>:null}</div>
    </div>;})}
    {todo.length>5&&<div style={{fontSize:10.5,color:T.text3,margin:"4px 0 8px",paddingLeft:29}}>+{todo.length-5} more</div>}
    <div style={{display:"flex",gap:7,marginTop:10}}>
      <input value={inp} onChange={function(e){setInp(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")add();}} placeholder="Quick add…" style={{...PINP,padding:"7px 10px",fontSize:12}}/>
      <button style={{...btnGlassP,padding:"6px 12px"}} onClick={add}>Add</button>
    </div>
  </div>;
}

function App(){
  const [page,setPage]=useState("Dashboard");
  const [data,setData]=useState(function(){try{const s=localStorage.getItem("dash_v1");if(!s)return mergeWithDefaults({...INIT});const saved=JSON.parse(s);const fin=saved.finance||{};let out=saved;if(!fin.financeVersion||fin.financeVersion<2){out={...out,finance:INIT.finance};}return mergeWithDefaults(out);}catch(_){return mergeWithDefaults({...INIT});}});
  const [wkOff,setWkOff]=useState(0);
  const [activeDay,setActiveDay]=useState(todayStr());
  const [appVersion,setAppVersion]=useState(null);
  const [editTaskId,setEditTaskId]=useState(null);
  const [editTaskForm,setEditTaskForm]=useState({});
  const [scheduleTaskId,setScheduleTaskId]=useState(null);
  const [scheduleForDay,setScheduleForDay]=useState(null);
  const [scheduleTime,setScheduleTime]=useState("09:00");
  const [scheduleDuration,setScheduleDuration]=useState(60);
  const [showTimePicker,setShowTimePicker]=useState(false);
  const [showArch,setShowArch]=useState(false);
  const [modal,setModal]=useState(null);
  const [mForm,setMForm]=useState({});
  const [syncStatus,setSyncStatus]=useState("loading");
  const [authUser,setAuthUser]=useState(null);
  const [authLoading,setAuthLoading]=useState(true);
  const _fbReady=useRef(false);
  const _dataLoaded=useRef(false); // only true after we've confirmed Firebase state
  const _saveTimer=useRef(null);
  const _flushNow=useRef(false); // set to skip the 2s debounce for discrete saves (e.g. shift logs)
  const [forceMob,setForceMob]=useState(false);
  const [navCollapsed,setNavCollapsed]=useState(function(){try{return localStorage.getItem("nav_collapsed")==="1";}catch(_){return false;}});
  function toggleNav(){setNavCollapsed(function(c){const nv=!c;try{localStorage.setItem("nav_collapsed",nv?"1":"0");}catch(_){}return nv;});}
  const rawMob=useIsMob();
  const mob=forceMob||rawMob;

  const [toast,setToast]=useState(null); // {msg,type:'error'|'success'|'warn'}
  const [errLog,setErrLog]=useState([]);
  const [showErrPanel,setShowErrPanel]=useState(false);
  // Google Calendar sync state
  const [gcalEvents,setGcalEvents]=useState(function(){try{var c=localStorage.getItem('__gcal_events__');return c?JSON.parse(c):[];}catch(_){return [];}});
  const [gcalConnected,setGcalConnected]=useState(false);
  const [gcalCalendars,setGcalCalendars]=useState([]);
  const [gcalSelectedIds,setGcalSelectedIds]=useState(function(){try{var s=localStorage.getItem('__gcal_selected__');return s?JSON.parse(s):[];}catch(_){return [];}});
  const [gcalReady,setGcalReady]=useState(false);
  const [showCalPicker,setShowCalPicker]=useState(false);
  // Syllabus / assessment hub state
  const [showSyllabusImport,setShowSyllabusImport]=useState(false);
  const [syllabusText,setSyllabusText]=useState("");
  const [syllabusStart,setSyllabusStart]=useState("2026-04-20");
  const [geminiKey,setGeminiKey]=useState(function(){try{return localStorage.getItem('__gemini_key__')||"";}catch(_){return "";}});
  const [geminiLoading,setGeminiLoading]=useState(false);
  const [geminiPreview,setGeminiPreview]=useState(null);
  const [showAddAssess,setShowAddAssess]=useState(false);
  const [addAssessForm,setAddAssessForm]=useState({subject:"Other",name:"",type:"SUBMISSION",date:todayStr()});
  const [newTypeOpen,setNewTypeOpen]=useState(false);
  const [newTypeText,setNewTypeText]=useState("");
  // Subjects card (Uni tab)
  const [showSubjects,setShowSubjects]=useState(false);
  const [editSubjCode,setEditSubjCode]=useState(null);
  const [subjForm,setSubjForm]=useState({code:"",name:"",color:"#FF9FFC"});
  const [gcalExcludedIds,setGcalExcludedIds]=useState(function(){try{var x=localStorage.getItem('__gcal_excluded__');return x?JSON.parse(x):[];}catch(_){return [];}});

  // Call this anywhere in App to show a brief auto-dismissing notification.
  // Child components can call window.showToast() which is wired up below.
  function showToast(msg,type){
    setToast({msg:msg,type:type||"error"});
    clearTimeout(window._toastTimer);
    window._toastTimer=setTimeout(function(){setToast(null);},3500);
  }
  // Expose globally so FinanceSection can reach it without prop drilling
  useEffect(function(){window.showToast=showToast;return function(){window.showToast=null;};},[]);
  // ESC key cancels active task-scheduling mode
  useEffect(function(){
    function onKey(e){if(e.key==="Escape"&&scheduleTaskId){setScheduleTaskId(null);}}
    window.addEventListener("keydown",onKey);
    return function(){window.removeEventListener("keydown",onKey);};
  },[scheduleTaskId]);
  // Usage tracking — auto-instrument tab/sub-tab/modal switches (see monitoring-dashboard.js).
  useEffect(function(){trk("tab."+page);},[page]);
  useEffect(function(){if(modal)trk("modal."+modal);},[modal]);
  useEffect(function(){
    var targets=new Map();
    var currents=new Map();
    var raf=null;
    function lerp(a,b,t){return a+(b-a)*t;}
    function tick(){
      var anyActive=false;
      targets.forEach(function(t,el){
        if(!el.isConnected){targets.delete(el);currents.delete(el);return;}
        var c=currents.get(el)||{cx:t.tx,cy:t.ty};
        c.cx=lerp(c.cx,t.tx,0.10);
        c.cy=lerp(c.cy,t.ty,0.10);
        el.style.setProperty('--mouse-x',c.cx.toFixed(2)+'%');
        el.style.setProperty('--mouse-y',c.cy.toFixed(2)+'%');
        currents.set(el,c);
        if(Math.abs(c.cx-t.tx)>0.05||Math.abs(c.cy-t.ty)>0.05)anyActive=true;
      });
      raf=anyActive?requestAnimationFrame(tick):null;
    }
    // BorderGlow-style directional edge glow, layered onto .card-rim via injected spans
    // (see dashboard.css "BorderGlow interaction retrofit" — .card-rim's own ::before/::after
    // are already used by the spotlight/rim-light above, so this uses two real child spans instead).
    function ensureBorderGlowLayers(el){
      if(el.querySelector(':scope>.bg-ring'))return;
      var ring=document.createElement('span');ring.className='bg-ring';ring.setAttribute('aria-hidden','true');
      var bloom=document.createElement('span');bloom.className='bg-bloom';bloom.setAttribute('aria-hidden','true');
      el.appendChild(ring);el.appendChild(bloom);
    }
    function onMove(e){
      var el=e.target.closest('.card-rim,.glow-item');
      if(!el)return;
      var r=el.getBoundingClientRect();
      targets.set(el,{tx:(e.clientX-r.left)/r.width*100,ty:(e.clientY-r.top)/r.height*100});
      if(!raf)raf=requestAnimationFrame(tick);

      if(el.classList.contains('card-rim')){
        ensureBorderGlowLayers(el);
        var cx=r.width/2,cy=r.height/2;
        var px=e.clientX-r.left,py=e.clientY-r.top;
        var dx=px-cx,dy=py-cy;
        var kx=dx!==0?cx/Math.abs(dx):Infinity;
        var ky=dy!==0?cy/Math.abs(dy):Infinity;
        var edge=Math.min(Math.max(1/Math.min(kx,ky),0),1);
        var angle=0;
        if(dx!==0||dy!==0){
          var deg=Math.atan2(dy,dx)*(180/Math.PI)+90;
          if(deg<0)deg+=360;
          angle=deg;
        }
        el.style.setProperty('--bg-edge',(edge*100).toFixed(2));
        el.style.setProperty('--bg-angle',angle.toFixed(2)+'deg');
      }
    }
    document.addEventListener('mousemove',onMove);
    return function(){document.removeEventListener('mousemove',onMove);if(raf)cancelAnimationFrame(raf);};
  },[]);

  // Wire GCalSync callbacks so gcal-sync.js can push into React state
  useEffect(function(){
    window.__dashSetGcalEvents=function(evs){setGcalEvents(evs||[]);};
    window.__dashSetGcalConnected=function(v){setGcalConnected(!!v);};
    window.__dashSetGcalCalendars=function(cs){setGcalCalendars(cs||[]);};
    window.__dashSetGcalSelectedIds=function(ids){setGcalSelectedIds(ids||[]);};
    window.__dashSetGcalReady=function(){setGcalReady(true);};
    return function(){
      window.__dashSetGcalEvents=null;
      window.__dashSetGcalConnected=null;
      window.__dashSetGcalCalendars=null;
      window.__dashSetGcalSelectedIds=null;
      window.__dashSetGcalReady=null;
    };
  },[]);

  // Capture an error: log to console, add to errLog, show toast
  function captureError(err,fnName){
    var entry={id:Date.now(),time:new Date().toLocaleTimeString(),fn:fnName||"unknown",
      msg:(err&&err.message)?err.message:String(err),
      stack:(err&&err.stack)?err.stack.split("\n").slice(0,6).join("\n"):""};
    console.error("[Dashboard] Error in "+entry.fn+": "+entry.msg);
    if(err&&err.stack)console.error(err.stack);
    setErrLog(function(prev){return[entry].concat(prev).slice(0,20);});
    setShowErrPanel(true);
    showToast("Error in "+entry.fn+": "+entry.msg.slice(0,80),"error");
  }
  // Wire the global pre-React onerror/unhandledrejection to our errLog state
  useEffect(function(){
    window.__dashAddError=function(entry){setErrLog(function(p){return[entry].concat(p).slice(0,20);});setShowErrPanel(true);showToast("Error in "+entry.fn+": "+entry.msg.slice(0,80),"error");};
    // Flush any errors that fired before React mounted
    var q=window.__dashErrQueue||[];q.forEach(function(e){window.__dashAddError(e);});window.__dashErrQueue=[];
    return function(){window.__dashAddError=null;};
  },[]);

  // Listen for auth state — sets DASH_DOC to users/{uid} once signed in
  useEffect(function(){
    // LOCAL DEV ONLY — hostname-gated bypass so Jayden can preview without a Google account.
    // Skips sign-in on localhost/127.0.0.1, injects a fake "Maya" user, keeps DASH_DOC=null so
    // Firestore is never touched (data lives only in this browser's localStorage). Cannot activate
    // on the live GitHub Pages site (hostname check). Not committed — local working tree only.
    if(location.hostname==="localhost"||location.hostname==="127.0.0.1"){
      window.DASH_DOC=null;
      setAuthUser({uid:"local-dev",displayName:"Maya",photoURL:null});
      setAuthLoading(false);
      return;
    }
    // Persist the session locally (helps iOS Safari stay signed in) and complete any
    // redirect-based sign-in started on mobile (where popups are unreliable / blocked).
    // setPersistence returns a promise — chain (don't try/catch) so a rejected persistence write
    // (e.g. iOS Safari Private mode blocking storage) degrades gracefully instead of becoming an
    // unhandled rejection, then complete any redirect sign-in.
    _auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
      .catch(function(){return _auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);})
      .catch(function(){return _auth.setPersistence(firebase.auth.Auth.Persistence.NONE);})
      .catch(function(){})
      .then(function(){return _auth.getRedirectResult();})
      .catch(function(e){if(e&&e.code!=="auth/no-auth-event"&&window.ErrorHandler)ErrorHandler.warn("Sign-in failed: "+e.message,"auth");});
    var unsub=_auth.onAuthStateChanged(function(user){
      window._currentUser=user;
      if(user){
        window.DASH_DOC=_db.collection('users').doc(user.uid);
        setAuthUser(user);
      }else{
        window.DASH_DOC=null;
        setAuthUser(null);
      }
      setAuthLoading(false);
    });
    return unsub;
  },[]);
  // Load from Firestore once auth user is known — runs migration first if needed
  useEffect(function(){
    if(!authUser||!window.DASH_DOC){if(!authLoading)setSyncStatus("offline");return;}
    _fbReady.current=false;

    var MIGRATED_KEY='dash_migrated_'+authUser.uid;
    var alreadyMigrated=localStorage.getItem(MIGRATED_KEY)==='1';
    var rawLocal=localStorage.getItem('dash_v1');

    function loadFromFirestore(){
      window.DASH_DOC.get().then(function(doc){
        var safeToEnableSaves=true;
        if(doc.exists){
          var cloud=doc.data().dashData;
          if(cloud){
            var fin=cloud.finance||{};
            if(!fin.financeVersion||fin.financeVersion<2)cloud={...cloud,finance:INIT.finance};
            // Write a rolling daily backup to localStorage the moment we load from Firestore.
            // This ensures recovery is always possible even if a future session corrupts Firestore.
            try{
              var bk='dash_backup_'+new Date().toISOString().slice(0,10);
              localStorage.setItem(bk,JSON.stringify(cloud));
              var bks=Object.keys(localStorage).filter(function(k){return k.startsWith('dash_backup_');}).sort();
              while(bks.length>3){try{localStorage.removeItem(bks.shift());}catch(_){}}
            }catch(_){}
            setData(mergeWithDefaults(cloud));
          }else{
            // Doc exists but dashData field is missing/falsy. This is the wipe edge case:
            // enabling saves here would let the next state change overwrite Firestore with
            // React seed defaults. Refuse to enable saves and surface the failure mode loudly.
            console.error("[Firestore] Doc exists but dashData is missing — refusing to enable saves to prevent overwrite. Investigate the doc manually.");
            safeToEnableSaves=false;
          }
          // Restore cross-device settings if not already set locally
          var settings=doc.data().settings||{};
          if(settings.geminiKey&&!localStorage.getItem('__gemini_key__')){
            var restoredKey=settings.geminiKey.trim();
            setGeminiKey(restoredKey);
            try{localStorage.setItem('__gemini_key__',restoredKey);}catch(_){}
          }
          if(settings.gcalSelected&&!localStorage.getItem('__gcal_selected__')){
            setGcalSelectedIds(settings.gcalSelected);
            try{localStorage.setItem('__gcal_selected__',JSON.stringify(settings.gcalSelected));}catch(_){}
            if(window.GCalSync)window.GCalSync.setSelectedIds(settings.gcalSelected);
          }
          if(settings.gcalExcluded&&!localStorage.getItem('__gcal_excluded__')){
            setGcalExcludedIds(settings.gcalExcluded);
            try{localStorage.setItem('__gcal_excluded__',JSON.stringify(settings.gcalExcluded));}catch(_){}
          }
        }
        if(safeToEnableSaves){
          _dataLoaded.current=true;
          _fbReady.current=true;
          setSyncStatus("synced");
        }else{
          setSyncStatus("offline");
          try{showToast("Cloud data field missing — saves disabled. Contact dev to investigate.","error");}catch(_){}
        }
      }).catch(function(err){
        console.error("[Firestore] Load failed:",err);
        // IMPORTANT: do NOT set _fbReady or _dataLoaded on error.
        // If we did, the empty initial state would get saved over real Firestore data
        // on the next user interaction. Stay in offline mode instead.
        setSyncStatus("offline");
      });
    }

    // Run migration only if: not already migrated AND local data exists
    if(!alreadyMigrated&&rawLocal){
      var parsed;
      try{ parsed=JSON.parse(rawLocal); }catch(e){
        console.warn("[Migration] Failed to parse localStorage data:",e);
        localStorage.setItem(MIGRATED_KEY,'1');
        loadFromFirestore();
        return;
      }

      // SAFETY: refuse to migrate seed-shaped local data. dash_v1 is written from React
      // state by the save effect — including the initial seed state — so on a fresh browser
      // it contains defaults, not real user data. Uploading that to Firestore would wipe
      // whatever the user actually has in the cloud.
      if(isLikelySeedState(mergeWithDefaults(parsed))){
        console.warn("[Migration] localStorage data looks seed-shaped — skipping upload to prevent Firestore overwrite. Loading from Firestore instead.");
        localStorage.setItem(MIGRATED_KEY,'1');
        loadFromFirestore();
        return;
      }

      showToast("Migrating your saved data to the cloud…","warn");

      window.DASH_DOC.set({dashData:stripUndefined(mergeWithDefaults(parsed))}).then(function(){
        localStorage.setItem(MIGRATED_KEY,'1');
        localStorage.removeItem('dash_v1');
        showToast("Migration complete! Your data is now synced.","success");
        _dataLoaded.current=true;
        _fbReady.current=true;
        setSyncStatus("synced");
        setData(mergeWithDefaults(parsed));
      }).catch(function(err){
        console.error("[Migration] Upload failed:",err);
        showToast("Migration failed — your data is still saved locally.","error");
        // Do NOT set _fbReady on migration failure — local data is still in dash_v1
        // and we don't want to risk overwriting Firestore with anything
        setSyncStatus("offline");
      });
    }else{
      loadFromFirestore();
    }
  },[authUser]);
  // Save to localStorage immediately + Firestore (debounced 2s)
  useEffect(function(){
    try{localStorage.setItem("dash_v1",JSON.stringify(data));}catch(_){}
    // Require BOTH flags: _fbReady (connected) AND _dataLoaded (confirmed Firebase state).
    // This prevents the race condition where empty initial state saves over real Firestore data
    // when opening the dashboard on a new device before Firebase finishes loading.
    if(!_fbReady.current||!_dataLoaded.current||!window.DASH_DOC)return;
    // SAFETY: never save seed-shaped state. If ALL user-generated arrays are empty, this is
    // almost certainly React initial state and saving would wipe real cloud data. The 2026-05-29
    // wipe happened here. Refuse the write and surface it loudly.
    if(isLikelySeedState(data)){
      console.error("[SAFETY] Refused to save seed-shaped state to Firestore — would have wiped real data. State:",data);
      try{showToast("Refused to save empty state — possible bug, data not synced.","error");}catch(_){}
      setSyncStatus("offline");
      return;
    }
    setSyncStatus("syncing");
    if(_saveTimer.current)clearTimeout(_saveTimer.current);
    // Discrete actions (saving a shift diary, marking attended) request an immediate flush so a
    // quick refresh can't lose them; ordinary typing keeps the 2s debounce.
    const delay=_flushNow.current?0:2000;_flushNow.current=false;
    _saveTimer.current=setTimeout(function(){
      window.DASH_DOC.set({dashData:stripUndefined(data)}).then(function(){setSyncStatus("synced");}).catch(function(e){console.error("[Firestore] Write failed:",e.message);setSyncStatus("offline");});
    },delay);
  },[data]);
  useEffect(function(){
    if(!_fbReady.current||!_dataLoaded.current||!window.DASH_DOC)return;
    window.DASH_DOC.set({settings:{geminiKey:geminiKey,gcalSelected:gcalSelectedIds,gcalExcluded:gcalExcludedIds}},{merge:true}).catch(function(){});
  },[geminiKey,gcalSelectedIds,gcalExcludedIds]);
  // Start health monitor (runs checks every 30s)
  useEffect(function(){if(window.HealthMonitor){HealthMonitor.start();}return function(){if(window.HealthMonitor)HealthMonitor.stop();};},[]);
  // Fetch version badge from version.json written by release workflow
  useEffect(function(){
    fetch("version.json?_="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(d){
      if(d&&d.version)setAppVersion(d);
    }).catch(function(){});
  },[]);

  const baseDate=new Date();baseDate.setDate(baseDate.getDate()+wkOff*7);
  const weekDates=getWeekDates(baseDate);
  const dedupedEvents=dedupeEvents(gcalEvents);
  const visibleGcalEvents=dedupedEvents.filter(function(ev){
    if(gcalExcludedIds.indexOf(ev.calId)!==-1)return false;
    if(gcalSelectedIds.length===0)return true;
    return gcalSelectedIds.indexOf(ev.calId)!==-1;
  });
  function toggleExclude(calId){
    setGcalExcludedIds(function(prev){
      var next=prev.indexOf(calId)!==-1?prev.filter(function(x){return x!==calId;}):prev.concat([calId]);
      try{localStorage.setItem('__gcal_excluded__',JSON.stringify(next));}catch(_){}
      return next;
    });
  }
  // Assessment helpers
  // ── User-defined subjects & assessment types (were static in data.js) ──────
  const subjectDefs=(data.uni&&data.uni.subjectDefs)||[];
  const SUBJ=(function(){const o={};subjectDefs.forEach(function(s){if(s.code)o[s.code]=s.name||s.code;});return o;})();
  const SCOL=(function(){const o={};subjectDefs.forEach(function(s){if(s.code)o[s.code]=s.color||T.accent;});return o;})();
  const BUILTIN_TYPES=["SUBMISSION","IN-CLASS","EXAM"];
  const typeDefs=(data.uni&&data.uni.typeDefs)||[];
  const ALL_TYPES=BUILTIN_TYPES.concat(typeDefs.filter(function(t){return BUILTIN_TYPES.indexOf(t)===-1;}));
  function typeBadge(type){
    if(type==="IN-CLASS")return{label:"IN-CLASS",bg:"rgba(255,154,60,0.12)",color:"#ffb06a",border:"rgba(255,154,60,0.28)"};
    if(type==="EXAM")return{label:"EXAM",bg:"rgba(255,107,107,0.12)",color:"#ff9090",border:"rgba(255,107,107,0.28)"};
    if(type==="SUBMISSION")return{label:"SUBMISSION",bg:"rgba(255,159,252,0.12)",color:"#ffb0f5",border:"rgba(255,159,252,0.28)"};
    // Custom types keep their own label rather than collapsing to "ASSESSMENT"
    if(type)return{label:String(type).toUpperCase(),bg:"rgba(179,172,255,0.12)",color:"#c9c3ff",border:"rgba(179,172,255,0.30)"};
    return{label:"ASSESSMENT",bg:"rgba(255,209,102,0.12)",color:"#ffd166",border:"rgba(255,209,102,0.28)"};
  }
  // Upcoming pulls from structured assessments — no GCal keyword matching needed
  const allAssessments=data.uni.assessments||SYLLABUS_ASSESSMENTS;
  const upcoming=allAssessments.filter(function(a){return !a.done&&a.date>=todayStr();}).sort(function(a,b){return a.date.localeCompare(b.date);}).slice(0,8).map(function(a){return{id:a.id,title:a.name,date:a.date,subject:a.subject,badge:typeBadge(a.type)};});
  const activeTasks=data.personal.tasks.filter(function(t){return !t.done;});
  const doneTasks=data.personal.tasks.filter(function(t){return t.done;});
  const urgTasks=activeTasks.filter(function(t){return t.priority==="urgent";}).sort(function(a,b){return new Date(a.due||"9999")-new Date(b.due||"9999");});
  const normTasks=activeTasks.filter(function(t){return t.priority==="normal";}).sort(function(a,b){return new Date(a.due||"9999")-new Date(b.due||"9999");});

  function toggleCalEv(id){trk("uni.gcal_event_toggle");setData(function(p){const ce=p.uni.completedEvents||[];const next=ce.indexOf(id)!==-1?ce.filter(function(x){return x!==id;}):ce.concat([id]);return{...p,uni:{...p.uni,completedEvents:next}};});}
  // ── Backup & restore helpers ───────────────────────────────────────────────
  function getLatestBackup(){
    try{
      var bks=Object.keys(localStorage).filter(function(k){return k.startsWith('dash_backup_');}).sort();
      if(bks.length===0)return null;
      var raw=localStorage.getItem(bks[bks.length-1]);
      if(!raw)return null;
      return{key:bks[bks.length-1],data:JSON.parse(raw)};
    }catch(_){return null;}
  }
  function exportData(){
    try{
      var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
      var a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download="dashboard-backup-"+new Date().toISOString().slice(0,10)+".json";
      a.click();
    }catch(e){showToast("Export failed: "+e.message,"error");}
  }
  function restoreFromBackup(){
    var bk=getLatestBackup();
    if(!bk){showToast("No local backup found","error");return;}
    var merged=mergeWithDefaults(bk.data);
    setData(merged);
    // Also push to Firestore immediately if connected
    if(_fbReady.current&&_dataLoaded.current&&window.DASH_DOC){
      window.DASH_DOC.set({dashData:stripUndefined(merged)}).then(function(){
        showToast("Restored from backup ("+bk.key.replace("dash_backup_","")+") and saved to cloud","success");
        setSyncStatus("synced");
      }).catch(function(){showToast("Restored locally — cloud sync failed","warn");});
    }else{
      showToast("Restored from backup ("+bk.key.replace("dash_backup_","")+"). Reconnect to sync to cloud.","success");
    }
  }
  function toggleAssessmentDone(id){trk("uni.assessment_complete");setData(function(p){const as=p.uni.assessments||[];return{...p,uni:{...p.uni,assessments:as.map(function(a){return a.id===id?{...a,done:!a.done}:a;})}};}); }
  function removeAssessment(id){setData(function(p){return{...p,uni:{...p.uni,assessments:(p.uni.assessments||[]).filter(function(a){return a.id!==id;})}};}); }
  function addSubject(code,name,color){
    const c=String(code||"").trim();if(!c)return false;
    let dup=false;
    setData(function(p){
      const defs=p.uni.subjectDefs||[];
      if(defs.some(function(s){return s.code.toLowerCase()===c.toLowerCase();})){dup=true;return p;}
      trk("uni.subject_add");
      return{...p,uni:{...p.uni,subjectDefs:defs.concat([{code:c,name:(name||"").trim()||c,color:color||T.accent}])}};
    });
    return !dup;
  }
  function updateSubject(code,patch){setData(function(p){return{...p,uni:{...p.uni,subjectDefs:(p.uni.subjectDefs||[]).map(function(s){return s.code===code?{...s,...patch}:s;})}};});}
  // Assessments keep their subject string, so deleting a subject just drops its colour.
  function deleteSubject(code){trk("uni.subject_delete");setData(function(p){return{...p,uni:{...p.uni,subjectDefs:(p.uni.subjectDefs||[]).filter(function(s){return s.code!==code;})}};});}
  function addTypeDef(t){
    const v=String(t||"").trim().toUpperCase();if(!v)return "";
    setData(function(p){
      const td=p.uni.typeDefs||[];
      if(BUILTIN_TYPES.indexOf(v)!==-1||td.indexOf(v)!==-1)return p;
      trk("uni.type_add");
      return{...p,uni:{...p.uni,typeDefs:td.concat([v])}};
    });
    return v;
  }
  function deleteTypeDef(t){setData(function(p){return{...p,uni:{...p.uni,typeDefs:(p.uni.typeDefs||[]).filter(function(x){return x!==t;})}};});}
  function addAssessment(){
    if(!addAssessForm.name||!addAssessForm.date)return;
    const na={id:"custom-"+Date.now(),subject:addAssessForm.subject,name:addAssessForm.name,type:addAssessForm.type,date:addAssessForm.date,done:false};
    setData(function(p){return{...p,uni:{...p.uni,assessments:(p.uni.assessments||[]).concat([na])}};});
    setAddAssessForm({subject:"Other",name:"",type:"SUBMISSION",date:todayStr()});
    setShowAddAssess(false);
  }
  async function parseWithGemini(){
    if(!syllabusText.trim()){return;}
    var key=geminiKey.trim();
    if(!key){showToast("Paste your Gemini API key first","error");return;}
    try{localStorage.setItem('__gemini_key__',key);}catch(_){}
    setGeminiLoading(true);setGeminiPreview(null);
    try{
      const prompt="Parse this university syllabus. Extract ONLY formal graded assessments (NOT quizzes, NOT self-testing exercises, NOT review questions, NOT resubmissions).\n\nSemester starts: "+syllabusStart+"\nWeek 1 = week of "+syllabusStart+"\nToday: "+todayStr()+"\n\nSubjects (use exact keys): "+(Object.keys(SUBJ).join(", ")||"invent short subject codes (e.g. ACC1) and reuse them consistently")+"\n\nFor each assessment:\n- subject: one of the exact keys above\n- name: short descriptive name\n- type: IN-CLASS (supervised/in-class) | SUBMISSION (online submission/assignment) | EXAM\n- date: YYYY-MM-DD calculated from week number and semester start\n- done: false\n- id: short unique slug like 'wiab-at1'\n\nReturn ONLY a raw JSON array. No markdown, no explanation.\n\nSyllabus:\n"+syllabusText;
      const resp=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+key,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.1}})});
      if(!resp.ok)throw new Error("Gemini API error "+resp.status);
      const json=await resp.json();
      const text=json.candidates[0].content.parts[0].text;
      const match=text.match(/\[[\s\S]*\]/);
      if(!match)throw new Error("No JSON array in response");
      const parsed=JSON.parse(match[0]);
      setGeminiPreview(parsed);
    }catch(e){showToast("Gemini error: "+e.message,"error");}
    setGeminiLoading(false);
  }
  function saveGeminiPreview(){
    if(!geminiPreview||geminiPreview.length===0)return;
    setData(function(p){return{...p,uni:{...p.uni,assessments:geminiPreview.map(function(a){return{...a,done:a.done||false};})}}; });
    setGeminiPreview(null);setSyllabusText("");setShowSyllabusImport(false);
    showToast("Assessments saved!","success");
  }
  function updateProg(id,val){setData(function(p){return{...p,uni:{...p.uni,subjects:p.uni.subjects.map(function(s){return s.id===id?{...s,progress:Number(val)}:s;})}}; });}
  function toggleTask(id){setData(function(p){const ts=p.personal.tasks||[];const cur=ts.find(function(t){return t.id===id;});trk(cur&&cur.done?"task.uncomplete":"task.complete");return{...p,personal:{...p.personal,tasks:ts.map(function(t){return t.id===id?{...t,done:!t.done}:t;})}}; });}
  function archiveDone(){trk("task.archive");setData(function(p){const ts=p.personal.tasks||[];const done=ts.filter(function(t){return t.done;}).map(function(t){return{...t,archivedAt:todayStr()};});return{...p,personal:{...p.personal,tasks:ts.filter(function(t){return !t.done;}),archived:(p.personal.archived||[]).concat(done)}};});}
  function restoreTask(id){trk("task.restore");setData(function(p){const arch=p.personal.archived||[];const match=arch.filter(function(t){return t.id===id;});if(match.length===0)return p;const ts=p.personal.tasks||[];return{...p,personal:{...p.personal,tasks:ts.concat([{...match[0],done:false,archivedAt:undefined}]),archived:arch.filter(function(x){return x.id!==id;})}};});}
  function saveEditTask(){
    if(window.DataValidator){
      const r=DataValidator.validate("task",{name:editTaskForm.name,priority:editTaskForm.priority||"normal",due:editTaskForm.due||null,cat:editTaskForm.cat});
      if(!r.valid){showToast(r.firstError);return;}
    }
    setData(function(p){const ts=p.personal.tasks||[];return{...p,personal:{...p.personal,tasks:ts.map(function(t){return t.id===editTaskId?{...t,...editTaskForm,editedAt:todayStr()}:t;})}}; });
    trk("task.edit");setEditTaskId(null);setEditTaskForm({});
    showToast("Task updated!","success");
  }

  function nearestHalfHour(){
    var d=new Date();var m=d.getHours()*60+d.getMinutes();
    var rounded=Math.ceil(m/30)*30;var h=Math.floor(rounded/60)%24;var min=rounded%60;
    return String(h).padStart(2,"0")+":"+String(min).padStart(2,"0");
  }
  function openSchedulePicker(taskId,ds,existingTime,existingDuration){
    if(!taskId)return;
    setScheduleTaskId(taskId);setScheduleForDay(ds);
    setScheduleTime(existingTime||nearestHalfHour());setScheduleDuration(existingDuration||60);
    setShowTimePicker(true);
  }
  function confirmSchedule(justDate){
    if(!scheduleTaskId||!scheduleForDay)return;
    if(justDate){
      setData(function(p){return{...p,personal:{...p.personal,tasks:p.personal.tasks.map(function(t){return t.id===scheduleTaskId?{...t,due:scheduleForDay,editedAt:todayStr()}:t;})}}; });
      showToast("Due date set to "+fmtDate(scheduleForDay),"success");
    }else{
      setData(function(p){return{...p,personal:{...p.personal,tasks:p.personal.tasks.map(function(t){return t.id===scheduleTaskId?{...t,due:scheduleForDay,scheduledDate:scheduleForDay,scheduledTime:scheduleTime,scheduledDuration:scheduleDuration,editedAt:todayStr()}:t;})}}; });
      showToast("Scheduled for "+fmtDate(scheduleForDay)+" at "+scheduleTime,"success");
    }
    setShowTimePicker(false);setScheduleTaskId(null);setScheduleForDay(null);
  }
  function unscheduleTask(){
    if(!scheduleTaskId)return;
    setData(function(p){return{...p,personal:{...p.personal,tasks:p.personal.tasks.map(function(t){
      return t.id!==scheduleTaskId?t:{...t,scheduledDate:null,scheduledTime:null,scheduledDuration:null,editedAt:todayStr()};
    })}};});
    showToast("Removed from calendar","success");
    setShowTimePicker(false);setScheduleTaskId(null);
  }

  function saveModal(){
   try{
    // Validate before saving — validator returns user-friendly messages
    if(window.DataValidator){
      if(modal==="add_task"){
        const r=DataValidator.validate("task",{name:mForm.name,priority:mForm.priority||"normal",due:mForm.due||null,cat:mForm.cat||"Errands"});
        if(!r.valid){showToast(r.firstError);return;}
      }
      if(modal==="add_subject"){
        if(!mForm.name||!mForm.name.trim()){showToast("Subject name can't be empty.");return;}
      }
    }
    if(modal==="add_subject"){trk("uni.subject_add");setData(function(p){return{...p,uni:{...p.uni,subjects:p.uni.subjects.concat([{id:Date.now(),name:mForm.name,progress:0}])}};});}
    else if(modal==="add_task"){trk("task.add");setData(function(p){const ts=p.personal.tasks||[];return{...p,personal:{...p.personal,tasks:ts.concat([{id:Date.now(),name:mForm.name,cat:mForm.cat||"Errands",priority:mForm.priority||"normal",due:mForm.due||null,done:false,addedAt:todayStr(),editedAt:null}])}};});}
    setModal(null);setMForm({});
    showToast("Saved!","success");
   }catch(err){captureError(err,"saveModal");}
  }
  function updateFinance(fin){setData(function(p){return{...p,finance:fin};});}
  function updateShopping(sh){setData(function(p){return{...p,shopping:sh};});}

  function evColor(ev){return ev.calColor||"#4285F4";}
  function evLabel(ev){const keys=Object.keys(SUBJ);const match=keys.find(function(k){return ev.title&&ev.title.toUpperCase().includes(k.toUpperCase());});return match||ev.calName||"Google";}

  function renderWeek(){
    if(mob){
      const dayEvs=visibleGcalEvents.filter(function(ev){return ev.date===activeDay;}).sort(function(a,b){return(a.time||"").localeCompare(b.time||"");});
      return(
        <div>
          <div style={{display:"flex",gap:4,overflowX:"auto",paddingBottom:6,marginBottom:12}}>
            {weekDates.map(function(d,di){const ds=dStr(d);const isTdy=ds===todayStr();const isActive=ds===activeDay;const hasEv=visibleGcalEvents.some(function(ev){return ev.date===ds;});return(
              <button key={di} onClick={function(){setActiveDay(ds);}} style={{flex:"0 0 auto",minWidth:44,padding:"8px 6px",borderRadius:12,border:isActive?"1px solid "+T.accent:"0.5px solid rgba(255,255,255,0.08)",background:isActive?T.accentBg:isTdy?"rgba(255,159,252,0.06)":"rgba(255,255,255,0.02)",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,boxShadow:isActive?"0 0 12px rgba(255,159,252,0.2)":"none",transition:"background 0.12s,border 0.12s,box-shadow 0.12s"}}>
                <span style={{fontSize:9,color:isTdy?T.accent:T.text3,fontWeight:700,letterSpacing:"0.04em"}}>{DAYS[di]}</span>
                <span style={{fontSize:16,fontWeight:700,color:isTdy?T.accent:isActive?T.text:T.text2,width:26,height:26,borderRadius:"50%",background:isTdy&&!isActive?"rgba(255,159,252,0.15)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:isTdy?"0 0 8px rgba(255,159,252,0.25)":"none"}}>{d.getDate()}</span>
                {hasEv&&<div style={{width:4,height:4,borderRadius:"50%",background:isActive?T.accent:"rgba(255,159,252,0.45)"}}/>}
              </button>
            );})}
          </div>
          {dayEvs.length===0
            ?<div style={{fontSize:12,color:T.text3,padding:"16px 0",textAlign:"center"}}>{gcalConnected?"No events today":"Connect Google Calendar to see events"}</div>
            :dayEvs.map(function(ev){const col=evColor(ev);return(
              <div key={ev.id} style={{display:"flex",gap:10,padding:"10px 14px",borderRadius:12,background:"rgba(255,255,255,0.03)",border:"0.5px solid rgba(255,255,255,0.08)",marginBottom:8,alignItems:"flex-start"}}>
                <div style={{width:3,background:col,borderRadius:2,alignSelf:"stretch",minHeight:28,flexShrink:0,marginTop:2,boxShadow:"0 0 6px "+col+"80"}}/>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:2}}>
                    <div style={{fontSize:10,fontWeight:700,color:col,letterSpacing:"0.02em"}}>{evLabel(ev)}</div>
                    <div style={{fontSize:10,color:T.text3}}>{ev.time}</div>
                  </div>
                  <div style={{fontSize:13,color:T.text,lineHeight:1.4}}>{ev.title}</div>
                  {ev.location&&<div style={{fontSize:10,color:T.text3,marginTop:3,display:"flex",alignItems:"center",gap:3}}><UIcon name="pin" size={9}/>{ev.location}</div>}
                </div>
              </div>
            );})}
        </div>
      );
    }
    const PPM=0.26;
    const allEvs=[];weekDates.forEach(function(d){var ds=dStr(d);visibleGcalEvents.filter(function(ev){return ev.date===ds&&!ev.allDay;}).forEach(function(ev){allEvs.push(ev);});});
    const allT=allEvs.length>0?allEvs.map(function(ev){return parseTimes(ev.time);}):[];
    const minH=allT.length>0?Math.max(6,Math.floor(Math.min.apply(null,allT.map(function(t){return t.start;}))/60)):7;
    const maxH=allT.length>0?Math.min(24,Math.ceil(Math.max.apply(null,allT.map(function(t){return t.end;}))/60)+1):22;
    const hours=[];for(let h=minH;h<=maxH;h++)hours.push(h);
    const totalH=(maxH-minH)*60*PPM;
    const now=new Date();const nowMins=now.getHours()*60+now.getMinutes();
    return(
      <div style={{display:"flex"}}>
        <div style={{width:28,flexShrink:0,position:"relative",height:totalH,marginTop:26}}>{hours.map(function(h){return<div key={h} style={{position:"absolute",top:(h-minH)*60*PPM-6,fontSize:8,color:T.text3,textAlign:"right",width:24,opacity:0.6}}>{h===12?"12p":h<12?h+"a":(h-12)+"p"}</div>;})}</div>
        <div style={{flex:1,display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:1}}>
          {weekDates.map(function(d,di){
            const ds=dStr(d);const isTdy=ds===todayStr();const isPast=new Date(ds)<new Date(todayStr());
            const timedEvs=visibleGcalEvents.filter(function(ev){return ev.date===ds&&!ev.allDay;});
            const allDayEvs=visibleGcalEvents.filter(function(ev){return ev.date===ds&&ev.allDay;});
            const isSchedTarget=!!scheduleTaskId;
            return(<div key={di} style={{display:"flex",flexDirection:"column",cursor:isSchedTarget?"crosshair":"pointer",borderRadius:6,background:isTdy?"rgba(255,159,252,0.05)":isSchedTarget?"rgba(255,159,252,0.04)":"transparent",outline:isSchedTarget?"1.5px dashed "+T.accent:"none",transition:"background 0.1s"}} onClick={function(){if(isSchedTarget){openSchedulePicker(scheduleTaskId,ds);}else{setActiveDay(ds);}}}>
              <div style={{textAlign:"center",marginBottom:2,padding:"3px 0",borderRadius:6,background:activeDay===ds&&!isTdy?T.accentBg:"transparent"}}>
                <div style={{fontSize:8,color:isTdy?T.accent:T.text3,fontWeight:isTdy?700:400,letterSpacing:"0.04em"}}>{DAYS[di]}</div>
                <div style={{fontSize:10,fontWeight:700,color:isTdy?"#fff":isPast?T.text3:T.text,width:18,height:18,borderRadius:"50%",background:isTdy?"#FF9FFC":"transparent",display:"flex",alignItems:"center",justifyContent:"center",margin:"2px auto",boxShadow:isTdy?"0 0 8px rgba(255,159,252,0.55)":"none"}}>{d.getDate()}</div>
                {allDayEvs.map(function(ev){return<div key={ev.id} style={{fontSize:6,background:ev.calColor+"20",borderLeft:"2px solid "+ev.calColor,borderRadius:2,padding:"0 2px",color:ev.calColor,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",marginTop:1}}>{ev.title.slice(0,10)}</div>;})}
              </div>
              <div style={{position:"relative",height:totalH,borderLeft:"0.5px solid rgba(255,255,255,0.06)",opacity:isPast?0.45:1}}>
                {hours.map(function(h){return<div key={h} style={{position:"absolute",top:(h-minH)*60*PPM,left:0,right:0,borderTop:"0.5px solid rgba(255,255,255,0.05)"}}/>;} )}
                {isTdy&&nowMins>=minH*60&&nowMins<=maxH*60&&<div style={{position:"absolute",top:(nowMins-minH*60)*PPM,left:0,right:0,borderTop:"1.5px solid "+T.danger,zIndex:10,boxShadow:"0 0 4px rgba(255,107,107,0.5)"}}><div style={{position:"absolute",left:-3,top:-3,width:6,height:6,borderRadius:"50%",background:T.danger,boxShadow:"0 0 6px "+T.danger}}/></div>}
                {timedEvs.map(function(ev){const col=evColor(ev);const tp=parseTimes(ev.time);return(<div key={ev.id} style={{position:"absolute",top:(tp.start-minH*60)*PPM,left:1,right:1,height:Math.max((tp.end-tp.start)*PPM,10),borderRadius:3,background:col+"18",borderLeft:"2px solid "+col,padding:"1px 3px",overflow:"hidden",boxSizing:"border-box",zIndex:5}}><div style={{fontSize:6.5,fontWeight:700,color:col,whiteSpace:"nowrap",overflow:"hidden"}}>{evLabel(ev)}</div></div>);})}
                {data.personal.tasks.filter(function(t){return t.scheduledDate===ds&&t.scheduledTime;}).map(function(t){const sm=toMins(t.scheduledTime);const em=sm+(t.scheduledDuration||60);const isDone=!!t.done;return(<div key={"sched_"+t.id} title={(isDone?"✓ Done · ":"")+t.name+" · "+t.scheduledTime+" ("+(t.scheduledDuration||60)+"min)"} style={{position:"absolute",top:Math.max((sm-minH*60)*PPM,0),left:1,right:1,height:Math.max((em-sm)*PPM,10),borderRadius:3,background:isDone?"rgba(105,240,174,0.14)":"rgba(255,159,252,0.18)",border:isDone?"1px solid rgba(105,240,174,0.55)":"1px dashed rgba(255,159,252,0.65)",padding:"1px 3px",overflow:"hidden",boxSizing:"border-box",zIndex:6,cursor:"pointer",opacity:isDone?0.7:1}} onClick={function(e){e.stopPropagation();openSchedulePicker(t.id,t.scheduledDate,t.scheduledTime,t.scheduledDuration);}}><div style={{fontSize:6.5,fontWeight:700,color:isDone?T.success:T.accent,whiteSpace:"nowrap",overflow:"hidden",textDecoration:isDone?"line-through":"none"}}>{isDone?"✓ ":""}{t.name}</div></div>);})}
              </div>
            </div>);
          })}
        </div>
      </div>
    );
  }

  function card(ex){return{position:"relative",background:cardBg,backdropFilter:"blur(24px) saturate(1.4)",WebkitBackdropFilter:"blur(24px) saturate(1.4)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:20,padding:"18px 20px",marginBottom:12,boxShadow:cardShadow,...(ex||{})};}
  const sT={fontSize:13,fontWeight:600,marginBottom:12,color:"#cdd5e2",letterSpacing:"-0.01em"};
  const btn={...btnGlass,padding:"5px 12px"};
  const btnP={...btnGlassP};
  const inp={width:"100%",padding:"7px 10px",borderRadius:8,border:"0.5px solid rgba(255,255,255,0.14)",background:"rgba(255,255,255,0.05)",color:T.text,fontSize:12,boxSizing:"border-box"};
  // ── Mock design-language helpers (Sapphire glass) ──
  const eyebrow={fontSize:11,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:T.accent};
  const sectLabel={fontSize:11,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.42)",marginBottom:14};
  const pill={fontSize:10,fontWeight:700,padding:"2px 9px",borderRadius:999,background:"rgba(255,159,252,0.16)",color:T.accentSoft||"#ffb0f5",border:"1px solid rgba(255,150,245,0.4)"};
  const glassMini={background:cardBg,backdropFilter:"blur(24px) saturate(1.4)",WebkitBackdropFilter:"blur(24px) saturate(1.4)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:12,boxShadow:cardShadowSoft};
  const tagStyle={academic:{background:"rgba(55,138,221,0.18)",color:"#7eb3e8"},health:{background:"rgba(59,109,17,0.22)",color:"#8ac571"},finance:{background:"rgba(186,117,23,0.22)",color:"#e8b970"},career:{background:"rgba(127,119,221,0.22)",color:"#b3acff"},personal:{background:"rgba(136,135,128,0.22)",color:"#b4b3ac"}};
  function getTagStyle(area){return tagStyle[(area||"personal").toLowerCase()]||tagStyle.personal;}

  // Auth loading — minimal loading screen
  if(authLoading){return(
    <div className="startup-screen">
      <div className="startup-loader"/>
      <div className="startup-label">Loading</div>
    </div>
  );}

  // Login screen — shown until Google sign-in completes
  if(!authUser){return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"radial-gradient(ellipse 70% 55% at 82% 8%,rgba(210,40,190,0.30) 0%,transparent 60%),radial-gradient(ellipse 65% 60% at 12% 92%,rgba(110,15,120,0.34) 0%,transparent 62%),#0a0a0a",fontFamily:"'Geist',system-ui,sans-serif"}}>
      <div style={{background:"rgba(255,255,255,0.07)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",border:"0.5px solid rgba(255,255,255,0.16)",borderRadius:20,padding:"40px 36px",textAlign:"center",maxWidth:340,width:"90%",boxShadow:"0 8px 40px rgba(0,0,0,0.5)"}}>
        <div style={{display:"flex",justifyContent:"center",color:T.accent,marginBottom:8}}><UIcon name="sparkle" size={30}/></div>
        <div style={{fontSize:20,fontWeight:700,color:T.text,marginBottom:6}}>Maya's Dashboard</div>
        <div style={{fontSize:13,color:T.text2,marginBottom:28,lineHeight:1.6}}>Sign in with Google to access your dashboard and sync your data across devices.</div>
        <button onClick={function(){
          var isMobileUA=/iphone|ipad|ipod|android/i.test(navigator.userAgent||"")||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
          if(isMobileUA){_auth.signInWithRedirect(_googleProvider).catch(function(e){if(window.ErrorHandler)ErrorHandler.warn("Sign-in failed: "+e.message,"auth");});return;}
          _auth.signInWithPopup(_googleProvider).catch(function(e){
            if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/cancelled-popup-request"||e.code==="auth/operation-not-supported-in-this-environment")){_auth.signInWithRedirect(_googleProvider).catch(function(e2){if(window.ErrorHandler)ErrorHandler.warn("Sign-in failed: "+e2.message,"auth");});return;}
            if(window.ErrorHandler)ErrorHandler.warn("Sign-in failed: "+e.message,"auth");
          });
        }} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,width:"100%",padding:"13px 20px",borderRadius:12,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.1)",color:T.text,fontSize:14,fontWeight:600,cursor:"pointer",transition:"background 0.2s"}}
          onMouseOver={function(e){e.currentTarget.style.background="rgba(255,255,255,0.18)";}}
          onMouseOut={function(e){e.currentTarget.style.background="rgba(255,255,255,0.1)";}}
        >
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.7 2.5 30.2 0 24 0 14.8 0 6.9 5.4 3 13.3l7.8 6C12.7 13 18 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17z"/><path fill="#FBBC05" d="M10.8 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.8-6A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.5 10.8l8.3-6.1z"/><path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2 1.4-4.6 2.3-7.7 2.3-6 0-11.1-4-12.9-9.4l-8.3 6.1C6.9 42.6 14.8 48 24 48z"/></svg>
          Sign in with Google
        </button>
      </div>
    </div>
  );}

  return(
    <div className="dashboard-reveal" style={{fontFamily:"'Geist',system-ui,sans-serif",minHeight:"100vh",background:"transparent",color:T.text,position:"relative",boxSizing:"border-box",paddingLeft:mob?0:(navCollapsed?80:230),transition:"padding-left 0.22s cubic-bezier(0.23,1,0.32,1)"}}>
      {window.LightPillar&&<div className="light-pillar-bg"><LightPillar topColor="#5227FF" bottomColor="#FF9FFC" intensity={1.0} rotationSpeed={0.3} glowAmount={0.002} pillarWidth={3.7} pillarHeight={0.4} noiseIntensity={0.5} pillarRotation={25} interactive={false} mixBlendMode="screen" quality="high"/></div>}
      {/* Status info lives in the sidebar sync dot + Logs button */}
      {/* Full monitoring panel modal */}
      {/* Toast notification — auto-dismisses after 3.5s, never blocks interaction */}
      {toast&&<div className="toast-popup" style={{position:"fixed",bottom:mob?90:28,left:"50%",transform:"translateX(-50%)",
        background:toast.type==="success"?"rgba(105,240,174,0.97)":toast.type==="warn"?"rgba(255,209,102,0.97)":"rgba(255,107,107,0.97)",
        color:"#05071a",padding:"10px 20px",borderRadius:10,fontSize:13,fontWeight:600,
        zIndex:500,boxShadow:"0 4px 24px rgba(0,0,0,0.5)",maxWidth:320,textAlign:"center",
        pointerEvents:"none",whiteSpace:"pre-line"}}>{toast.msg}</div>}
      {/* Error log panel */}
      {errLog.length>0&&!showErrPanel&&<button onClick={function(){setShowErrPanel(true);}} style={{position:"fixed",bottom:mob?160:80,right:16,zIndex:498,background:"rgba(255,107,107,0.92)",border:"none",borderRadius:8,padding:"5px 10px",cursor:"pointer",fontSize:11,fontWeight:700,color:"#fff",boxShadow:"0 4px 16px rgba(255,107,107,0.5)",display:"flex",alignItems:"center",gap:5}}><UIcon name="warn" size={12}/>{errLog.length} error{errLog.length!==1?"s":""}</button>}
      {showErrPanel&&<div style={{position:"fixed",bottom:mob?170:80,right:16,zIndex:499,width:Math.min(400,window.innerWidth-32),maxHeight:"60vh",overflowY:"auto",background:"rgba(10,5,5,0.98)",border:"1px solid rgba(255,107,107,0.5)",borderRadius:12,padding:"12px 14px",boxShadow:"0 8px 32px rgba(0,0,0,0.7)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <span style={{fontSize:11,fontWeight:700,color:"#ff6b6b",display:"inline-flex",alignItems:"center",gap:5}}><UIcon name="warn" size={12}/>Error log ({errLog.length})</span>
          <div style={{display:"flex",gap:6}}>
            <button style={{padding:"1px 7px",borderRadius:5,border:"0.5px solid rgba(255,107,107,0.4)",background:"transparent",color:"#ff6b6b",cursor:"pointer",fontSize:10}} onClick={function(){setErrLog([]);setShowErrPanel(false);}}>Clear all</button>
            <button style={{padding:"1px 7px",borderRadius:5,border:"0.5px solid rgba(255,255,255,0.12)",background:"transparent",color:"#aaa",cursor:"pointer",fontSize:10}} onClick={function(){setShowErrPanel(false);}}>Hide</button>
          </div>
        </div>
        {errLog.map(function(e){return(<div key={e.id} style={{marginBottom:10,paddingBottom:10,borderBottom:"0.5px solid rgba(255,107,107,0.12)"}}>
          <div style={{fontSize:10,fontWeight:600,color:"#ff6b6b",marginBottom:2}}>{e.time} · in <code style={{background:"rgba(255,107,107,0.15)",padding:"0 4px",borderRadius:3}}>{e.fn}</code></div>
          <div style={{fontSize:11,color:"#ffcdd2",marginBottom:e.stack?4:0,wordBreak:"break-word"}}>{e.msg}</div>
          {e.stack&&<pre style={{fontSize:9,color:"rgba(255,255,255,0.3)",whiteSpace:"pre-wrap",wordBreak:"break-word",margin:0,lineHeight:1.4}}>{e.stack}</pre>}
        </div>);})}
      </div>}
      {!mob&&<nav style={{position:"fixed",left:0,top:0,bottom:0,width:navCollapsed?68:218,zIndex:50,display:"flex",flexDirection:"column",padding:navCollapsed?"18px 10px":"18px 14px",gap:3,background:cardBg,backdropFilter:"blur(24px) saturate(1.4)",WebkitBackdropFilter:"blur(24px) saturate(1.4)",borderRight:"1px solid rgba(255,255,255,0.10)",boxShadow:"8px 0 32px rgba(0,0,0,0.40),inset 0 1px 0 rgba(255,255,255,0.22)",transition:"width 0.22s cubic-bezier(0.23,1,0.32,1)",overflowY:"auto",overflowX:"hidden"}}>
        {/* Rail header — avatar, name, sync dot */}
        <div style={{display:"flex",alignItems:"center",gap:10,padding:navCollapsed?"0 0 16px":"2px 4px 16px",borderBottom:"0.5px solid rgba(255,255,255,0.08)",marginBottom:10,justifyContent:navCollapsed?"center":"flex-start"}}>
          <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,overflow:"hidden",background:"linear-gradient(135deg,#FF9FFC,#b23aa8)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:700,color:"#fff"}}>{authUser&&authUser.photoURL?<img src={authUser.photoURL} alt="" style={{width:34,height:34,borderRadius:"50%"}}/>:"M"}</div>
          {!navCollapsed&&<div style={{minWidth:0,flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <div style={{fontSize:14,fontWeight:600,color:T.text,letterSpacing:-0.2,whiteSpace:"nowrap"}}>Maya</div>
              <div title={syncStatus==="synced"?"Synced to cloud":syncStatus==="syncing"?"Saving...":syncStatus==="loading"?"Connecting...":"Offline — saved locally"} style={{width:7,height:7,borderRadius:"50%",flexShrink:0,background:syncStatus==="synced"?T.success:syncStatus==="syncing"?T.warn:syncStatus==="loading"?T.text3:T.danger,boxShadow:syncStatus==="synced"?"0 0 6px "+T.success:syncStatus==="syncing"?"0 0 6px "+T.warn:"none",transition:"background 0.4s"}}/>
            </div>
            <div style={{fontSize:11,color:T.text3,marginTop:1}}>Personal Dashboard</div>
          </div>}
        </div>
        {syncStatus==="offline"&&getLatestBackup()&&<button onClick={restoreFromBackup} title="Restore backup" style={{fontSize:10,padding:navCollapsed?"7px 0":"5px 10px",marginBottom:8,borderRadius:8,border:"0.5px solid rgba(255,209,102,0.5)",background:"rgba(255,209,102,0.1)",color:T.warn,cursor:"pointer",fontWeight:600,display:"flex",alignItems:"center",justifyContent:navCollapsed?"center":"flex-start",gap:6}}><span style={{display:"flex"}}><UIcon name="restore" size={13}/></span>{!navCollapsed&&"Restore backup"}</button>}
        {/* Nav items */}
        {NAV_PAGES.map(function(s){const active=page===s;return(
          <button key={s} title={navCollapsed?s:undefined} onClick={function(){setPage(s);}} style={{display:"flex",alignItems:"center",gap:11,width:"100%",padding:navCollapsed?"11px 0":"10px 12px",justifyContent:navCollapsed?"center":"flex-start",borderRadius:12,border:"none",cursor:"pointer",background:active?"rgba(255,159,252,0.14)":"transparent",color:active?T.text:T.text2,fontSize:13,fontWeight:active?600:500,position:"relative",textAlign:"left",transition:"background 0.15s,color 0.15s"}} onMouseOver={function(e){if(!active)e.currentTarget.style.background="rgba(225,234,255,0.06)";}} onMouseOut={function(e){if(!active)e.currentTarget.style.background="transparent";}}>
            {active&&<div style={{position:"absolute",left:0,top:"22%",bottom:"22%",width:3,borderRadius:"0 3px 3px 0",background:T.accent}}/>}
            <span style={{display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:active?T.accent:T.text2}}><NavGlyph name={s}/></span>
            {!navCollapsed&&<span style={{flex:1,whiteSpace:"nowrap"}}>{s}</span>}
          </button>
        );})}
        {/* Footer — utilities */}
        <div style={{marginTop:"auto",paddingTop:10,borderTop:"0.5px solid rgba(255,255,255,0.08)",display:"flex",flexDirection:"column",gap:3}}>
          <button onClick={exportData} title="Download all your data as JSON backup" style={{display:"flex",alignItems:"center",gap:11,width:"100%",padding:navCollapsed?"10px 0":"9px 12px",justifyContent:navCollapsed?"center":"flex-start",borderRadius:12,border:"none",cursor:"pointer",background:"transparent",color:T.text2,fontSize:12.5,fontWeight:500}}>
            <span style={{display:"flex",flexShrink:0}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 11l5 4 5-4M5 21h14"/></svg></span>
            {!navCollapsed&&<span style={{whiteSpace:"nowrap"}}>Export data</span>}
          </button>
          <button onClick={function(){_auth.signOut();}} title="Sign out" style={{display:"flex",alignItems:"center",gap:11,width:"100%",padding:navCollapsed?"10px 0":"9px 12px",justifyContent:navCollapsed?"center":"flex-start",borderRadius:12,border:"none",cursor:"pointer",background:"transparent",color:T.text2,fontSize:12.5,fontWeight:500}}>
            <span style={{display:"flex",flexShrink:0}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg></span>
            {!navCollapsed&&<span style={{whiteSpace:"nowrap"}}>Sign out</span>}
          </button>
          <button onClick={toggleNav} title={navCollapsed?"Expand sidebar":"Collapse sidebar"} style={{display:"flex",alignItems:"center",gap:11,width:"100%",padding:navCollapsed?"10px 0":"9px 12px",justifyContent:navCollapsed?"center":"flex-start",borderRadius:12,border:"none",cursor:"pointer",background:"transparent",color:T.text3,fontSize:12.5,fontWeight:500,marginTop:2}}>
            <span style={{display:"flex",flexShrink:0,transform:navCollapsed?"rotate(180deg)":"none",transition:"transform 0.22s cubic-bezier(0.23,1,0.32,1)"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6"/></svg></span>
            {!navCollapsed&&<span style={{whiteSpace:"nowrap"}}>Collapse</span>}
          </button>
          {!navCollapsed&&appVersion&&<div onClick={function(){trk("version.click");}} title={"Released "+appVersion.date} style={{fontSize:9,color:T.text3,opacity:0.6,padding:"6px 12px 0",letterSpacing:0.3,cursor:"pointer",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{appVersion.version}</div>}
        </div>
      </nav>}
      {!mob&&<button onClick={function(){setForceMob(true);}} style={{position:"fixed",bottom:24,right:24,zIndex:200,padding:"10px 16px",borderRadius:99,border:"1px solid rgba(255,159,252,0.5)",background:"rgba(14,16,40,0.95)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",color:T.accent,cursor:"pointer",fontSize:12,fontWeight:700,boxShadow:"0 4px 16px rgba(0,0,0,0.35)",display:"flex",alignItems:"center",gap:6}}><span style={{display:"flex"}}><UIcon name="phone" size={14}/></span>Mobile view</button>}
      {mob&&<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 16px",background:"rgba(5,7,26,0.85)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderBottom:"0.5px solid rgba(255,159,252,0.2)",position:"sticky",top:0,zIndex:50,boxShadow:"0 2px 20px rgba(0,0,0,0.4)"}}>
        <div style={{fontSize:13,fontWeight:700,color:T.accent,textShadow:"0 0 12px rgba(255,159,252,0.6)"}}>{page}</div>
        {!rawMob&&<button onClick={function(){setForceMob(false);}} style={{...btn,padding:"5px 10px",borderRadius:8,display:"flex",alignItems:"center",gap:5}}><span style={{display:"flex"}}><UIcon name="desktop" size={13}/></span>Desktop view</button>}
      </div>}
      <div style={{padding:mob?"10px 12px":"24px 28px",maxWidth:mob?430:1180,margin:"0 auto",position:"relative",zIndex:1,paddingBottom:mob?80:40}}>
        {page==="Dashboard"&&<div>
          {/* Greeting */}
          <div style={{marginBottom:18}}>
            <div style={{fontSize:mob?20:24,fontWeight:800,letterSpacing:"-0.02em",color:"#eef3fb"}}>{(function(){var h=new Date().getHours();return h<12?"Good morning":h<18?"Good afternoon":"Good evening";})()}, Maya</div>
            <div style={{fontSize:13,color:"#7a85a0",marginTop:4}}>{new Date().toLocaleDateString("en-AU",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div>
          </div>
          {/* Bento masonry — cards pack by height, no dead gaps */}
          <div style={{columnCount:mob?1:3,columnGap:18}}>
            <div className="card-rim" ref={glassAttach} style={card({columnSpan:"all",breakInside:"avoid",padding:"16px 20px"})}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <div>
                  <div style={{fontSize:13,fontWeight:700,color:T.text,letterSpacing:"-0.01em"}}>{new Date(dStr(weekDates[0])).toLocaleDateString("en-AU",{month:"long",year:"numeric"})}</div>
                  <div style={{fontSize:10,color:T.text3,marginTop:1}}>{fmtDate(dStr(weekDates[0]))} — {fmtDate(dStr(weekDates[6]))}</div>
                </div>
                <div style={{display:"flex",gap:5,alignItems:"center"}}>
                  {gcalReady&&!gcalConnected&&<button style={{...btn,fontSize:10,color:"#4285F4",border:"0.5px solid rgba(66,133,244,0.35)",display:"inline-flex",alignItems:"center",gap:4}} onClick={function(){window.GCalSync&&window.GCalSync.connect();}}><UIcon name="calendar" size={10}/>Connect</button>}
                  {gcalConnected&&<button style={{...btn,fontSize:10,color:T.text2,display:"inline-flex",alignItems:"center",gap:4}} onClick={function(){setShowCalPicker(true);}}><UIcon name="calendar" size={10}/>{gcalEvents.length}</button>}
                  <button style={{...btn,padding:"4px 10px",fontSize:13}} onClick={function(){setWkOff(function(o){return o-1;});}}>←</button>
                  <button style={{...btn,padding:"4px 10px",color:wkOff===0?T.accent:T.text2,border:wkOff===0?"0.5px solid rgba(255,159,252,0.4)":"0.5px solid rgba(255,255,255,0.12)"}} onClick={function(){setWkOff(0);setActiveDay(todayStr());}}>Today</button>
                  <button style={{...btn,padding:"4px 10px",fontSize:13}} onClick={function(){setWkOff(function(o){return o+1;});}}>→</button>
                </div>
              </div>
              {renderWeek()}
              {gcalCalendars.length>0&&<div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10,paddingTop:8,borderTop:"0.5px solid "+T.border}}>
                {gcalCalendars.slice(0,6).map(function(cal){return<div key={cal.id} style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:6,height:6,borderRadius:2,background:cal.backgroundColor||"#4285F4"}}/><span style={{fontSize:9,color:T.text3}}>{cal.summary}</span></div>;})}
              </div>}
            </div>
            <ErrorBoundary name="ShoppingHome"><ShoppingHomeCard items={data.shopping||[]} onUpdate={updateShopping} onOpen={function(){setPage("Shopping");}} cardStyle={card({breakInside:"avoid"})} mob={mob}/></ErrorBoundary>
            <div style={{breakInside:"avoid",marginBottom:12}}><WeatherWidget mob={mob}/></div>

          {/* Finance preview — live summary pulled from data.finance, same numbers/math
              as the Finance tab's hero card (see FinanceSection for the full version). */}
          {(function(){
            const finMonth=todayStr().slice(0,7);
            const fin=data.finance||{};
            const finSources=fin.sources||[{id:1,name:"Casual role",amount:0}];
            const finSrcAmounts=(fin.monthlyIncome||{})[finMonth]||{};
            const finIncome=finSources.reduce(function(a,s){var amt=finSrcAmounts[s.id]!==undefined?Number(finSrcAmounts[s.id]):Number(s.amount)||0;return a+amt;},0);
            const finMonthOverrides=(fin.monthlyRecurringOverrides||{})[finMonth]||{};
            const finRecurring=(fin.recurringTemplates||[]).filter(function(t){return !(finMonthOverrides[t.id]&&finMonthOverrides[t.id].excluded);}).map(function(t){const ov=finMonthOverrides[t.id];return{...t,amount:ov&&ov.amount!==undefined?ov.amount:t.amount,isRecurring:true};});
            const finOneOff=(fin.expenses||[]).filter(function(e){return e.month===finMonth;});
            const finAll=finRecurring.concat(finOneOff);
            const finExpenses=finAll.reduce(function(a,e){return a+Number(e.amount);},0);
            const finTop=finAll.slice().sort(function(a,b){return Number(b.amount)-Number(a.amount);}).slice(0,3);
            const finBills=finRecurring.slice().sort(function(a,b){return (a.dueDay||99)-(b.dueDay||99);}).slice(0,3);
            const finBillsTotal=finRecurring.reduce(function(a,e){return a+Number(e.amount);},0);
            const finCatCol={Bills:T.accent,Food:T.success,Fun:"#b3acff",Other:T.warn};
            const finPct=finIncome>0?Math.min(100,Math.round(finExpenses/finIncome*100)):0;
            return(
              <div className="card-rim" ref={glassAttach} style={card({breakInside:"avoid"})}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                  <div style={sT}>Finance</div>
                  <button style={editPill} onClick={function(){setPage("Finance");}}>View →</button>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:6}}>
                  <div style={{fontSize:10,color:T.text3}}>Spent this month</div>
                  <div style={{fontSize:11,color:T.text2}}>${finExpenses.toLocaleString("en-AU")} <span style={{color:T.text3}}>/ ${finIncome.toLocaleString("en-AU")}</span></div>
                </div>
                <div style={{height:6,borderRadius:99,background:T.bg3,overflow:"hidden",marginBottom:14}}>
                  <div style={{width:finPct+"%",height:"100%",borderRadius:99,background:"linear-gradient(90deg,"+T.accent+",#bf10fe)"}}/>
                </div>
                {finTop.length===0&&finBills.length===0&&<div style={{fontSize:12,color:T.text2}}>Nothing logged yet — add it on the Finance tab</div>}
                {finTop.length>0&&<React.Fragment>
                  <div style={{fontSize:9,color:T.text3,fontWeight:700,marginBottom:6,textTransform:"uppercase",letterSpacing:0.5}}>Top expenses</div>
                  {finTop.map(function(e){return(
                    <div key={e.id||e.name} style={{display:"flex",alignItems:"center",gap:10,padding:"5px 0"}}>
                      <div style={{width:7,height:7,borderRadius:"50%",background:finCatCol[e.cat]||T.text3,flexShrink:0}}/>
                      <div style={{flex:1,fontSize:11,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{e.name}</div>
                      <div style={{fontSize:11,color:T.text2,fontWeight:600}}>${Number(e.amount).toLocaleString("en-AU")}</div>
                    </div>
                  );})}
                </React.Fragment>}
                {finBills.length>0&&<React.Fragment>
                  <div style={{fontSize:9,color:T.text3,fontWeight:700,margin:"12px 0 6px",textTransform:"uppercase",letterSpacing:0.5}}>Upcoming bills</div>
                  {finBills.map(function(b){return(
                    <div key={b.id} style={{display:"flex",alignItems:"center",gap:10,padding:"5px 0"}}>
                      <div style={{width:7,height:7,borderRadius:"50%",background:T.accent,flexShrink:0}}/>
                      <div style={{flex:1,fontSize:11,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.name}</div>
                      <div style={{fontSize:11,color:T.text2,fontWeight:600}}>${Number(b.amount).toLocaleString("en-AU")}</div>
                    </div>
                  );})}
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:10,paddingTop:10,borderTop:"0.5px solid "+T.border}}>
                    <div style={{fontSize:10,color:T.text3}}>Total bills</div>
                    <div style={{fontSize:12,color:T.text,fontWeight:700}}>${finBillsTotal.toLocaleString("en-AU")}/mo</div>
                  </div>
                </React.Fragment>}
              </div>
            );
          })()}

          {/* Assessments */}
          <div className="card-rim" ref={glassAttach} style={card({breakInside:"avoid"})}>
              <div style={sT}>Upcoming assessments</div>
              {upcoming.length===0?<div style={{fontSize:12,color:T.text2}}>All clear ✓</div>:upcoming.map(function(a){const days=daysBetween(a.date);const col=SCOL[a.subject]||T.accent;const dayLabel=days===0?"Today":days===1?"Tomorrow":days<=13?WX_DAYS[new Date(a.date+"T00:00").getDay()]+" · "+days+" days":fmtDate(a.date);return(<div key={a.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 10px",borderRadius:8,background:T.bg3,border:"0.5px solid "+T.border,marginBottom:6,cursor:"pointer"}} onClick={function(){setPage("Uni");}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:col,flexShrink:0}}/>
                <div style={{flex:1,minWidth:0,fontSize:12,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}><span style={{color:col,fontWeight:700}}>{a.subject}</span>{" — "}{a.title}</div>
                <div style={{fontSize:10,color:days<=3?T.danger:T.text2,fontWeight:600,flexShrink:0,whiteSpace:"nowrap"}}>{dayLabel}</div>
              </div>);})}
            </div>
          {/* Tasks */}
          <div className="card-rim" ref={glassAttach} style={card({breakInside:"avoid"})}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><div style={sT}>Tasks</div><button style={{...editPill,fontSize:14,padding:"2px 12px"}} onClick={function(){setModal("add_task");setMForm({priority:"normal",cat:"Errands"});}}>+</button></div>
              {urgTasks.length===0&&normTasks.length===0&&doneTasks.length===0&&<div style={{fontSize:12,color:T.text2}}>All clear ✓</div>}
              {scheduleTaskId&&<div style={{fontSize:9,color:T.accent,marginBottom:6,padding:"3px 8px",borderRadius:6,background:T.accentBg,border:"0.5px solid rgba(255,159,252,0.3)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:6}}><span>Tap a calendar day to schedule (or ESC)</span><button onClick={function(){setScheduleTaskId(null);}} title="Cancel scheduling" style={{background:"none",border:"none",color:T.accent,cursor:"pointer",fontSize:14,padding:"0 4px",lineHeight:1,fontWeight:700}}>×</button></div>}
              {urgTasks.length>0&&<div><div style={{fontSize:9,color:T.danger,fontWeight:700,marginBottom:6,textTransform:"uppercase",letterSpacing:0.5}}>Urgent</div>{urgTasks.map(function(t){const urg=taskUrg(t);const isActive=scheduleTaskId===t.id;return(<div key={t.id} className="glow-item" style={{display:"flex",gap:9,marginBottom:7,alignItems:"flex-start",padding:"10px 12px",borderRadius:12,background:isActive?"rgba(255,159,252,0.12)":"rgba(225,234,255,0.04)",border:"1px solid "+(isActive?"rgba(255,159,252,0.5)":"rgba(255,255,255,0.07)"),boxShadow:"inset 10px 0 9px -8px "+TUC[urg],cursor:"default",transition:"background 0.15s"}}><input type="checkbox" checked={t.done} onChange={function(){toggleTask(t.id);}} style={{accentColor:T.accent,marginTop:2,flexShrink:0}}/><div style={{flex:1,minWidth:0}}><div style={{fontSize:11,fontWeight:500,color:T.text,textDecoration:t.done?"line-through":"none"}}>{t.name}</div><div style={{fontSize:9,color:TUC[urg]}}>{taskLabel(t)}</div></div><button style={{background:"none",border:"none",padding:"2px 4px",cursor:"pointer",color:scheduleTaskId===t.id?T.accent:T.text3,fontSize:14,flexShrink:0,lineHeight:1,opacity:scheduleTaskId===t.id?1:0.45,transition:"opacity 0.15s,color 0.15s"}} title="Schedule" onClick={function(e){e.stopPropagation();if(scheduleTaskId===t.id){setScheduleTaskId(null);}else{trk("task.schedule");setScheduleTaskId(t.id);showToast("Tap a calendar day to schedule (or ESC)","warn");}}}>⠿</button></div>);})}</div>}
              {normTasks.length>0&&<div><div style={{fontSize:9,color:T.text3,fontWeight:700,marginBottom:6,marginTop:8,textTransform:"uppercase",letterSpacing:0.5}}>Normal</div>{normTasks.map(function(t){const urg=taskUrg(t);const isActive=scheduleTaskId===t.id;return(<div key={t.id} className="glow-item" style={{display:"flex",gap:9,marginBottom:7,alignItems:"flex-start",padding:"10px 12px",borderRadius:12,background:isActive?"rgba(255,159,252,0.12)":"rgba(225,234,255,0.04)",border:"1px solid "+(isActive?"rgba(255,159,252,0.5)":"rgba(255,255,255,0.07)"),boxShadow:"inset 10px 0 9px -8px "+TUC[urg],cursor:"default",transition:"background 0.15s"}}><input type="checkbox" checked={t.done} onChange={function(){toggleTask(t.id);}} style={{accentColor:T.accent,marginTop:2,flexShrink:0}}/><div style={{flex:1,minWidth:0}}><div style={{fontSize:11,fontWeight:500,color:T.text,textDecoration:t.done?"line-through":"none"}}>{t.name}</div><div style={{fontSize:9,color:TUC[urg]}}>{taskLabel(t)}</div></div><button style={{background:"none",border:"none",padding:"2px 4px",cursor:"pointer",color:scheduleTaskId===t.id?T.accent:T.text3,fontSize:14,flexShrink:0,lineHeight:1,opacity:scheduleTaskId===t.id?1:0.45,transition:"opacity 0.15s,color 0.15s"}} title="Schedule" onClick={function(e){e.stopPropagation();if(scheduleTaskId===t.id){setScheduleTaskId(null);}else{trk("task.schedule");setScheduleTaskId(t.id);showToast("Tap a calendar day to schedule (or ESC)","warn");}}}>⠿</button></div>);})}</div>}
              {doneTasks.length>0&&<div><div style={{fontSize:9,color:T.text3,fontWeight:700,marginBottom:6,marginTop:8,textTransform:"uppercase",letterSpacing:0.5}}>Done</div>{doneTasks.map(function(t){return(<div key={t.id} style={{display:"flex",gap:7,marginBottom:5,alignItems:"center",opacity:0.45}}><input type="checkbox" checked={true} onChange={function(){toggleTask(t.id);}} style={{accentColor:T.accent,flexShrink:0}}/><div style={{fontSize:11,color:T.text3,textDecoration:"line-through"}}>{t.name}</div></div>);})}</div>}
            </div>
          </div>
          {appVersion&&<div style={{textAlign:"center",padding:"10px 0 2px",fontSize:10,color:T.text3,opacity:0.5}}>
            <span onClick={function(){trk("version.click");}} title={"Released "+appVersion.date} style={{cursor:"pointer"}}>{appVersion.version}</span>
            {" · "}<a href={"https://github.com/jaydenpineda30-glitch/Main/releases"} target="_blank" rel="noreferrer" style={{color:T.text3,textDecoration:"none"}}>patch notes ↗</a>
          </div>}
        </div>}

        {page==="Uni"&&<div>
          {(function(){
            const assessments=data.uni.assessments||SYLLABUS_ASSESSMENTS;
            const totalA=assessments.length;const doneA=assessments.filter(function(a){return a.done;}).length;
            const UNI_KEYS=["uni","tafe","rmit","university","curtin","monash","deakin","uts","usyd","uq","uwa","anu","unsw","federation"];
            function isUniCalEv(ev){return ev.calName&&UNI_KEYS.some(function(k){return ev.calName.toLowerCase().includes(k);});}
            const uc28=new Date();uc28.setDate(uc28.getDate()+28);const ucEnd=dStr(uc28);
            const upcomingClasses=dedupedEvents.filter(function(ev){return isUniCalEv(ev)&&!isAssessmentEvent(ev)&&!ev.allDay&&ev.date>=todayStr()&&ev.date<=ucEnd;}).sort(function(a,b){return a.date.localeCompare(b.date)||(a.time||"").localeCompare(b.time||"");});
            return(<React.Fragment>
              {/* ── Subjects — user-defined codes, names and colours ── */}
              <div className="card-rim" style={card()}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={sT}>Subjects</div>
                    <div style={{fontSize:10,color:T.text3,marginTop:2}}>{subjectDefs.length===0?"None yet — add your units to colour-code everything":subjectDefs.length+(subjectDefs.length===1?" subject":" subjects")}</div>
                  </div>
                  <button style={editPill} onClick={function(){setShowSubjects(function(v){return !v;});}}>{showSubjects?"Hide ▲":(subjectDefs.length===0?"Add ▼":"Manage ▼")}</button>
                </div>
                {!showSubjects&&subjectDefs.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:12}}>
                  {subjectDefs.map(function(s){return(
                    <div key={s.code} title={s.name} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:"rgba(255,255,255,0.04)",border:"0.5px solid "+s.color+"55"}}>
                      <div style={{width:7,height:7,borderRadius:"50%",background:s.color,boxShadow:"0 0 7px "+s.color}}/>
                      <span style={{fontSize:11,fontWeight:600,color:T.text2}}>{s.code}</span>
                    </div>
                  );})}
                </div>}
                {showSubjects&&<div style={{marginTop:14}}>
                  {subjectDefs.map(function(s){
                    const isEd=editSubjCode===s.code;
                    return(
                    <div key={s.code} style={{padding:"9px 11px",borderRadius:10,background:T.bg3,border:"0.5px solid "+(isEd?s.color+"66":T.border),marginBottom:6}}>
                      {isEd
                        ?<div style={{display:"flex",flexDirection:"column",gap:6}}>
                          <input style={{...inp,padding:"7px 10px",fontSize:12}} placeholder="Full subject name" value={s.name} onChange={function(ev){updateSubject(s.code,{name:ev.target.value});}}/>
                          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                            {SUBJ_SWATCHES.map(function(c){return(
                              <button key={c} title={c} onClick={function(){updateSubject(s.code,{color:c});}}
                                style={{width:20,height:20,borderRadius:"50%",background:c,cursor:"pointer",border:s.color===c?"2px solid #fff":"1px solid rgba(255,255,255,0.18)",boxShadow:s.color===c?"0 0 9px "+c:"none",padding:0}}/>
                            );})}
                          </div>
                          <div style={{display:"flex",gap:6}}>
                            <button style={{...editPill,flex:1,justifyContent:"center"}} onClick={function(){setEditSubjCode(null);}}>Done</button>
                            <button style={{...editPill,color:T.danger,border:"1px solid rgba(255,107,107,0.35)"}} onClick={function(){deleteSubject(s.code);setEditSubjCode(null);}}>Delete</button>
                          </div>
                        </div>
                        :<div style={{display:"flex",alignItems:"center",gap:9,cursor:"pointer"}} onClick={function(){setEditSubjCode(s.code);}}>
                          <div style={{width:8,height:8,borderRadius:"50%",background:s.color,boxShadow:"0 0 7px "+s.color,flexShrink:0}}/>
                          <div style={{fontSize:12,fontWeight:700,color:T.text,flexShrink:0}}>{s.code}</div>
                          <div style={{fontSize:11,color:T.text3,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.name}</div>
                          <span style={{fontSize:10,color:T.text3,flexShrink:0}}>Edit</span>
                        </div>}
                    </div>
                  );})}
                  {/* New subject */}
                  <div style={{padding:"10px 11px",borderRadius:10,background:"rgba(255,159,252,0.05)",border:"0.5px dashed rgba(255,159,252,0.3)",marginTop:subjectDefs.length?8:0}}>
                    <div style={{display:"flex",gap:6,marginBottom:7}}>
                      <input style={{...inp,padding:"7px 10px",fontSize:12,flex:"0 0 34%"}} placeholder="Code" value={subjForm.code} onChange={function(ev){setSubjForm(function(f){return{...f,code:ev.target.value};});}}/>
                      <input style={{...inp,padding:"7px 10px",fontSize:12,flex:1,minWidth:0}} placeholder="Full name" value={subjForm.name} onChange={function(ev){setSubjForm(function(f){return{...f,name:ev.target.value};});}}/>
                    </div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:8}}>
                      {SUBJ_SWATCHES.map(function(c){return(
                        <button key={c} title={c} onClick={function(){setSubjForm(function(f){return{...f,color:c};});}}
                          style={{width:20,height:20,borderRadius:"50%",background:c,cursor:"pointer",border:subjForm.color===c?"2px solid #fff":"1px solid rgba(255,255,255,0.18)",boxShadow:subjForm.color===c?"0 0 9px "+c:"none",padding:0}}/>
                      );})}
                    </div>
                    <button style={{...btnGlassP,width:"100%",justifyContent:"center",padding:"8px 10px",opacity:subjForm.code.trim()?1:0.45}}
                      onClick={function(){
                        if(!subjForm.code.trim())return;
                        if(addSubject(subjForm.code,subjForm.name,subjForm.color)){
                          setSubjForm({code:"",name:"",color:SUBJ_SWATCHES[(subjectDefs.length+1)%SUBJ_SWATCHES.length]});
                        }else if(window.showToast){showToast("That subject code already exists","error");}
                      }}>+ Add subject</button>
                  </div>
                  {/* Custom assessment types — added from the Add Assessment form, removable here */}
                  {typeDefs.length>0&&<div style={{marginTop:14,paddingTop:12,borderTop:"0.5px solid "+T.border}}>
                    <div style={{fontSize:9.5,fontWeight:700,color:T.text3,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:7}}>Your assessment types</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                      {typeDefs.map(function(t){return(
                        <div key={t} style={{display:"flex",alignItems:"center",gap:6,padding:"3px 7px 3px 9px",borderRadius:999,background:"rgba(179,172,255,0.10)",border:"0.5px solid rgba(179,172,255,0.28)"}}>
                          <span style={{fontSize:10,fontWeight:700,color:"#c9c3ff",letterSpacing:"0.03em"}}>{t}</span>
                          <button title={"Remove "+t} onClick={function(){deleteTypeDef(t);}} style={{background:"none",border:"none",padding:0,cursor:"pointer",color:T.text3,fontSize:11,lineHeight:1}}>✕</button>
                        </div>
                      );})}
                    </div>
                  </div>}
                </div>}
              </div>

              {/* ── Assessments ── */}
              <div className="card-rim" ref={glassAttach} style={card()}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:totalA>0?10:0}}>
                  <div>
                    <div style={sT}>Assessments</div>
                    {totalA>0&&<div style={{fontSize:10,color:T.text3,marginTop:2}}>{doneA} of {totalA} complete</div>}
                  </div>
                  <div style={{display:"flex",gap:6}}>
                    <button style={{...btn,fontSize:10}} onClick={function(){setShowAddAssess(true);}}>+ Add</button>
                    <button style={{...editPill,borderColor:"rgba(255,159,252,0.4)"}} onClick={function(){setShowSyllabusImport(true);}}><UIcon name="upload" size={11}/>Import</button>
                  </div>
                </div>
                {totalA>0&&<div style={{height:2,borderRadius:1,background:"rgba(255,255,255,0.06)",marginBottom:14}}>
                  <div className="bar-reveal" style={{height:"100%",borderRadius:1,background:doneA===totalA?"#69f0ae":"#FF9FFC",width:Math.round(doneA/totalA*100)+"%",transition:"width 0.4s cubic-bezier(0.23,1,0.32,1)"}}/>
                </div>}
                {assessments.length===0
                  ?<div style={{textAlign:"center",padding:"36px 0 24px"}}>
                    <div style={{fontSize:12,color:T.text2,marginBottom:14}}>No assessments this semester</div>
                    <button style={{...editPill,borderColor:"rgba(255,159,252,0.4)",padding:"6px 16px"}} onClick={function(){setShowSyllabusImport(true);}}>
                      <UIcon name="upload" size={11}/> Import syllabus
                    </button>
                  </div>
                  :(function(){
                    const upcoming2=assessments.filter(function(a){return !a.done&&daysBetween(a.date)>=0;}).sort(function(a,b){return a.date.localeCompare(b.date);});
                    const overdue=assessments.filter(function(a){return !a.done&&daysBetween(a.date)<0;}).sort(function(a,b){return b.date.localeCompare(a.date);});
                    const done2=assessments.filter(function(a){return a.done;}).sort(function(a,b){return b.date.localeCompare(a.date);});
                    return upcoming2.concat(overdue).concat(done2).map(function(a){
                      const days=daysBetween(a.date);
                      const badge=typeBadge(a.type);
                      const isUrg=!a.done&&days>=0&&days<=3;
                      const isPast=!a.done&&days<0;
                      const dayLabel=days===0?"Today":days===1?"Tomorrow":days<=13?WX_DAYS[new Date(a.date+"T00:00").getDay()]+" · "+days+"d":fmtDate(a.date);
                      const dotCol=a.done?"#69f0ae":isPast?"#ff6b6b":isUrg?"#ffd166":"#FF9FFC";
                      const dotGlow=a.done?"0 0 6px #69f0ae":isPast?"0 0 6px #ff6b6b":isUrg?"0 0 5px #ffd166":"0 0 6px #FF9FFC";
                      const barCol=isPast?T.danger:a.done?"#69f0ae":"#FF9FFC";
                      return(<div key={a.id} style={{position:"relative",display:"flex",alignItems:"center",gap:10,padding:"9px 12px",paddingLeft:14,borderRadius:8,background:T.bg3,border:"0.5px solid "+(isPast&&!a.done?"rgba(255,107,107,0.2)":T.border),marginBottom:5,opacity:a.done?0.5:1,overflow:"hidden",transition:"all 0.15s"}}>
                        <div style={{position:"absolute",left:0,top:5,bottom:5,width:2,borderRadius:1,background:barCol,opacity:a.done?0.35:isPast?1:0.7}}/>
                        <div style={{width:18,height:18,borderRadius:5,border:"1.5px solid "+(a.done?"#69f0ae":T.border2),background:a.done?"#69f0ae":"transparent",cursor:"pointer",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}} onClick={function(){toggleAssessmentDone(a.id);}}>
                          {a.done&&<span style={{fontSize:10,color:"#05071a",fontWeight:700}}>✓</span>}
                        </div>
                        <div style={{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                          <span style={{fontSize:9,fontWeight:700,color:T.text3,textTransform:"uppercase",letterSpacing:"0.04em",marginRight:6}}>{a.subject}</span>
                          <span style={{fontSize:12,color:a.done?T.text3:T.text,textDecoration:a.done?"line-through":"none"}}>{a.name}</span>
                        </div>
                        <span style={{fontSize:9,fontWeight:600,color:T.text3,background:"rgba(255,255,255,0.05)",border:"0.5px solid rgba(255,255,255,0.10)",padding:"2px 7px",borderRadius:999,flexShrink:0,whiteSpace:"nowrap"}}>{badge.label}</span>
                        <div style={{width:8,height:8,borderRadius:"50%",background:dotCol,boxShadow:dotGlow,flexShrink:0}}/>
                        <span style={{fontSize:10,color:T.text3,flexShrink:0,whiteSpace:"nowrap",minWidth:56,textAlign:"right"}}>{a.done?fmtDate(a.date):isPast?Math.abs(days)+"d overdue":dayLabel}</span>
                        <button style={{background:"none",border:"none",color:T.text3,cursor:"pointer",fontSize:13,padding:"0 2px",flexShrink:0,opacity:0.4,lineHeight:1}} onClick={function(){removeAssessment(a.id);}}>×</button>
                      </div>);
                    });
                  })()
                }
              </div>
              {/* ── Upcoming Classes ── */}
              <div className="card-rim" ref={glassAttach} style={card()}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <div style={sT}>Upcoming Classes</div>
                  <div style={{fontSize:9,color:T.text3}}>next 28 days</div>
                </div>
                {upcomingClasses.length===0?<div style={{fontSize:12,color:T.text2}}>{gcalConnected?"No upcoming classes in the next 28 days.":"Connect Google Calendar to see your schedule."}</div>:(function(){let lastDate2="";return upcomingClasses.map(function(ev){const showDate=ev.date!==lastDate2;lastDate2=ev.date;const col=evColor(ev);const isToday=ev.date===todayStr();return(<div key={ev.id}>{showDate&&<div style={{fontSize:10,fontWeight:600,color:isToday?T.accent:T.text2,marginTop:10,marginBottom:6,paddingTop:8,borderTop:"0.5px solid "+T.border}}>{isToday?"Today — ":""}{new Date(ev.date+"T12:00:00").toLocaleDateString("en-AU",{weekday:"long",day:"numeric",month:"short"})}</div>}<div style={{display:"flex",gap:10,marginBottom:10,alignItems:"flex-start"}}><div style={{width:2,borderRadius:2,background:col,alignSelf:"stretch",minHeight:28,flexShrink:0}}/><div style={{flex:1}}><div style={{fontSize:10,fontWeight:700,color:T.text2,marginBottom:1}}>{evLabel(ev)}</div><div style={{fontSize:12,color:T.text,lineHeight:1.5}}>{ev.title}</div>{ev.description&&<div style={{fontSize:10,color:T.text3,marginTop:2,lineHeight:1.4}}>{ev.description.slice(0,120)}{ev.description.length>120?"…":""}</div>}<div style={{fontSize:10,color:T.text3,marginTop:2}}>{ev.time}</div></div></div></div>);});}())}
              </div>
            </React.Fragment>);
          })()}
        </div>}



        {page==="Personal"&&<div style={{maxWidth:640}}>
          <div className="card-rim" ref={glassAttach} style={card()}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><div style={sT}>Tasks</div><div style={{display:"flex",gap:6}}>{doneTasks.length>0&&<button style={{...btn,color:T.success,borderColor:T.success+"50"}} onClick={archiveDone}>Archive done</button>}<button style={btn} onClick={function(){setModal("add_task");setMForm({priority:"normal",cat:"Errands"});}}>+ Task</button></div></div>
            {editTaskId&&<div style={{marginBottom:14,padding:"10px 12px",background:T.bg3,borderRadius:8,border:"0.5px solid "+T.accent+"40"}}><div style={{fontSize:11,color:T.accent,marginBottom:8,fontWeight:500}}>Editing task</div><div style={{display:"flex",flexDirection:"column",gap:6}}><input style={inp} value={editTaskForm.name||""} onChange={function(ev){setEditTaskForm(function(f){return{...f,name:ev.target.value};});}} placeholder="Task name"/><div style={{display:"grid",gridTemplateColumns:mob?"1fr":"1fr 1fr 1fr",gap:6}}><select style={inp} value={editTaskForm.cat||"Errands"} onChange={function(ev){setEditTaskForm(function(f){return{...f,cat:ev.target.value};});}}>{TASK_CATS.map(function(c){return<option key={c}>{c}</option>;})}</select><select style={inp} value={editTaskForm.priority||"normal"} onChange={function(ev){setEditTaskForm(function(f){return{...f,priority:ev.target.value};});}}><option value="normal">Normal</option><option value="urgent">Urgent</option></select><input type="date" style={inp} value={editTaskForm.due||""} onChange={function(ev){setEditTaskForm(function(f){return{...f,due:ev.target.value};});}}/></div><div style={{display:"flex",gap:6,justifyContent:"flex-end"}}><button style={btn} onClick={function(){setEditTaskId(null);}}>Cancel</button><button style={btnP} onClick={saveEditTask}>Save</button></div></div></div>}
            {data.personal.tasks.length===0&&<div style={{fontSize:12,color:T.text2}}>No tasks yet.</div>}
            {["urgent","normal"].map(function(pri){const tasks=data.personal.tasks.filter(function(t){return t.priority===pri;}).sort(function(a,b){return new Date(a.due||"9999")-new Date(b.due||"9999");});if(tasks.length===0)return null;return(<div key={pri} style={{marginBottom:14}}><div style={{fontSize:9,fontWeight:700,color:pri==="urgent"?T.danger:T.text3,marginBottom:8,textTransform:"uppercase",letterSpacing:0.5}}>{pri}</div>{tasks.map(function(t){const urg=taskUrg(t);const col=TUC[urg];return(<div key={t.id} style={{display:"flex",alignItems:"flex-start",gap:9,marginBottom:8,padding:"11px 13px",borderRadius:12,background:"rgba(225,234,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",boxShadow:"inset 10px 0 9px -8px "+col}}><input type="checkbox" checked={t.done} onChange={function(){toggleTask(t.id);}} style={{accentColor:T.accent,marginTop:2,flexShrink:0}}/><div style={{flex:1,minWidth:0}}><div style={{fontSize:12,fontWeight:500,color:T.text,textDecoration:t.done?"line-through":"none"}}>{t.name}</div><div style={{fontSize:10,color:col,marginTop:1}}>{t.cat} · {taskLabel(t)}</div></div><button onClick={function(){setEditTaskId(t.id);setEditTaskForm({name:t.name,cat:t.cat,priority:t.priority,due:t.due});}} style={{...btn,fontSize:10,padding:"2px 7px"}}>Edit</button></div>);})}</div>);})}
          </div>
          {(data.personal.archived||[]).length>0&&<div className="card-rim" ref={glassAttach} style={card()}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><div style={{fontSize:12,fontWeight:500,color:T.text3}}>Archived ({(data.personal.archived||[]).length})</div><button style={btn} onClick={function(){setShowArch(function(a){return !a;});}}>{showArch?"Hide":"Show"}</button></div>{showArch&&(data.personal.archived||[]).slice().reverse().map(function(t){return(<div key={t.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:12,padding:"6px 0",borderBottom:"0.5px solid "+T.border}}><div><span style={{color:T.text3,textDecoration:"line-through"}}>{t.name}</span><span style={{fontSize:10,color:T.text3,marginLeft:8}}>{fmtDate(t.archivedAt)}</span></div><button onClick={function(){restoreTask(t.id);}} style={{...btn,fontSize:10,padding:"2px 8px",color:T.accent,borderColor:T.accent+"50"}}>Restore</button></div>);})}</div>}
        </div>}

        {page==="Finance"&&<div style={{maxWidth:mob?undefined:900}}><ErrorBoundary name="Finance"><FinanceSection mob={mob} data={data.finance||{}} onUpdate={updateFinance}/></ErrorBoundary></div>}
        {page==="Shopping"&&<div style={{maxWidth:mob?undefined:640}}><ErrorBoundary name="Shopping"><ShoppingSection mob={mob} data={data.shopping||[]} onUpdate={updateShopping}/></ErrorBoundary></div>}

      </div>

      {modal&&<div style={{position:"fixed",inset:0,background:"rgba(5,7,26,0.82)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",zIndex:200,padding:mob?"0":"16px"}} onClick={function(){setModal(null);}}>
        <div style={{background:"rgba(14,16,40,0.97)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",borderRadius:mob?"20px 20px 0 0":"16px",padding:mob?"24px 20px 32px":"22px",width:mob?"100%":"340px",maxWidth:"100%",border:"0.5px solid rgba(255,159,252,0.25)",boxShadow:"0 8px 32px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.1)"}} onClick={function(ev){ev.stopPropagation();}}>
          {mob&&<div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.2)",margin:"0 auto 20px"}}/>}
          <div style={{fontSize:15,fontWeight:600,marginBottom:16,color:T.text}}>{modal==="add_subject"&&"Add subject"}{modal==="add_task"&&"Add task"}</div>
          {(modal==="add_subject"||modal==="add_task")&&<div style={{marginBottom:12}}><div style={{fontSize:11,color:T.text2,marginBottom:6}}>Name</div><input style={{...inp,padding:"10px 12px",fontSize:14}} value={mForm.name||""} onChange={function(ev){setMForm(function(f){return{...f,name:ev.target.value};});}} placeholder="Enter name..."/></div>}
          {modal==="add_task"&&<div><div style={{marginBottom:12}}><div style={{fontSize:11,color:T.text2,marginBottom:6}}>Category</div><select style={{...inp,padding:"10px 12px",fontSize:14}} value={mForm.cat||"Errands"} onChange={function(ev){setMForm(function(f){return{...f,cat:ev.target.value};});}}>{TASK_CATS.map(function(c){return<option key={c}>{c}</option>;})}</select></div><div style={{marginBottom:12}}><div style={{fontSize:11,color:T.text2,marginBottom:6}}>Priority</div><select style={{...inp,padding:"10px 12px",fontSize:14}} value={mForm.priority||"normal"} onChange={function(ev){setMForm(function(f){return{...f,priority:ev.target.value};});}}><option value="normal">Normal</option><option value="urgent">Urgent</option></select></div><div style={{marginBottom:12}}><div style={{fontSize:11,color:T.text2,marginBottom:6}}>Due date</div><div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:8}}>{[["Today",0],["3 days",3],["7 days",7],["14 days",14]].map(function(item){const label=item[0];const n=item[1];const val=futureDateStr(n);const active=mForm.due===val;return(<button key={label} type="button" onClick={function(){setMForm(function(f){return{...f,due:val};});}} style={{padding:"5px 10px",borderRadius:99,border:active?"1px solid "+T.accent:"0.5px solid "+T.border,background:active?T.accentBg:"transparent",color:active?T.accent:T.text2,fontSize:11,cursor:"pointer",fontWeight:active?600:400}}>{label}</button>);})}</div><input type="date" style={{...inp,padding:"10px 12px",fontSize:14}} value={mForm.due||""} onChange={function(ev){setMForm(function(f){return{...f,due:ev.target.value};});}}/></div></div>}
          <div style={{display:"flex",gap:8,marginTop:16,flexDirection:mob?"column":"row",justifyContent:"flex-end"}}>
            {mob?<button style={{...btnP,padding:"13px",fontSize:14,width:"100%",borderRadius:10}} onClick={saveModal}>Save</button>:<button style={btnP} onClick={saveModal}>Save</button>}
            <button style={{...(mob?{...btn,padding:"11px",fontSize:13,width:"100%",borderRadius:10,textAlign:"center"}:btn)}} onClick={function(){setModal(null);}}>Cancel</button>
          </div>
        </div>
      </div>}

      {showTimePicker&&<div style={{position:"fixed",inset:0,background:"rgba(5,7,26,0.82)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",zIndex:250,padding:mob?"0":"16px"}} onClick={function(){setShowTimePicker(false);setScheduleTaskId(null);}}>
        <div style={{background:"rgba(14,16,40,0.97)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",borderRadius:mob?"20px 20px 0 0":"16px",padding:mob?"24px 20px 32px":"22px",width:mob?"100%":"320px",maxWidth:"100%",border:"0.5px solid rgba(255,159,252,0.25)",boxShadow:"0 8px 32px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.08)"}} onClick={function(e){e.stopPropagation();}}>
          {mob&&<div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.2)",margin:"0 auto 20px"}}/>}
          {(function(){const editingBlock=!!(data.personal.tasks.find(function(tt){return tt.id===scheduleTaskId;})||{}).scheduledDate;return(<React.Fragment>
          <div style={{fontSize:15,fontWeight:600,color:T.text,marginBottom:14}}>{editingBlock?"Edit time block":"Schedule task"}</div>
          <div style={{marginBottom:14}}>
            <div style={{fontSize:11,color:T.text2,marginBottom:6}}>Date</div>
            <input type="date" style={{...inp,padding:"10px 12px",fontSize:14}} value={scheduleForDay||""} onChange={function(ev){setScheduleForDay(ev.target.value);}}/>
          </div>
          <div style={{marginBottom:14}}>
            <div style={{fontSize:11,color:T.text2,marginBottom:6}}>Start time</div>
            <input type="time" style={{...inp,padding:"10px 12px",fontSize:14}} value={scheduleTime} onChange={function(ev){setScheduleTime(ev.target.value);}}/>
          </div>
          <div style={{marginBottom:20}}>
            <div style={{fontSize:11,color:T.text2,marginBottom:6}}>Duration</div>
            <div style={{display:"flex",gap:6}}>{[30,60,90,120].map(function(d){const active=scheduleDuration===d;return(<button key={d} style={{flex:1,padding:"8px 0",borderRadius:8,border:active?"1px solid "+T.accent:"0.5px solid "+T.border,background:active?T.accentBg:"rgba(255,255,255,0.04)",color:active?T.accent:T.text2,cursor:"pointer",fontSize:12,fontWeight:active?600:400}} onClick={function(){setScheduleDuration(d);}}>{d<60?d+"m":d===60?"1h":d===90?"1.5h":"2h"}</button>);})}</div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <button style={{...btnP,padding:"12px",fontSize:14,width:"100%",borderRadius:10}} onClick={function(){confirmSchedule(false);}}>{editingBlock?"Update block →":"Schedule block →"}</button>
            <button style={{...btn,padding:"10px",fontSize:12,width:"100%",borderRadius:10,textAlign:"center"}} onClick={function(){confirmSchedule(true);}}>Just set due date</button>
            <button style={{...btn,padding:"10px",fontSize:12,width:"100%",borderRadius:10,textAlign:"center",opacity:0.6}} onClick={function(){setShowTimePicker(false);setScheduleTaskId(null);}}>Cancel</button>
            {editingBlock&&<button style={{...btn,padding:"10px",fontSize:12,width:"100%",borderRadius:10,textAlign:"center",color:T.danger,borderColor:T.danger+"40",marginTop:4}} onClick={unscheduleTask}>Remove from calendar</button>}
          </div>
          </React.Fragment>);}())}
        </div>
      </div>}

      {showCalPicker&&<div style={{position:"fixed",inset:0,background:"rgba(5,7,26,0.82)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",zIndex:200,padding:mob?"0":"16px"}} onClick={function(){setShowCalPicker(false);}}>
        <div style={{background:"rgba(14,16,40,0.97)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",borderRadius:mob?"20px 20px 0 0":"16px",padding:mob?"24px 20px 32px":"22px",width:mob?"100%":"380px",maxWidth:"100%",border:"0.5px solid rgba(255,159,252,0.25)",boxShadow:"0 8px 32px rgba(0,0,0,0.6)"}} onClick={function(e){e.stopPropagation();}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
            <div style={{fontSize:15,fontWeight:600,color:T.text}}>Google Calendars</div>
            <button style={{...btn,fontSize:10,color:"#4285F4",border:"0.5px solid #4285F440"}} onClick={function(){if(window.GCalSync)window.GCalSync.connect();}}>+ Add account</button>
          </div>
          <div style={{fontSize:11,color:T.text3,marginBottom:8,display:"flex",alignItems:"center",gap:4,flexWrap:"wrap"}}>Tap a calendar to toggle. <span style={{display:"inline-flex"}}><UIcon name="eye" size={12}/></span> to hide from all views.</div>
          <div style={{fontSize:9,color:T.text3,marginBottom:12,padding:"5px 8px",borderRadius:6,background:"rgba(255,159,252,0.06)",border:"0.5px solid rgba(255,159,252,0.15)"}}>Duplicate events (same title, date, time) are merged automatically.</div>
          {gcalCalendars.length===0?<div style={{fontSize:12,color:T.text2,marginBottom:16}}>No calendars found. Connect a Google account above.</div>:(function(){
            var byAccount={};
            gcalCalendars.forEach(function(cal){var e=cal._email||"Google";(byAccount[e]=byAccount[e]||[]).push(cal);});
            var accountEmails=Object.keys(byAccount);
            var multiAccount=accountEmails.length>1;
            return accountEmails.map(function(email){
              var accountCalIds=byAccount[email].map(function(c){return c.id;});
              var allSelected=gcalSelectedIds.length===0||accountCalIds.every(function(id){return gcalSelectedIds.indexOf(id)!==-1;});
              var isSolo=multiAccount&&gcalSelectedIds.length>0&&accountCalIds.every(function(id){return gcalSelectedIds.indexOf(id)!==-1;})&&accountEmails.filter(function(e){return e!==email;}).every(function(e){return byAccount[e].every(function(c){return gcalSelectedIds.indexOf(c.id)===-1;});});
              return(
              <div key={email} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <div style={{fontSize:10,color:T.text3,fontWeight:600}}>{email}</div>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}>
                    {multiAccount&&<button style={{fontSize:9,color:isSolo?T.accent:T.text3,background:isSolo?"rgba(255,159,252,0.1)":"none",border:isSolo?"0.5px solid rgba(255,159,252,0.3)":"none",cursor:"pointer",padding:"2px 7px",borderRadius:5,fontWeight:isSolo?700:400}} onClick={function(){if(window.GCalSync)window.GCalSync.setSingleAccountMode(isSolo?null:email);}}>Solo</button>}
                    <button style={{fontSize:9,color:allSelected?T.warn:T.success,background:"none",border:"none",cursor:"pointer",padding:"2px 6px"}} onClick={function(){trk("settings.gcal_change");var next=allSelected?gcalSelectedIds.filter(function(id){return accountCalIds.indexOf(id)===-1;}):[].concat(gcalSelectedIds,accountCalIds.filter(function(id){return gcalSelectedIds.indexOf(id)===-1;}));if(window.GCalSync)window.GCalSync.setSelectedIds(next);}}>{allSelected?"Mute all":"Enable all"}</button>
                    <button style={{fontSize:9,color:T.danger,background:"none",border:"none",cursor:"pointer",padding:"2px 6px"}} onClick={function(){if(window.GCalSync)window.GCalSync.disconnect(email);}}>Remove</button>
                  </div>
                </div>
                {byAccount[email].map(function(cal){
                  var sel=gcalSelectedIds.indexOf(cal.id)!==-1;
                  var excl=gcalExcludedIds.indexOf(cal.id)!==-1;
                  return(<div key={cal.id} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:8,background:excl?"rgba(247,111,111,0.04)":sel?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.02)",marginBottom:4,border:"0.5px solid "+(excl?"rgba(247,111,111,0.2)":sel?"rgba(255,255,255,0.1)":"transparent"),transition:"all 0.15s"}}>
                    <div style={{width:12,height:12,borderRadius:3,background:cal.backgroundColor||"#4285F4",flexShrink:0,opacity:excl?0.2:sel?1:0.35,cursor:"pointer"}} onClick={function(){trk("settings.gcal_change");var next=sel?gcalSelectedIds.filter(function(id){return id!==cal.id;}):[].concat(gcalSelectedIds,[cal.id]);if(window.GCalSync)window.GCalSync.setSelectedIds(next);}}/>
                    <div style={{flex:1,fontSize:13,color:excl?T.text3:sel?T.text:T.text2,textDecoration:excl?"line-through":"none",cursor:"pointer"}} onClick={function(){trk("settings.gcal_change");var next=sel?gcalSelectedIds.filter(function(id){return id!==cal.id;}):[].concat(gcalSelectedIds,[cal.id]);if(window.GCalSync)window.GCalSync.setSelectedIds(next);}}>{cal.summary}</div>
                    <button style={{display:"flex",alignItems:"center",background:"none",border:"none",cursor:"pointer",color:excl?T.danger:T.text3,padding:"2px 4px",opacity:excl?1:0.5,flexShrink:0}} title={excl?"Show calendar":"Hide calendar"} onClick={function(e){e.stopPropagation();toggleExclude(cal.id);}}><UIcon name="eye" size={13}/></button>
                    <div style={{width:18,height:18,borderRadius:"50%",border:"1.5px solid "+(sel&&!excl?"#34A853":"rgba(255,255,255,0.2)"),background:sel&&!excl?"#34A853":"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,cursor:"pointer"}} onClick={function(){trk("settings.gcal_change");var next=sel?gcalSelectedIds.filter(function(id){return id!==cal.id;}):[].concat(gcalSelectedIds,[cal.id]);if(window.GCalSync)window.GCalSync.setSelectedIds(next);}}>
                      {sel&&!excl&&<div style={{fontSize:9,color:"#fff",fontWeight:700}}>✓</div>}
                    </div>
                  </div>);
                })}
              </div>
            );});
          })()}
          <div style={{display:"flex",gap:8,marginTop:14,paddingTop:12,borderTop:"0.5px solid "+T.border,flexWrap:"wrap"}}>
            <button style={{...btn,flex:1}} onClick={function(){if(window.GCalSync)window.GCalSync.refresh();setShowCalPicker(false);}}>Sync & close</button>
            <button style={{...btn,padding:"6px 11px",borderRadius:8}} onClick={function(){try{localStorage.removeItem('__gcal_selected__');localStorage.removeItem('__gcal_excluded__');}catch(_){}setGcalExcludedIds([]);if(window.GCalSync){window.GCalSync.setSelectedIds([]);window.GCalSync.refresh();}setShowCalPicker(false);}}>↺ Reset to all</button>
            <button style={{padding:"6px 13px",borderRadius:8,border:"1px solid rgba(247,111,111,0.4)",background:"rgba(247,111,111,0.1)",color:T.danger,cursor:"pointer",fontSize:12}} onClick={function(){if(window.GCalSync)window.GCalSync.disconnect();setShowCalPicker(false);}}>Disconnect all</button>
          </div>
        </div>
      </div>}

      {/* ── Add Assessment modal ── */}
      {showAddAssess&&<div style={{position:"fixed",inset:0,background:"rgba(5,7,26,0.82)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",zIndex:210,padding:mob?"0":"16px"}} onClick={function(){setShowAddAssess(false);}}>
        <div style={{background:"rgba(14,16,40,0.97)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",borderRadius:mob?"20px 20px 0 0":"16px",padding:mob?"24px 20px 32px":"22px",width:mob?"100%":"360px",maxWidth:"100%",border:"0.5px solid rgba(255,159,252,0.25)",boxShadow:"0 8px 32px rgba(0,0,0,0.6)"}} onClick={function(e){e.stopPropagation();}}>
          {mob&&<div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.2)",margin:"0 auto 20px"}}/>}
          <div style={{fontSize:15,fontWeight:600,marginBottom:16,color:T.text}}>Add Assessment</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <div>
              <div style={{fontSize:11,color:T.text2,marginBottom:5}}>Subject</div>
              <select style={{...inp,padding:"9px 11px"}} value={addAssessForm.subject} onChange={function(ev){setAddAssessForm(function(f){return{...f,subject:ev.target.value};});}}>
                {Object.keys(SUBJ).map(function(s){return<option key={s} value={s}>{s}</option>;})}
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <div style={{fontSize:11,color:T.text2,marginBottom:5}}>Assessment name</div>
              <input style={{...inp,padding:"9px 11px"}} placeholder="e.g. Assignment 1" value={addAssessForm.name} onChange={function(ev){setAddAssessForm(function(f){return{...f,name:ev.target.value};});}}/>
            </div>
            <div>
              <div style={{fontSize:11,color:T.text2,marginBottom:5}}>Type</div>
              <select style={{...inp,padding:"9px 11px"}} value={newTypeOpen?"__new__":addAssessForm.type} onChange={function(ev){
                const v=ev.target.value;
                if(v==="__new__"){setNewTypeOpen(true);return;}
                setNewTypeOpen(false);setAddAssessForm(function(f){return{...f,type:v};});
              }}>
                <option value="SUBMISSION">Submission</option>
                <option value="IN-CLASS">In-Class / Supervised</option>
                <option value="EXAM">Exam</option>
                {typeDefs.filter(function(t){return BUILTIN_TYPES.indexOf(t)===-1;}).map(function(t){return<option key={t} value={t}>{t.charAt(0)+t.slice(1).toLowerCase()}</option>;})}
                <option value="__new__">+ New type…</option>
              </select>
              {newTypeOpen&&<div style={{display:"flex",gap:6,marginTop:6}}>
                <input autoFocus style={{...inp,padding:"8px 11px"}} placeholder="e.g. Presentation" value={newTypeText} onChange={function(ev){setNewTypeText(ev.target.value);}}
                  onKeyDown={function(ev){if(ev.key==="Enter"){ev.preventDefault();const v=addTypeDef(newTypeText);if(v){setAddAssessForm(function(f){return{...f,type:v};});setNewTypeText("");setNewTypeOpen(false);}}}}/>
                <button style={{...btnGlassP,padding:"8px 14px",flexShrink:0}} onClick={function(){const v=addTypeDef(newTypeText);if(v){setAddAssessForm(function(f){return{...f,type:v};});setNewTypeText("");setNewTypeOpen(false);}}}>Save</button>
              </div>}
            </div>
            <div>
              <div style={{fontSize:11,color:T.text2,marginBottom:5}}>Due date</div>
              <input type="date" style={{...inp,padding:"9px 11px"}} value={addAssessForm.date} onChange={function(ev){setAddAssessForm(function(f){return{...f,date:ev.target.value};});}}/>
            </div>
          </div>
          <div style={{display:"flex",gap:8,marginTop:18,flexDirection:mob?"column":"row",justifyContent:"flex-end"}}>
            <button style={btnP} onClick={addAssessment} disabled={!addAssessForm.name||!addAssessForm.date}>Save</button>
            <button style={btn} onClick={function(){setShowAddAssess(false);}}>Cancel</button>
          </div>
        </div>
      </div>}

      {/* ── Syllabus Import modal ── */}
      {showSyllabusImport&&<div style={{position:"fixed",inset:0,background:"rgba(5,7,26,0.82)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",display:"flex",alignItems:mob?"flex-end":"center",justifyContent:"center",zIndex:210,padding:mob?"0":"16px"}} onClick={function(){setShowSyllabusImport(false);}}>
        <div style={{background:"rgba(14,16,40,0.97)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",borderRadius:mob?"20px 20px 0 0":"16px",padding:mob?"24px 20px 32px":"22px",width:mob?"100%":"520px",maxWidth:"100%",maxHeight:mob?"90vh":"85vh",overflowY:"auto",border:"0.5px solid rgba(255,159,252,0.25)",boxShadow:"0 8px 32px rgba(0,0,0,0.6)"}} onClick={function(e){e.stopPropagation();}}>
          {mob&&<div style={{width:36,height:4,borderRadius:2,background:"rgba(255,255,255,0.2)",margin:"0 auto 20px"}}/>}
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
            <div style={{fontSize:15,fontWeight:600,color:T.text,display:"flex",alignItems:"center",gap:8}}><UIcon name="upload" size={16}/>Import Syllabus via Gemini AI</div>
          </div>
          <div style={{fontSize:11,color:T.text3,marginBottom:16,lineHeight:1.5}}>Paste your unit outline or assessment schedule below. Gemini AI will extract all assessment due dates and add them to your hub.</div>

          {!geminiKey.trim()&&<div style={{marginBottom:14}}>
            <div style={{fontSize:11,color:T.text2,marginBottom:5}}>Gemini API key <span style={{color:T.text3,fontWeight:400}}>(free at aistudio.google.com — saved to this account)</span></div>
            <input type="password" style={{...inp,padding:"9px 11px"}} placeholder="Paste your Gemini API key"
              value={geminiKey}
              onChange={function(ev){var k=ev.target.value;setGeminiKey(k);try{localStorage.setItem('__gemini_key__',k.trim());}catch(_){}}}/>
          </div>}

          {/* Semester start */}
          <div style={{marginBottom:12}}>
            <div style={{fontSize:11,color:T.text2,marginBottom:5}}>Semester start date <span style={{color:T.text3,fontWeight:400}}>(used to calculate week dates)</span></div>
            <input type="date" style={{...inp,padding:"9px 11px"}} value={syllabusStart} onChange={function(ev){setSyllabusStart(ev.target.value);}}/>
          </div>

          {/* Syllabus text */}
          <div style={{marginBottom:12}}>
            <div style={{fontSize:11,color:T.text2,marginBottom:5}}>Syllabus / unit outline text</div>
            <textarea style={{...inp,resize:"vertical",fontFamily:"monospace",fontSize:11,lineHeight:1.5}} rows={8} placeholder={"Paste your subject outline here...\nE.g.:\nWeek 5 — Assessment 1 due\nWeek 7 — Supervised exam (AT2)\n..."} value={syllabusText} onChange={function(ev){setSyllabusText(ev.target.value);}}/>
          </div>

          {/* Parse button */}
          <button style={{...btnP,width:"100%",padding:"11px",marginBottom:12,opacity:geminiLoading?0.6:1,display:"flex",alignItems:"center",justifyContent:"center",gap:7}} onClick={parseWithGemini} disabled={geminiLoading||!syllabusText.trim()}>
            <UIcon name={geminiLoading?"clock":"sparkle"} size={14}/>{geminiLoading?"Parsing with Gemini AI...":"Parse with Gemini AI"}
          </button>

          {/* Preview */}
          {geminiPreview&&geminiPreview.length>0&&<div style={{marginBottom:16}}>
            <div style={{fontSize:11,fontWeight:700,color:T.success,marginBottom:8}}>✓ {geminiPreview.length} assessments found — review before saving:</div>
            <div style={{display:"flex",flexDirection:"column",gap:4,maxHeight:240,overflowY:"auto",paddingRight:2}}>
              {geminiPreview.map(function(a,i){
                const badge=typeBadge(a.type||"SUBMISSION");
                return(<div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 10px",borderRadius:7,background:T.bg3,border:"0.5px solid "+T.border}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:11,color:T.text,fontWeight:500}}>{a.name}</div>
                    <div style={{fontSize:9,color:T.text3,marginTop:1}}>{a.subject} · {fmtDate(a.date)}</div>
                  </div>
                  <span style={{fontSize:7,fontWeight:700,color:"#fff",background:badge.color,padding:"2px 5px",borderRadius:3,flexShrink:0}}>{badge.label}</span>
                </div>);
              })}
            </div>
            <div style={{display:"flex",gap:8,marginTop:10}}>
              <button style={{...btnP,flex:1}} onClick={saveGeminiPreview}>Save all to Assessment Hub</button>
              <button style={btn} onClick={function(){setGeminiPreview(null);}}>Discard</button>
            </div>
          </div>}

          {!geminiPreview&&<div style={{display:"flex",gap:8,justifyContent:"flex-end",paddingTop:4}}>
            <button style={btn} onClick={function(){setShowSyllabusImport(false);setSyllabusText("");setGeminiPreview(null);}}>Close</button>
          </div>}
        </div>
      </div>}


      {/* ── Quick Task floating button ── */}
      <button onClick={function(){trk("task.quick_open");setMForm({priority:"normal",cat:"Errands"});setModal("add_task");}} style={{...whitePill,position:"fixed",bottom:mob?108:122,right:20,zIndex:150,padding:"7px 14px",fontSize:12,background:"linear-gradient(135deg,rgba(199,125,255,0.92),rgba(150,80,220,0.94))",border:"1px solid rgba(199,125,255,0.55)",color:"#fff",boxShadow:"0 4px 18px rgba(150,80,220,0.45),inset 0 1px 0 rgba(255,255,255,0.20)"}}>
        <span style={{display:"flex",fontSize:15,lineHeight:1,fontWeight:800}}>+</span>Task
      </button>





      {mob&&<nav style={{display:"flex",position:"fixed",bottom:0,left:0,right:0,zIndex:100,background:"rgba(5,7,26,0.97)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderTop:"0.5px solid rgba(255,159,252,0.18)",justifyContent:"space-around",alignItems:"stretch",boxShadow:"0 -4px 24px rgba(0,0,0,0.5)"}}>
        {NAV_PAGES.map(function(name){const active=page===name;return(
          <button key={name} onClick={function(){setPage(name);}} style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3,padding:"8px 4px",color:active?T.accent:T.text3,flex:1,minHeight:54,position:"relative"}}>
            {active&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:24,height:2,borderRadius:1,background:T.accent}}/>}
            <span style={{display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1}}><NavGlyph name={name} size={18}/></span>
            <span style={{fontSize:9,fontWeight:active?700:400,letterSpacing:0.2}}>{name}</span>
          </button>
        );})}
      </nav>}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ErrorBoundary, null, React.createElement(App)));
