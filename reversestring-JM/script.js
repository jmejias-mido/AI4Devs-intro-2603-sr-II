function reverseString(str) {
    return str.split('').reverse().join('');
}

document.getElementById('reverseBtn').addEventListener('click', function () {
    const input = document.getElementById('inputText').value;
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');

    if (input.trim() === '') {
        resultBox.style.display = 'none';
        return;
    }

    resultText.textContent = reverseString(input);
    resultBox.style.display = 'block';
});

document.getElementById('inputText').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        document.getElementById('reverseBtn').click();
    }
});
