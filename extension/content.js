
let checkingURL = false;

document.addEventListener(
  "click",
  async (event) => {
    if (checkingURL || event.defaultPrevented) return;

    // Ignore clicks involving modifier keys or non-left mouse buttons.
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.metaKey
    ) {
      return;
    }

    // Find the link associated with the click.
    const path = event.composedPath();
    const link = path.find(
      (element) => element instanceof HTMLAnchorElement
    );

    if (!link || !link.href) return;

    // Ignore downloads and links opening in another tab or window.
    if (
      link.hasAttribute("download") ||
      (link.target && link.target.toLowerCase() !== "_self")
    ) {
      return;
    }

    let destination;

    try {
      destination = new URL(link.href);
    } catch {
      return;
    }

    // Only inspect HTTP and HTTPS destinations.
    if (!["http:", "https:"].includes(destination.protocol)) {
      return;
    }

    // Ignore links to the current page's exact URL.
    if (destination.href === window.location.href) return;

    // Stop the original navigation while FRAUDEX checks the URL.
    event.preventDefault();
    event.stopImmediatePropagation();

    checkingURL = true;

    try {
      const result = await chrome.runtime.sendMessage({
        type: "FRAUDEX_CHECK_URL",
        url: destination.href
      });

      if (!result || !result.success) {
        const proceed = window.confirm(
          "FRAUDEX could not verify this link.\n\n" +
          "The destination has not been checked.\n\n" +
          "Do you want to continue anyway?"
        );

        if (proceed) {
          window.location.assign(destination.href);
        }

        return;
      }

      if (
        result.classification === "Suspicious" ||
        result.classification === "ಸಂಶಯಾಸ್ಪದ" ||
        result.classification === "संदिग्ध"
      ) {
        const warningURL = new URL(
          chrome.runtime.getURL("warning.html")
        );

        warningURL.searchParams.set("url", destination.href);
        warningURL.searchParams.set(
          "summary",
          result.summary || "This link may be fraudulent."
        );
        warningURL.searchParams.set(
          "action",
          result.recommended_action || "Avoid opening this link."
        );

        window.location.assign(warningURL.href);
        return;
      }

      if (
        result.classification === "No clear warning signs detected" ||
        result.classification === "ಯಾವುದೇ ಸ್ಪಷ್ಟ ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ" ||
        result.classification === "कोई स्पष्ट चेतावनी संकेत नहीं मिले"
      ) {
        window.location.assign(destination.href);
        return;
      }

      window.alert(
        "FRAUDEX could not determine whether this link is safe. " +
        "The destination will not be opened automatically."
      );
    } catch (error) {
      console.error("FRAUDEX link check error:", error);

      const proceed = window.confirm(
        "FRAUDEX encountered an error while checking this link.\n\n" +
        "Do you want to continue anyway?"
      );

      if (proceed) {
        window.location.assign(destination.href);
      }
    } finally {
      checkingURL = false;
    }
  },
  true
);
