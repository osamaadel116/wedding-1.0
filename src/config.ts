import { WeddingConfig } from './types';

/**
 * WEDDING INVITATION CONFIGURATION
 * 
 * You can customize the entire wedding invitation website by editing this file!
 * - Switch theme between 'blush' (Blush Watercolor) and 'ivorySage' (Ivory Sage Floral)
 * - Update couple names, wedding date, blessing, venues, photos, music, etc.
 * - Toggle sections on/off with `enabled: true/false`
 */
export const config: WeddingConfig = {
  // Select theme: "blush" | "ivorySage"
  theme: "blush",

  couple: {
    partnerOne: "Samira Hadid",
    partnerTwo: "Murad Naser",
    partnerOneFullName: "Samira Hadid",
    partnerTwoFullName: "Murad Naser",
    partnerOneParents: "Daughter of Mr. & Mrs. Hadid",
    partnerTwoParents: "Son of Mr. & Mrs. Naser",
    monogram: "S & M"
  },

  // Wedding Date in ISO format (Year-Month-DayTHour:Minute:Second)
  // Powers countdown timer and structured date displays
  weddingDate: "2027-01-16T09:00:00",

  // Bismillah & Invocation
  bismillah: {
    enabled: true,
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    translation: "In The Name Of Allah The Most Beneficent And The Most Merciful",
    invitationLead: "Please Join Us To Celebrate The Wedding Of:"
  },

  // Optional blessing / invocation line
  blessingText: "In The Name Of Allah The Most Beneficent And The Most Merciful",

  hero: {
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
    subtitle: "WE ARE GETTING MARRIED",
    tagline: "Please join us to celebrate the wedding of Samira & Murad"
  },

  ourStory: {
    enabled: true,
    title: "Our Love Story",
    text: "From a chance encounter on a beautiful autumn afternoon to countless shared smiles, prayer, family gatherings, and quiet Sunday mornings. Years of growing together, discovering laughter in every little moment, and choosing each other with pure gratitude. We cannot wait to begin this next blessed chapter with the people who mean the world to us.",
    quote: "\"And We created you in pairs.\" — Surah An-Naba [78:8]",
    quoteAuthor: "Holy Quran",
    photo: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop",
    milestones: [
      {
        yearOrDate: "Summer 2021",
        title: "The First Meeting",
        description: "An unforgettable family introduction that sparked a connection of mutual respect, shared values, and deep understanding.",
        image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop"
      },
      {
        yearOrDate: "Autumn 2023",
        title: "The Engagement (Khitbah)",
        description: "Surrounded by both our families and elders, we exchanged promises to embark on this lifelong journey of love and faith together.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop"
      },
      {
        yearOrDate: "January 2027",
        title: "The Wedding (Nikah)",
        description: "Stepping into our forever with all of our loved ones witnessing our sacred bond at Borcelle Hotel.",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop"
      }
    ]
  },

  events: {
    ceremony: {
      title: "The Wedding Ceremony & Nikah",
      venue: "Borcelle Hotel",
      address: "123 Anywhere St., Any City, ST 12345",
      time: "09:00 AM — 12:00 PM",
      dateString: "Sunday, January 16, 2027",
      mapLink: "https://maps.google.com/?q=Borcelle+Hotel",
      description: "Nikah ceremony and blessing of the marriage followed by photo sessions with family and friends.",
      dressCode: "Formal Elegance / Modest & Garden Florals",
      calendarTitle: "Samira & Murad Wedding Ceremony"
    },
    reception: {
      title: "The Wedding Luncheon & Celebration",
      venue: "Borcelle Hotel — Grand Ballroom",
      address: "123 Anywhere St., Any City, ST 12345",
      time: "12:30 PM — 04:00 PM",
      dateString: "Sunday, January 16, 2027",
      mapLink: "https://maps.google.com/?q=Borcelle+Hotel",
      description: "Banquet dining, heartfelt toasts, dessert table, and celebrating the newlyweds.",
      dressCode: "Formal Elegance / Soft Neutrals & Dusty Rose",
      calendarTitle: "Samira & Murad Wedding Reception"
    }
  },

  gallery: {
    enabled: true,
    title: "Captured Moments",
    subtitle: "Memories from our favorite adventures and family milestones",
    images: [
      {
        url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1000&auto=format&fit=crop",
        caption: "Golden hour glow",
        aspect: "portrait"
      },
      {
        url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1000&auto=format&fit=crop",
        caption: "Weekend getaway together",
        aspect: "landscape"
      },
      {
        url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop",
        caption: "A promise of forever",
        aspect: "square"
      },
      {
        url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1000&auto=format&fit=crop",
        caption: "Walking hand in hand",
        aspect: "portrait"
      },
      {
        url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1000&auto=format&fit=crop",
        caption: "Celebrating new beginnings",
        aspect: "square"
      },
      {
        url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1000&auto=format&fit=crop",
        caption: "Forever grateful for this love",
        aspect: "landscape"
      }
    ]
  },

  rsvp: {
    enabled: true,
    deadline: "December 15, 2026",
    submitEndpoint: "https://formspree.io/f/placeholder",
    note: "Kindly confirm your presence by December 15, 2026 so we may warmly reserve your seat.",
    maxGuestsPerInvite: 4
  },

  registry: {
    enabled: false,
    title: "Wedding Registry & Gifts",
    subtitle: "Your prayers and presence at our wedding are the greatest blessing",
    text: "Should you wish to honor us with a gift, we have established a new home and honeymoon adventure fund. Thank you for your warmth, blessings, and generosity.",
    items: [
      {
        type: "bank",
        title: "New Home & Honeymoon Fund (Bank Transfer)",
        bankName: "Chase Bank",
        accountName: "Murad Naser & Samira Hadid",
        accountNumber: "8472-9102-3841",
        note: "For our dream honeymoon and new home"
      }
    ]
  },

  music: {
    src: "https://assets.mixkit.co/music/preview/mixkit-wedding-waltz-149.mp3",
    title: "Acoustic Oud & Romantic Piano Waltz",
    artist: "Acoustic Ensemble",
    autoplayOnOpen: true
  },

  footer: {
    message: "We cannot wait to celebrate this blessed day with all our beloved family and friends!",
    hashtag: "#SamiraAndMurad2027",
    closingQuote: "And He placed between you affection and mercy.",
    copyrightYear: "2027"
  }
};

export default config;
