# 🎵 VibeTunes

A modern, responsive music preview application built with **HTML, CSS, and JavaScript** that allows users to search for songs and listen  powered by the **Deezer API**.

> 

---

## 📸 Preview

### Light Mode

![Light Mode](./light.png)

### Dark Mode

![Dark Mode](./dark.png)

---

## ✨ Features

- 🎵 Search songs by title, artist, or genre
- ▶️ Play official Deezer 30-second previews
- ⏯️ Music player controls
  - Play
  - Pause
  - Next
  - Previous
- ❤️ Favorite tracks
- 🕒 Recently Played section
- 🔍 Instant search
- 🌗 Light/Dark mode toggle
- ⌨️ Keyboard shortcuts
- 📱 Responsive design
- 🎨 Modern glassmorphism-inspired UI

---

## 🛠 Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Deezer Search API
- Fetch API
- Local Storage

---

## 📂 Project Structure

```
VibeTunes/
│
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── icons/
│   ├── images/
│   └── logo/
│
├── light.png
├── dark.png
└── README.md
```

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/yourusername/vibetunes.git
```

### Navigate into the project

```bash
cd vibetunes
```

### Run

Simply open

```
index.html
```

or use a local server such as:

```bash
Live Server (VS Code)
```

or

```bash
python -m http.server
```

---

## 🔍 Searching

Search for:

- Pop
- Afrobeats
- Drake
- Burna Boy
- Harry Styles
- Jazz
- Rock

The application fetches results directly from Deezer.

---

## 🎹 Keyboard Shortcuts

| Key | Action |
|------|---------|
| Space | Play / Pause |
| → | Next Track |
| ← | Previous Track |
| ↑ | Volume Up |
| ↓ | Volume Down |

---

## ❤️ Favorites

Users can save tracks to their favorites.

Favorites are stored using browser Local Storage, allowing them to persist between sessions.

---

## 🕒 Recently Played

The application automatically keeps a history of recently played tracks.

---

## 🌗 Theme Support

- Light Mode
- Dark Mode

Theme preference is remembered using Local Storage.

---

## 🌐 API

VibeTunes uses the **Deezer Search API**.

Example endpoint:

```
https://api.deezer.com/search?q=pop
```

Since Deezer does not allow direct browser requests because of CORS, the application uses proxy services during development.

Example:

```javascript
https://corsproxy.io/?https://api.deezer.com/search?q=pop
```

---

## ⚠️ Limitations

This project uses the public Deezer Search API.

Therefore:

- Only 30-second previews are available.
- Full song streaming is not supported.
- Results depend on Deezer's catalog.
- Public CORS proxies may occasionally become unavailable.

For production deployments, using a backend proxy is recommended.

---

## 🔮 Future Improvements

- User authentication
- Playlist creation
- Artist pages
- Album pages
- Queue management
- Shuffle mode
- Repeat mode
- Lyrics integration
- Spotify integration
- Music recommendations
- Audio visualizer
- Progressive Web App (PWA)
- Backend API
- User accounts
- Cloud synchronization

---

## 📄 License

This project is intended for educational and portfolio purposes.

Music previews and metadata belong to Deezer and their respective copyright owners.

---

## 👨‍💻 Author

Built by **Your Name**

GitHub:
LinkedIn:
Portfolio: