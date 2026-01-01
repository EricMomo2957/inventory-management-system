import api from './axios';

export const getInventoryStats = () => api.get('/reports/stats');
export const getMovementTrends = () => api.get('/reports/trends');