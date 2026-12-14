const tipsData = [
  // FREE TIPS (Always visible on main page)
  {
    id: 1,
    tier: "free",
    league: "Premier League",
    match: "Arsenal vs Brighton",
    market: "1X2",
    pick: "Home Win (Arsenal)",
    odds: "1.65",
    confidence: "High"
  },
  {
    id: 2,
    tier: "free",
    league: "La Liga",
    match: "Real Betis vs Real Sociedad",
    market: "BTTS",
    pick: "Both Teams to Score - Yes",
    odds: "1.82",
    confidence: "Medium"
  },
  {
    id: 3,
    tier: "free",
    league: "Bundesliga",
    match: "Bayer Leverkusen vs Stuttgart",
    market: "Over 2.5",
    pick: "Over 2.5 Total Goals",
    odds: "1.70",
    confidence: "High"
  },
  {
    id: 4,
    tier: "free",
    league: "Serie A",
    match: "Atalanta vs Fiorentina",
    market: "Over 2.5",
    pick: "Over 2.5 Total Goals",
    odds: "1.78",
    confidence: "Medium"
  },

  // VIP TIPS (Hidden until VIP Subscription is clicked)
  {
    id: 5,
    tier: "vip",
    league: "Premier League",
    match: "Liverpool vs Chelsea",
    market: "1X2",
    pick: "Home Win & Over 2.5 Goals",
    odds: "2.45",
    confidence: "VIP High"
  },
  {
    id: 6,
    tier: "vip",
    league: "Serie A",
    match: "AC Milan vs Napoli",
    market: "BTTS",
    pick: "BTTS & Over 2.5 Goals",
    odds: "2.30",
    confidence: "VIP High"
  },
  {
    id: 7,
    tier: "vip",
    league: "La Liga",
    match: "Atletico Madrid vs Villarreal",
    market: "1X2",
    pick: "Home Win (Atletico Madrid)",
    odds: "2.15",
    confidence: "VIP High"
  },
  {
    id: 8,
    tier: "vip",
    league: "Ligue 1",
    match: "Monaco vs Lyon",
    market: "Over 2.5",
    pick: "Over 3.5 Total Goals",
    odds: "2.60",
    confidence: "VIP Value"
  }
];

const tipsListEl = document.getElementById("tips-list");
const vipTipsListEl = document.getElementById("vip-tips-list");
const vipSectionEl = document.getElementById("vip-section");
const vipBtn = document.getElementById("vip-btn");
const freeOddsBtn = document.getElementById("free-odds-btn");
const freeOverBtn = document.getElementById("free-over-btn");
const filterButtons = document.querySelectorAll(".filter-btn");
const selectPlanButtons = document.querySelectorAll(".select-plan-btn");
const selectedPlanMsg = document.getElementById("selected-plan-msg");
const directChatBtn = document.getElementById("direct-chat-btn");
const yearEl = document.getElementById("year");
const dateEl = document.getElementById("today-date");

yearEl.textContent = new Date().getFullYear();
dateEl.textContent = new Date().toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric"
});

// Render ONLY free tips
function renderFreeTips(selectedMarket) {
  tipsListEl.innerHTML = "";

  for (let i = 0; i < tipsData.length; i++) {
    const tip = tipsData[i];

    if (tip.tier === "free" && (selectedMarket === "all" || tip.market === selectedMarket)) {
      const card = document.createElement("article");
      card.className = "tip-card";
      card.innerHTML = `
        <div class="tip-league">${tip.league}</div>
        <div class="tip-match">${tip.match}</div>
        <div class="tip-pick">Pick: ${tip.pick}</div>
        <div class="tip-meta">Odds: <strong>${tip.odds}</strong> | Confidence: ${tip.confidence}</div>
      `;
      tipsListEl.appendChild(card);
    }
  }

  if (tipsListEl.innerHTML === "") {
    tipsListEl.innerHTML = "<p>No free predictions available for this market right now.</p>";
  }
}

// Render VIP high-odds tips inside the VIP section
function renderVipTips() {
  vipTipsListEl.innerHTML = "";

  for (let i = 0; i < tipsData.length; i++) {
    const tip = tipsData[i];

    if (tip.tier === "vip") {
      const card = document.createElement("article");
      card.className = "tip-card vip-card";
      card.innerHTML = `
        <div class="tip-league">${tip.league} • VIP</div>
        <div class="tip-match">${tip.match}</div>
        <div class="tip-pick">Pick: ${tip.pick}</div>
        <div class="tip-meta">Odds: <strong>${tip.odds}</strong> | Confidence: ${tip.confidence}</div>
      `;
      vipTipsListEl.appendChild(card);
    }
  }
}

// Open/Close VIP Subscription section
vipBtn.addEventListener("click", function () {
  const isHidden = vipSectionEl.hasAttribute("hidden");

  if (isHidden) {
    vipSectionEl.removeAttribute("hidden");
    vipBtn.classList.add("active");
    freeOddsBtn.classList.remove("active");
    freeOverBtn.classList.remove("active");
    renderVipTips();
    vipSectionEl.scrollIntoView({ behavior: "smooth" });
  } else {
    vipSectionEl.setAttribute("hidden", "");
    vipBtn.classList.remove("active");
  }
});

// Quick Access: Free Odds
freeOddsBtn.addEventListener("click", function () {
  vipSectionEl.setAttribute("hidden", "");
  vipBtn.classList.remove("active");
  freeOddsBtn.classList.add("active");
  freeOverBtn.classList.remove("active");
  renderFreeTips("all");
});

// Quick Access: Free Over
freeOverBtn.addEventListener("click", function () {
  vipSectionEl.setAttribute("hidden", "");
  vipBtn.classList.remove("active");
  freeOverBtn.classList.add("active");
  freeOddsBtn.classList.remove("active");
  renderFreeTips("Over 2.5");
});

// When a client chooses Daily, Weekly, or Monthly VIP
for (let i = 0; i < selectPlanButtons.length; i++) {
  selectPlanButtons[i].addEventListener("click", function () {
    const chosenPlan = this.getAttribute("data-plan");
    selectedPlanMsg.removeAttribute("hidden");
    selectedPlanMsg.innerHTML = `Selected: <strong>${chosenPlan}</strong>. Tap <strong>Direct Chat</strong> at the bottom right to confirm payment.`;

    // Automatically pre-fill the Direct Chat WhatsApp message with their chosen plan
    const encodedMsg = encodeURIComponent(`Hello Kelvin Tips, I want to subscribe to ${chosenPlan}.`);
    directChatBtn.href = `https://wa.me/256700000000?text=${encodedMsg}`;
  });
}

// Filter buttons for Free Tips
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");

    const market = this.getAttribute("data-market");
    renderFreeTips(market);
  });
}

// Start with only Free Tips visible
renderFreeTips("all");

const WALLET_STORAGE_KEY = "kelvinTipsWalletBalance";
const DEFAULT_BALANCE = 25000; // Starting demo balance in UGX

const checkoutBoxEl = document.getElementById("checkout-box");
const phoneInputEl = document.getElementById("phone-input");
const confirmPayBtn = document.getElementById("confirm-pay-btn");
const paymentStatusEl = document.getElementById("payment-status-msg");
const walletDisplayEl = document.getElementById("wallet-display");

let pendingPlan = null;

function getWalletBalance() {
  const saved = localStorage.getItem(WALLET_STORAGE_KEY);
  const parsed = Number(saved);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_BALANCE;
}

function setWalletBalance(newBalance) {
  localStorage.setItem(WALLET_STORAGE_KEY, String(newBalance));
  updateWalletUI();
}

function formatUGX(amount) {
  return `UGX ${amount.toLocaleString("en-US")}`;
}

function updateWalletUI() {
  if (walletDisplayEl) {
    walletDisplayEl.textContent = `Balance: ${formatUGX(getWalletBalance())}`;
  }
}

function showPaymentMessage(message, isSuccess) {
  paymentStatusEl.removeAttribute("hidden");
  paymentStatusEl.textContent = message;
  paymentStatusEl.className = isSuccess
    ? "payment-status payment-success"
    : "payment-status payment-error";
}

// Clean and validate Ugandan/general phone numbers (digits only, 9 to 13 digits)
function normalizePhone(rawPhone) {
  return rawPhone.replace(/\D/g, "");
}

// When a client chooses Daily, Weekly, or Monthly VIP
for (let i = 0; i < selectPlanButtons.length; i++) {
  selectPlanButtons[i].addEventListener("click", function () {
    const planName = this.getAttribute("data-plan");
    const planAmount = Number(this.getAttribute("data-price"));

    pendingPlan = { name: planName, amount: planAmount };

    checkoutBoxEl.removeAttribute("hidden");
    selectedPlanMsg.innerHTML = `Selected: <strong>${planName}</strong> — Amount to deduct: <strong>${formatUGX(planAmount)}</strong>.`;
    paymentStatusEl.setAttribute("hidden", "");
    phoneInputEl.focus();
  });
}

// Deduct money when user enters phone number and clicks Pay & Subscribe
confirmPayBtn.addEventListener("click", function () {
  if (!pendingPlan) {
    showPaymentMessage("Please select a VIP plan first.", false);
    return;
  }

  const cleanPhone = normalizePhone(phoneInputEl.value);
  if (cleanPhone.length < 9 || cleanPhone.length > 13) {
    showPaymentMessage("Please enter a valid phone number (e.g. 0772123456).", false);
    phoneInputEl.focus();
    return;
  }

  const currentBalance = getWalletBalance();
  if (currentBalance < pendingPlan.amount) {
    showPaymentMessage(
      `Insufficient balance (${formatUGX(currentBalance)}). You need ${formatUGX(pendingPlan.amount)} for ${pendingPlan.name}.`,
      false
    );
    return;
  }

  const updatedBalance = currentBalance - pendingPlan.amount;
  setWalletBalance(updatedBalance);

  showPaymentMessage(
    `Paid ${formatUGX(pendingPlan.amount)} for ${pendingPlan.name} from ${cleanPhone}. New balance: ${formatUGX(updatedBalance)}.`,
    true
  );

  const encodedMsg = encodeURIComponent(
    `Hello Kelvin Tips, I have subscribed to ${pendingPlan.name} using number ${cleanPhone}.`
  );
  directChatBtn.href = `https://wa.me/256700000000?text=${encodedMsg}`;
});

// Initialize balance on page load
updateWalletUI();