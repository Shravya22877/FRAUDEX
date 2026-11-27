
const API_BASE_URL = "http://127.0.0.1:8000";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type !== "FRAUDEX_CHECK_URL") {
    return;
  }

  checkURL(message.url)
    .then((result) => sendResponse(result))
    .catch((error) => {
      console.error("FRAUDEX URL check failed:", error);

      sendResponse({
        success: false,
        error: "FRAUDEX could not connect to the analysis server."
      });
    });

  return true;
});

async function checkURL(rawURL) {
  let parsedURL;

  try {
    parsedURL = new URL(rawURL);
  } catch {
    return {
      success: false,
      error: "Invalid URL."
    };
  }

  if (!["http:", "https:"].includes(parsedURL.protocol)) {
    return {
      success: false,
      error: "Only HTTP and HTTPS links can be checked."
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(`${API_BASE_URL}/check-url`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        url: parsedURL.href
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    const data = await response.json();

    return {
      success: true,
      classification: data.classification,
      summary: data.summary,
      recommended_action: data.recommended_action,
      original_url: parsedURL.href
    };
  } finally {
    clearTimeout(timeout);
  }
}
