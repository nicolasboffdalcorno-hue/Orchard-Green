export interface MenuItem {
  name: string;
  description?: string;
  price?: string;
  isPopular?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
  note?: string;
}

export interface PopularDish {
  name: string;
  imageUrl: string;
  description: string;
  price: string;
}

export interface Review {
  id: string;
  author: string;
  avatarUrl?: string;
  rating: number;
  timeAgo: string;
  text: string;
  foodRating?: number;
  serviceRating?: number;
  ambienceRating?: number;
  pricePerPerson?: string;
  seatType?: string;
  noiseLevel?: string;
}

export interface EventOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
}

export interface ClosureNotice {
  date: string;
  event: string;
  facility: string;
}
