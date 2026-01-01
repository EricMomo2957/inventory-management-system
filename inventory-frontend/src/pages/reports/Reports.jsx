import React, { useEffect, useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { getInventoryStats, getMovementTrends } from '../../api/report.api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
    const [stockData, setStockData] = useState(null);
    const [trendData, setTrendData] = useState(null);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const [stats, trends] = await Promise.all([getInventoryStats(), getMovementTrends()]);
                
                // Format Bar Chart (Stock Levels)
                setStockData({
                    labels: stats.data.map(item => item.name),
                    datasets: [{
                        label: 'Current Stock',
                        data: stats.data.map(item => item.current_stock),
                        backgroundColor: 'rgba(37, 99, 235, 0.6)',
                        borderColor: 'rgba(37, 99, 235, 1)',
                        borderWidth: 1,
                    }]
                });

                // Format Line Chart (Movement Trends)
                setTrendData({
                    labels: trends.data.map(item => item.date),
                    datasets: [
                        {
                            label: 'Stock IN',
                            data: trends.data.map(item => item.in_count),
                            borderColor: '#16a34a',
                            tension: 0.3,
                        },
                        {
                            label: 'Stock OUT',
                            data: trends.data.map(item => item.out_count),
                            borderColor: '#dc2626',
                            tension: 0.3,
                        }
                    ]
                });
            } catch (err) {
                console.error("Error loading reports", err);
            }
        };
        fetchReports();
    }, []);

    return (
        <div className="reports-container">
            <h1>Analytics & Reports</h1>
            
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Stock Levels by Product</h3>
                    {stockData ? <Bar data={stockData} /> : <p>Loading Chart...</p>}
                </div>

                <div className="chart-card">
                    <h3>Inventory Trends (Last 7 Days)</h3>
                    {trendData ? <Line data={trendData} /> : <p>Loading Chart...</p>}
                </div>
            </div>
        </div>
    );
};

export default Reports;