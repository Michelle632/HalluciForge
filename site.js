"use strict";
const note = document.getElementById("copy-result");
for (const button of document.querySelectorAll("[data-copy]")) button.addEventListener("click", async () => {
  const code = document.getElementById(button.dataset.copy);
  try {
    await navigator.clipboard.writeText(code.textContent.trim());
    button.textContent = "Copied"; note.textContent = "Copied.";
    setTimeout(() => { button.textContent = "Copy"; note.textContent = ""; }, 2000);
  } catch {
    const selection = window.getSelection(), range = document.createRange();
    range.selectNodeContents(code); selection.removeAllRanges(); selection.addRange(range);
    note.textContent = "Selected. Use your device's Copy action.";
  }
});
