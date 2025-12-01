// Fade lines in gallery.html
window.onload = () => {
    const lines = document.querySelectorAll(".line");
    lines.forEach((line, i) => {
        setTimeout(() => { line.classList.remove("hidden"); }, i * 1200);
    });
};

// NO button runs away
const noBtn = document.getElementById("noBtn");
if (noBtn) {
    noBtn.onmouseover = function () {
        noBtn.style.position = "absolute";
        noBtn.style.left = Math.random() * 70 + "%";
        noBtn.style.top = Math.random() * 70 + "%";
    };
}

// YES button success
function showSuccess() {
    document.querySelector(".proposal-box").style.display = "none";
    document.getElementById("success-message").classList.remove("hidden");
}

// Hearts animation
const canvas = document.getElementById("hearts");
if (canvas) {
    const ctx = canvas.getContext("2d");
    let hearts = [];

    function createHeart() {
        hearts.push({
            x: Math.random() * canvas.width,
            y: canvas.height + 20,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 1 + 0.5
        });
    }

    function drawHearts() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hearts.forEach((h, i) => {
            ctx.fillStyle = "rgba(255, 80, 200, 0.8)";
            ctx.beginPath();
            ctx.arc(h.x, h.y, h.size, 0, Math.PI * 2);
            ctx.fill();
            h.y -= h.speed;
            if (h.y < -10) hearts.splice(i, 1);
        });
    }

    setInterval(createHeart, 200);
    setInterval(drawHearts, 16);
}
