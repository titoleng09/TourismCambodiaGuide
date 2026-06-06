# 🇰🇭 Cambodia Travel Guide

A web app that lets users search for Cambodian destinations and view rich information pulled from the Wikipedia API.

## Tech Stack
- **Frontend**: HTML, CSS, EJS
- **Backend**: Node.js, Express.js, Axios
- **API**: Wikipedia REST API (free, no key needed)

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Run the server
```bash
npm start
```
Or with auto-restart on file changes:
```bash
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

## Project Structure
```
travel-cambodia-guide/
├── views/
│   ├── index.ejs          ← Homepage with search form
│   └── destination.ejs    ← Results page
├── public/
│   └── css/
│       └── style.css      ← All styles
├── index.js               ← Express server (your main task!)
├── package.json
└── README.md
```

## Wikipedia API
No API key required! Example request:
```
GET https://en.wikipedia.org/api/rest_v1/page/summary/Siem_Reap
```

Example response:
```json
{
  "title": "Siem Reap",
  "extract": "Siem Reap is a city...",
  "thumbnail": { "source": "https://..." },
  "coordinates": { "lat": 13.36, "lon": 103.86 },
  "content_urls": { "desktop": { "page": "https://en.wikipedia.org/wiki/Siem_Reap" } }
}
```

## Popular Destinations to Test
- Siem Reap
- Angkor Wat
- Kampot
- Koh Rong
- Mondulkiri
- Phnom Penh
- Battambang
