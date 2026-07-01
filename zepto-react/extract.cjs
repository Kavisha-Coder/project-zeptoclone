const fs = require('fs');
const path = require('path');

const dir = path.resolve(__dirname);
const html = fs.readFileSync(path.join(dir, '..', 'index.html'), 'utf8');

const sections = [
  'Laundry Care', 'Rice', 'hair care', 'dal', 'Personal Hygiene',
  'ghee', 'spices and seasoning', 'Namkeens', 'Soft Drinks',
  'Juices & Healthy Drinks', 'Chocolates', 'Cakes & Indian Mithai',
  'Instant Food', 'Dairy Products', 'Breakfast Foods'
];

const sectionMap = {
  'hair care': 'Hair Care',
  'ghee': 'Ghee & Oil',
  'dal': 'Dal'
};

const products = [];
let id = 1;

sections.forEach(section => {
  const titleDisplay = sectionMap[section] || section;
  const regex = new RegExp(`<section class="product-section">[\\s\\S]*?<h2>${section.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?</section>`, 'i');
  const match = html.match(regex);
  if (!match) {
    console.log(`Section not found: ${section}`);
    return;
  }
  const sectionHtml = match[0];
  
  const cardRegex = /<div class="product-card">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g;
  let cardMatch;
  while ((cardMatch = cardRegex.exec(sectionHtml)) !== null) {
    const card = cardMatch[0];
    
    const nameMatch = card.match(/<h3>([\s\S]*?)<\/h3>/);
    const priceMatch = card.match(/<span class="price">₹?([\d,.]+)<\/span>/);
    const oldPriceMatch = card.match(/<span class="old-price">₹?([\d,.]+)<\/span>/);
    const discountMatch = card.match(/<p class="discount">([\s\S]*?)<\/p>/);
    const weightMatch = card.match(/<p class="weight">([\s\S]*?)<\/p>/);
    const featureMatch = card.match(/<span class="feature">([\s\S]*?)<\/span>/);
    const ratingMatch = card.match(/<div class="rating">([\s\S]*?)<\/div>/);
    const tagMatch = card.match(/<span class="tag">([\s\S]*?)<\/span>/);
    const imgMatch = card.match(/<img src="(https?:\/\/[^"]+|data:image[^"]*?)"/);
    
    if (nameMatch && priceMatch) {
      const imgSrc = imgMatch ? imgMatch[1] : '';
      const isDataUri = imgSrc.startsWith('data:');
      
      products.push({
        id: id++,
        name: nameMatch[1].trim(),
        price: parseInt(priceMatch[1].replace(/,/g, '')),
        oldPrice: oldPriceMatch ? parseInt(oldPriceMatch[1].replace(/,/g, '')) : null,
        discount: discountMatch ? discountMatch[1].trim() : null,
        weight: weightMatch ? weightMatch[1].trim() : null,
        feature: featureMatch ? featureMatch[1].trim() : null,
        rating: ratingMatch ? ratingMatch[1].trim() : null,
        tag: tagMatch ? tagMatch[1].trim() : null,
        image: isDataUri ? imgSrc.substring(0, 80) + '...' : imgSrc,
        section: titleDisplay
      });
    }
  }
});

console.log(`Extracted ${products.length} products from ${sections.length} sections`);
fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'products.json'), JSON.stringify(products, null, 2));
console.log('Written to src/data/products.json');
