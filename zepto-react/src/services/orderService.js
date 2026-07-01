import api from './api';

export const orderService = {
  async createOrder(addressId, paymentMethod) {
    const { data } = await api.post('/orders', { addressId, paymentMethod });
    return data;
  },

  async getOrderById(id) {
    const { data } = await api.get(`/orders/${id}`);
    return data;
  },

  async getUserOrders() {
    const { data } = await api.get('/orders/my-orders');
    return data;
  },
};
