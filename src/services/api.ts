import { Controller, Testimonial } from '@/types/controller';

// Mock API - Simula backend
export const controllersData: Controller[] = [
  {
    id: 1,
    name: 'Xbox Wireless Controller',
    brand: 'Microsoft',
    color: '#3a5bde',
    theme: 'xbox',
    price: 59.99,
    image: '🎮',
    features: [
      'Wireless connectivity up to 30ft',
      'Share button for instant content capture',
      'Textured grip for better control',
      'USB-C rechargeable battery',
      'Cross-platform compatibility'
    ],
    specs: {
      connectivity: 'Xbox Wireless, Bluetooth 5.0, USB-C',
      battery: '40 hours rechargeable',
      compatibility: ['Xbox Series X|S', 'Xbox One', 'Windows 10/11', 'Android', 'iOS'],
      weight: '287g'
    },
    rating: 4.8,
    reviews: 2847
  },
  {
    id: 2,
    name: 'DualSense Controller',
    brand: 'Sony',
    color: '#ff3c6a',
    theme: 'playstation',
    price: 69.99,
    image: '🎯',
    features: [
      'Haptic feedback technology',
      'Adaptive triggers with dynamic resistance',
      'Built-in microphone',
      'Create button for instant sharing',
      'Motion sensors for intuitive gameplay'
    ],
    specs: {
      connectivity: 'Bluetooth 5.1, USB-C',
      battery: '12-15 hours rechargeable',
      compatibility: ['PlayStation 5', 'Windows 10/11', 'Android', 'iOS'],
      weight: '280g'
    },
    rating: 4.9,
    reviews: 3521
  },
  {
    id: 3,
    name: 'Switch Pro Controller',
    brand: 'Nintendo',
    color: '#00c29a',
    theme: 'switch',
    price: 69.99,
    image: '🕹️',
    features: [
      'HD rumble for immersive feedback',
      'Built-in NFC for amiibo support',
      'Motion controls with gyro sensor',
      '40-hour battery life',
      'Traditional button layout'
    ],
    specs: {
      connectivity: 'Bluetooth 3.0, USB-C',
      battery: '40 hours rechargeable',
      compatibility: ['Nintendo Switch', 'Windows 10/11', 'Android'],
      weight: '246g'
    },
    rating: 4.7,
    reviews: 1893
  },
  {
    id: 4,
    name: 'Elite Gaming Controller',
    brand: 'Custom',
    color: '#b83dff',
    theme: 'custom',
    price: 179.99,
    image: '👾',
    features: [
      'Adjustable tension thumbsticks',
      'Interchangeable components',
      'Hair trigger locks',
      'Rechargeable battery with charging dock',
      'Customizable RGB lighting'
    ],
    specs: {
      connectivity: 'Wireless 2.4GHz, Bluetooth 5.2, USB-C',
      battery: '50+ hours rechargeable',
      compatibility: ['Xbox Series X|S', 'Xbox One', 'Windows 10/11', 'PC'],
      weight: '345g'
    },
    rating: 4.9,
    reviews: 892
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: 'Alex Rodriguez',
    role: 'Pro Gamer',
    content: 'The responsiveness and build quality are unmatched. Perfect for competitive gaming!',
    rating: 5,
    avatar: '👨‍💼'
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Content Creator',
    content: 'Amazing haptic feedback makes every game feel immersive. Worth every penny!',
    rating: 5,
    avatar: '👩‍🎨'
  },
  {
    id: 3,
    name: 'Marcus Johnson',
    role: 'Casual Player',
    content: 'Comfortable for long gaming sessions. Battery life is exceptional!',
    rating: 4,
    avatar: '👨‍💻'
  },
  {
    id: 4,
    name: 'Emma Williams',
    role: 'Esports Athlete',
    content: 'Precision and durability in one package. My go-to controller for tournaments.',
    rating: 5,
    avatar: '👩‍🚀'
  }
];

// API Functions
export const fetchControllers = async (): Promise<Controller[]> => {
  // Simula delay de rede
  await new Promise(resolve => setTimeout(resolve, 500));
  return controllersData;
};

export const fetchControllerById = async (id: number): Promise<Controller | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return controllersData.find(controller => controller.id === id);
};

export const fetchTestimonials = async (): Promise<Testimonial[]> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return testimonialsData;
};
