
const unlockDate = new Date("2026-12-25T00:00:00-05:00").getTime();

const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

let unlocked = false;

// Cambiar de pantalla
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

// Contador regresivo
function updateCountdown() {
    const now = Date.now();
    const difference = unlockDate - now;

    if (difference <= 0) {
        unlocked = true;

        document.getElementById("countdown").style.display = "none";
        giftMessage.textContent =
            "¡Llegó la Navidad, mi amor! Ahora sí puedes abrir tu regalo ❤️";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Abrir regalo
giftButton.addEventListener("click", () => {

    if (Date.now() < unlockDate) {
        alert("¡Todavía no es hora, mi amor! ❤️\n\nTu regalo estará listo para abrir en Navidad.");
        return;
    }

    showScreen("letter");
    startLetter();
});

// Carta que se escribe sola
const message = `Mi amor:

Esta Navidad quería prepararte algo diferente, algo que pudieras guardar como un recuerdo especial.

Quiero que sepas lo importante que eres para mí y lo feliz que me hace compartir momentos contigo.

Gracias por cada sonrisa, cada abrazo y cada instante que hemos vivido juntos.

Te amo muchísimo mi reina. ❤️`;

let letterIndex = 0;

function startLetter() {
    const element = document.getElementById("typedMessage");
    const continueButton = document.getElementById("toGallery");

    element.textContent = "";
    continueButton.hidden = true;
    letterIndex = 0;

    const typing = setInterval(() => {
        if (letterIndex < message.length) {
            element.textContent += message.charAt(letterIndex);
            letterIndex++;
        } else {
            clearInterval(typing);
            continueButton.hidden = false;
        }
    }, 45);
}

// Navegación
document.getElementById("toGallery").addEventListener("click", () => {
    showScreen("gallery");
});

document.getElementById("toFinal").addEventListener("click", () => {
    showScreen("final");
});

document.getElementById("toCoupon").addEventListener("click", () => {
    showScreen("coupon");
});
