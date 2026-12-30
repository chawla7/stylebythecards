const cards = [
  { id: "fool", name: "The Fool", number: "0", symbol: "✧", general: "A fresh beginning is closer than it seems. Meet it with curiosity, and let the first step be enough.", love: "Let yourself be open to a new chapter in love. Curiosity and honest first steps can bring a welcome sense of possibility.", career: "A new path or idea is asking for your attention. Explore it thoughtfully before deciding where it leads." },
  { id: "magician", name: "The Magician", number: "I", symbol: "✦", general: "You already have more tools than you think. Focus your energy on one meaningful next step.", love: "Clear communication and sincere intention are your strongest tools. Say what you mean, and make room to listen.", career: "Your skills are ready to be put to use. Choose a clear goal and bring your abilities together to make progress." },
  { id: "high-priestess", name: "The High Priestess", number: "II", symbol: "☾", general: "Give yourself a quiet moment before reaching for an answer. Your own perspective deserves room to surface.", love: "Notice what feels calm and true beneath the noise. A patient conversation may reveal more than a quick conclusion.", career: "Pause and gather context before making a move. Trust your judgment while checking the details around you." },
  { id: "empress", name: "The Empress", number: "III", symbol: "❋", general: "Tend to what helps you feel nourished. Small acts of care can create room for something lovely to grow.", love: "Warmth, care, and affection can deepen a connection. Make space for giving and receiving at a pace that feels good.", career: "A creative idea may thrive with patient attention. Build a supportive environment and let growth take its natural course." },
  { id: "emperor", name: "The Emperor", number: "IV", symbol: "♔", general: "A little structure can make a big difference. Decide what is yours to shape, then set a kind boundary.", love: "Steady, honest boundaries create room for trust. Consider which expectations support a caring connection.", career: "A practical plan can turn uncertainty into manageable steps. Define your priorities and protect time for them." },
  { id: "hierophant", name: "The Hierophant", number: "V", symbol: "✺", general: "A tradition or trusted voice may offer useful perspective. Keep what resonates and make the rest your own.", love: "Talk about the values that matter to you. Shared expectations can create a stronger foundation for connection.", career: "Advice from a mentor or established practice may help. Use it as a starting point, not a substitute for your own judgment." },
  { id: "lovers", name: "The Lovers", number: "VI", symbol: "♡", general: "Bring your choices closer to what you value. Alignment often begins with one honest decision.", love: "Choose openness and mutual respect. A meaningful connection makes room for both people to be themselves.", career: "Look for work that aligns with your values and strengths. A thoughtful choice can matter more than a quick win." },
  { id: "chariot", name: "The Chariot", number: "VII", symbol: "➳", general: "You can move forward without having every detail settled. Keep your attention on what you can guide today.", love: "A shared direction takes patience and clear communication. Move together only where both people feel heard.", career: "Steady focus can carry a goal forward. Break the journey into actions you can take and adjust along the way." },
  { id: "strength", name: "Strength", number: "VIII", symbol: "∞", general: "Gentleness is not the opposite of courage. Meet the moment with patience, including patience for yourself.", love: "A kind, honest response can be stronger than trying to control an outcome. Let care and self-respect coexist.", career: "Quiet persistence is a real strength. Take the next manageable step instead of demanding perfection from yourself." },
  { id: "hermit", name: "The Hermit", number: "IX", symbol: "☼", general: "A little space may help you hear your own thoughts. Step back briefly, then return with a clearer view.", love: "Make room for your own needs as well as the relationship. A calm pause can help you understand what you want.", career: "Independent reflection can clarify your next move. Seek advice if useful, but allow your own priorities to guide you." },
  { id: "wheel", name: "Wheel of Fortune", number: "X", symbol: "◉", general: "Some circumstances are shifting beyond your control. Stay flexible and notice the choices that remain yours.", love: "Relationships move through changing seasons. Respond to what is happening now rather than assuming the past will repeat.", career: "A change in routine or opportunity may invite a fresh perspective. Adapt where you can and keep your longer-term aims in view." },
  { id: "justice", name: "Justice", number: "XI", symbol: "⚖", general: "Look at the situation with fairness, including fairness toward yourself. A clear choice can follow an honest review.", love: "Be truthful about what feels reciprocal and respectful. Listen carefully before drawing conclusions.", career: "Review the facts and your commitments. A balanced decision is more useful than one made in haste." },
  { id: "hanged-man", name: "The Hanged Man", number: "XII", symbol: "⌁", general: "A pause is not always a setback. Try looking at the situation from a different angle before acting.", love: "Give a difficult conversation breathing room. A new perspective may emerge when neither person feels rushed.", career: "If progress feels paused, reassess the approach. A small change in perspective may uncover another route." },
  { id: "death", name: "Death", number: "XIII", symbol: "❧", general: "An ending can make space for change. Let go of what no longer serves you at a pace that feels safe and real.", love: "A relationship pattern may be ready to change. Name what you need, and allow the next chapter to take shape honestly.", career: "A chapter at work may be changing. Reflect on what you have learned and what you want to carry forward." },
  { id: "temperance", name: "Temperance", number: "XIV", symbol: "⋆", general: "Look for a sustainable middle ground. Small adjustments can bring more ease than an all-or-nothing choice.", love: "Patience and gentle compromise can help. Stay attentive to whether balance is mutual and comfortable.", career: "A measured pace can protect your energy and quality of work. Combine ideas thoughtfully instead of forcing a quick answer." },
  { id: "devil", name: "The Devil", number: "XV", symbol: "⛓", general: "Notice what feels limiting without judging yourself for it. Awareness can help you choose a small, freeing action.", love: "Check whether a habit or expectation is supporting your wellbeing. Honest boundaries can make more choice possible.", career: "Look at obligations that are draining your energy. Identify one practical boundary or conversation that could help." },
  { id: "tower", name: "The Tower", number: "XVI", symbol: "ϟ", general: "A surprise can unsettle what felt certain. Take care of what needs attention first, then reassess with fresh information.", love: "If an assumption has been shaken, slow down and speak plainly. You do not need to solve everything at once.", career: "Unexpected change can call for a reset. Focus on the facts and the immediate next step before planning further ahead." },
  { id: "star", name: "The Star", number: "XVII", symbol: "☆", general: "Let hope be gentle and practical. Rest, reconnect with what matters, and allow a little possibility back in.", love: "A sense of openness can return through small acts of trust and care. Let connection grow without demanding certainty.", career: "Reconnect with the work that feels meaningful. A modest, clear goal can help renew your sense of direction." },
  { id: "moon", name: "The Moon", number: "XVIII", symbol: "☽", general: "Not everything is clear yet. Give uncertainty space, verify assumptions, and avoid forcing a final answer too soon.", love: "Mixed feelings deserve a patient, honest look. Ask rather than assume, and give clarity time to arrive.", career: "If the full picture is unclear, gather more information before committing. Your next step can be exploratory, not final." },
  { id: "sun", name: "The Sun", number: "XIX", symbol: "☀", general: "Notice what is working and let yourself enjoy it. A little warmth can make the next step easier to see.", love: "Celebrate the moments of joy and openness you share. Appreciation can strengthen a connection without pressure.", career: "Recognize progress you have made. Confidence grounded in real effort can help you take on what comes next." },
  { id: "judgement", name: "Judgement", number: "XX", symbol: "♧", general: "A past experience may have something useful to teach you. Reflect without reducing yourself to an old decision.", love: "Consider what you have learned about the kind of connection you want. Let growth shape your next conversation.", career: "Review a past choice with compassion and clarity. Your experience can inform a new direction without defining you." },
  { id: "world", name: "The World", number: "XXI", symbol: "◎", general: "Take a moment to acknowledge how far you have come. Completion can be a gentle beginning in another form.", love: "Appreciate the growth a relationship or season has brought. Let the next chapter build on what you now understand.", career: "A milestone deserves recognition. Note what you have completed and choose what feels worthwhile to pursue next." }
];

const positions = ["Past", "Present", "Possibility"];
let selectedCategory = "general";
let selectedSpread = 1;
let shuffledDeck = [...cards];
let deckShuffled = false;

const dailyDate = document.querySelector("#daily-date");
const dailyCard = document.querySelector("#daily-card");
const dailyTitle = document.querySelector("#daily-title");
const dailyMeaning = document.querySelector("#daily-meaning");
const result = document.querySelector("#reading-result");
const status = document.querySelector("#interaction-status");

function localDateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function dailyIndex(date) {
  const key = localDateKey(date);
  let hash = 0;
  for (const character of key) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return hash % cards.length;
}

function makeCardMarkup(card) {
  return `<div class="tarot-card" role="img" aria-label="${card.name}, Major Arcana ${card.number}">
    <span class="card-number">${card.number}</span>
    <span class="card-art" aria-hidden="true">${card.symbol}</span>
    <span class="card-name">${card.name}</span>
  </div>`;
}

function showDailyCard() {
  const today = new Date();
  const card = cards[dailyIndex(today)];
  dailyDate.textContent = today.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  dailyCard.innerHTML = makeCardMarkup(card);
  dailyTitle.textContent = card.name;
  dailyMeaning.textContent = card.general;
}

function setPressed(buttons, activeButton) {
  for (const button of buttons) {
    const selected = button === activeButton;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  }
}

document.querySelector("#category-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  setPressed(document.querySelectorAll("[data-category]"), button);
});

document.querySelector(".spread-row").addEventListener("click", (event) => {
  const button = event.target.closest("[data-spread]");
  if (!button) return;
  selectedSpread = Number(button.dataset.spread);
  setPressed(document.querySelectorAll("[data-spread]"), button);
});

function shuffleDeck() {
  shuffledDeck = [...cards];
  for (let index = shuffledDeck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledDeck[index], shuffledDeck[swapIndex]] = [shuffledDeck[swapIndex], shuffledDeck[index]];
  }
  deckShuffled = true;
}

document.querySelector("#shuffle-button").addEventListener("click", () => {
  shuffleDeck();
  status.textContent = "Your deck is shuffled. Whenever you’re ready.";
});

function makeReflection(question, category, drawnCards) {
  if (!question) return "";
  const themes = drawnCards.map((card) => card.name).join(", ");
  const safeQuestion = question.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const prompts = {
    love: "Where could more honesty, care, or healthy space support you?",
    career: "What practical next step feels most aligned with your priorities?",
    general: "What part of this message feels useful to carry into your next step?"
  };
  return `For “${safeQuestion},” sit with ${themes}. ${prompts[category]}`;
}

function drawCards() {
  if (!deckShuffled) shuffleDeck();
  const drawn = shuffledDeck.slice(0, selectedSpread);
  const question = document.querySelector("#question").value.trim();
  const categoryLabels = { general: "A general reflection", love: "A reflection on love", career: "A reflection on career" };
  const cardsMarkup = drawn.map((card, index) => {
    const position = selectedSpread === 3 ? positions[index] : "Your card";
    return `<article class="result-card">
      ${makeCardMarkup(card)}
      <p class="position">${position}</p>
      <h4>${card.name}</h4>
      <p>${card[selectedCategory]}</p>
    </article>`;
  }).join("");
  const reflection = makeReflection(question, selectedCategory, drawn);
  result.innerHTML = `<div class="result-heading">
      <p class="eyebrow">${categoryLabels[selectedCategory]}</p>
      <h3>Your cards, your moment</h3>
      <p>${selectedSpread === 3 ? "Past · present · possibility" : "A little perspective for right now"}</p>
    </div>
    <div class="result-cards">${cardsMarkup}</div>
    ${reflection ? `<p class="reflection">${reflection}</p>` : ""}`;
  result.hidden = false;
  status.textContent = "Your cards are ready. Take what resonates.";
  deckShuffled = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#draw-button").addEventListener("click", drawCards);
showDailyCard();
