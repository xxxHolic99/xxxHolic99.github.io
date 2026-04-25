const timeElement = document.getElementById("localTime");
const copyButtons = document.querySelectorAll("[data-copy]");

function updateLocalTime() {
  if (!timeElement) {
    return;
  }

  const now = new Date();
  const formatted = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/London"
  }).format(now);

  timeElement.textContent = formatted;
  timeElement.setAttribute("datetime", now.toISOString());
}

updateLocalTime();
window.setInterval(updateLocalTime, 30000);

copyButtons.forEach((copyButton) => {
  copyButton.addEventListener("click", async () => {
    const email = copyButton.dataset.copy;
    const originalLabel = copyButton.getAttribute("aria-label") || "Copy email address";

    try {
      await navigator.clipboard.writeText(email);
      copyButton.dataset.copied = "true";
      copyButton.setAttribute("aria-label", "Email address copied");
    } catch {
      copyButton.setAttribute("aria-label", "Copy email address failed");
    }

    window.setTimeout(() => {
      copyButton.dataset.copied = "false";
      copyButton.setAttribute("aria-label", originalLabel);
    }, 1800);
  });
});
