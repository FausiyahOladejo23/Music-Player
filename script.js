/* VibeTunes — plain JavaScript music player (Deezer public search API) */

const els = {
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
    cover: document.getElementById("cover-art"),
    title: document.getElementById("song-title"),
    artist: document.getElementById("song-artist"),
    audio: document.getElementById("audio-player"),
    play: document.getElementById("play-btn"),
    pause: document.getElementById("pause-btn"),
    next: document.getElementById("next-btn"),
    prev: document.getElementById("prev-btn"),
    bar: document.getElementById("progress-bar"),
    fill: document.getElementById("progress-fill"),
    current: document.getElementById("current-time"),
    duration: document.getElementById("duration"),
    top: document.getElementById("top-tracks"),
    favorites: document.getElementById("favorites"),
    recent: document.getElementById("recently-played"),
};

let tracks = [];
let index = 0;
let favorites = JSON.parse(localStorage.getItem("vt_favorites") || "[]");
let recent = JSON.parse(localStorage.getItem("vt_recent") || "[]");

/* ---------- data ---------- */

// Deezer blocks direct browser calls (CORS), so we route through a public proxy.
const PROXIES = [
    (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
    (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
];

async function fetchTracks(query = "pop") {
    const url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=25`;
    for (const proxy of PROXIES) {
        try {
            const res = await fetch(proxy(url));
            if (!res.ok) continue;
            const json = await res.json();
            const list = (json.data || [])
                .filter((t) => t.preview)
                .map((t) => ({
                    id: String(t.id),
                    title: t.title_short || t.title,
                    artist: t.artist?.name || "Unknown artist",
                    cover: t.album?.cover_medium || t.album?.cover,
                    preview: t.preview,
                }));
            if (list.length) return list;
        } catch (err) {
            console.warn("Deezer proxy failed", err);
        }
    }
    return FALLBACK_TRACKS;
}

const FALLBACK_TRACKS = [
    { id: "f1", title: "Neon Drive", artist: "VibeTunes Demo", cover: "https://picsum.photos/seed/neon/300", preview: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3" },
    { id: "f2", title: "Midnight Bloom", artist: "VibeTunes Demo", cover: "https://picsum.photos/seed/bloom/300", preview: "https://cdn.pixabay.com/download/audio/2021/08/04/audio_bb630cc098.mp3" },
    { id: "f3", title: "Soft Static", artist: "VibeTunes Demo", cover: "https://picsum.photos/seed/static/300", preview: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0c6ff1bab.mp3" },
    { id: "f4", title: "Glass Skyline", artist: "VibeTunes Demo", cover: "https://picsum.photos/seed/skyline/300", preview: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_2dde668d05.mp3" },
    { id: "f5", title: "Afterglow", artist: "VibeTunes Demo", cover: "https://picsum.photos/seed/afterglow/300", preview: "https://cdn.pixabay.com/download/audio/2021/11/25/audio_00fa5593f3.mp3" },
];

/* ---------- rendering ---------- */

function formatTime(sec) {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}

function trackCard(track, list) {
    const wrap = document.createElement("div");
    wrap.className = "track-card";
    wrap.id = `card-${list}-${track.id}`;

    const btn = document.createElement("button");
    btn.className = "track-card";
    btn.innerHTML = `
    <img src="${track.cover}" alt="${track.title} album cover" loading="lazy" />
    <div class="t">${track.title}</div>
    <div class="a">${track.artist}</div>`;
    btn.addEventListener("click", () => playTrack(track));

    const fav = document.createElement("button");
    const isFav = favorites.some((f) => f.id === track.id);
    fav.className = "fav-btn" + (isFav ? " on" : "");
    fav.textContent = isFav ? "♥ Saved" : "♡ Favorite";
    fav.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(track);
    });

    wrap.append(btn, fav);
    return wrap;
}

function renderRow(container, list, name, emptyText) {
    container.innerHTML = "";
    if (!list.length) {
        container.innerHTML = `<p class="empty">${emptyText}</p>`;
        return;
    }
    list.forEach((t) => container.appendChild(trackCard(t, name)));
}

function renderAll() {
    renderRow(els.top, tracks.slice(0, 5), "top", "No tracks found.");
    renderRow(els.favorites, favorites, "fav", "Tap ♡ on a track to save it here.");
    renderRow(els.recent, recent, "recent", "Nothing played yet.");
}

/* ---------- playback ---------- */

function loadTrack(track) {
    els.cover.src = track.cover;
    els.cover.alt = `${track.title} album cover`;
    els.title.textContent = track.title;
    els.artist.textContent = track.artist;
    els.audio.src = track.preview;
    els.fill.style.width = "0%";
    els.current.textContent = "0:00";
}

function playTrack(track) {
    const i = tracks.findIndex((t) => t.id === track.id);
    if (i >= 0) index = i;
    loadTrack(track);
    els.audio.play().catch(() => setPlaying(false));
    pushRecent(track);
}

function setPlaying(playing) {
    document.body.classList.toggle("playing", playing);
    els.play.classList.toggle("hidden", playing);
    els.pause.classList.toggle("hidden", !playing);
}

function next() {
    if (!tracks.length) return;
    index = (index + 1) % tracks.length;
    playTrack(tracks[index]);
}

function prev() {
    if (!tracks.length) return;
    index = (index - 1 + tracks.length) % tracks.length;
    playTrack(tracks[index]);
}

function togglePlay() {
    if (els.audio.paused) els.audio.play().catch(() => { });
    else els.audio.pause();
}

/* ---------- lists ---------- */

function toggleFavorite(track) {
    const exists = favorites.some((f) => f.id === track.id);
    favorites = exists ? favorites.filter((f) => f.id !== track.id) : [track, ...favorites].slice(0, 12);
    localStorage.setItem("vt_favorites", JSON.stringify(favorites));
    renderAll();
}

function pushRecent(track) {
    recent = [track, ...recent.filter((r) => r.id !== track.id)].slice(0, 10);
    localStorage.setItem("vt_recent", JSON.stringify(recent));
    renderAll();
}

/* ---------- events ---------- */

els.play.addEventListener("click", togglePlay);
els.pause.addEventListener("click", togglePlay);
els.next.addEventListener("click", next);
els.prev.addEventListener("click", prev);

els.audio.addEventListener("play", () => setPlaying(true));
els.audio.addEventListener("pause", () => setPlaying(false));
els.audio.addEventListener("ended", next);
els.audio.addEventListener("loadedmetadata", () => {
    els.duration.textContent = formatTime(els.audio.duration);
});
els.audio.addEventListener("timeupdate", () => {
    const pct = (els.audio.currentTime / (els.audio.duration || 30)) * 100;
    els.fill.style.width = `${pct}%`;
    els.current.textContent = formatTime(els.audio.currentTime);
});

els.bar.addEventListener("click", (e) => {
    const rect = els.bar.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (isFinite(els.audio.duration)) els.audio.currentTime = ratio * els.audio.duration;
});

els.searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = els.searchInput.value.trim() || "pop";
    els.title.textContent = "Loading…";
    tracks = await fetchTracks(q);
    index = 0;
    renderAll();
    if (tracks.length) playTrack(tracks[0]);
});

document.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    if (e.code === "ArrowRight") next();
    if (e.code === "ArrowLeft") prev();
    if (e.code === "ArrowUp") { e.preventDefault(); els.audio.volume = Math.min(1, els.audio.volume + 0.1); }
    if (e.code === "ArrowDown") { e.preventDefault(); els.audio.volume = Math.max(0, els.audio.volume - 0.1); }
});

/* ---------- theme ---------- */

const themeBtn = document.getElementById("theme-toggle");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("vt_theme", theme);
    if (themeBtn) {
        themeBtn.querySelector(".theme-icon").textContent = theme === "dark" ? "🌙" : "☀️";
        themeBtn.querySelector(".theme-label").textContent = theme === "dark" ? "Dark" : "Light";
    }
}

applyTheme(localStorage.getItem("vt_theme") || (prefersLight ? "light" : "dark"));

themeBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

/* ---------- init ---------- */

(async function init() {
    tracks = await fetchTracks("pop");
    renderAll();
    if (tracks.length) {
        loadTrack(tracks[0]);
        // Auto-play on load (browsers may block until first interaction).
        els.audio.play().then(() => pushRecent(tracks[0])).catch(() => {
            els.artist.textContent = `${tracks[0].artist} · press play to start`;
        });
    }
})();