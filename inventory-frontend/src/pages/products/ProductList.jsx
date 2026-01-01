import React, { useEffect, useState } from 'react';
import api from '../../api/axios'; // Use your central axios instance
import { useAuth } from '../../context/AuthContext'; // Use the custom hook
import { Link } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const { user } = useAuth(); 
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            // This hits the GET /api/products route in your backend
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            console.error("Failed to fetch products", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                // This hits the DELETE /api/products/:id route
                await api.delete(`/products/${id}`);
                setProducts(products.filter(p => p.id !== id));
            } catch (err) {
                alert("Error deleting product. It might be linked to stock logs.");
            }
        }
    };

    if (loading) return <div className="main-content"><p>Loading inventory...</p></div>;

    return (
        <div className="main-content"> {/* Changed to match your Sidebar layout class */}
            <div className="header-actions" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1>Product Inventory</h1>
                {(user?.role === 'Admin' || user?.role === 'Manager') && (
                    <Link to="/products/add" className="logout-btn" style={{ background: '#4f46e5', textDecoration: 'none' }}>
                        + Add New Product
                    </Link>
                )}
            </div>

            <table className="inventory-table">
                <thead>
                    <tr>
                        <th>SKU</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Stock Level</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td><strong>{product.sku}</strong></td>
                            <td>{product.name}</td>
                            <td>{product.category || 'Uncategorized'}</td>
                            <td>
                                <span className={product.current_stock <= product.min_stock_level ? 'stock-warning' : ''} 
                                      style={product.current_stock <= product.min_stock_level ? {color: 'red', fontWeight: 'bold'} : {}}>
                                    {product.current_stock}
                                </span>
                            </td>
                            <td>${product.price}</td>
                            <td>
                                <Link to={`/products/edit/${product.id}`} className="btn-edit" style={{ marginRight: '10px' }}>Edit</Link>
                                {user?.role === 'Admin' && (
                                    <button onClick={() => handleDelete(product.id)} className="btn-delete" style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>
                                        Delete
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductList;