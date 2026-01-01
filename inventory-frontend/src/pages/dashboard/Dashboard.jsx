//src/pages/dashboard/Dashboard.jsx

import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        lowStockCount: 0,
        recentLogs: []
    });

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // You will need to create this endpoint in your backend later
                const res = await api.get('/reports/dashboard-summary');
                setStats(res.data);
            } catch (err) {
                console.error("Error fetching stats", err);
            }
        };
        fetchDashboardData();
    }, []);

    return (
        <div className="dashboard-container">
            <h1>Inventory Overview</h1>
            
            <div className="stats-grid">
                <div className="card">
                    <h3>Total Products</h3>
                    <p className="stat-number">{stats.totalProducts}</p>
                </div>
                <div className="card warning">
                    <h3>Low Stock Items</h3>
                    <p className="stat-number">{stats.lowStockCount}</p>
                </div>
            </div>

            <section className="recent-activity">
                <h2>Recent Stock Movements</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Type</th>
                            <th>Qty</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.recentLogs.map(log => (
                            <tr key={log.id}>
                                <td>{log.product_name}</td>
                                <td className={log.type}>{log.type}</td>
                                <td>{log.quantity}</td>
                                <td>{new Date(log.created_at).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
};

export default Dashboard;