// =======================
// OPTIONAL legacy goToDashboard
// =======================
function goToDashboard(e) {
  if (e) e.preventDefault();
  window.location.href = "dashboard.html";
}

// =======================
// THEME (LIGHT / DARK)
// =======================
function applyStoredTheme() {
  const theme = localStorage.getItem("theme") || "light";
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}

function updateThemeButtonLabel() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark = document.body.classList.contains("dark-mode");
  btn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
}

function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const mode = document.body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("theme", mode);
    updateThemeButtonLabel();
  });
  updateThemeButtonLabel();
}

// =======================
// PROFILE CARD  (safe defaults)
// =======================
function loadProfile() {
  let name = localStorage.getItem("currentUserName");
  let role = localStorage.getItem("currentUserRole");

  if (!name || name === "undefined" || name === "null") {
    name = "Guest Learner";
  }
  if (!role || role === "undefined" || role === "null") {
    role = "Citizen";
  }

  const nameEl = document.getElementById("profileName");
  const roleEl = document.getElementById("profileRole");
  const avatarEl = document.getElementById("profileAvatarLetter");

  if (nameEl) nameEl.textContent = name;
  if (roleEl) roleEl.textContent = role;
  if (avatarEl) avatarEl.textContent = name.charAt(0).toUpperCase();
}

// =======================
// STATS & LEADERBOARD
// =======================
function loadStats() {
  const attempts = parseInt(localStorage.getItem("quizAttempts") || "0", 10);
  const lastScore = parseInt(localStorage.getItem("lastQuizScore") || "0", 10);
  const bestScore = parseInt(localStorage.getItem("bestQuizScore") || "0", 10);
  const totalQuestions = attempts * 5;
  const accuracy = attempts ? Math.round((bestScore / 5) * 100) : 0;

  const quizCard = document.getElementById("statQuizzes");
  const questionCard = document.getElementById("statQuestions");
  const accuracyCard = document.getElementById("statAccuracy");
  const lastScoreEl = document.getElementById("statLastScore");
  const progressFill = document.querySelector(".fill");
  const youScoreEl = document.getElementById("leaderYouScore");

  if (quizCard) quizCard.textContent = attempts;
  if (questionCard) questionCard.textContent = totalQuestions;
  if (accuracyCard) accuracyCard.textContent = accuracy + "%";
  if (lastScoreEl) lastScoreEl.textContent = lastScore + "/5";
  if (youScoreEl) youScoreEl.textContent = bestScore + "/5";

  if (progressFill) {
    let width = 30 + Math.min(attempts * 5, 70);
    if (width > 100) width = 100;
    progressFill.style.width = width + "%";
  }
}

// =======================
// FLASHCARDS PAGE (simple text version)
// =======================
function initFlashcards() {
  const card = document.getElementById("flashcardBox");
  if (!card) return;

  const textEl = document.getElementById("flashText");
  const typeEl = document.getElementById("flashType");
  const btnNext = document.getElementById("flashNext");
  const btnFlip = document.getElementById("flashFlip");

  const cards = [
    { q: "What does the Preamble start with?", a: "WE, THE PEOPLE OF INDIA..." },
    { q: "Which Part contains Fundamental Rights?", a: "Part III of the Constitution" },
    { q: "Article 21 protects which right?", a: "Protection of life and personal liberty" },
    { q: "How many Fundamental Duties are listed?", a: "11 duties (Article 51A)" }
  ];

  let index = 0;
  let showingAnswer = false;

  function showCard() {
    const item = cards[index];
    textEl.textContent = showingAnswer ? item.a : item.q;
    typeEl.textContent = showingAnswer ? "Answer" : "Question";
  }

  btnNext.addEventListener("click", () => {
    index = (index + 1) % cards.length;
    showingAnswer = false;
    showCard();
  });

  btnFlip.addEventListener("click", () => {
    showingAnswer = !showingAnswer;
    card.classList.add("flip");
    setTimeout(() => card.classList.remove("flip"), 250);
    showCard();
  });

  showCard();
}

// =======================
// LOGOUT
// =======================
function logout() {
  localStorage.removeItem("currentUserName");
  localStorage.removeItem("currentUserRole");
  alert("✅ Logged out successfully!");
  window.location.href = "login.html";
}

// =======================
// CHAT ASSISTANT
// =======================

// simple rule-based answers
function getChatAnswer(message) {
  const msg = message.toLowerCase();

  if (msg.includes("right to equality") || msg.includes("equality")) {
    return "Right to Equality is mainly in Article 14. It means the State shall not deny equality before the law or equal protection of the laws within India.";
  }
  if (msg.includes("article 21")) {
    return "Article 21 protects the right to life and personal liberty. No person can be deprived of these except according to procedure established by law.";
  }
  if (msg.includes("fundamental rights")) {
    return "Fundamental Rights are mainly in Part III of the Constitution: Right to Equality, Freedom, against Exploitation, Freedom of Religion, Cultural & Educational Rights, and Right to Constitutional Remedies.";
  }
  if (msg.includes("fundamental duties") || msg.includes("duties")) {
    return "Fundamental Duties are in Article 51A. They remind citizens to respect the Constitution, protect the environment, safeguard public property, promote harmony, and more.";
  }
  if (msg.includes("preamble")) {
    return "The Preamble introduces the Constitution and declares India to be a Sovereign, Socialist, Secular, Democratic Republic ensuring Justice, Liberty, Equality and Fraternity.";
  }
  if (msg.includes("remedy") || msg.includes("article 32")) {
    return "Article 32 gives the Right to Constitutional Remedies. Dr. Ambedkar called it the 'heart and soul' of the Constitution.";
  }
  if (msg.includes("directive principles") || msg.includes("dpsp")) {
    return "Directive Principles of State Policy are in Part IV. They guide the government to work for social and economic justice, but they are not enforceable in court.";
  }

  return "I am a simple helper. Try asking about: Fundamental Rights, Fundamental Duties, Article 21, Article 32, Preamble, or Directive Principles.";
}

function addChatMessage(text, isUser) {
  const box = document.getElementById("chatMessages");
  if (!box) return;

  const row = document.createElement("div");
  row.className = "chat-row " + (isUser ? "chat-user" : "chat-bot");

  const span = document.createElement("span");
  span.textContent = text;

  row.appendChild(span);
  box.appendChild(row);
  box.scrollTop = box.scrollHeight;
}

function toggleChat(open) {
  const widget = document.getElementById("chatWidget");
  if (!widget) return;
  widget.style.display = open ? "flex" : "none";
}

function initChatAssistant() {
  const widget = document.getElementById("chatWidget");
  const toggleBtn = document.getElementById("chatToggleBtn");
  if (!widget || !toggleBtn) return; // not on this page

  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");

  // greeting
  addChatMessage("Hi! Ask me about rights, duties, articles or the Preamble.", false);

  function send() {
    const message = input.value.trim();
    if (!message) return;
    addChatMessage(message, true);
    input.value = "";
    const answer = getChatAnswer(message);
    setTimeout(() => addChatMessage(answer, false), 300);
  }

  sendBtn.addEventListener("click", send);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      send();
    }
  });
}

// =======================
// ON PAGE LOAD
// =======================
document.addEventListener("DOMContentLoaded", () => {
  applyStoredTheme();
  initThemeToggle();
  loadProfile();
  loadStats();
  initFlashcards();
  initChatAssistant();
});
