const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const { search, section, sort } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];
    }
    if (section) query.section = section;
    let productQuery = Product.find(query);
    if (sort === 'priceLowToHigh') productQuery = productQuery.sort({ price: 1 });
    else if (sort === 'priceHighToLow') productQuery = productQuery.sort({ price: -1 });
    else productQuery = productQuery.sort({ createdAt: -1 });
    const products = await productQuery;
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSections = async (req, res) => {
  try {
    const sections = await Product.distinct('section');
    res.json(sections);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
