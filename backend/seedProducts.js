import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Rolex Submariner',
    description: 'Professional diver watch with Oystersteel case and unidirectional rotatable bezel.',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400',
    stock: 5,
    category: 'men'
  },
  {
    name: 'Omega Speedmaster',
    description: 'The iconic moonwatch - first watch worn on the moon.',
    price: 7500,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400',
    stock: 8,
    category: 'men'
  },
  {
    name: 'Patek Philippe Nautilus',
    description: 'Luxury sports watch with distinctive porthole design.',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=400',
    stock: 2,
    category: 'men'
  },
  {
    name: 'Tag Heuer Carrera',
    description: 'Classic racing chronograph with Swiss precision.',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400',
    stock: 10,
    category: 'men'
  },
  {
    name: 'Cartier Tank',
    description: 'Timeless rectangular watch with elegant design.',
    price: 8900,
    image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=400',
    stock: 6,
    category: 'women'
  },
  {
    name: 'Audemars Piguet Royal Oak',
    description: 'Iconic octagonal bezel design with integrated bracelet.',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=400',
    stock: 3,
    category: 'men'
  },
  {
    name: 'Casio G-Shock',
    description: 'Ultimate tough watch - shock resistant and water resistant.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400',
    stock: 25,
    category: 'smartwatch'
  },
  {
    name: 'Apple Watch Ultra',
    description: 'Most rugged and capable Apple Watch yet.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400',
    stock: 15,
    category: 'smartwatch'
  },
  {
    name: 'Seiko Presage',
    description: 'Japanese craftsmanship with automatic movement.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400',
    stock: 12,
    category: 'men'
  },
  {
    name: 'Tissot PRX',
    description: 'Retro-inspired integrated bracelet sports watch.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=400',
    stock: 18,
    category: 'men'
  },
  {
    name: 'Longines Hydroconquest',
    description: 'Professional diving watch with ceramic bezel.',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=400',
    stock: 9,
    category: 'men'
  },
  {
    name: ' Breitling Navitimer',
    description: 'Legendary pilot watch with slide rule bezel.',
    price: 6800,
    image: 'https://images.unsplash.com/photo-1612817288484-1f4f94dc9561?w=400',
    stock: 4,
    category: 'men'
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(sampleProducts);
    console.log('Added sample products');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
