# 🎵 AirWave — Web Radio Player

A beautiful, Apple Music-inspired web radio player built with React + TypeScript + Vite. Supports live radio streaming with an immersive UI, ambient sleep sounds, and Android APK packaging via Capacitor.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?logo=capacitor&logoColor=white)

## ✨ Features

- 🎧 **Live Radio Streaming** — BBC, NPR, Classic FM, Jazz FM, and more
- 🎹 **Lofi Zone** — 7 curated 24/7 lofi/chill streams for studying & relaxing
- 💿 **Vinyl Player** — Full-screen player with spinning vinyl record animation
- 🗺️ **Radio Map** — Interactive SVG world map to discover stations by country
- 😴 **Sleep Mode** — Timer presets + ambient sound mixer (rain, ocean, fireplace, birds, wind, café)
- 🌗 **Dark / Light Theme** — Glassmorphism UI with smooth theme transitions
- 🌐 **i18n** — Chinese (中文) and English language support
- 📱 **Mobile-First** — Optimized for mobile, packaged as Android APK via Capacitor

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 📦 Build Android APK

```bash
# Build web assets
npm run build

# Sync to Android
npx cap sync android

# Build debug APK
cd android
.\gradlew assembleDebug

# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

> **Prerequisites:** JDK 17+ and Android SDK must be installed.

## 🗂️ Project Structure

```
src/
├── audio/          # Ambient sound MP3 files
├── components/     # TabBar, StationCard, MiniPlayer, FullPlayer
├── data/           # Station definitions & metadata
├── hooks/          # useAudioPlayer (HLS + MP3 streaming)
├── i18n/           # Chinese & English translations
├── pages/          # Discover, MyStation, RadioMap, Sleep, Settings
├── store/          # Zustand stores (player, favorites, settings)
├── App.tsx         # Root component with routing
├── main.tsx        # Entry point
└── index.css       # Design system & animations
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Language | TypeScript |
| Build | Vite |
| State | Zustand (persisted) |
| Routing | React Router DOM |
| Streaming | hls.js + HTML5 Audio |
| i18n | i18next |
| Mobile | Capacitor (Android) |

## 📻 Built-in Stations

| Category | Stations |
|----------|----------|
| **Lofi** | Lofi Hip Hop, France Culture Lofi, Mouv Lofi, 24/7 Lofi, Chillhop, Lofi HipHop FM, Lofi Lounge |
| **Music** | BBC Radio 1/2/3/6, Classic FM, Jazz FM, Smooth Radio |
| **News** | BBC Radio 4, BBC World Service, NPR Live |

## 📄 License

MIT
