import api from './axios';

export const getProducts = () => api.get('/products');
export const deleteProduct = (id) => api.delete(`/products/${id}`);
// You'll use this for your EditProduct.jsx later
export const getProductById = (id) => api.get(`/products/${id}`);

export const createProduct = (productData) => api.post('/products', productData);
export const getCategories = () => api.get('/categories');
export const getSuppliers = () => api.get('/suppliers');