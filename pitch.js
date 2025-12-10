const title = document.getElementById("pitchTitle");
const instructions = document.getElementById("pitchInstructions");

const audioInput = document.getElementById("audioInput");
const uploadSection = document.getElementById("uploadSection");

const recordBtn = document.getElementById("recordBtn");
const stopBtn = document.getElementById("stopBtn");
const recordStatus = document.getElementById("recordStatus");

const loadingScreen = document.getElementById("loadingScreen");
const resultScreen = document.getElementById("resultScreen");

let mediaRecorder = null;
let chunks = [];
let stream = null;

// Loading + result messages
const loadingMessages = [
  "Tuning your vocal cords... 🎚️",
  "Comparing you to Ariana and Adele... 🎙️",
  "Measuring vibrato sass levels... 💅",
  "Auto-tuning your soul... ✨",
  "Checking if you’re Broadway or shower-only... 🚿",
  "Pitch-aligning your main-character energy... 🎭"
];

const pitchResults = [
  "You sound like crap.",
  "That's practically ear-rape.",
  "I asked for singing, not squealing.",
  "Please stop. Just... please stop.",
  "You might need a new hobby."
];

// NEW: random “stop singing” screen messages
const stopMessages = [
  "🚨 STOP SINGING. IMMEDIATELY. 🚨",
  "🚨 VOCAL EMERGENCY. PLEASE DESIST. 🚨",
  "🚨 THIS IS A CRY FOR HELP. STOP. 🚨",
  "🚨 MIC HAS FILED A NO-CONTACT ORDER. 🚨",
  "🚨 SYSTEM OVERLOAD: TOO MUCH CHAOS. 🚨"
];

// Trigger analysis (same vibe as color page)
function startAnalysis() {
  // 20% chance to interrupt
  const chance = Math.random();
  if (chance < 0.4) {
    // Hide everything
    title.style.display = "none";
    instructions.style.display = "none";
    uploadSection.style.display = "none";
    recordBtn.style.display = "none";
    stopBtn.style.display = "none";
    recordStatus.style.display = "none";
    loadingScreen.style.display = "none";
    resultScreen.style.display = "none";

    // Pick a random stop message
    const stopText = stopMessages[Math.floor(Math.random() * stopMessages.length)];

    // BREAK THE SCREEN
    document.body.innerHTML = `
      <div style="
        font-family: Arial, sans-serif;
        background-color: black;
        color: red;
        height: 100vh;
        display: flex;
        font-size: 50px;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 20px;
        ">
        ${stopText}
      </div>
    `;

    // After 2.5 seconds → restore page by reloading
    setTimeout(() => {
      location.reload();
    }, 2500);

    return; // END FUNCTION EARLY (no analysis)
  }

  // ---------- NORMAL FLOW BELOW THIS LINE ----------

  title.style.display = "none";
  instructions.style.display = "none";
  uploadSection.style.display = "none";
  recordBtn.style.display = "none";
  stopBtn.style.display = "none";
  recordStatus.style.display = "none";

  loadingScreen.style.display = "block";

  // Start from a RANDOM loading message
  let msgIndex = Math.floor(Math.random() * loadingMessages.length);
  loadingScreen.textContent = loadingMessages[msgIndex];

  const interval = setInterval(() => {
    msgIndex = (msgIndex + 1) % loadingMessages.length;
    loadingScreen.textContent = loadingMessages[msgIndex];
  }, 1500);

  setTimeout(() => {
    clearInterval(interval);
    loadingScreen.style.display = "none";

    // Final result is already random ✨
    const result =
      pitchResults[Math.floor(Math.random() * pitchResults.length)];

    resultScreen.innerHTML = `
      <div style="font-size: 24px; margin-bottom: 20px;">
        ${result}
      </div>
      <button id="tryAgainBtn"
        style="
          padding: 12px 20px;
          border: none;
          background-color: #6F5FFF;
          color: white;
          border-radius: 10px;
          font-size: 18px;
          cursor: pointer;
        ">
        Try Again
      </button>
    `;

    resultScreen.style.display = "block";

    document.getElementById("tryAgainBtn").onclick = () => {
      location.reload();
    };

  }, 10000);
}

// Handle audio file upload
audioInput.addEventListener("change", () => {
  if (!audioInput.files.length) return;
  // We’re not actually analyzing – just triggering the flow
  startAnalysis();
});

// Handle recording
recordBtn.addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    chunks = [];

    mediaRecorder.ondataavailable = (e) => {
      chunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      // If you ever want to use the recording:
      // const blob = new Blob(chunks, { type: 'audio/webm' });
      // const audioURL = URL.createObjectURL(blob);

      startAnalysis();
    };

    mediaRecorder.start();
    recordStatus.textContent = "Recording... sing your heart out 🎶";
    recordStatus.style.display = "block";

    recordBtn.disabled = true;
    stopBtn.disabled = false;
  } catch (err) {
    console.error("Microphone access denied or error:", err);
    recordStatus.textContent =
      "Could not access microphone. Check your browser permissions. 😔";
    recordStatus.style.display = "block";
  }
});

stopBtn.addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    stopBtn.disabled = true;
    recordStatus.textContent = "Recording stopped. Analyzing... 👀";
  }
});
