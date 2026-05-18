export interface Product {
    id: string;
    title: string;
    category: string;
    price: number;
    rating: number;
    image: string;
    description: string;
  }
  
  export interface Service {
    id: string;
    slug: string;
    title: string;
    category: string;
    duration: string;
    price: number;
    image: string;
    description: string;
    longDescription: string;
    features: string[];
  }
  
  export const PRODUCTS: Product[] = [
    {
      id: 'p1',
      title: 'Premium Charcoal Grill',
      category: 'Equipment',
      price: 299,
      rating: 4.9,
      image: 'https://picsum.photos/seed/grill/800/800',
      description: 'Heavy-duty steel construction with precision airflow control for the perfect sear.'
    },
    {
      id: 'p2',
      title: 'Artisan Spice Rub Set',
      category: 'Ingredients',
      price: 45,
      rating: 4.8,
      image: 'https://picsum.photos/seed/spices/800/800',
      description: 'A curated collection of small-batch rubs including Smoked Hickory and Spicy Peri-Peri.'
    },
    {
      id: 'p3',
      title: 'Damascus Steel Slicing Knife',
      category: 'Tools',
      price: 180,
      rating: 5.0,
      image: 'https://picsum.photos/seed/knife/800/800',
      description: 'Ultra-sharp, hand-forged knife designed specifically for perfect brisket slices.'
    },
    {
      id: 'p4',
      title: 'Hickory Smoking Chunks',
      category: 'Fuel',
      price: 25,
      rating: 4.6,
      image: 'https://picsum.photos/seed/wood/800/800',
      description: 'Kiln-dried hardwood chunks to provide that deep, sweet smoke flavor to your battle.'
    }
  ];
  
  export const SERVICES: Service[] = [
    {
      id: 's1',
      slug: 'masterclass-grilling',
      title: 'Grill Masterclass',
      category: 'Education',
      duration: '180 min',
      price: 250,
      image: 'https://picsum.photos/seed/chef/1200/800',
      description: 'Learn the secrets of temperature control and meat science from a certified Pitmaster.',
      longDescription: 'Our Grill Masterclass is an intensive, hands-on experience designed to take you from backyard novice to battle-ready pitmaster. We cover everything from coal management to internal temperature physics. You will handle multiple cuts including ribeye, pork belly, and whole birds.',
      features: [
        'Live charcoal management techniques',
        'Meat selection and butchery basics',
        'Marinade and rub physics',
        'Full tasting session included'
      ]
    },
    {
      id: 's2',
      slug: 'private-bbq-battle',
      title: 'Private BBQ Battle',
      category: 'Catering',
      duration: '240 min',
      price: 1200,
      image: 'https://picsum.photos/seed/bbq/1200/800',
      description: 'The ultimate party experience. Two pitmasters battle at your home to serve your guests.',
      longDescription: 'Bring the competition to your backyard. Two of our elite pitmasters will square off, cooking different regional styles (e.g., Texas vs. Carolina) for your guests to judge. It is entertainment and world-class dining rolled into one.',
      features: [
        'Two professional pitmasters',
        'Full service for up to 30 guests',
        'Customized regional menus',
        'Trophy and prizes for the winning style'
      ]
    },
    {
      id: 's3',
      slug: 'meat-sourcing-consultation',
      title: 'Meat Sourcing Concierge',
      category: 'Consulting',
      duration: '60 min',
      price: 90,
      image: 'https://picsum.photos/seed/steak/1200/800',
      description: 'Find the rarest cuts and highest quality wagyu through our network of local farms.',
      longDescription: 'Quit settling for supermarket cuts. Our concierge connects you directly with artisanal farms and specialized butchers. We help you source specific breeds, age profiles, and rare cuts that are usually reserved for fine dining restaurants.',
      features: [
        'Direct farm-to-table access',
        'Custom aging recommendations',
        'Bulk buying optimization',
        'Specialized breed advisory'
      ]
    }
  ];
  
  export const STORE_LOCATION = {
    lat: 37.42,
    lng: -122.08,
    address: '456 Grill Street, BBQ District',
    name: 'NYAMA BATTLE Flagship'
  };
