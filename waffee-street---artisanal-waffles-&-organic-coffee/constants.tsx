
import { Category, MenuItem, Location, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'w1',
    name: 'Kinder + Pistachio Dream',
    description: 'Fresh Belgian waffle topped with smooth Kinder chocolate, pistachio cream, and crushed nuts.',
    price: 35,
    category: Category.WAFFLES,
    image: 'https://images.unsplash.com/photo-1592308933326-6455a306443c?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'w2',
    name: 'Chocolate Tower',
    description: 'Triple-stacked waffles drizzled with dark, milk, and white Belgian chocolate.',
    price: 45,
    category: Category.WAFFLES,
    image: 'https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6?auto=format&fit=crop&q=80&w=800',
    isNew: true
  },
  {
    id: 'c1',
    name: 'Classic Nutella Crepe',
    description: 'Thin, buttery crepe filled with Nutella and fresh strawberries.',
    price: 28,
    category: Category.CREPES,
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p1',
    name: 'Pancake Pack (6 pcs)',
    description: 'Mini fluffy pancakes with choice of maple syrup or chocolate sauce.',
    price: 25,
    category: Category.PANCAKES,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cof1',
    name: 'Organic Spanish Latte',
    description: 'Signature organic coffee blend with condensed milk and a hint of cinnamon.',
    price: 22,
    category: Category.COFFEE,
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'd1',
    name: 'Strawberry Mojito',
    description: 'Refreshing muddled strawberries, fresh mint, lime, and sparkling soda.',
    price: 18,
    category: Category.DRINKS,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd2',
    name: 'Lotus Freakshake',
    description: 'Extravagant milkshake topped with Lotus biscuits, whipped cream, and caramel sauce.',
    price: 32,
    category: Category.DRINKS,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's1',
    name: 'Signature Acai Bowl',
    description: 'Premium organic acai topped with granola, banana, and peanut butter.',
    price: 38,
    category: Category.SIDES,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=800'
  }
];

export const LOCATIONS: Location[] = [
  {
    id: 'loc1',
    name: 'Sharjah Al Majaz',
    address: 'Al Majaz Waterfront, Corniche St, Sharjah',
    hours: 'Sun - Thu: 8:00 AM - 12:00 AM | Fri - Sat: 8:00 AM - 1:00 AM',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14431.234!2d55.385!3d25.325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f595!2sSharjah!5e0!3m2!1sen!2sae!4v163456789',
    phone: '+971 6 555 1234',
    parking: 'Free Waterfront Parking'
  },
  {
    id: 'loc2',
    name: 'Nad Al Hamar',
    address: 'Nad Al Hamar Avenues, Dubai',
    hours: 'Mon - Sun: 9:00 AM - 11:30 PM',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.123!2d55.375!3d25.185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6!2sNad+Al+Hamar!5e0!3m2!1sen!2sae!4v163456789',
    phone: '+971 4 555 5678',
    parking: 'RTA Parking and Mall Parking'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Sarah M.',
    rating: 5,
    comment: 'The Kinder waffle is basically a hug on a plate. Best dessert spot in Sharjah!',
    source: 'Google',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 'r2',
    author: 'Ahmed K.',
    rating: 4.5,
    comment: 'Their organic coffee is top-notch. Love the Spanish Latte. Great vibes for studying.',
    source: 'Talabat',
    avatar: 'https://i.pravatar.cc/150?u=ahmed'
  },
  {
    id: 'r3',
    author: 'Jessica L.',
    rating: 5,
    comment: 'Perfect place for an Instagram post! The freakshakes are massive and delicious.',
    source: 'TripAdvisor',
    avatar: 'https://i.pravatar.cc/150?u=jess'
  }
];
