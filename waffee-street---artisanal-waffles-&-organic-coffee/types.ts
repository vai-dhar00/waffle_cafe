
export enum Category {
  WAFFLES = 'Waffles',
  CREPES = 'Crepes',
  PANCAKES = 'Pancakes',
  COFFEE = 'Coffee',
  DRINKS = 'Drinks',
  SIDES = 'Sides'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  isPopular?: boolean;
  isNew?: boolean;
  dietary?: string[]; // e.g., 'Vegan', 'GF'
}

export interface Location {
  id: string;
  name: string;
  address: string;
  hours: string;
  mapUrl: string;
  phone: string;
  parking: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  source: 'Google' | 'Talabat' | 'TripAdvisor';
  avatar: string;
}
