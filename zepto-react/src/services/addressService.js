import api from './api';

export const addressService = {
  async getAddresses() {
    const { data } = await api.get('/addresses');
    return data;
  },

  async addAddress(address) {
    const { data } = await api.post('/addresses', address);
    return data;
  },

  async deleteAddress(id) {
    const { data } = await api.delete(`/addresses/${id}`);
    return data;
  },
};
