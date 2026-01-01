import React, { useState, useEffect } from 'react';
import { updateStockMovement, fetchProducts } from '../../api/stock.api';

const StockMovement = () => {
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
        productId: '',
        type: 'IN',
        quantity: 1,
        reason: ''
    });
    const [message, setMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await fetchProducts();
            setProducts(data);
        } catch (err) {
            setMessage({ text: 'Failed to load products', type: 'error' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await updateStockMovement(formData);
            setMessage({ text: `Success! New stock: ${result.newStock}`, type: 'success' });
            // Reset form except for type
            setFormData({ ...formData, productId: '', quantity: 1, reason: '' });
        } catch (err) {
            setMessage({ text: err.response?.data?.message || 'Update failed', type: 'error' });
        }
    };

    return (
        <div className="stock-container">
            <h2>Stock Adjustment</h2>
            {message.text && <div className={`alert ${message.type}`}>{message.text}</div>}
            
            <form onSubmit={handleSubmit}>
                <label>Transaction Type</label>
                <select 
                    value={formData.type} 
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                    <option value="IN">Stock IN (Restock)</option>
                    <option value="OUT">Stock OUT (Sale/Dispatch)</option>
                </select>

                <label>Select Product</label>
                <select 
                    required
                    value={formData.productId} 
                    onChange={(e) => setFormData({...formData, productId: e.target.value})}
                >
                    <option value="">-- Choose a Product --</option>
                    {products.map(p => (
                        <option key={p.id} value={p.id}>{p.name} (Current: {p.current_stock})</option>
                    ))}
                </select>

                <label>Quantity</label>
                <input 
                    type="number" 
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                />

                <label>Reason / Note</label>
                <input 
                    type="text" 
                    placeholder="e.g. Monthly restock, Sale to Customer A"
                    value={formData.reason}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                />

                <button type="submit" className={formData.type === 'IN' ? 'btn-in' : 'btn-out'}>
                    Confirm {formData.type} Movement
                </button>
            </form>
        </div>
    );
};

export default StockMovement;