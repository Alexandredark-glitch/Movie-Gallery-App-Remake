# 🎬 Movie Gallery App – Full‑Stack React Explorer with Appwrite Analytics

A movie discovery app built with **React 18**, **Zustand**, and **Appwrite**, featuring a gooey animated navigation, debounced search, and persistent favorites – all deployed on GitHub Pages.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Zustand](https://img.shields.io/badge/Zustand-4-543DE0?style=for-the-badge&logo=zustand&logoColor=white)](https://zustand-demo.pmnd.rs)
[![Appwrite](https://img.shields.io/badge/Appwrite-F02E65?style=for-the-badge&logo=appwrite&logoColor=white)](https://appwrite.io)
[![React Router](https://img.shields.io/badge/React_Router-6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![TMDB API](https://img.shields.io/badge/TMDB_API-v3-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white)](https://developer.themoviedb.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

---

### 🔗 Live Demo & Source
- **Live Demo:** [https://alexandredark-glitch.github.io/[your-repo-name]/](https://alexandredark-glitch.github.io/[your-repo-name]/)
- **Source Code:** [https://github.com/Alexandredark-glitch/[your-repo-name]](https://github.com/Alexandredark-glitch/[your-repo-name])

---

## ✨ Core Features

| Feature | Technical Implementation |
|---------|--------------------------|
| 🔍 **Debounced Search** | A 1-second delay before the TMDB API call, reset on every keystroke, reducing network requests and avoiding stale results. |
| ❤️ **Persistent Favorites** | Zustand’s `persist` middleware stores favorites as an object (`id → movie`) in `localStorage` for O(1) lookup and instant toggle. |
| 📊 **Search Analytics** | Each unique search term is upserted into an Appwrite `metrics` collection with a counter. The homepage renders the top 6 trending searches. |
| 🎯 **Popular Movies Feed** | On initial load, the app fetches TMDB’s `/movie/popular` and displays results in a responsive grid. |
| 🌀 **Gooey Animated Navigation** | A custom `GooeyNav` component uses SVG filters, particles, and `requestAnimationFrame` for a liquid-switch effect on route change. |
| 🧩 **Component Architecture** | `Home` owns its own state and debounce logic; `Favorites` reads directly from the Zustand store; `Card` is a reusable presentational component. |

---

## 🧰 Tech Stack & Why These Choices

- **React 18 + Vite** – Fast refresh, modern hooks (`useState`, `useEffect`, `useRef`).
- **Zustand** – Minimal state management with built‑in `persist` middleware. Using an object map for favorites enables constant‑time addition, removal, and existence checks.
- **Appwrite** – Serverless NoSQL database used as an analytics backend. Queries are performed with `listDocuments`, `updateDocument`, and `createDocument`.
- **React Router v6** – Client‑side routing with `Link` components and nested routes.
- **TMDB API** – External data source for popular and searched movies.
- **Tailwind CSS** – Utility‑first styling for rapid UI development; custom animations via inline `<style>` tags and Tailwind classes.
- **Custom SVG GooeyNav** – An original implementation of a liquid‑like navigation using SVG filters (`feGaussianBlur`, `feColorMatrix`), dynamic particle generation, and `ResizeObserver` – no external animation library.

---

## ⚙️ How It Works

**Data flow:**

1. On mount, `Home` simultaneously fetches popular movies from TMDB and trending searches from Appwrite.
2. The search input is debounced (1 second). After the delay, the app calls TMDB’s `/search/movie`. If results exist, the search term and first movie are sent to Appwrite for analytics (upsert).
3. Favorites are managed globally via Zustand; any component can add/remove items. The `Favorites` page reads the object and renders the same `Card` components.
4. The `GooeyNav` component synchronises the active route with React Router, generating a particle explosion whenever a navigation link is clicked.

**Error & loading handling:**

- `Home` manages three states: `loading`, `error`, and `arr`. It displays a spinner during requests, an error message on failure, and a “No movies found” message for empty results.

**Code organisation:**

- `Services/API.js` – TMDB API calls.
- `Services/appwrite.js` – Appwrite database operations.
- `Store/store.js` – Zustand favorites store.
- `Pages/` – Route‑level components.
- `components/` – Reusable UI (Card, Search, Spinner, GooeyNav).

---

## 📈 Analytics with Appwrite

A `metrics` collection stores:

- `searchterm` (string)
- `count` (integer)
- `movie_id` (int)
- `url` (string – poster thumbnail)

The upsert logic:
1. `listDocuments` with an equality query on `searchterm`.
2. If a document exists → increment its `count` via `updateDocument`.
3. Otherwise → create a new document with `count = 1`.

Top trending searches are fetched with:
```javascript
database.listDocuments(databaseId, metricId, [
  Query.limit(6),
  Query.orderDesc("count")
]);
