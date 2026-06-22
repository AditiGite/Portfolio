document.addEventListener("DOMContentLoaded", () => {

const text = [
    "Aspiring Software Engineer",
    "Web Developer",
    "Android Developer",
    "IT Enthusiast"
];

    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";

    const typingElement =
        document.querySelector(".typing-text");

    function type() {

        if (!typingElement) return;

        currentText = text[count];

        letter =
            currentText.slice(0, ++index);

        typingElement.textContent = letter;

        if (letter.length === currentText.length) {

            setTimeout(() => {

                index = 0;

                count++;

                if (count === text.length) {
                    count = 0;
                }

            }, 1500);

        }

    }

    setInterval(type, 120);

});