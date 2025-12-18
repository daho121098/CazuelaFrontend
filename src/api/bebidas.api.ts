import axios from './axios.config';
import type { Bebida } from '../models/Bebida';

export const getBebidas = async () => {
  const response = await axios.get<Bebida[]>('/bebidas');
  return response.data;
};
