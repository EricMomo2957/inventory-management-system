import React from 'react'; // <--- ADD THIS LINE TO FIX THE ERROR
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';
import ProductList from "./pages/products/ProductList";
import ProductForm from "./pages/products/ProductForm"; 
import StockMovement from "./pages/stock/StockMovement"; 
import StockLogs from "./pages/stock/StockLogs";

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={<Login />} /> 

                    {/* Protected Routes Wrapper */}
                    <Route element={<ProtectedRoute />}>
                        {/* Layout Wrapper with Sidebar */}
                        <Route element={
                            <div className="app-layout">
                                <Sidebar />
                                <main className="main-content">
                                    <Outlet />
                                </main>
                            </div>
                        }>
                            {/* Combined General Access & Product Routes */}
                            <Route element={<ProtectedRoute allowedRoles={['Admin', 'Manager', 'Staff', 'Auditor']} />}>
                                <Route path="/dashboard" element={<Dashboard />} />
                                <Route path="/products" element={<ProductList />} />
                                <Route path="/products/add" element={<ProductForm />} />
                            </Route>
                            
                            <Route path="/stock" element={<StockMovement />} />
                            
                            {/* Admin/Manager specific routes */}
                            <Route element={<ProtectedRoute allowedRoles={['Admin', 'Manager']} />}>
                                <Route path="/stock-logs" element={<StockLogs />} />
                            </Route>
                        </Route>
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;