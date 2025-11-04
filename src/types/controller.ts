export interface Controller {
  id: number;
  name: string;
  brand: string;
  color: string;
  theme: 'xbox' | 'playstation' | 'switch' | 'custom';
  price: number;
  image: string;
  features: string[];
  specs: {
    connectivity: string;
    battery: string;
    compatibility: string[];
    weight: string;
  };
  rating: number;
  reviews: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}
