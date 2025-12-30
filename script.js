/* ===== DATE & TIME LOCK ===== */

// Set opening time: Jan 1, 12:00 AM (midnight)
const OPEN_DATE = new Date("2026-01-01T00:00:00");

// TEST MODE (IMPORTANT)
// true  = opens now (for you)
// false = real Jan 1 lock
const TEST_MODE = false;

if (!TEST_MODE) {
    const now = new Date();

    if (now < OPEN_DATE) {
        document.body.innerHTML = `
      <div style="
        height:100vh;
        display:flex;
        align-items:center;
        justify-content:center;
        text-align:center;
        font-family:Poppins,sans-serif;
        background:linear-gradient(135deg,#ffdde1,#ee9ca7);
        color:#5a1a2c;
        padding:20px;
      ">
        <div>
          <h2>⏳ This surprise opens on</h2>
          <h1>Jan 1 · 12:00 AM ❤️</h1>
          <p>Please come back then</p>
        </div>
      </div>
    `;
    }
}

/* ===== SETTINGS ===== */
const PASSWORD = "potti";
/* ==================== */

/* PASSWORD CHECK */
function checkPassword() {
    const input = document.getElementById("password").value.toLowerCase();
    if (input === PASSWORD) {
        document.getElementById("lock").style.display = "none";
        document.getElementById("gameSection").style.display = "block";
    } else {
        document.getElementById("error").innerText = "Wrong answer 💔";
    }
}

/* MATCHING GAME */
const letters = ["K", "R", "I", "S", "H", "N", "A"];
const adjectives = {
    K: "Kind 💖",
    R: "Reliable 🤍",
    I: "Inspiring ✨",
    S: "Supportive 🫶",
    H: "Honest 🌸",
    N: "Natural💞",
    A: "Always mine ❤️"
};

let cards = [...letters, ...letters].sort(() => 0.5 - Math.random());
let first = null, second = null, lock = false, matched = 0;

const game = document.getElementById("game");
const message = document.getElementById("message");

cards.forEach(letter => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = "💗";
    card.dataset.letter = letter;

    card.onclick = () => {
        if (lock || card.classList.contains("flipped")) return;

        card.classList.add("flipped");
        card.textContent = letter;

        if (!first) {
            first = card;
        } else {
            second = card;
            lock = true;

            if (first.dataset.letter === second.dataset.letter) {
                message.textContent = "You are " + adjectives[letter];
                matched++;

                setTimeout(() => {
                    first.classList.add("hidden");
                    second.classList.add("hidden");
                    reset();
                }, 600);

                if (matched === letters.length) {
                    setTimeout(() => {
                        document.getElementById("gameSection").style.display = "none";
                        document.getElementById("listenSlide").style.display = "block";
                    }, 800);
                }
            } else {
                setTimeout(() => {
                    first.textContent = "💗";
                    second.textContent = "💗";
                    first.classList.remove("flipped");
                    second.classList.remove("flipped");
                    reset();
                }, 800);
            }
        }
    };

    game.appendChild(card);
});

function reset() {
    first = null;
    second = null;
    lock = false;
}

/* SONG + LYRICS */
function playSong() {
    // switch slides
    document.getElementById("listenSlide").style.display = "none";
    document.getElementById("songSlide").style.display = "block";

    const song = document.getElementById("song");
    const lyricLines = document.querySelectorAll("#lyrics p");

    song.play();

    // lyrics animation
    lyricLines.forEach((line, index) => {
        setTimeout(() => {
            line.style.display = "block";
            setTimeout(() => {
                line.style.opacity = 1;
            }, 50);
        }, index * 4000);
    });

    // after lyrics → show New Year slide
    setTimeout(() => {
        document.getElementById("songSlide").style.display = "none";
        document.getElementById("final").style.display = "block";

        const newYearLines = document.querySelectorAll("#newYearText p");

        newYearLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.display = "block";
                setTimeout(() => {
                    line.style.opacity = 1;
                }, 50);
            }, index * 2500);
        });

    }, lyricLines.length * 4000 + 2000);
}
