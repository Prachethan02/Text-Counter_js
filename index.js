const textarea = document.getElementById("text-input");
const charCount = document.getElementById("char-count");

textarea.addEventListener("input", () => {
  let text = textarea.value;

  // Trim if >= 50
  if (text.length >= 50) {
    text = text.slice(0, 50);
    textarea.value = text;
  }

  const length = text.length;

  // Update count
  charCount.textContent = `Character Count: ${length}/50`;

  // Change color at limit
  if (length === 50) {
    charCount.classList.add("limit-reached");
  } else {
    charCount.classList.remove("limit-reached");
  }
});