
const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please!"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector(".no-button");
    const yesButton = document.querySelector(".yes-button");
    const mainImg = document.querySelector(".main-img");

    // Change message
    noButton.textContent = messages[messageIndex];

    messageIndex = (messageIndex + 1) % messages.length;

    // size
    const currentSize = parseFloat(
        window.getComputedStyle(yesButton).fontSize
    );

    yesButton.style.fontSize = `${currentSize * 1.5}px`;

    // Change image
    mainImg.src = "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExa2cwaDZyYnhxMmx2Z3N6bW00ZzE2amVwcDc1Z2IzM2Z0aGhsZzh1YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YXY1xRLgUE9n02YGc4/giphy.gif";
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}
