
import { useEffect, useRef, useState } from "react";

import {
  Shield,
  Upload,
  ArrowRight,
  X,
  Menu,
  Settings,
  LoaderCircle,
  Minus,
  Plus,
  SlidersHorizontal,
  Check,
} from "lucide-react";

import "./App.css";

const API_URL = "https://fraudex-backend.onrender.com";

const translations = {
  English: {
    home: "Home",
    about: "About",
    how: "How It Works",
    title: "Think it's a scam?",
    titleAccent: "Let Fraudex check.",
    subtitle: "Check a suspicious message, link or email before you act.",
    scannerTitle: "Check suspicious content",
    placeholder: "Paste a message, email or link here...",
    upload: "Upload screenshot",
    scan: "Analyse content",
    scanning: "Analysing...",
    footer: "Check. Verify. Stay safe.",
    aboutTitle: "About Fraudex",
    aboutText:
      "Fraudex is a digital fraud-checking platform designed to help people identify suspicious messages, links and online activity.",
    howTitle: "How Fraudex works",
    steps: [
      ["Submit", "Paste a message, email or link into the scanner."],
      ["Analyse", "The system checks available fraud indicators and URL reputation."],
      ["Review", "Read the result and recommended action."],
    ],
    fileError: "Please select a PNG, JPG or WEBP image.",
    sizeError: "Image must be smaller than 5 MB.",
    settings: "Display & Accessibility",
    settingsDescription:
      "Adjust the display to make the website more comfortable to use.",
    textSize: "Text size",
    decrease: "Decrease text size",
    increase: "Increase text size",
    normal: "Reset text size",
    contrast: "High contrast",
    dyslexia: "Dyslexia-friendly font",
    motion: "Reduce motion",
    closeSettings: "Close Display & Accessibility settings",
    enterText: "Please enter some text or upload a screenshot to analyse.",
    networkError:
      "Could not connect to the detection server. Check that the backend is running.",
    serverError: "The server could not complete the scan. Please try again.",
    results: "Your scan results",
    suspicious: "Suspicious",
    noWarning: "No clear warning signs detected",
    unable: "Unable to analyse",
    whatNext: "Recommended action",
    closeResults: "Clear results",
    process: "PROCESS",
    aboutLabel: "ABOUT",
    invalidResponse: "The server returned an unexpected response.",
    uploadError: "Could not analyse the uploaded screenshot.",
    fileSelected: "Screenshot selected.",
    fileRemoved: "Screenshot removed.",
    scanStarted: "Analysis started. Please wait.",
    scanComplete: "Analysis complete. Results are displayed below.",
    textSizeValue: "Current text size",
    percent: "%",
    displayLabel: "DISPLAY & ACCESSIBILITY",
    settingsApplied: "Settings apply immediately.",
  },

  Kannada: {
    home: "ಮುಖಪುಟ",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    how: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    title: "ಇದು ವಂಚನೆಯೇ?",
    titleAccent: "Fraudex ಪರಿಶೀಲಿಸುತ್ತದೆ.",
    subtitle: "ನೀವು ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಪರಿಶೀಲಿಸಿ.",
    scannerTitle: "ವಿಷಯವನ್ನು ಪರಿಶೀಲಿಸಿ",
    placeholder: "ಸಂದೇಶ, ಇಮೇಲ್ ಅಥವಾ ಲಿಂಕ್ ಇಲ್ಲಿ ಅಂಟಿಸಿ...",
    upload: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    scan: "ಪರಿಶೀಲಿಸಿ",
    scanning: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    footer: "ಪರಿಶೀಲಿಸಿ. ದೃಢೀಕರಿಸಿ. ಸುರಕ್ಷಿತರಾಗಿರಿ.",
    aboutTitle: "Fraudex ಬಗ್ಗೆ",
    aboutText:
      "ಸಂದೇಶಗಳು, ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಆನ್‌ಲೈನ್ ಚಟುವಟಿಕೆಗಳಲ್ಲಿನ ಅನುಮಾನಾಸ್ಪದ ಅಂಶಗಳನ್ನು ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡುವ ವೇದಿಕೆ Fraudex.",
    howTitle: "Fraudex ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    steps: [
      ["ಸಲ್ಲಿಸಿ", "ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಅನ್ನು ಸ್ಕ್ಯಾನರ್‌ನಲ್ಲಿ ಅಂಟಿಸಿ."],
      ["ಪರಿಶೀಲಿಸಿ", "ವ್ಯವಸ್ಥೆಯು ಲಭ್ಯವಿರುವ ವಂಚನೆಯ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ."],
      ["ಫಲಿತಾಂಶ", "ಫಲಿತಾಂಶ ಮತ್ತು ಮುಂದಿನ ಕ್ರಮವನ್ನು ನೋಡಿ."],
    ],
    fileError: "ದಯವಿಟ್ಟು PNG, JPG ಅಥವಾ WEBP ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    sizeError: "ಚಿತ್ರದ ಗಾತ್ರ 5 MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.",
    settings: "ಪ್ರದರ್ಶನ ಮತ್ತು ಪ್ರವೇಶಸಾಧ್ಯತೆ",
    settingsDescription:
      "ವೆಬ್‌ಸೈಟ್ ಬಳಸಲು ಹೆಚ್ಚು ಅನುಕೂಲವಾಗುವಂತೆ ಪ್ರದರ್ಶನವನ್ನು ಹೊಂದಿಸಿ.",
    textSize: "ಪಠ್ಯದ ಗಾತ್ರ",
    decrease: "ಪಠ್ಯದ ಗಾತ್ರ ಕಡಿಮೆ ಮಾಡಿ",
    increase: "ಪಠ್ಯದ ಗಾತ್ರ ಹೆಚ್ಚಿಸಿ",
    normal: "ಪಠ್ಯದ ಗಾತ್ರ ಮರುಹೊಂದಿಸಿ",
    contrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
    dyslexia: "ಡಿಸ್ಲೆಕ್ಸಿಯಾ ಸ್ನೇಹಿ ಫಾಂಟ್",
    motion: "ಚಲನೆ ಕಡಿಮೆ ಮಾಡಿ",
    closeSettings: "ಪ್ರದರ್ಶನ ಮತ್ತು ಪ್ರವೇಶಸಾಧ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮುಚ್ಚಿ",
    enterText: "ದಯವಿಟ್ಟು ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    networkError: "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸಿ.",
    serverError: "ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    results: "ನಿಮ್ಮ ಪರಿಶೀಲನೆಯ ಫಲಿತಾಂಶ",
    suspicious: "ಅನುಮಾನಾಸ್ಪದ",
    noWarning: "ಸ್ಪಷ್ಟ ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    unable: "ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
    whatNext: "ಶಿಫಾರಸು ಮಾಡಲಾದ ಕ್ರಮ",
    closeResults: "ಫಲಿತಾಂಶ ಮುಚ್ಚಿ",
    process: "ಪ್ರಕ್ರಿಯೆ",
    aboutLabel: "ನಮ್ಮ ಬಗ್ಗೆ",
    invalidResponse: "ಸರ್ವರ್‌ನಿಂದ ನಿರೀಕ್ಷಿತ ಪ್ರತಿಕ್ರಿಯೆ ಬಂದಿಲ್ಲ.",
    uploadError: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    fileSelected: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ.",
    fileRemoved: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",
    scanStarted: "ಪರಿಶೀಲನೆ ಪ್ರಾರಂಭವಾಗಿದೆ. ದಯವಿಟ್ಟು ಕಾಯಿರಿ.",
    scanComplete: "ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ಫಲಿತಾಂಶ ಕೆಳಗೆ ಇದೆ.",
    textSizeValue: "ಪ್ರಸ್ತುತ ಪಠ್ಯದ ಗಾತ್ರ",
    percent: "%",
    displayLabel: "ಪ್ರದರ್ಶನ ಮತ್ತು ಪ್ರವೇಶಸಾಧ್ಯತೆ",
    settingsApplied: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು ತಕ್ಷಣ ಅನ್ವಯವಾಗುತ್ತವೆ.",
  },

  Hindi: {
    home: "होम",
    about: "हमारे बारे में",
    how: "यह कैसे काम करता है",
    title: "क्या यह धोखाधड़ी है?",
    titleAccent: "Fraudex से जाँचें।",
    subtitle: "कार्रवाई करने से पहले संदिग्ध संदेश या लिंक की जाँच करें।",
    scannerTitle: "संदिग्ध सामग्री जाँचें",
    placeholder: "यहाँ संदेश, ईमेल या लिंक पेस्ट करें...",
    upload: "स्क्रीनशॉट अपलोड करें",
    scan: "जाँचें",
    scanning: "जाँच हो रही है...",
    footer: "जाँचें। पुष्टि करें। सुरक्षित रहें।",
    aboutTitle: "Fraudex के बारे में",
    aboutText:
      "Fraudex एक ऐसा प्लेटफ़ॉर्म है जो संदिग्ध संदेशों, लिंक और ऑनलाइन गतिविधियों को पहचानने में मदद करता है।",
    howTitle: "Fraudex कैसे काम करता है",
    steps: [
      ["भेजें", "स्कैनर में संदेश या लिंक पेस्ट करें।"],
      ["जाँचें", "सिस्टम उपलब्ध धोखाधड़ी संकेतों की जाँच करता है।"],
      ["परिणाम", "परिणाम और आगे की कार्रवाई देखें।"],
    ],
    fileError: "कृपया PNG, JPG या WEBP छवि चुनें।",
    sizeError: "छवि 5 MB से छोटी होनी चाहिए।",
    settings: "डिस्प्ले और एक्सेसिबिलिटी",
    settingsDescription:
      "वेबसाइट को अधिक सुविधाजनक बनाने के लिए डिस्प्ले बदलें।",
    textSize: "टेक्स्ट का आकार",
    decrease: "टेक्स्ट का आकार घटाएँ",
    increase: "टेक्स्ट का आकार बढ़ाएँ",
    normal: "टेक्स्ट का आकार रीसेट करें",
    contrast: "हाई कॉन्ट्रास्ट",
    dyslexia: "डिस्लेक्सिया-अनुकूल फ़ॉन्ट",
    motion: "कम एनिमेशन",
    closeSettings: "डिस्प्ले और एक्सेसिबिलिटी सेटिंग्स बंद करें",
    enterText: "जाँच के लिए टेक्स्ट दर्ज करें या स्क्रीनशॉट अपलोड करें।",
    networkError: "डिटेक्शन सर्वर से कनेक्ट नहीं हो सका। बैकएंड जाँचें।",
    serverError: "सर्वर जाँच पूरी नहीं कर सका। कृपया फिर से प्रयास करें।",
    results: "आपकी जाँच का परिणाम",
    suspicious: "संदिग्ध",
    noWarning: "कोई स्पष्ट चेतावनी संकेत नहीं मिला",
    unable: "जाँच नहीं हो सकी",
    whatNext: "सुझाई गई कार्रवाई",
    closeResults: "परिणाम बंद करें",
    process: "प्रक्रिया",
    aboutLabel: "हमारे बारे में",
    invalidResponse: "सर्वर से अप्रत्याशित प्रतिक्रिया मिली।",
    uploadError: "अपलोड किए गए स्क्रीनशॉट की जाँच नहीं हो सकी।",
    fileSelected: "स्क्रीनशॉट चुना गया है।",
    fileRemoved: "स्क्रीनशॉट हटा दिया गया है।",
    scanStarted: "जाँच शुरू हो गई है। कृपया प्रतीक्षा करें।",
    scanComplete: "जाँच पूरी हुई। परिणाम नीचे दिखाए गए हैं।",
    textSizeValue: "वर्तमान टेक्स्ट आकार",
    percent: "%",
    displayLabel: "डिस्प्ले और एक्सेसिबिलिटी",
    settingsApplied: "सेटिंग्स तुरंत लागू होती हैं।",
  },
};

const languageCodes = {
  English: "en",
  Kannada: "kn",
  Hindi: "hi",
};

function App() {
  const [page, setPage] = useState("home");
  const [language, setLanguage] = useState("English");
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [textSize, setTextSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [dyslexiaFont, setDyslexiaFont] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const fileInputRef = useRef(null);
  const resultsRef = useRef(null);
  const settingsRef = useRef(null);

  const t = translations[language];

  useEffect(() => {
    if (result && resultsRef.current) {
      resultsRef.current.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [result, reducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSettingsOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getClassificationLabel = (classification) => {
    const value = (classification || "").trim().toLowerCase();

    if (value === "suspicious" || value === t.suspicious.toLowerCase()) {
      return t.suspicious;
    }

    if (
      value === "no clear warning signs detected" ||
      value === "no_obvious_indicators" ||
      value === "no_clear_warning_signs" ||
      value === t.noWarning.toLowerCase()
    ) {
      return t.noWarning;
    }

    if (value === "unable to analyse" || value === t.unable.toLowerCase()) {
      return t.unable;
    }

    return t.unable;
  };

  const getResultClass = (classification) => {
    const value = (classification || "").trim().toLowerCase();

    return value === "suspicious" ||
      value === t.suspicious.toLowerCase()
      ? "high"
      : "unverified";
  };

  const handleFile = (event) => {
    const selected = event.target.files?.[0];

    if (!selected) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

    if (!allowedTypes.includes(selected.type)) {
      setStatus(t.fileError);
      setAnnouncement(t.fileError);
      event.target.value = "";
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      setStatus(t.sizeError);
      setAnnouncement(t.sizeError);
      event.target.value = "";
      return;
    }

    setFile(selected);
    setStatus("");
    setResult(null);
    setAnnouncement(`${t.fileSelected} ${selected.name}`);
  };

  const removeFile = () => {
    setFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setAnnouncement(t.fileRemoved);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    if (!input.trim() && !file) {
      setStatus(t.enterText);
      setAnnouncement(t.enterText);
      return;
    }

    setLoading(true);
    setStatus("");
    setResult(null);
    setAnnouncement(t.scanStarted);

    try {
      let response;

      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("language", language);

        response = await fetch(`${API_URL}/scan-image`, {
          method: "POST",
          body: formData,
        });
      } else {
        response = await fetch(`${API_URL}/scan`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            text: input.trim(),
            language,
          }),
        });
      }

      if (!response.ok) {
        let errorMessage = "";

        try {
          const errorData = await response.json();
          errorMessage = errorData.detail || "";
        } catch {
          // Use the default error message.
        }

        if (response.status === 422 && file) {
          throw new Error(errorMessage || t.uploadError);
        }

        throw new Error("SERVER_ERROR");
      }

      const data = await response.json();

      if (
        !data ||
        typeof data.classification !== "string" ||
        typeof data.summary !== "string" ||
        typeof data.recommended_action !== "string"
      ) {
        throw new Error("INVALID_RESPONSE");
      }

      setResult({
        classification: data.classification,
        summary: data.summary,
        recommended_action: data.recommended_action,
      });

      setAnnouncement(t.scanComplete);
    } catch (error) {
      console.error("Fraudex scan error:", error);

      let message;

      if (error.message === "INVALID_RESPONSE") {
        message = t.invalidResponse;
      } else if (error.message === "SERVER_ERROR") {
        message = t.serverError;
      } else if (error.message === "Failed to fetch") {
        message = t.networkError;
      } else {
        message = error.message || t.serverError;
      }

      setStatus(message);
      setAnnouncement(message);
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setResult(null);
    setStatus("");
    setAnnouncement("");

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const navigate = (nextPage) => {
    setPage(nextPage);
    setMenuOpen(false);
    setSettingsOpen(false);
    setStatus("");
    setAnnouncement("");

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const changeLanguage = (event) => {
    setLanguage(event.target.value);
    setStatus("");
    setResult(null);
    setAnnouncement("");
  };

  const changeTextSize = (nextSize) => {
    setTextSize(Math.min(130, Math.max(100, nextSize)));
  };

  const resultClass = result
    ? getResultClass(result.classification)
    : "unverified";

  const appClasses = [
    "app-shell",
    `lang-${language.toLowerCase()}`,
    highContrast ? "high-contrast" : "",
    dyslexiaFont ? "dyslexia-font" : "",
    reducedMotion ? "reduced-motion" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main
      className={appClasses}
      lang={languageCodes[language]}
      style={{ "--user-text-scale": `${textSize / 100}` }}
    >
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="topbar">
        <button
          className="brand"
          type="button"
          onClick={() => navigate("home")}
          aria-label="Fraudex home"
        >
          <Shield size={29} strokeWidth={2.2} aria-hidden="true" />
          <span>
            Fraude<span className="brand-accent">x</span>
          </span>
        </button>

        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          <button
            className={page === "home" ? "nav-link active" : "nav-link"}
            onClick={() => navigate("home")}
            type="button"
            aria-current={page === "home" ? "page" : undefined}
          >
            {t.home}
          </button>

          <button
            className={page === "about" ? "nav-link active" : "nav-link"}
            onClick={() => navigate("about")}
            type="button"
            aria-current={page === "about" ? "page" : undefined}
          >
            {t.about}
          </button>

          <button
            className={page === "how" ? "nav-link active" : "nav-link"}
            onClick={() => navigate("how")}
            type="button"
            aria-current={page === "how" ? "page" : undefined}
          >
            {t.how}
          </button>
        </nav>

        <div className="header-controls">
          <label className="language-control">
            <span className="sr-only">Choose language</span>
            <select
              value={language}
              onChange={changeLanguage}
              aria-label="Choose language"
            >
              <option value="English">English</option>
              <option value="Kannada">ಕನ್ನಡ</option>
              <option value="Hindi">हिन्दी</option>
            </select>
          </label>

          <button
            className="icon-button"
            type="button"
            aria-label={t.settings}
            aria-expanded={settingsOpen}
            aria-controls="accessibility-panel"
            onClick={() => setSettingsOpen((previous) => !previous)}
          >
            <Settings size={19} aria-hidden="true" />
          </button>

          <button
            className="mobile-menu"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {settingsOpen && (
        <section
          id="accessibility-panel"
          className="accessibility-panel"
          ref={settingsRef}
          aria-labelledby="accessibility-title"
        >
          <div className="accessibility-heading">
            <div>
              <p className="accessibility-eyebrow">
                <SlidersHorizontal size={16} aria-hidden="true" />
                {t.displayLabel}
              </p>

              <h2 id="accessibility-title">{t.settings}</h2>
              <p>{t.settingsDescription}</p>
            </div>

            <button
              className="settings-close"
              type="button"
              onClick={() => setSettingsOpen(false)}
              aria-label={t.closeSettings}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="accessibility-option text-size-option">
            <div className="option-copy">
              <strong>{t.textSize}</strong>
              <span>
                {t.textSizeValue}: {textSize}{t.percent}
              </span>
            </div>

            <div className="text-size-controls">
              <button
                type="button"
                onClick={() => changeTextSize(textSize - 15)}
                disabled={textSize <= 100}
                aria-label={t.decrease}
              >
                <Minus size={17} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => changeTextSize(100)}
                aria-label={t.normal}
                className={textSize === 100 ? "selected" : ""}
              >
                A
              </button>

              <button
                type="button"
                onClick={() => changeTextSize(textSize + 15)}
                disabled={textSize >= 130}
                aria-label={t.increase}
              >
                <Plus size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="accessibility-option">
            <div className="option-copy">
              <strong>{t.contrast}</strong>
            </div>

            <label className="switch-control">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(event) => setHighContrast(event.target.checked)}
              />
              <span className="switch-slider" aria-hidden="true" />
              <span className="sr-only">{t.contrast}</span>
            </label>
          </div>

          <div className="accessibility-option">
            <div className="option-copy">
              <strong>{t.dyslexia}</strong>
            </div>

            <label className="switch-control">
              <input
                type="checkbox"
                checked={dyslexiaFont}
                onChange={(event) => setDyslexiaFont(event.target.checked)}
              />
              <span className="switch-slider" aria-hidden="true" />
              <span className="sr-only">{t.dyslexia}</span>
            </label>
          </div>

          <div className="accessibility-option">
            <div className="option-copy">
              <strong>{t.motion}</strong>
            </div>

            <label className="switch-control">
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(event) => setReducedMotion(event.target.checked)}
              />
              <span className="switch-slider" aria-hidden="true" />
              <span className="sr-only">{t.motion}</span>
            </label>
          </div>

          <p className="settings-note">
            <Check size={15} aria-hidden="true" />
            {t.settingsApplied}
          </p>
        </section>
      )}

      <div id="main-content" tabIndex={-1}>
        {page === "home" && (
          <section className="home-page">
            <div className="hero-copy">
              <div className="hero-text">
                <p className="eyebrow">
                  <Shield size={15} aria-hidden="true" />
                  FRAUD DETECTION
                </p>

                <h1>
                  {t.title}
                  <br />
                  <span>{t.titleAccent}</span>
                </h1>

                <p className="subtitle">{t.subtitle}</p>
              </div>

              <div className="hero-symbol" aria-hidden="true">
                <div className="shield-glow">
                  <Shield size={132} strokeWidth={1.1} />
                  <span>F</span>
                </div>
              </div>
            </div>

            <form className="scanner" onSubmit={handleSubmit}>
              <div className="scanner-heading">
                <h2>{t.scannerTitle}</h2>
                <span className="scanner-indicator">FRAUDEX CHECK</span>
              </div>

              <label htmlFor="scan-input" className="sr-only">
                {t.placeholder}
              </label>

              <textarea
                id="scan-input"
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  setStatus("");
                  setResult(null);
                }}
                placeholder={t.placeholder}
                rows={5}
                maxLength={10000}
                disabled={loading}
                aria-describedby="scanner-help"
              />

              <p id="scanner-help" className="sr-only">
                You can paste a message, email or URL, or upload a screenshot.
              </p>

              {file && (
                <div className="file-preview">
                  <span title={file.name}>{file.name}</span>

                  <button
                    type="button"
                    onClick={removeFile}
                    aria-label="Remove uploaded screenshot"
                    disabled={loading}
                  >
                    <X size={17} aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="scanner-actions">
                <label
                  className={`upload-button ${loading ? "disabled" : ""}`}
                >
                  <Upload size={18} aria-hidden="true" />
                  {t.upload}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFile}
                    disabled={loading}
                    aria-label={t.upload}
                  />
                </label>

                <button
                  className="scan-button"
                  type="submit"
                  disabled={loading || (!input.trim() && !file)}
                >
                  {loading ? (
                    <>
                      <LoaderCircle
                        size={18}
                        className="scan-spinner"
                        aria-hidden="true"
                      />
                      {t.scanning}
                    </>
                  ) : (
                    <>
                      {t.scan}
                      <ArrowRight size={18} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              {status && (
                <p className="scanner-status" role="alert">
                  {status}
                </p>
              )}
            </form>

            {result && (
              <section
                ref={resultsRef}
                className="scan-results"
                aria-live="polite"
                aria-label={t.results}
                tabIndex={-1}
              >
                <div className="results-heading">
                  <h2>{t.results}</h2>

                  <button
                    type="button"
                    onClick={clearResults}
                    aria-label={t.closeResults}
                    title={t.closeResults}
                  >
                    <X size={18} aria-hidden="true" />
                    <span>{t.closeResults}</span>
                  </button>
                </div>

                <div className={`result-summary risk-card-${resultClass}`}>
                  <div className="risk-card-top">
                    <span className="result-label">{t.results}</span>

                    <span className={`risk-pill risk-${resultClass}`}>
                      {getClassificationLabel(result.classification)}
                    </span>
                  </div>

                  <p className="risk-summary-text">{result.summary}</p>

                  <div className="result-action">
                    <h3>{t.whatNext}</h3>
                    <p>{result.recommended_action}</p>
                  </div>
                </div>
              </section>
            )}
          </section>
        )}

        {page === "how" && (
          <section className="content-page">
            <p className="eyebrow">{t.process}</p>
            <h1>{t.howTitle}</h1>

            <div className="steps-grid">
              {t.steps.map(([heading, description], index) => (
                <article className="step-card" key={heading}>
                  <span className="step-number">0{index + 1}</span>
                  <h2>{heading}</h2>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "about" && (
          <section className="content-page about-page">
            <p className="eyebrow">{t.aboutLabel}</p>
            <h1>{t.aboutTitle}</h1>
            <p className="about-description">{t.aboutText}</p>
          </section>
        )}
      </div>

      <footer className="footer">
        <span>FRAUDEX</span>
        <span>{t.footer}</span>
      </footer>

      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </div>
    </main>
  );
}

export default App;
