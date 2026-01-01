import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduct, getCategories, getSuppliers } from '../../api/product.api';

const AddProduct = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [formData, setFormData] = useState({
        sku: '',
        name: '',
        category_id: '',
        supplier_id: '',
        price: '',
        current_stock: 0,
        min_stock_level: 5
    });

    useEffect(() => {
        const loadFormData = async () => {
            try {
                const [catRes, supRes] = await Promise.all([getCategories(), getSuppliers()]);
                setCategories(catRes.data);
                setSuppliers(supRes.data);
            } catch (err) {
                console.error("Error loading form data", err);
            }
        };
        loadFormData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createProduct(formData);
            navigate('/products'); // Redirect to list after success
        } catch (err) {
            alert(err.response?.data?.message || "Error creating product");
        }
    };

    return (
        <div className="form-container">
            <h1>Add New Product</h1>
            <form onSubmit={handleSubmit} className="standard-form">
                <div className="form-group">
                    <label>SKU (Unique Code)</label>
                    <input type="text" required value={formData.sku}
                        onChange={(e) => setFormData({...formData, sku: e.target.value})} />
                </div>

                <div className="form-group">
                    <label>Product Name</label>
                    <input type="text" required value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Category</label>
                        <select required value={formData.category_id}
                            onChange={(e) => setFormData({...formData, category_id: e.target.value})}>
                            <option value="">Select Category</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Supplier</label>
                        <select required value={formData.supplier_id}
                            onChange={(e) => setFormData({...formData, supplier_id: e.target.value})}>
                            <option value="">Select Supplier</option>
                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Price ($)</label>
                        <input type="number" step="0.01" required value={formData.price}
                            onChange={(e) => setFormData({...formData, price: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Min. Stock Level (Alert)</label>
                        <input type="number" value={formData.min_stock_level}
                            onChange={(e) => setFormData({...formData, min_stock_level: e.target.value})} />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" onClick={() => navigate('/products')} className="btn-secondary">Cancel</button>
                    <button type="submit" className="btn-primary">Save Product</button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;