import api from '../api/axios.config';

export const getCombos = async () => {
  const response = await api.get('/combos');
  return response.data;
};