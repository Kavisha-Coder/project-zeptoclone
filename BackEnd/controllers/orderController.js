const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.createOrder = async (req, res) => {
  const { addressId, paymentMethod, items, subtotal, deliveryFee, handlingCharge, total, deliveryAddress } = req.body;
  try {
    let orderItems = items;
    let orderSubtotal = subtotal;
    let orderDeliveryFee = deliveryFee;
    let orderHandlingCharge = handlingCharge;
    let orderTotal = total;
    let addr = deliveryAddress;

    if (addressId && !deliveryAddress) {
      const Address = require('../models/Address');
      const address = await Address.findOne({ _id: addressId, user: req.user._id });
      if (!address) return res.status(404).json({ message: 'Address not found' });
      addr = { name: address.name, phone: address.phone, street: address.street, city: address.city, state: address.state, pincode: address.pincode };
    }

    if (!orderItems || orderItems.length === 0) {
      const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
      if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });
      orderItems = cart.items.map(i => ({
        product: i.product._id,
        name: i.product.name,
        price: i.product.price,
        image: i.product.images?.[0] || '',
        quantity: i.quantity,
      }));
      orderSubtotal = cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
      orderDeliveryFee = orderSubtotal > 300 ? 0 : 29;
      orderHandlingCharge = 4;
      orderTotal = orderSubtotal + orderDeliveryFee + orderHandlingCharge;
      cart.items = [];
      await cart.save();
    }

    const orderNumber = `ZEP-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const order = await Order.create({
      user: req.user._id,
      orderNumber,
      items: orderItems,
      deliveryAddress: addr,
      paymentMethod: paymentMethod || 'UPI',
      subtotal: orderSubtotal,
      deliveryFee: orderDeliveryFee,
      handlingCharge: orderHandlingCharge,
      total: orderTotal,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
