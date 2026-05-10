# 😂 Random Joke Viewer

A simple React + Vite application that fetches and displays one random joke at a time using the FreeAPI Random Jokes endpoint.

---

## 📌 Overview

This project is part of the **Web Dev Cohort 2026** assignment:  
**FreeAPI: Jokes Viewer Application**

The application displays a single joke in a clean, centered interface. Users can click the **New Joke** button to fetch another random joke instantly.

---

## ✨ Features

- Displays one random joke at a time
- Full-screen responsive UI
- "New Joke" button to fetch a new joke
- Loading state while fetching data
- Error handling with retry support
- Clean and engaging design

---

## 🛠️ Tech Stack

- React
- Vite
- JavaScript (JSX)
- Tailwind CSS (optional)
- FreeAPI Random Jokes API

---

## 🌐 API Used

```http
GET https://api.freeapi.app/api/v1/public/randomjokes/joke/random
```

---

## 📂 Project Structure

```text
jokes-viewer/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 How It Works

1. The app loads and calls the Random Jokes API.
2. One random joke is fetched and displayed.
3. The user clicks **New Joke**.
4. A new random joke replaces the current one.

---

## ⚙️ Installation & Setup

### Clone the repository

```bash
git clone <your-repository-url>
cd jokes-viewer
```

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```
