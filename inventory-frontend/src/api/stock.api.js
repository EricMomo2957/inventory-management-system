import api from './axios';

export const updateStockMovement = async (data) => {
    // data: { productId, type, quantity, reason }
    const response = await api.post('/stock/move', data);
    return response.data;
};

export const fetchProducts = async () => {
    const response = await api.get('/products');
    return response.data;
};