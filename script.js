// SCRIPT.JS

const heart = document.querySelector(".heart");
const message = document.querySelector(".message");

if (heart && message) {
  heart.addEventListener("click", () => {
    heart.classList.toggle("active");

    if (heart.classList.contains("active")) {
      message.textContent = "❤️ Siempre contigo ❤️";
    } else {
      message.textContent = "Haz clic en el corazón";
    }
  });
ddvd dfaede
function createHearts() {
  const h = document.createElement("div");

  h.className = "floating-heart";
  h.innerHTML = "❤️";

  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = (3 + Math.random() * 3) + "s";

  document.body.appendChild(h);

  setTimeout(() => {
    h.remove();
  }, 6000);
}

setInterval(createHearts, 800);