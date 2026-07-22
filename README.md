# 🌍 ClimateCare Sentinel

**ClimateCare Sentinel** is a premium, real-time climate health analytics dashboard powered by Gemini AI modeling heuristics. It provides municipal authorities, healthcare administrators, and the public with live data feeds on air quality, extreme heat risks, and predictive hospital load forecasts to prevent environmental health emergencies.

---

## 🚀 Key Features

* **Live Environmental Feeds**: Fetches real-time localized weather data, geocoding details, and hourly air quality indexes (AQI) via Open-Meteo public APIs.
* **Hospital Strain Forecast**: Simulates 72-hour ICU occupancy thresholds and Emergency Room (ER) visits driven by atmospheric anomalies (e.g., heatwaves, high ozone concentration, heavy rainfall).
* **High-Fidelity GIS Risk Map**: Visualizes spatial risk distribution across urban sectors using customized CartoDB Dark basemaps and interactive circular overlay indicators.
* **Sleek Glassmorphic Dark UI**: A responsive, state-of-the-art analytical experience complete with backdrop-blur filters, dynamic mouse-glow hover behaviors, and smooth layout collapsing animations.
* **Dynamic Indicators**: Classifies environmental threats into structured severity bands (Low, Moderate, High, Critical) with color-coded status badges and automated warning alerts.

---

## 🛠 Tech Stack

* **Core Framework**: React 19 + Vite 8 + ES6 Javascript
* **Styling & Theme**: Tailwind CSS 3 (optimized for dark glassmorphism) + Custom CSS Variables
* **Charts & Visuals**: Recharts (with dark tooltips, animated lines, and gradient area fills)
* **Spatial GIS**: Leaflet 1.9 + React-Leaflet 5 (configured with CartoDB dark tile layers)
* **State Management**: Zustand 5 (handling global locations, loader states, and sidebar coordinates)
* **Transitions**: Framer Motion 12 (spring/tween layout transitions and fade-ins)

---

## 📂 Project Structure

```text
climatecare-sentinel/
├── dist/                   # Production build outputs
├── public/                 # Static assets (favicons, manifest)
├── src/
│   ├── components/         # Reusable glassmorphic UI components
│   │   ├── AirQualityDetail.jsx # Pollutant breakdown and gauges
│   │   ├── AlertsPanel.jsx      # Animated active environmental warnings
│   │   ├── CityNotFound.jsx     # Sleek 404 search retry visual
│   │   ├── CurrentWeather.jsx   # Micro-metric cards (temp, humidity, rain)
│   │   ├── ForecastChart.jsx    # Hospital load prediction line graph
│   │   ├── Header.jsx           # Dynamic search bar and location indicator
│   │   ├── HealthRisks.jsx      # Bar chart of condition risk indexes
│   │   ├── ImpactSummary.jsx    # Counter widgets for avoided ER visits
│   │   ├── RiskMap.jsx          # Leaflet GIS dark mode circle risk layer
│   │   ├── RiskTrend.jsx        # 7-day risk progression area chart
│   │   ├── Sidebar.jsx          # Collapsible responsive glass side nav
│   │   ├── SummaryCards.jsx     # Overall risk KPI cards with status glows
│   │   └── TempForecast.jsx     # 3-day temperature outlook charts
│   ├── pages/              # Routing views
│   │   ├── Overview.jsx         # Main analytical dashboard
│   │   └── Analytics.jsx        # Single-metric detailed navigation tabs
│   ├── styles/
│   │   └── globals.css          # Core CSS tokens, webkit scrollbars, and card glows
│   ├── utils/
│   │   ├── apiHelpers.js        # Formatting scripts and dynamic severity stylers
│   │   ├── freeApi.js           # Open-Meteo endpoint pipeline + risk algorithms
│   │   └── store.js             # Zustand store configuration
│   ├── App.jsx             # Entry point router and layout wrapper
│   └── index.jsx           # ReactDOM app mounting
├── package.json            # Script configs and dependencies
├── tailwind.config.js      # Custom theme colors and font configuration
└── vite.config.js          # Vite build options
```

---

## 🔧 Installation & Setup

### Prerequisites
* Node.js (v18.0.0 or higher recommended)
* npm (v9.0.0 or higher)

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone https://github.com/maisamabbas0323/climatecare-sentinel.git
cd climatecare-sentinel

# Install node dependencies
npm install
```

### 2. Run Local Development Server
Starts the Vite dev server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
Compiles and minifies the application assets into `dist/` for high performance hosting:
```bash
npm run build
npm run preview
```

### 4. Run Linter
Validates the project for code syntax errors and dependency arrays:
```bash
npm run lint
```

---

## 📡 API Integrations & Risk Heuristics

This application queries **public, open-source API endpoints** from Open-Meteo (no API key required):
1. **Geocoding API**: Translates city search queries to absolute geographical coordinates (`latitude`, `longitude`).
2. **Weather Forecast API**: Pulls current temperature, feels-like temperature, humidity, and rainfall forecasts.
3. **Air Quality API**: Fetches active European AQI, PM2.5, PM10, ozone ($O_3$), and nitrogen dioxide ($NO_2$) levels.

Environmental risks are calculated dynamically using standard epidemiological associations:
* **Heat Risk**: Evaluated on a $15^\circ\text{C}$ to $42^\circ\text{C}$ threshold.
* **AQI Risk**: Formulated using European AQI bands.
* **ER/ICU Strain**: Computed as a function of the composite temperature anomalies and pollutant concentrations, signaling hospital administration thresholds when ICU bed occupancy surpasses $65\%$.
