/* =========================================================
   NUMERO — Numerology Calculator
   Vanilla JS. Split into small, well-named functions.
   ========================================================= */

/* ---------- NUMBER MEANINGS ---------- */
const MEANINGS = {
  1:{title:"The Leader",short:"Leadership · Independence · Ambition",
     strengths:"Initiative, courage, self-reliance, originality.",
     challenges:"Stubbornness, ego, impatience with others.",
     career:"Founder, executive, pioneer, entrepreneur.",
     relationships:"Best with partners who respect independence.",
     traits:"Bold, driven, decisive."},
  2:{title:"The Peacemaker",short:"Cooperation · Sensitivity · Harmony",
     strengths:"Diplomacy, empathy, patience, intuition.",
     challenges:"Over-sensitivity, indecision, dependence.",
     career:"Mediator, counselor, teacher, designer.",
     relationships:"Devoted, thrives in balanced partnerships.",
     traits:"Kind, tactful, receptive."},
  3:{title:"The Communicator",short:"Creativity · Expression · Joy",
     strengths:"Charisma, imagination, optimism, wit.",
     challenges:"Scattered focus, superficiality, mood swings.",
     career:"Writer, artist, performer, speaker.",
     relationships:"Playful, social, needs stimulation.",
     traits:"Expressive, lively, inspiring."},
  4:{title:"The Builder",short:"Discipline · Stability · Practicality",
     strengths:"Loyalty, patience, hard work, structure.",
     challenges:"Rigidity, stubbornness, over-caution.",
     career:"Engineer, manager, craftsman, planner.",
     relationships:"Steady, dependable, values commitment.",
     traits:"Grounded, methodical, honest."},
  5:{title:"The Free Spirit",short:"Freedom · Adventure · Change",
     strengths:"Adaptability, curiosity, versatility, charm.",
     challenges:"Restlessness, impulsivity, avoidance.",
     career:"Traveler, marketer, journalist, entrepreneur.",
     relationships:"Exciting; requires freedom in love.",
     traits:"Curious, magnetic, dynamic."},
  6:{title:"The Nurturer",short:"Responsibility · Love · Family",
     strengths:"Compassion, service, harmony, warmth.",
     challenges:"Over-giving, controlling, self-sacrifice.",
     career:"Healer, teacher, counselor, homemaker.",
     relationships:"Devoted, protective, deeply loyal.",
     traits:"Caring, responsible, artistic."},
  7:{title:"The Seeker",short:"Introspection · Spirituality · Analysis",
     strengths:"Wisdom, depth, intuition, research.",
     challenges:"Isolation, skepticism, aloofness.",
     career:"Scientist, philosopher, analyst, mystic.",
     relationships:"Selective; values intellectual partners.",
     traits:"Reflective, insightful, quiet."},
  8:{title:"The Achiever",short:"Power · Achievement · Ambition",
     strengths:"Authority, drive, organization, resilience.",
     challenges:"Workaholism, materialism, control.",
     career:"CEO, investor, executive, strategist.",
     relationships:"Strong provider; values respect.",
     traits:"Ambitious, capable, disciplined."},
  9:{title:"The Humanitarian",short:"Compassion · Wisdom · Service",
     strengths:"Generosity, vision, empathy, artistry.",
     challenges:"Martyrdom, escapism, aloofness.",
     career:"Artist, activist, healer, teacher.",
     relationships:"Loving, idealistic, sometimes distant.",
     traits:"Wise, giving, imaginative."},
  11:{title:"The Visionary (Master)",short:"Intuition · Inspiration · Insight",
     strengths:"Spiritual awareness, charisma, illumination.",
     challenges:"Nervous energy, self-doubt, extremes.",
     career:"Spiritual teacher, artist, innovator.",
     relationships:"Deeply intuitive; needs supportive partners.",
     traits:"Inspired, sensitive, magnetic."},
  22:{title:"The Master Builder",short:"Vision · Structure · Legacy",
     strengths:"Turns dreams into reality; grand vision.",
     challenges:"Pressure, self-imposed limits, burnout.",
     career:"Architect, statesman, founder, engineer of change.",
     relationships:"Powerful presence; needs grounded partners.",
     traits:"Practical, visionary, powerful."},
  33:{title:"The Master Teacher",short:"Compassion · Service · Uplift",
     strengths:"Selfless love, healing, guidance, uplift.",
     challenges:"Overwhelm, martyrdom, boundary issues.",
     career:"Teacher, healer, humanitarian leader.",
     relationships:"Profoundly loving; must guard energy.",
     traits:"Compassionate, wise, devoted."}
};

/* ---------- PYTHAGOREAN CHART ---------- */
const CHART = {A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,
               J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,
               S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8};
const VOWELS = "AEIOU"; // Y handled as consonant by default

/* ---------- HELPERS ---------- */
function isMasterNumber(n){return n===11||n===22||n===33;}

function sumDigits(n){
  n = Math.abs(n);
  let s = 0;
  while(n>0){ s += n%10; n = Math.floor(n/10); }
  return s;
}

/** Reduce a number to a single digit, preserving master numbers 11/22/33. */
function reduceNumber(n, keepMaster = true){
  n = Math.abs(n);
  while(n>9){
    if(keepMaster && isMasterNumber(n)) return n;
    n = sumDigits(n);
  }
  return n;
}
const reduceToSingleDigit = (n) => reduceNumber(n,false);

/** Sum letters in a string using the Pythagorean chart, optionally filtered. */
function sumLetters(name, filterFn){
  const clean = name.toUpperCase().replace(/[^A-Z]/g,"");
  let total = 0;
  for(const ch of clean){
    if(!filterFn || filterFn(ch)) total += CHART[ch] || 0;
  }
  return total;
}

/* ---------- CORE CALCULATIONS ---------- */

// Driver: reduction of the day of birth
function calculateDriverNumber(day){ return reduceNumber(day); }

// Conductor / Life Path: reduction of full DOB summed component-wise
function calculateConductorNumber(day,month,year){
  const d = reduceNumber(day);
  const m = reduceNumber(month);
  const y = reduceNumber(year);
  return reduceNumber(d + m + y);
}
const calculateLifePathNumber = calculateConductorNumber;

// Destiny: sum of ALL letters of the full name
function calculateDestinyNumber(name){ return reduceNumber(sumLetters(name)); }

// Soul Urge: sum of VOWELS
function calculateSoulUrgeNumber(name){
  return reduceNumber(sumLetters(name, c => VOWELS.includes(c)));
}

// Personality: sum of CONSONANTS
function calculatePersonalityNumber(name){
  return reduceNumber(sumLetters(name, c => !VOWELS.includes(c)));
}

// Birthday: day of birth (reduced, no master preservation typically for display)
function calculateBirthdayNumber(day){ return reduceNumber(day); }

// Maturity: Life Path + Destiny
function calculateMaturityNumber(lifePath, destiny){
  return reduceNumber(lifePath + destiny);
}

// Balance: sum of numeric values of the initials of first/middle/last name
function calculateBalanceNumber(name){
  const parts = name.trim().toUpperCase().split(/\s+/).filter(Boolean);
  let total = 0;
  for(const p of parts){
    const ch = p[0];
    if(CHART[ch]) total += CHART[ch];
  }
  return reduceNumber(total);
}

// Personal Year: birthDay + birthMonth + current year (reduced)
function calculatePersonalYearNumber(day,month){
  const y = new Date().getFullYear();
  return reduceNumber(reduceNumber(day) + reduceNumber(month) + reduceNumber(y));
}

/* ---------- FORM HANDLING ---------- */
const form      = document.getElementById("numForm");
const nameInput = document.getElementById("fullName");
const dobInput  = document.getElementById("dob");
const errName   = document.getElementById("errName");
const errDob    = document.getElementById("errDob");
const resetBtn  = document.getElementById("resetBtn");
const results   = document.getElementById("results");
const cardsGrid = document.getElementById("cardsGrid");
const resName   = document.getElementById("resName");
const resDob    = document.getElementById("resDob");
const summaryEl = document.getElementById("summaryText");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errName.textContent = ""; errDob.textContent = "";
  const name = nameInput.value.trim();
  const dob  = dobInput.value;
  let ok = true;
  if(!name || name.replace(/[^A-Za-z]/g,"").length < 2){
    errName.textContent = "Please enter your full name."; ok = false;
  }
  if(!dob){ errDob.textContent = "Please enter your date of birth."; ok = false; }
  if(!ok) return;

  const [y,m,d] = dob.split("-").map(Number);
  runCalculations(name, d, m, y, dob);
});

resetBtn.addEventListener("click", () => {
  form.reset();
  errName.textContent = ""; errDob.textContent = "";
  results.classList.add("hidden");
});

/* ---------- BUILD RESULTS ---------- */
function runCalculations(name, day, month, year, dobRaw){
  const currentYear = new Date().getFullYear();

  const driver      = calculateDriverNumber(day);
  const conductor   = calculateConductorNumber(day, month, year);
  const lifePath    = calculateLifePathNumber(day, month, year);
  const destiny     = calculateDestinyNumber(name);
  const soulUrge    = calculateSoulUrgeNumber(name);
  const personality = calculatePersonalityNumber(name);
  const birthday    = calculateBirthdayNumber(day);
  const maturity    = calculateMaturityNumber(lifePath, destiny);
  const balance     = calculateBalanceNumber(name);
  const personalYr  = calculatePersonalYearNumber(day, month);

  const cards = [
    {icon:"✦",name:"Driver Number",value:driver,desc:"Your core drive and everyday personality."},
    {icon:"◈",name:"Conductor Number",value:conductor,desc:"The direction guiding your journey."},
    {icon:"❋",name:"Life Path Number",value:lifePath,desc:"Major life themes and inner strengths."},
    {icon:"✧",name:"Destiny Number",value:destiny,desc:"Your purpose and natural abilities."},
    {icon:"♡",name:"Soul Urge Number",value:soulUrge,desc:"Your deepest desires and motivations."},
    {icon:"◆",name:"Personality Number",value:personality,desc:"How the world perceives you."},
    {icon:"★",name:"Birthday Number",value:birthday,desc:"Special talents you were born with."},
    {icon:"☾",name:"Maturity Number",value:maturity,desc:"Who you grow into over time."},
    {icon:"⚖",name:"Balance Number",value:balance,desc:"How you handle challenges emotionally."},
    {icon:"☀",name:"Personal Year " + currentYear,value:personalYr,desc:"The theme shaping your current year."}
  ];

  resName.textContent = name;
  resDob.textContent  = new Date(dobRaw).toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"});

  cardsGrid.innerHTML = "";
  cards.forEach((c,i) => {
    const card = document.createElement("article");
    card.className = "num-card";
    card.style.animationDelay = (i*70)+"ms";
    card.innerHTML = `
      <div class="ico">${c.icon}</div>
      <div class="name">${c.name}</div>
      <div class="value" data-target="${c.value}">0</div>
      <p class="meaning">${(MEANINGS[c.value]||{}).short || c.desc}</p>
      <button class="learn" type="button">Learn More →</button>
    `;
    card.querySelector(".learn").addEventListener("click",
      () => openModal(c.name, c.value));
    cardsGrid.appendChild(card);
    animateCount(card.querySelector(".value"), c.value);
  });

  summaryEl.textContent = buildSummary({driver,lifePath,destiny,soulUrge,personalYr});

  highlightWheel([driver,lifePath,destiny]);

  results.classList.remove("hidden");
  results.scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---------- COUNT ANIMATION ---------- */
function animateCount(el, target){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    el.textContent = target; return;
  }
  const dur = 900, start = performance.now();
  function step(now){
    const p = Math.min(1,(now-start)/dur);
    const eased = 1 - Math.pow(1-p,3);
    el.textContent = Math.round(eased*target);
    if(p<1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

/* ---------- SUMMARY ---------- */
function buildSummary(n){
  const trait = (v) => (MEANINGS[v]?.short || "").split("·")[0].trim().toLowerCase() || "balance";
  return `Your Life Path ${n.lifePath} centers on ${trait(n.lifePath)}, `+
         `while your Destiny ${n.destiny} points toward ${trait(n.destiny)}. `+
         `Your Soul Urge ${n.soulUrge} reveals an inner pull toward ${trait(n.soulUrge)}, `+
         `expressed through the driving energy of ${trait(n.driver)} (Driver ${n.driver}). `+
         `In ${new Date().getFullYear()}, your Personal Year ${n.personalYr} invites the theme of ${trait(n.personalYr)} — `+
         `a season for reflection, growth, and intentional action.`;
}

/* ---------- MODAL ---------- */
const modal        = document.getElementById("modal");
const modalTitle   = document.getElementById("modalTitle");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalNumber  = document.getElementById("modalNumber");
const modalBody    = document.getElementById("modalBody");

function openModal(label, value){
  const info = MEANINGS[value] || MEANINGS[reduceToSingleDigit(value)] || {};
  modalEyebrow.textContent = label;
  modalTitle.textContent   = info.title || "Meaning";
  modalNumber.textContent  = value;
  modalBody.innerHTML = `
    <p>${info.short || ""}</p>
    <h4>Strengths</h4><p>${info.strengths || "—"}</p>
    <h4>Challenges</h4><p>${info.challenges || "—"}</p>
    <h4>Career</h4><p>${info.career || "—"}</p>
    <h4>Relationships</h4><p>${info.relationships || "—"}</p>
    <h4>Key Traits</h4><p>${info.traits || "—"}</p>
  `;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeModal(){
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}
modal.addEventListener("click", e => { if(e.target.dataset.close !== undefined) closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

/* ---------- HAMBURGER ---------- */
const burger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.classList.remove("open");
  })
);

/* ---------- HERO WHEEL ---------- */
(function buildWheel(){
  const wheel = document.querySelector(".wheel");
  if(!wheel) return;
  const R = 42; // % radius
  for(let i=1;i<=9;i++){
    const angle = ((i-1)/9)*Math.PI*2 - Math.PI/2;
    const x = 50 + R*Math.cos(angle);
    const y = 50 + R*Math.sin(angle);
    const el = document.createElement("div");
    el.className = "wnum";
    el.dataset.num = i;
    el.textContent = i;
    el.style.left = x+"%";
    el.style.top  = y+"%";
    wheel.appendChild(el);
  }
})();

function highlightWheel(nums){
  document.querySelectorAll(".wheel .wnum").forEach(el => {
    const n = parseInt(el.dataset.num,10);
    el.classList.toggle("highlight", nums.map(v => reduceToSingleDigit(v)).includes(n));
  });
}
