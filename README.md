<div align="center">

# 🎬 FlexShow

### *Discover movies & TV shows — beautifully.*

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TMDB](https://img.shields.io/badge/TMDB-API-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white)](https://www.themoviedb.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Latest-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br/>

> **FlexShow** is a sleek movie and TV show discovery app built with React, powered by the TMDB API — featuring real-time data, smooth animations, dark mode, and seamless browsing.

<br/>

<!-- 🖼️ SCREENSHOT — Add your banner/hero image here -->
![FlexShow Banner](./public/flexshow.png)

<br/>

</div>

---

## ✨ Features

- 🎥 &nbsp; **Browse Movies** — Discover the most popular movies updated in real time
- 📺 &nbsp; **Browse TV Shows** — Explore trending TV series from around the world
- 🔍 &nbsp; **Movie & Show Details** — Deep-dive into ratings, overviews, and release info
- 🌙 &nbsp; **Dark Mode** — Fully supported dark/light theme toggle
- 📄 &nbsp; **Load More Pagination** — Smooth append-based pagination, no page reloads
- 🎞️ &nbsp; **Smooth Animations** — Powered by Framer Motion for fluid transitions
- 📱 &nbsp; **Fully Responsive** — Works beautifully on mobile, tablet, and desktop

---

## 📸 Screenshots

<br/>

<!-- HOME PAGE -->
**Home Page — Movies**
![Home Page](./public/homepage.png)

<br/>

<!-- TV SHOWS -->
**TV Shows Page**
![TV Shows](./public/tvshowspage.png)

<br/>

<!-- DETAIL PAGE -->
**Movie / Show Detail Page**
![Detail Page](./public/detailpage.png)

<br/>

<!-- DARK MODE-->
**Light Mode**
![Light Mode](./public/lightmode.png)

<!-- Login Page -->
**Login Page**
![Login page](./public/login.png)

<!-- User Dashboard -->
**User Dashboard**
![User Dashboard](./public/dashboard.png)
<br/>

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) `v18+`
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/flexshow.git

# 2. Navigate into the project
cd flexshow

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173**

---

## 🗂️ Project Structure

```
flexshow/
├── public/
├── src/
│   ├── components/        # Reusable UI components (Loader, Headear)
│   ├── pages/
│   │   ├── Home.jsx       # Movies listing page
│   │   ├── Tvshows.jsx    # TV Shows listing page
│   │   └── ...            # Detail pages & other routes
│   ├── App.jsx            # Root component & router setup
│   └── main.jsx           # Entry point
├── index.html
├── tailwind.config.js
└── package.json
```

---

## 🔧 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Styling & responsive design |
| **Framer Motion** | Animations & transitions |
| **React Router v6** | Client-side routing |
| **TMDB API** | Movie & TV show data |
| **React Icons** | Icon library |

---

## 🌐 API Reference

This project uses the [TMDB (The Movie Database) API](https://www.themoviedb.org/documentation/api).

| Endpoint | Description |
|---|---|
| `GET /discover/movie` | Fetch popular movies |
| `GET /discover/tv` | Fetch popular TV shows |
| `GET /movie/{id}` | Fetch movie details |
| `GET /tv/{id}` | Fetch TV show details |

> ⚠️ You'll need your own TMDB API key for local development. Get one free at [themoviedb.org](https://www.themoviedb.org/settings/api).

---

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `/dist` folder, ready to deploy on **Vercel**, **Netlify**, or any static host.

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
```

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

---

<div align="center">

Made with ❤️ and React &nbsp;|&nbsp; Data provided by [TMDB](https://www.themoviedb.org/)

<!-- 🖼️ FOOTER IMAGE (optional) — Add a decorative footer banner here -->

![Thank You Image](./public/thanku.png)
</div>