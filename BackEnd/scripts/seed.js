require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const Product = require('../models/Product');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await Product.deleteMany({});
  console.log('Cleared products');

  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, '../../zepto-react/src/data/products.json'), 'utf-8'));

  const products = raw.products.map(p => {
    const discountMatch = p.discount?.match(/(\d+)/);
    const discountNum = discountMatch ? parseInt(discountMatch[1]) : 0;

    return {
      name: p.name,
      price: p.price,
      oldPrice: p.oldPrice || 0,
      discount: discountNum,
      images: p.image ? [p.image] : [],
      quantityUnit: p.weight || '',
      feature: p.feature || '',
      rating: p.rating || '',
      section: p.section || 'General',
      brand: p.name.split(' ')[0] || '',
      isBestseller: p.isBestseller || false,
    };
  });

  const result = await Product.insertMany(products);
  console.log(`Seeded ${result.length} products`);

  await User.deleteMany({});
  await User.create({ name: 'John Doe', email: 'john@test.com', password: '123456', phone: '+917777777777' });
  console.log('Created test user: john@test.com / 123456');

  process.exit(0);
};

seed().catch(e => { console.error(e); process.exit(1); });
