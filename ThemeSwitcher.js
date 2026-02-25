// Element references
const twentySecondsBtn = document.getElementById("twentySecondsBtn");
const thirtySecondsBtn = document.getElementById("thirtySecondsBtn");
const fortySecondsBtn = document.getElementById("fortySecondsBtn");
const oneMinuteBtn = document.getElementById("oneMinuteBtn");
const timerText = document.getElementById("timerText");

// Timer variables
let secondsLeft = 0;
const timerCompletedText = "Your moment is complete";
let timerId = null;

// Clear any running timer safely
function clearPreviousTimers() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
}

// Update the timer display text, with singular/plural support
function updateTimerText(seconds) {
    timerText.textContent = seconds === 1 ? "1 second left" : `${seconds} seconds left`;
}

// Start the countdown timer
function startTimer() {
    if (secondsLeft > 1) {
        secondsLeft--;
        updateTimerText(secondsLeft);
    } else {
        clearPreviousTimers();
        timerText.textContent = timerCompletedText;
    }
}

// Setup and start timer
function setTimerAndShow() {
    updateTimerText(secondsLeft);
    timerId = setInterval(startTimer, 1000);
}

// Event handlers for each button
twentySecondsBtn.onclick = () => {
    secondsLeft = 20;
    clearPreviousTimers();
    setTimerAndShow();
};

thirtySecondsBtn.onclick = () => {
    secondsLeft = 30;
    clearPreviousTimers();
    setTimerAndShow();
};

fortySecondsBtn.onclick = () => {
    secondsLeft = 40;
    clearPreviousTimers();
    setTimerAndShow();
};

oneMinuteBtn.onclick = () => {
    secondsLeft = 60;
    clearPreviousTimers();
    setTimerAndShow();
};