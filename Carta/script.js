
const envelope = document.getElementById("envelope");
const letter = document.getElementById("fullLetter");
const tapText = document.getElementById("tapText");

envelope.addEventListener("click", () => {

    const opened = envelope.classList.toggle("open");

    envelope.setAttribute(
        "aria-expanded",
        String(opened)
    );

    letter.classList.toggle("visible", opened);

    tapText.textContent = opened
        ? "Tu cartita está abierta 💜"
        : "Toca el sobre para abrir tu carta";

    if (opened) {
        setTimeout(() => {
            letter.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        }, 350);
    }

});
