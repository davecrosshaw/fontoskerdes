const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");
const container = document.getElementById("buttons");

function moveNoButton() {
    const maxX = container.clientWidth - noButton.offsetWidth;
    const maxY = container.clientHeight - noButton.offsetHeight;

    let randomX = Math.random() * maxX;
    let randomY = Math.random() * maxY;

    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
}

// Desktop (egér)
noButton.addEventListener("mouseenter", moveNoButton);

// Mobil (érintés)
noButton.addEventListener("touchstart", (e) => {
    e.preventDefault(); // ne "kattintson"
    moveNoButton();
});

yesButton.addEventListener("click", () => {
    document.body.innerHTML = `
        <h1 style="color:#cc0052">YAAAY 💖🥰</h1>
        <p>😘</p>
    `;
});
