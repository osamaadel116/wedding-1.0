# 💍 Modern Wedding Invitation Microsite

A production-ready, single-page **React & Vite** digital wedding invitation website crafted with delicate watercolor floral aesthetics, romantic background music, interactive "Tap to Open" cover screen, live countdown timer, and seamless RSVP handling.

Driven entirely by **one central configuration file** (`src/config.ts`), making it effortless to customize for any wedding in minutes.

---

## ✨ Features

- 💌 **"Tap to Open" Cover Screen**: Luxury medallion motif, wax-seal open button, and personalized guest greeting via URL query parameters (`?to=GuestName`).
- 🎨 **Two Selectable Themes**:
  - **Theme A — "Blush Watercolor"**: Warm cream/blush background, dusty-rose and pink watercolor florals, deep brown/mauve text, circular medallion motifs.
  - **Theme B — "Ivory Sage Floral"**: Ivory/cream background, sage-green eucalyptus leaves, white florals, and thin gold accents.
- 🎵 **Background Music Player**: Persistent vinyl disc widget that spins during playback, loop support, volume slider, and romantic ambient audio synthesizer fallback.
- ⏳ **Live Real-time Countdown Timer**: Days, Hours, Minutes, and Seconds ticker synced to the exact wedding date & time.
- 📅 **Save to Calendar**: One-click Google Calendar and Apple Calendar / iCal (`.ics`) integration for all events.
- 📖 **Our Story & Milestones**: Romantic narrative block, milestone timeline, and couple portrait gallery.
- 📍 **Event Details & Parallax Backdrop**: Ceremony & Reception schedules, dress code cards, and interactive Google Maps preview.
- 📸 **Photo Gallery & Lightbox**: Responsive photo grid with zoomable fullscreen lightbox viewer.
- ✍️ **Interactive RSVP & Wishes Wall**: Attendee count, dietary choices, celebratory confetti animation, and community guestbook messages.
- 🎁 **Registry & Honeymoon Fund**: Bank transfer details with one-click copy account number button, and external registry links (Zola, Crate & Barrel, etc.).
- 🌸 **Subtle Floating Petals**: Lightweight canvas particle animation with gentle swaying motion.

---

## 🛠️ How to Customize (`src/config.ts`)

Open `src/config.ts` in your code editor. All text, dates, links, and photos are configured in this single file:

```typescript
export const config = {
  // 1. Theme: "blush" | "ivorySage"
  theme: "blush",

  // 2. Couple Information
  couple: {
    partnerOne: "Eleanor",
    partnerTwo: "Alexander",
    partnerOneFullName: "Eleanor Grace Vance",
    partnerTwoFullName: "Alexander James Montgomery",
    partnerOneParents: "Daughter of Mr. & Mrs. Thomas Vance",
    partnerTwoParents: "Son of Mr. & Mrs. Richard Montgomery",
    monogram: "E & A"
  },

  // 3. Wedding Date (ISO format for countdown timer)
  weddingDate: "2026-10-24T15:30:00",

  // 4. Optional blessing/invocation line (leave "" to hide)
  blessingText: "Together with their families, joyfully invite you to share in the celebration of their marriage",

  // 5. Hero Banner
  hero: {
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552",
    subtitle: "WE ARE GETTING MARRIED",
    tagline: "A celebration of love, laughter, and happily ever after"
  },

  // 6. Our Story (set enabled: false to hide)
  ourStory: {
    enabled: true,
    title: "Our Love Story",
    text: "From a chance encounter on a rainy autumn evening...",
    quote: "\"Whatever our souls are made of, his and mine are the same.\"",
    quoteAuthor: "Emily Brontë",
    photo: "https://images.unsplash.com/photo-1583939003579-730e3918a45a",
    milestones: [
      {
        yearOrDate: "October 2018",
        title: "The First Meeting",
        description: "A shared table at a bustling neighborhood cafe..."
      }
    ]
  },

  // 7. Event Schedules & Venues
  events: {
    ceremony: {
      title: "The Holy Matrimony",
      venue: "St. Jude's Conservatory Chapel",
      address: "450 Rosewood Terrace, Savannah, GA",
      time: "3:30 PM — 4:45 PM",
      mapLink: "https://maps.google.com/?q=Savannah,+GA",
      dressCode: "Formal Garden Attire / Black Tie Optional"
    },
    reception: {
      title: "The Dinner & Reception",
      venue: "The Grand Magnolia Estate",
      address: "1280 Magnolia Grove Lane, Savannah, GA",
      time: "6:00 PM — 11:30 PM",
      mapLink: "https://maps.google.com/?q=The+Grand+Magnolia+Savannah+GA",
      dressCode: "Cocktail Elegance / Soft Neutrals"
    }
  },

  // 8. Photo Gallery
  gallery: {
    enabled: true,
    title: "Captured Moments",
    images: [
      { url: "https://example.com/photo1.jpg", caption: "Our first trip" }
    ]
  },

  // 9. RSVP Form Settings
  rsvp: {
    enabled: true,
    deadline: "September 15, 2026",
    submitEndpoint: "https://formspree.io/f/your_form_id", // Paste your Formspree or Google Forms endpoint
    maxGuestsPerInvite: 4
  },

  // 10. Registry & Gift Accounts
  registry: {
    enabled: true,
    title: "Wedding Registry & Gifts",
    text: "Should you wish to honor us with a gift...",
    items: [
      {
        type: "bank",
        title: "Honeymoon Adventure Fund",
        bankName: "Chase Bank",
        accountName: "Alexander & Eleanor Montgomery",
        accountNumber: "8472-9102-3841"
      }
    ]
  },

  // 11. Background Music Track
  music: {
    src: "https://example.com/wedding-song.mp3",
    title: "Canon in D & Romantic Waltz",
    artist: "Acoustic Piano Ensemble"
  },

  // 12. Footer & Wedding Hashtag
  footer: {
    message: "We cannot wait to celebrate this special day with you!",
    hashtag: "#EleanorAndAlexander2026",
    closingQuote: "Love is patient, love is kind."
  }
};
```

---

## 💌 Personalized Guest Invitations

You can generate custom shareable invitation links for each guest with their name prominently displayed on the cover screen:

```
https://your-wedding-site.com/?to=Charlotte+%26+Ethan
https://your-wedding-site.com/?to=Dr.+Julian+Hayes
https://your-wedding-site.com/?to=The+Davenport+Family
```

---

## 🚀 Deployment Guide

### Deploy to Vercel (Recommended)
1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Select your repository.
4. Framework Preset will be automatically detected as **Vite**.
5. Click **"Deploy"**.

### Deploy to Netlify
1. Go to [netlify.com](https://netlify.com) and click **"Add new site"** -> **"Import an existing project"**.
2. Connect your GitHub repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **"Deploy Site"**.

---

## 📂 Project Structure

```
├── src/
│   ├── config.ts              # 🌟 Central customization configuration
│   ├── config.js              # Re-export for standard JS imports
│   ├── types.ts               # TypeScript interfaces
│   ├── App.tsx                # Main app layout and view transitions
│   ├── index.css              # Typography, theme variables, and keyframe animations
│   ├── main.tsx               # App entrypoint
│   ├── components/
│   │   ├── CoverScreen.tsx    # "Tap to open" luxury envelope & wax seal screen
│   │   ├── Hero.tsx           # Names, date, live countdown, and calendar export
│   │   ├── OurStory.tsx       # Narrative block, quote, and milestone timeline
│   │   ├── EventDetails.tsx   # Ceremony & Reception cards, parallax map view
│   │   ├── Gallery.tsx        # Responsive photo grid with lightbox zoom modal
│   │   ├── RSVPSection.tsx    # RSVP form, celebratory confetti & wishes guestbook
│   │   ├── RegistrySection.tsx# Bank accounts with copy button & gift links
│   │   ├── Footer.tsx         # Thank you note, hashtag copy & monogram crest
│   │   ├── Navigation.tsx     # Desktop sticky navbar + mobile bottom pill bar
│   │   ├── MusicPlayer.tsx    # Floating spinning vinyl disc audio controller
│   │   ├── PetalCanvas.tsx    # Floating falling-petals canvas particle effect
│   │   ├── FloralDecorations.tsx # SVG watercolor botanical corners & medallion frames
│   │   └── ThemeSwitcher.tsx  # Interactive live theme preview tool
│   └── utils/
│       ├── audio.ts           # Dual-mode music player + Web Audio romantic synth
│       └── calendar.ts        # Countdown calculator & GCal / iCal generator
├── index.html                 # Google Fonts preconnect & metadata
├── metadata.json              # AI Studio App metadata
└── package.json               # Dependencies and scripts
```
