# Paws & Preferences: Find Your Favourite Kitty

A React web application that lets users discover their cat preferences through a Tinder-style swipe interface.

## Features

- 🐱 **Stack of Cats**: Browse through a curated stack of cat images sourced from [Cataas](https://cataas.com).
- 👆 **Swipe Gestures**: intuitive mechanics - Swipe **Right** to Like, Swipe **Left** to Nope.
- 📱 **Mobile First**: Responsive design optimized for touch devices.
- 📊 **Summary**: Review all your liked cats at the end of the session.
- ✨ **Fluid Animations**: Smooth interactions powered by Framer Motion.

## Tech Stack

- **React** (Vite): Core framework.
- **Tailwind CSS**: Utility-first styling.
- **Framer Motion**: Gesture handling and animations.
- **Lucide React**: Icons.

## getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository (if applicable) or navigate to the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the development server:
```bash
npm run dev
```

Open your browser to `http://localhost:5173`.

## Deliverables Checklist

- [x] Single-page web application.
- [x] Swipe right to "like", swipe left to "dislike".
- [x] Summary view of liked cats.
- [x] Source images from Cataas.
- [x] Mobile-friendly interface.

## Notes & Assumptions

- **API**: Uses `https://cataas.com/api/cats?limit=10` to fetch a fixed set of 10 cats per session.
- **State**: App state is local to the session and resets on refresh or "Start Over".
