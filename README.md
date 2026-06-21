# ✈️ Flight Schedule — Backpack UI

A React web application for browsing flight schedules, built with [Skyscanner's Backpack design system](https://backpack.github.io/).

## 🚀 Features

- **Trip type selector** — Switch between One Way and Round Trip using a segmented control
- **Interactive calendar** — Pick a departure date using Backpack's calendar component
- **Route display** — Visualises the Mumbai (BOM) → Goa (GOI) route
- **Flight summary card** — Appears after a date is selected, showing route, trip type, and price
- **Trust strip** — Free cancellation, best price guarantee, 24/7 support, secure payment badges

## 🛠️ Tech Stack

| Technology | Version |
|---|---|
| React | ^18.3.1 |
| @skyscanner/backpack-web | ^42.27.2 |
| @skyscanner/backpack-react-scripts | 11.2.3 |
| Sass | ^1.101.0 |
| date-fns | ^3.3.1 |

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or above recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/BhaveshChuryai/flight-schedule-backpack.git

# Navigate into the project folder
cd flight-schedule-backpack

# Install dependencies
npm install
```

### Running the App

```bash
# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

The production-ready files will be output to the `build/` folder.

### Running Tests

```bash
npm test
```

## 📁 Project Structure

```
my-app/
├── public/          # Static assets and HTML template
├── src/
│   ├── App.js       # Main application component
│   ├── App.scss     # Component styles (CSS Modules via Sass)
│   ├── App.test.js  # Component tests
│   └── index.js     # App entry point
├── .gitignore
├── package.json
└── README.md
```

## 🎨 Design System

This project uses **Skyscanner Backpack** — an open-source design system by Skyscanner. Key components used:

- `BpkText` — Typography
- `BpkButton` — Call-to-action button
- `BpkCalendar` — Date picker
- `BpkSegmentedControl` — Trip type toggle
- `BpkCard` — Flight summary card
- Backpack icons (`SmTickCircle`, `SmDeals`, `SmHeadset`, `SmLock`, `SmCalendar`)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using [Backpack](https://backpack.github.io/) by Skyscanner.
