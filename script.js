
// ===== GET ELEMENTS FROM THE PAGE =====
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const heartsContainer = document.querySelector(".hearts");
const music = document.getElementById("bgMusic");

// ===== YES BUTTON SIZE CONTROL =====
let yesSize = 1;

// ===== FUNCTION: MOVE NO BUTTON & GROW YES =====
function moveNoButton() {
    // Move No button
    const x = Math.random() * 200;
    const y = Math.random() * 200;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // Grow Yes button
    yesSize += 0.15;
    yesBtn.style.transform = `scale(${yesSize})`;
}

// Mouse + Touch support
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// ===== YES BUTTON CLICK MESSAGE =====
yesBtn.addEventListener("click", () => {
    message.innerText = "Yay! 💕 I knew you would say yes 😍";
});

// ===== FLOATING HEART ANIMATION =====
setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}, 400);

// ===== BACKGROUND MUSIC (STARTS ON FIRST CLICK) =====
document.body.addEventListener(
    "click",
    () => {
        music.play();
    },
    { once: true }
);
