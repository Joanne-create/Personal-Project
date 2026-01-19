


const box = document.getElementById("text-box");
const fontSelect = document.getElementById("fontSelect");


fontSelect.addEventListener("change", () => {
    box.style.fontFamily = fontSelect.value;
});

const range = document.getElementById("fontRange");
const fontValue = document.getElementById("fontValue");


box.style.fontSize = range.value + "px";
fontValue.textContent = range.value;


range.addEventListener("input", () => {
    box.style.fontSize = range.value + "px";
    fontValue.textContent = range.value;
});

const fontColor = document.getElementById("fontColor");

fontColor.addEventListener("input", () => {
    box.style.color = fontColor.value;
});

const select = document.getElementById("lineSpacing");

select.addEventListener("change", () => {
    const spacing = select.value;
    box.style.lineHeight = spacing;
});

const wordSpacingSelect = document.getElementById("wordSpacing");

wordSpacingSelect.addEventListener("change", () => {
    const spacing = wordSpacingSelect.value;
    box.style.wordSpacing = spacing;
});

const letterSpacingSelect = document.getElementById("letterSpacing");

letterSpacingSelect.addEventListener("change", () => {
    const spacing = letterSpacingSelect.value;
    box.style.letterSpacing = spacing;
});

const BackgroundColor = document.getElementById("BackgroundColor");

BackgroundColor.addEventListener("input", () => {
    box.style.backgroundColor = BackgroundColor.value;
});

const speakBtn = document.getElementById("speakBtn");

speakBtn.addEventListener("click", () => {
    const text = box.value;

    if (text.trim() == "") return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.5;
    utterance.pitch = 1;
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
});

const stopBtn = document.getElementById("stopBtn");

stopBtn.addEventListener("click", () => {
    window.speechSynthesis.cancel();
});


// highlight bar 23 version

// Elements
const highlightBar = document.getElementById("highlight-bar");
const toggleHighlight = document.getElementById("toggleHighlight");
const textBox = document.getElementById("text-box");

// Track highlight state
let highlightEnabled = false;

// Toggle button
toggleHighlight.addEventListener("click", () => {
    highlightEnabled = !highlightEnabled;
    highlightBar.style.display = highlightEnabled ? "block" : "none";
    toggleHighlight.textContent = highlightEnabled ? "Disable" : "Enable";
});

// Free-floating highlight following the mouse anywhere
document.addEventListener("mousemove", (e) => {
    if (!highlightEnabled) return;

    const rect = textBox.getBoundingClientRect();
    const mouseY = e.clientY - rect.top + textBox.scrollTop;

    // Optional: constrain horizontally to text box
    highlightBar.style.left = "0px";
    highlightBar.style.width = "100%";

    // Vertical position follows cursor freely
    highlightBar.style.top = mouseY - highlightBar.offsetHeight / 2 + "px";
    highlightBar.style.display = "block";
});



