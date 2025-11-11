const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const lop = document.getElementById("cleiton");

// Função de salto
function jump() {
  if (!dino.classList.contains("jump")) {
    dino.classList.add("jump");

    setTimeout(() => {
      dino.classList.remove("jump");
    }, 600); // duração da animação
  }
}

// Detecta tecla pressionada
document.addEventListener("keydown", jump);

// Colisão
let checkCollision = setInterval(() => {
  const dinoRect = dino.getBoundingClientRect();
  const cactusRect = cactus.getBoundingClientRect();

  const overlap = !(
    dinoRect.top > cactusRect.bottom ||
    dinoRect.bottom < cactusRect.top ||
    dinoRect.right < cactusRect.left ||
    dinoRect.left > cactusRect.right
  );

  if (overlap) {
    // Fim de jogo
    alert("💥 Game Over!");

    // Parar animação e esconder cacto
    cactus.style.animation = "none";
    cactus.style.display = "none";

    // Parar verificação de colisão
    clearInterval(checkCollision);

    // Reiniciar após 2 segundos
    setTimeout(() => {
      cactus.style.display = "block";
      cactus.style.animation = "cactusMove 1.5s infinite linear";

      // Reiniciar verificação
      checkCollision = setInterval(() => {
        const dinoRect = dino.getBoundingClientRect();
        const cactusRect = cactus.getBoundingClientRect();

        const overlap = !(
          dinoRect.top > cactusRect.bottom ||
          dinoRect.bottom < cactusRect.top ||
          dinoRect.right < cactusRect.left ||
          dinoRect.left > cactusRect.right
        );

        if (overlap) {
          alert("💥 Game Over!");
          cactus.style.animation = "none";
          cactus.style.display = "none";
          clearInterval(checkCollision);
        }
      }, 10);
    }, 2000);
  }
}, 10);

// Música
lop.autoplay = true;
lop.muted = true;
lop.play();

document.addEventListener("click", () => {
  lop.muted = false;
  lop.play();
}, { once: true });