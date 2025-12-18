import api from './axios.config';
import type { Tamal } from '../models/Tamal';

export const getTamales = async (): Promise<Tamal[]> => {
  const res = await api.get('/tamales');
  return res.data;
};
