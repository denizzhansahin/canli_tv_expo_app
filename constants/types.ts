export enum Category {
  ALL = 'Tümü',
  GENERAL = 'Ulusal',
  NEWS = 'Haber',
  SPORTS = 'Spor',
  MUSIC = 'Müzik',
  KIDS = 'Çocuk',
  DRAMA = 'Dizi',
  DOC = 'Belgesel',
  ENTERTAINMENT = 'Eğlence',
  RELIGION = 'Dini',
}

export interface Channel {
  id: string;
  name: string;
  logo: string; // URL to logo image
  streamUrl: string; // Embed URL for the iframe
  websiteUrl?: string; // Official website URL
  youtubeUrl?: string; // Official YouTube channel URL
  category: Category;
  description?: string;
}

export interface ChannelState {
  activeChannel: Channel | null;
  isPlaying: boolean;
}