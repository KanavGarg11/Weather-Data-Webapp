# 🌤️ Weather Dashboard Web Application

A modern and visually engaging **Weather Dashboard** built using **HTML, CSS, and JavaScript** that provides real-time weather information for any city. The application fetches live weather and air quality data from external APIs and displays it through attractive weather cards.

---

### 🎨 Modern User Interface

* Responsive card-based layout.
* Weather-specific visual backgrounds.
* Clean typography and structured information display.
* Attractive color palette and styling.

## 🚀 Features

### 🔍 City-Based Weather Search

* Search weather information for any city worldwide.
* Instant data retrieval with a single click.
* Input validation to prevent empty searches.

### 🌡️ Temperature Monitoring

* Current temperature in **Celsius (°C)**.
* Current temperature in **Fahrenheit (°F)**.
* Easy-to-read temperature display cards.

### ☁️ Weather Overview

* Displays current weather conditions such as:

  * Sunny
  * Cloudy
  * Rainy
  * Misty
  * Partly Cloudy
  * and more.

### 🌧️ Rain Information

* Displays current rain probability.
* Helps users plan outdoor activities.

### 🌬️ Wind Conditions

* Shows real-time wind speed.
* Data displayed in kilometers per hour (kph).

### 🌫️ Air Quality Index (AQI)

* Fetches live AQI data.
* Provides insight into environmental conditions.

### 💧 Humidity Monitoring

* Displays current humidity levels.
* Useful for understanding weather comfort conditions.

### 🔄 Loading Animation

* Animated refresh icon while data is being fetched.
* Improves user experience and feedback.

---

## 📸 Application Preview

```md
![Weather Dashboard](images/weather-dashboard.png)

![Weather Search](images/search-screen.png)

![Weather Details](images/weather-cards.png)
```

---

## 📂 Project Structure

```text
📦 Weather-App
│
├── index.html  
├── style.css          
├── script.js 
│
├── images/
│
└── README.md
```

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Fetch API
* REST APIs
* DOM Manipulation

---

## 🌐 APIs Used

### Weather Data

* WeatherAPI

Provides:

* Temperature
* Weather Condition
* Wind Speed
* Humidity

### Air Quality Data

* World Air Quality Index (WAQI) API

Provides:

* Real-time AQI values

---

## ⚙️ How It Works

1. Enter a city name.
2. Click the **Search** button.
3. The application fetches:

   * Current weather information
   * AQI data
4. Data is displayed inside dedicated weather cards.
5. Loading animation is shown while requests are processed.

---

## 📚 Concepts Practiced

This project helped in understanding:

* Async / Await
* API Integration
* JSON Parsing
* Error Handling
* DOM Manipulation
* Responsive UI Design
* CSS Grid Layout
* User Input Validation

---

---

## 🏃 Run Locally

### Clone Repository

```bash
git clone https://github.com/your-username/weather-app.git
```

### Open Project

```bash
cd weather-app
```

Open `index.html` in your browser.

---

## ⚠️ Note

This project uses external APIs. To run the application reliably:

1. Obtain your own API keys.
2. Replace the API keys inside `script.js`.
3. Ensure API requests use HTTPS endpoints.

---
