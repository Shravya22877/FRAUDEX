
const params = new URLSearchParams(window.location.search);

const destinationURL = params.get("url");
const summary = params.get("summary");
const recommendedAction = params.get("action");

const destinationElement = document.getElementById("destination-url");
const summaryElement = document.getElementById("warning-summary");
const actionElement = document.getElementById("recommended-action");

const returnButton = document.getElementById("return-button");
const proceedButton = document.getElementById("proceed-button");

// Display URL and analysis details safely as text.
destinationElement.textContent = destinationURL || "Unknown destination";
summaryElement.textContent = summary || "Suspicious indicators were detected.";
actionElement.textContent =
  recommendedAction || "Avoid opening this link.";

returnButton.addEventListener("click", () => {
  // Return to the page from which the warning was opened.
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.replace("about:blank");
  }
});

proceedButton.addEventListener("click", () => {
  if (!destinationURL) {
    alert("The original destination URL is unavailable.");
    return;
  }

  try {
    const parsedURL = new URL(destinationURL);

    if (!["http:", "https:"].includes(parsedURL.protocol)) {
      alert("FRAUDEX cannot open this type of destination.");
      return;
    }

    const confirmed = window.confirm(
      "You are choosing to visit a website flagged as suspicious.\n\n" +
      "FRAUDEX recommends returning to safety.\n\n" +
      "Do you still want to proceed?"
    );

    if (confirmed) {
      window.location.assign(parsedURL.href);
    }
  } catch {
    alert("The destination URL is invalid.");
  }
});
