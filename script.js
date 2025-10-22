const output = document.getElementById('randomOutput');
const resultText = document.getElementById('outputResult');
const userAttempts = document.getElementById('userAttempts');
const userInput = document.getElementById('userInput');

let attempts = 0;
const randomVal = Math.floor(Math.random() * 10) + 1;

function randomNum (num){

    attempts++;
    userAttempts.textContent = attempts;

    if (Number(num) === randomVal) {
        output.textContent = randomVal;
        resultText.textContent = "✅ Correct!";
    } else {
        resultText.textContent = "❌ Incorrect...";
    }
}   

const submitBtn = document.getElementById('submitBtn');
submitBtn.addEventListener('click', () => {

    randomNum(userInput.value.trim());

    userInput.value = "";
});