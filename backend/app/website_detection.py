
import ipaddress
import re
import unicodedata
from difflib import SequenceMatcher
from urllib.parse import urlparse


# Known brands and their official domains.
# This is a starter reference list, not a complete threat-intelligence database.
TRUSTED_DOMAINS = {
    "google": ["google.com"],
    "microsoft": ["microsoft.com"],
    "apple": ["apple.com"],
    "amazon": ["amazon.com"],
    "paypal": ["paypal.com"],
    "facebook": ["facebook.com"],
    "instagram": ["instagram.com"],
    "whatsapp": ["whatsapp.com"],
    "netflix": ["netflix.com"],
    "youtube": ["youtube.com"],
    "linkedin": ["linkedin.com"],
    "telegram": ["telegram.org"],
    "sbi": ["sbi.co.in"],
    "hdfc": ["hdfcbank.com"],
    "icici": ["icicibank.com"],
    "axis": ["axisbank.com"],
    "phonepe": ["phonepe.com"],
    "paytm": ["paytm.com"],
    "googlepay": ["pay.google.com"],
    "npci": ["npci.org.in"],
    "uidai": ["uidai.gov.in"],
    "incometax": ["incometax.gov.in"],
    "irctc": ["irctc.co.in"],
}

COMMON_SUBDOMAINS = {
    "www", "m", "mobile", "mail", "web", "login",
    "secure", "account", "accounts", "online", "app",
    "api", "support", "help", "pay", "payment",
}

SUSPICIOUS_KEYWORDS = {
    "login", "verify", "verification", "secure",
    "update", "account", "password", "wallet",
    "payment", "claim", "reward", "refund",
    "banking", "kyc",
}

URL_SHORTENERS = {
    "bit.ly", "tinyurl.com", "t.co", "is.gd",
    "cutt.ly", "rb.gy", "shorturl.at",
}


def _normalise_label(label: str) -> str:
    """Normalise a hostname label for basic lookalike comparison."""
    label = unicodedata.normalize("NFKC", label)
    return label.lower().strip()


def _edit_similarity(first: str, second: str) -> float:
    return SequenceMatcher(None, first, second).ratio()


def _is_ip_address(hostname: str) -> bool:
    try:
        ipaddress.ip_address(hostname)
        return True
    except ValueError:
        return False


def _get_hostname(url: str) -> str | None:
    try:
        candidate = url.strip()

        if not candidate:
            return None

        if not re.match(r"^https?://", candidate, re.IGNORECASE):
            candidate = "https://" + candidate

        parsed = urlparse(candidate)

        if parsed.scheme not in {"http", "https"}:
            return None

        hostname = parsed.hostname

        if not hostname:
            return None

        return hostname.rstrip(".").lower()

    except (ValueError, TypeError):
        return None


def analyse_website_url(url: str) -> dict:
    """
    Analyse URL characteristics and possible brand impersonation.

    This function does not visit the website, download its content,
    submit forms, or access the user's browser.
    """

    warnings = []
    matched_brand = None
    trusted_domains = []
    hostname = _get_hostname(url)

    if not hostname:
        return {
            "classification": "Unable to analyse",
            "summary": "The submitted URL is invalid or could not be parsed.",
            "warnings": ["Invalid URL"],
            "matched_brand": None,
            "hostname": None,
        }

    try:
        hostname_ascii = hostname.encode("idna").decode("ascii").lower()
    except UnicodeError:
        hostname_ascii = hostname
        warnings.append("Hostname contains unusual international characters")

    parsed_url = urlparse(
        url if re.match(r"^https?://", url, re.IGNORECASE)
        else "https://" + url
    )

    # 1. Direct IP address
    if _is_ip_address(hostname_ascii):
        warnings.append("Website uses a direct IP address instead of a domain name")

    # 2. Punycode / internationalised hostname
    if "xn--" in hostname_ascii:
        warnings.append("Hostname contains an encoded internationalised domain")

    # 3. Embedded credentials
    if parsed_url.username is not None or parsed_url.password is not None:
        warnings.append("URL contains embedded user credentials")

    # 4. Suspiciously long hostname
    if len(hostname_ascii) > 75:
        warnings.append("Hostname is unusually long")

    labels = [
        _normalise_label(label)
        for label in hostname_ascii.split(".")
        if label
    ]

    # 5. Identify official-domain matches and brand impersonation.
    for brand, domains in TRUSTED_DOMAINS.items():
        for trusted_domain in domains:
            trusted_domain = trusted_domain.lower()

            if (
                hostname_ascii == trusted_domain
                or hostname_ascii.endswith("." + trusted_domain)
            ):
                trusted_domains.append(trusted_domain)
                break

        if trusted_domains:
            continue

        # Look for brand names in individual hostname labels.
        for label in labels:
            if label in COMMON_SUBDOMAINS:
                continue

            # Brand included in an unrelated domain label.
            if brand in label and label != brand:
                matched_brand = brand
                warnings.append(
                    f"Hostname contains the brand name '{brand}' "
                    "inside a different domain"
                )
                break

            # Detect simple character substitutions.
            if (
                len(brand) >= 5
                and len(label) >= 5
                and _edit_similarity(label, brand) >= 0.82
                and label != brand
            ):
                matched_brand = brand
                warnings.append(
                    f"Hostname resembles the '{brand}' brand name"
                )
                break

        if matched_brand:
            break

    # 6. Brand name in a subdomain while the registered-looking
    # domain portion is different.
    if not matched_brand:
        for brand, domains in TRUSTED_DOMAINS.items():
            for label in labels[:-2]:
                if label == brand or label.startswith(brand + "-"):
                    is_official = any(
                        hostname_ascii == domain
                        or hostname_ascii.endswith("." + domain)
                        for domain in domains
                    )

                    if not is_official:
                        matched_brand = brand
                        warnings.append(
                            f"Brand name '{brand}' appears in a subdomain "
                            "of an unrelated website"
                        )
                        break

            if matched_brand:
                break

    # 7. Suspicious terms in hostname.
    keyword_matches = sorted({
        keyword
        for keyword in SUSPICIOUS_KEYWORDS
        if keyword in hostname_ascii
    })

    if keyword_matches:
        warnings.append(
            "Hostname contains sensitive-action terms: "
            + ", ".join(keyword_matches[:4])
        )

    # 8. URL shorteners obscure the final destination.
    if hostname_ascii in URL_SHORTENERS:
        warnings.append("URL uses a link-shortening service")

    # Classification
    if matched_brand:
        classification = "Suspicious"
        summary = (
            f"This domain may be impersonating {matched_brand}. "
            "Verify the exact domain through the brand's official website."
        )
    elif _is_ip_address(hostname_ascii) or (
        parsed_url.username is not None or parsed_url.password is not None
    ):
        classification = "Suspicious"
        summary = (
            "This URL has characteristics commonly associated with "
            "deceptive links. Do not enter personal information."
        )
    elif warnings:
        classification = "Suspicious"
        summary = (
            "The URL contains unusual characteristics that need "
            "verification before you proceed."
        )
    else:
        classification = "No clear warning signs detected"
        summary = (
            "The available URL checks did not identify clear warning signs. "
            "This does not guarantee that the website is genuine or safe."
        )

    return {
        "classification": classification,
        "summary": summary,
        "warnings": warnings,
        "matched_brand": matched_brand,
        "hostname": hostname_ascii,
    }
