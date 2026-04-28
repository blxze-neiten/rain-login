// ================= RAIN EFFECT =================
const canvas = document.getElementById('rainfall');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const raindrops = [];

function createRaindrop() {
    const x = Math.random() * canvas.width;
    const y = -10;
    const speed = Math.random() * 5 + 2;
    const length = Math.random() * 20 + 10;

    raindrops.push({ x, y, speed, length });
}

function updateRaindrops() {
    for (let i = 0; i < raindrops.length; i++) {
        let drop = raindrops[i];

        drop.y += drop.speed;

        if (drop.y > canvas.height) {
            raindrops.splice(i, 1);
            i--;
        }
    }
}

function drawRaindrops() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "cyan";
    ctx.lineWidth = 2;

    for (let drop of raindrops) {
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.stroke();
    }
}

function animate() {
    createRaindrop();
    updateRaindrops();
    drawRaindrops();
    requestAnimationFrame(animate);
}

animate();

// ================= FORM TOGGLE =================
const registerForm = document.querySelector(".register-form");
const loginForm = document.querySelector(".login-form");

document.querySelectorAll(".message a").forEach(link => {
    link.addEventListener("click", () => {
        registerForm.style.display =
            registerForm.style.display === "block" ? "none" : "block";
        loginForm.style.display =
            loginForm.style.display === "none" ? "block" : "none";
    });
});