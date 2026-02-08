// ===============================
// Screen Elements
// ===============================
const selectScreen = document.getElementById("screen-select");
const resultScreen = document.getElementById("screen-result");

// Text Elements
const elevatorText = document.getElementById("elevatorText");
const etaText = document.getElementById("etaText");
const doneBtn = document.getElementById("doneBtn");

// Deck Buttons
const buttons = document.querySelectorAll(".deck-grid button");

// Elevator Labels (demo subset)
const elevators = ["A", "B", "C", "D"];

// ===============================
// Ship Assumptions (Simulation)
// ===============================
const TOTAL_ELEVATORS = 38; // Total elevators on the ship
const AVG_SECONDS_PER_DECK = 4; // Average time to travel one deck
const STOP_DELAY_SECONDS = 10; // Base delay for stops (doors opening/closing)

// ===============================
// Traffic Simulation
// ===============================
function getTrafficLevel() {
  const rand = Math.random();

  if (rand < 0.5) return "low";      // 50% chance
  if (rand < 0.8) return "medium";   // 30% chance
  return "high";                     // 20% chance
}

function trafficMultiplier(level) {
  switch (level) { // Adjust multipliers as needed
    case "low":
      return 1; // No change for low traffic
    case "medium": 
      return 1.7; // Increased multiplier for medium traffic
    case "high":
      return 3; // Significant increase for high traffic
    default:
      return 1;
  }
}

// ===============================
// Elevator Assignment + ETA
// ===============================
function assignElevator(deck) {
  const elevator = elevators[Math.floor(Math.random() * elevators.length)];

  // Simulate where the elevator currently is
  const currentDeck = Math.floor(Math.random() * 18) + 1; // Decks 1-18
  const targetDeck = Number(deck); // Requested deck
  const deckDistance = Math.abs(targetDeck - currentDeck);

  const traffic = getTrafficLevel(); // Simulated traffic condition
  const multiplier = trafficMultiplier(traffic); // Get multiplier based on traffic

  const travelTime = deckDistance * AVG_SECONDS_PER_DECK; // Time to travel between decks
  const stopDelay = STOP_DELAY_SECONDS * multiplier; // Adjusted stop delay
  const randomVariance = Math.random() * 15; // Random variance to simulate unpredictability

  const totalSeconds = Math.floor(
    (travelTime + stopDelay + randomVariance) * multiplier
  );

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  elevatorText.textContent = `Elevator ${elevator}`;
  etaText.textContent = `ETA: ${minutes} min ${seconds} sec (${traffic} traffic)`;
}

// ===============================
// Event Listeners
// ===============================
buttons.forEach(button => {
  button.addEventListener("click", () => {
    assignElevator(button.dataset.deck);
    selectScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
  });
});

doneBtn.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  selectScreen.classList.remove("hidden");
});

