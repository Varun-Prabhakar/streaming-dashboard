# 🎬 Streaming Dashboard Clone (Next.js 14 + TypeScript + TMDB API)

This project is a simplified Netflix-style streaming dashboard built for the StoryBit Frontend Developer Assignment.

---

## 🚀 Features

- Built using **Next.js 14 App Router**
- Fully typed with **TypeScript**
- Movie data fetched from **TMDB API**
- Optimized images using Next.js `<Image />`
- **Server Components** for main data fetching
- Dynamic routing: `/movie/[id]`
- Fully responsive UI using **Tailwind CSS**
- Environment variables for security
- Deployed on Vercel

---

## 🛠️ Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- TMDB Movie API
- Vercel (deployment)

---

## 📂 Project Structure

app/
layout.tsx
page.tsx
movie/[id]/page.tsx
components/
Header.tsx
Hero.tsx
MovieRow.tsx
MovieCard.tsx
lib/
api.ts
types/
movie.ts
.env.local

---

## 🔑 Setup Instructions

### 1. Install dependencies


### 2. Create `.env.local`

TMDB_API_KEY=eb7e963597d515a6b50bc3cd01dd265d
TMDB_API_BASE=https://api.themoviedb.org/3

### 3. Run development server

npm run dev

### 4. Open the app

http://localhost:3000

---

## 🌍 Deployment

This project is deployed on **Vercel**.

**Live URL:**(https://streaming-dashboard-one.vercel.app/) 
**GitHub Repo:**(https://github.com/Varun-Prabhakar/streaming-dashboard.git)

---

## 🤖 AI Tools Used

See AI_Report.md for full explanation.

---

## 📸 Screenshots

![Alt text](<Screenshot (49).png>)
