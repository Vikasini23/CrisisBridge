/**
 * SilentSignals - Core Logic
 * Handles stress input, mood selection,
 * calming responses, and localStorage persistence.
 */

/* -----------------------------
   1. ELEMENT SELECTION
----------------------------- */
const stressSlider = document.getElementById("stress-slider");
const moodButtons = document.querySelectorAll('div[role="group"] button');
const calmingMessage = document.getElementById("calming-message");

/* -----------------------------
   2. STATE VARIABLES
----------------------------- */
let selectedMood = null;

/* -----------------------------
   3. MESSAGE CONFIGURATION
----------------------------- */
const stressMessages = {
    low: "You're feeling calm. Stay present and enjoy this moment.",
    medium: "Take a short pause. A few slow breaths can help reset your mind.",
    high: "It's okay to feel overwhelmed. Inhale for 4 seconds… exhale for 6."
};

/* -----------------------------
   4. CORE FUNCTIONS
----------------------------- */

/**
 * Update calming message based on stress level
 */
function updateMessage(stressValue) {
    let message = "";

    if (stressValue <= 3) {
        message = stressMessages.low;
    } else if (stressValue <= 7) {
        message = stressMessages.medium;
    } else {
        message = stressMessages.high;
    }

    calmingMessage.textContent = message;
}

/**
 * Save stress and mood data to localStorage
 */
function saveData() {
    const data = {
        stress: stressSlider.value,
        mood: selectedMood,
        date: new Date().toLocaleDateString()
    };

    localStorage.setItem("silentSignalsData", JSON.stringify(data));
}

/**
 * Load saved data when page refreshes
 */
function loadSavedData() {
    const saved = localStorage.getItem("silentSignalsData");

    if (saved) {
        const data = JSON.parse(saved);

        stressSlider.value = data.stress;
        updateMessage(data.stress);

        if (data.mood) {
            calmingMessage.textContent =
                `Last time you felt ${data.mood}. You're doing the right thing by checking in.`;
        }
    }
}

/* -----------------------------
   5. EVENT LISTENERS
----------------------------- */

// Stress slider interaction
stressSlider.addEventListener("input", (e) => {
    const value = e.target.value;
    updateMessage(value);
    saveData();
});

// Mood button interaction
moodButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedMood = button.getAttribute("aria-label");

        calmingMessage.textContent =
            `You've expressed feeling ${selectedMood}. Pause and take one slow breath.`;

        saveData();

        // Small visual feedback
        button.style.transform = "scale(0.9)";
        setTimeout(() => {
            button.style.transform = "scale(1)";
        }, 150);
    });
});

/* -----------------------------
   6. INITIAL LOAD
----------------------------- */
window.addEventListener("DOMContentLoaded", () => {
    loadSavedData();
});
