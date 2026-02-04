const emojis = [
  "😀", "😂", "😍", "😎", "🤔", "😭", "😡",
  "🥳", "😴", "🤯", "😇", "👻", "🔥",
  "🌟", "💯", "🚀", "🎉", "❤️", "👍"
];

const emojiDisplay = document.getElementById("emojiDisplay");
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * emojis.length);
  emojiDisplay.textContent = emojis[randomIndex];
});
