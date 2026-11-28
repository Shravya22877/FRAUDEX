# FRAUDEX – AI-Powered Phishing and Online Fraud Detection

FRAUDEX is an AI-powered platform designed to help users identify phishing attempts, suspicious messages, fraudulent websites and online scams.

[![Python](https://img.shields.io/badge/Python-3.9%2B-blue?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green?logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18%2B-61DAFB?logo=react)](https://react.dev/)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://frontend-three-bay-20.vercel.app/)

**Live Demo:** https://frontend-three-bay-20.vercel.app/

**Backend:** https://fraudex-backend.onrender.com

---

## Overview

Online fraud and phishing attacks increasingly target students and everyday internet users through deceptive links, fake websites, fraudulent messages and suspicious communications.

FRAUDEX provides a platform where users can submit suspicious content for analysis and receive a concise assessment of potential threats.

The platform combines a React frontend with a FastAPI backend to provide an accessible and user-friendly fraud detection experience.

## Key Features

- **Text Analysis:** Analyze suspicious messages, emails and other text-based content.
- **URL Analysis:** Examine submitted website URLs for potential phishing indicators.
- **Screenshot Analysis:** Extract text from uploaded screenshots using OCR and analyze suspicious content.
- **AI-Assisted Detection:** Analyze submitted content to identify potential fraud indicators.
- **Multilingual Support:** Supports English, Kannada and Hindi.
- **Accessibility Controls:**
  - Adjustable text size
  - High-contrast mode
  - Dyslexia-friendly font
  - Reduced-motion mode
- **Simple Interface:** Submit suspicious content manually without creating an account.

## Technology Stack

| Component | Technologies |
|---|---|
| Programming Languages | Python, JavaScript, HTML, CSS |
| Backend | FastAPI, Pydantic |
| Frontend | React, Vite |
| Image Processing | OpenCV, Pillow |
| OCR | RapidOCR, ONNX Runtime |
| Other Libraries | NumPy, HTTPX, Starlette |
| Deployment | Vercel, Render |

## System Architecture

```text
              USER
                |
                v
       REACT FRONTEND
                |
                v
        FASTAPI BACKEND
                |
       +--------+--------+
       |        |        |
       v        v        v
     TEXT     URL      IMAGE
   ANALYSIS  ANALYSIS   OCR
       |        |        |
       +--------+--------+
                |
                v
       FRAUD DETECTION
                |
                v
       ANALYSIS RESULT
                |
                v
         USER INTERFACE
```

## Getting Started

### Prerequisites

- Python 3.9 or higher
- Node.js 16 or higher
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Shravya22877/FRAUDEX.git
cd FRAUDEX
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment.

**Windows:**

```powershell
venv\Scripts\activate
```

**Linux/macOS:**

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure environment variables using the provided `.env.example` file.

### 3. Start the Backend

```bash
uvicorn app.main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will generally be available at:

```text
http://localhost:5173
```

The local development URL is different from the deployed Vercel application.

---

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |

- **Frontend:** https://frontend-three-bay-20.vercel.app/
- **Backend:** https://fraudex-backend.onrender.com

---

## Languages and Accessibility

FRAUDEX aims to make online fraud awareness more accessible to a wider audience.

### Language Support

- English
- Kannada
- Hindi

### Accessibility Features

- Adjustable text size for improved readability.
- High-contrast mode for better visual distinction.
- Dyslexia-friendly font option.
- Reduced-motion setting for users who prefer fewer animations.

These settings are available through the application's accessibility controls.

---

## Privacy and Security

FRAUDEX follows a user-submission-based analysis approach.

- Users manually submit the content they want analyzed.
- The platform does not require access to personal notifications or private messaging applications.
- API credentials should be stored in environment variables.
- User-submitted content should be validated before processing.

FRAUDEX is intended as an awareness and detection aid. Users should independently verify suspicious communications before taking action.

## Limitations

- Detection results are assessments, not guarantees.
- New and evolving scam techniques may not always be identified.
- A legitimate-looking website is not necessarily safe.
- Users should never share passwords, OTPs, banking credentials or other sensitive information with suspicious websites or individuals.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

## Repository

GitHub: https://github.com/Shravya22877/FRAUDEX

## License

No license has currently been specified.
