const input = document.getElementById("photoInput");
const title = document.getElementById("uploadTitle");

const loadingScreen = document.getElementById("loadingScreen");
const resultScreen = document.getElementById("resultScreen");

const loadingMessages = [
  "Analyzing your vibes... ✨",
  "Scanning color frequencies... 🌈",
  "Determining chaos levels... 🤪",
  "Cross-referencing aura shades... 🔮",
  "Detecting seasonal palette energy... 🍂",
  "Processing your main-character aura... 🎬",
  "Consulting the fashion gods… 👑"
];

const finalMessages = [
  "2/10. You look like shit",
  "Yikes. Did you just get out of bed?",
  "I don't think there's a color that's...you.",
  "Sorry I can't analyze images of trash. unless...that was you?",
  "That's definitely...a picture.",
  "Ew, do you always look lik that?"
];

input.addEventListener("change", () => {
  if (!input.files.length) return;

  // STEP 1: Hide original page UI
  title.style.display = "none";
  input.style.display = "none";

  // STEP 2: Start loading screen
  loadingScreen.style.display = "block";

  let msgIndex = 0;
  loadingScreen.textContent = loadingMessages[msgIndex];

  // Rotate messages every 1.5 seconds
  const interval = setInterval(() => {
    msgIndex = (msgIndex + 1) % loadingMessages.length;
    loadingScreen.textContent = loadingMessages[msgIndex];
  }, 1500);

  // Stop after 10 seconds → Show final result
  setTimeout(() => {
    clearInterval(interval);

    loadingScreen.style.display = "none";

    const finalMsg =
      finalMessages[Math.floor(Math.random() * finalMessages.length)];

    // STEP 3: Show final message + Try Again button
    resultScreen.innerHTML = `
      <div style="font-size: 26px; margin-bottom: 20px;">${finalMsg}</div>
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

  }, 10000); // 10-second total loading time
});
