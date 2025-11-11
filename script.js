// ==================== ELEMENTOS ====================
const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spin');
const colorName = document.getElementById('colorName');
const charDisplay = document.getElementById('character-display');
const charImg = document.getElementById('character-img');
const resetBtn = document.getElementById('resetTokens');
const tokens = document.querySelectorAll('.token');
const boardContainer = document.querySelector('.board-container');
const resultBox = document.getElementById('result');

let deg = 0;
let placedTokens = [];

// ==================== COLORES Y PERSONAJES ====================
const colorCharacters = {
  "Rojo ❤️": "img/personaje2.png",
  "Amarillo 💛": "img/personaje3.png",
  "Azul 💙": "img/personaje4.png",
  "Morado 💜": "img/personaje1.png"
};

function colorFromAngle(angle) {
  if (angle >= 0 && angle < 90) return "Rojo ❤️";
  if (angle >= 90 && angle < 180) return "Amarillo 💛";
  if (angle >= 180 && angle < 270) return "Azul 💙";
  return "Morado 💜";
}

// ==================== RULETA SUAVE ====================
spinBtn.addEventListener('click', () => {
  spinBtn.disabled = true;
  wheel.style.boxShadow = "0 18px 60px rgba(0,0,0,0.22)";

  const extraTurns = 5 + Math.random() * 3;
  const finalAngle = Math.random() * 360;
  const totalRotation = extraTurns * 360 + finalAngle;
  const duration = 4500;
  const start = performance.now();
  const initialRotation = deg % 360;

  function animate(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentRotation = initialRotation + eased * totalRotation;
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      deg = currentRotation;
      const final = deg % 360;
      const color = colorFromAngle((360 - final) % 360);
      showResult(color);
      showCharacterOverlay(color);
      wheel.style.boxShadow = "";
      spinBtn.disabled = false;
    }
  }

  requestAnimationFrame(animate);
});

// ==================== RESULTADO Y PERSONAJE ====================
function showResult(color) {
  colorName.textContent = color;
  const bg = {
    "Rojo ❤️": "#ff6b6b",
    "Amarillo 💛": "#ffd966",
    "Azul 💙": "#6fb3ff",
    "Morado 💜": "#c39bd3"
  }[color] || "#ffffff";
  resultBox.style.background = bg;
  resultBox.style.transform = "translateY(-6px)";
  setTimeout(() => resultBox.style.transform = "translateY(0)", 300);
}

function showCharacterOverlay(color) {
  const src = colorCharacters[color];
  if (!src) return;
  charImg.src = src;
  charDisplay.classList.add('active');
  setTimeout(() => charDisplay.classList.remove('active'), 3500);
}

// ==================== FICHAS (LIBRES Y MÓVILES) ====================
tokens.forEach(token => {
  token.addEventListener('pointerdown', e => {
    e.preventDefault();
    startTokenMove(e, token);
  });
});

function startTokenMove(e, token) {
  const clone = token.cloneNode(true);
  clone.classList.add('placed-token');
  document.body.appendChild(clone);
  placedTokens.push(clone);

  let offsetX = e.offsetX;
  let offsetY = e.offsetY;

  moveAt(e.pageX, e.pageY);

  function moveAt(pageX, pageY) {
    clone.style.left = pageX - offsetX + 'px';
    clone.style.top = pageY - offsetY + 'px';
  }

  function onMove(ev) {
    moveAt(ev.pageX, ev.pageY);
  }

  function onUp() {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);

    // permitir mover de nuevo
    clone.addEventListener('pointerdown', e => {
      e.preventDefault();
      offsetX = e.offsetX;
      offsetY = e.offsetY;
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
    });
  }

  document.addEventListener('pointermove', onMove);
  document.addEventListener('pointerup', onUp);
}

// ==================== RECOLOCAR FICHAS ====================
resetBtn.addEventListener('click', () => {
  placedTokens.forEach(t => t.remove());
  placedTokens = [];
  colorName.textContent = '---';
  resultBox.style.background = '';
});