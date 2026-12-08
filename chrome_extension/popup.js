import { shorten } from "./rules.js";

function waitForFocus() {
  if (document.hasFocus()) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    window.addEventListener("focus", () => resolve(), { once: true });
  });
}

const shortUrl = document.getElementById("shortUrl");

document.addEventListener("DOMContentLoaded", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  });
  const url = tab?.url ?? "";
  const short = shorten(url);
  shortUrl.textContent = short;

  if (!short) {
    return;
  }

  await waitForFocus();
  await navigator.clipboard.writeText(short);
  shortUrl.classList.remove("pending");
});
