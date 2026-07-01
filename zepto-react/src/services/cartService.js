import api from './api';

export const cartService = {
  async getCart() {
    const { data } = await api.get('/cart');
    return data;
  },

  async addToCart(productId, quantity = 1) {
    const { data } = await api.post('/cart/add', { productId, quantity });
    return data;
  },

  async removeFromCart(productId) {
    const { data } = await api.post('/cart/remove', { productId });
    return data;
  },

  async updateQuantity(productId, quantity) {
    const { data } = await api.put('/cart/update', { productId, quantity });
    return data;
  },

  async clearCart() {
    const { data } = await api.delete('/cart');
    return data;
  },

  async applyCoupon(code) {
    const { data } = await api.post('/cart/coupon', { code });
    return data;
  },
};
