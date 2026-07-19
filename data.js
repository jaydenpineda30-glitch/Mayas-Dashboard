/**
 * data.js
 * Static data constants for the dashboard.
 * Loaded before the Babel bundle — all vars are global.
 * Update SYLLABUS_ASSESSMENTS each semester (or use the Gemini importer in the Uni section).
 */

var DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

var TASK_CATS = ["Finances","Errands","Admin","Health","Social","Study","Meal Prep","Car & Transport","Home","Family","Work","Self-care","Shopping","Other"];

// Empty — Maya populates her own subjects (or via the Gemini importer in the Uni section).
var SUBJECTS = {};

var SC = {};

// ── Semester assessments ──────────────────────────────────────────────────────
// Populate via Gemini importer (Uni → Import Syllabus) or the Add Assessment modal.
var SYLLABUS_ASSESSMENTS = [];

// ── Weather code lookup (Open-Meteo WMO codes) ────────────────────────────────
var WX_MAP = {
  0:"Sunny",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",
  45:"Foggy",48:"Icy fog",
  51:"Light drizzle",53:"Drizzle",55:"Heavy drizzle",
  61:"Light rain",63:"Rain",65:"Heavy rain",
  71:"Light snow",73:"Snow",75:"Heavy snow",
  80:"Showers",81:"Heavy showers",82:"Violent showers",
  95:"Thunderstorm",96:"Thunderstorm",99:"Thunderstorm"
};
var WX_DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
