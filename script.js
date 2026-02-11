let flashcards = JSON.parse(localStorage.getItem("cards")) || [
    { word: "Hello", meaning: "Hola" },
    { word: "Thank You", meaning: "Gracias" },
    { word: "Good Night", meaning: "Buenas Noches" }
];

let index = 0;

function saveData() {
    localStorage.setItem("cards", JSON.stringify(flashcards));
}

function updateCard() {
    if (flashcards.length === 0) {
        document.getElementById("word").innerText = "No Cards Available";
        document.getElementById("meaning").innerText = "";
        document.getElementById("progress").innerText = "";
        return;
    }

    document.getElementById("word").innerText = flashcards[index].word;
    document.getElementById("meaning").innerText = "Click Show Answer";
    document.getElementById("progress").innerText =
        "Card " + (index + 1) + " of " + flashcards.length;
}

function showMeaning() {
    if (flashcards.length > 0) {
        document.getElementById("meaning").innerText =
            flashcards[index].meaning;
    }
}

function nextCard() {
    if (index < flashcards.length - 1) {
        index++;
        updateCard();
    }
}

function prevCard() {
    if (index > 0) {
        index--;
        updateCard();
    }
}

function addCard() {
    let word = document.getElementById("newWord").value.trim();
    let meaning = document.getElementById("newMeaning").value.trim();

    if (word && meaning) {
        flashcards.push({ word, meaning });
        saveData();
        document.getElementById("newWord").value = "";
        document.getElementById("newMeaning").value = "";
        index = flashcards.length - 1;
        updateCard();
    } else {
        alert("Please enter both word and meaning.");
    }
}

function deleteCard() {
    if (flashcards.length > 0) {
        flashcards.splice(index, 1);
        if (index > 0) index--;
        saveData();
        updateCard();
    }
}

updateCard();
