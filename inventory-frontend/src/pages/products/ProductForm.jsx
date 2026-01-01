import React, { useState } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const ProductForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
        price: '',
        quantity: 0,
        sku: ''
    });
    const navigate = useNavigate();

    // src/pages/products/ProductForm.jsx

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Ensure the field names match what the controller expects
            await api.post('/products', {
                name: formData.name,
                sku: formData.sku,
                description: formData.description,
                price: parseFloat(formData.price),
                quantity: parseInt(formData.quantity)
            });
            alert('Product added successfully!');
            navigate('/products');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to add product');
        }
    };

    return (
        <div className="form-container">
            <h2>Add New Product</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Product Name" required 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <input type="text" placeholder="SKU (Unique Code)" required 
                    onChange={(e) => setFormData({...formData, sku: e.target.value})} />
                <select onChange={(e) => setFormData({...formData, category: e.target.value})}>
                    <option value="">Select Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Clothing">Clothing</option>
                </select>
                <input type="number" placeholder="Price" required 
                    onChange={(e) => setFormData({...formData, price: e.target.value})} />
                <input type="number" placeholder="Initial Quantity" required 
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})} />
                <textarea placeholder="Description" 
                    onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                <button type="submit" className="btn-primary">Save Product</button>
            </form>
        </div>
    );
};

export default ProductForm;