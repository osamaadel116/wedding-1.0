export type ThemeType = 'blush' | 'ivorySage';

export interface CoupleConfig {
  partnerOne: string;
  partnerTwo: string;
  partnerOneFullName?: string;
  partnerTwoFullName?: string;
  partnerOneParents?: string;
  partnerTwoParents?: string;
  monogram?: string;
}

export interface EventDetail {
  title: string;
  venue: string;
  address: string;
  time: string;
  dateString?: string;
  mapLink: string;
  description?: string;
  dressCode?: string;
  calendarTitle?: string;
}

export interface StoryMilestone {
  yearOrDate: string;
  title: string;
  description: string;
  image?: string;
}

export interface GalleryImage {
  url: string;
  caption?: string;
  aspect?: 'square' | 'portrait' | 'landscape';
}

export interface RegistryItem {
  type: 'bank' | 'link' | 'custom';
  title: string;
  accountName?: string;
  accountNumber?: string;
  bankName?: string;
  qrCodeUrl?: string;
  linkUrl?: string;
  note?: string;
}

export interface WeddingConfig {
  theme: ThemeType;
  couple: CoupleConfig;
  weddingDate: string; // ISO datetime e.g. "2027-01-16T09:00:00"
  blessingText: string; // optional short line, empty = hidden
  bismillah?: {
    enabled: boolean;
    arabic?: string;
    translation?: string;
    invitationLead?: string;
  };
  hero: {
    heroImage: string;
    subtitle?: string;
    tagline?: string;
  };
  ourStory: {
    enabled: boolean;
    title?: string;
    text: string;
    quote?: string;
    quoteAuthor?: string;
    photo?: string;
    milestones?: StoryMilestone[];
  };
  events: {
    ceremony?: EventDetail;
    reception: EventDetail;
    afterparty?: EventDetail;
  };
  gallery: {
    enabled: boolean;
    title?: string;
    subtitle?: string;
    images: GalleryImage[];
  };
  rsvp: {
    enabled: boolean;
    deadline?: string;
    submitEndpoint: string;
    note?: string;
    maxGuestsPerInvite?: number;
  };
  registry: {
    enabled: boolean;
    title?: string;
    subtitle?: string;
    text: string;
    items?: RegistryItem[];
  };
  music: {
    src: string;
    title: string;
    artist?: string;
    autoplayOnOpen?: boolean;
  };
  footer: {
    message: string;
    hashtag: string;
    closingQuote?: string;
    copyrightYear?: string;
  };
}

export interface RSVPFormData {
  fullName: string;
  email?: string;
  phone?: string;
  attendance: 'attending' | 'declining' | '';
  guestCount: number;
  dietaryRestrictions?: string;
  attendingEvents?: {
    ceremony: boolean;
    reception: boolean;
  };
  wishes: string;
  timestamp?: string;
}

export interface GuestWish {
  id: string;
  name: string;
  message: string;
  attendance: 'attending' | 'declining';
  date: string;
}
