import React from 'react'; // Removed useContext
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Updated to useAuth
import { 
  LayoutDashboard, 
  Package, 
  ArrowLeftRight, 
  Users, 
  BarChart3, 
  LogOut 
} from 'lucide-react';

const Sidebar = () => {
    // Use the custom hook instead of useContext(AuthContext)
    const { user, logout } = useAuth(); 

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} />, roles: ['Admin', 'Manager', 'Staff', 'Auditor'] },
        { name: 'Products', path: '/products', icon: <Package size={20} />, roles: ['Admin', 'Manager', 'Staff', 'Auditor'] },
        { name: 'Stock Movement', path: '/stock', icon: <ArrowLeftRight size={20} />, roles: ['Admin', 'Manager', 'Staff'] },
        { name: 'Reports', path: '/reports', icon: <BarChart3 size={20} />, roles: ['Admin', 'Manager', 'Auditor'] },
        { name: 'Users', path: '/users', icon: <Users size={20} />, roles: ['Admin'] },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h2>IMS Pro</h2>
            </div>
            
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    // This is the important logic that checks if the user is allowed to see the link
                    item.roles.includes(user?.role) && (
                        <NavLink 
                            key={item.path} 
                            to={item.path} 
                            className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </NavLink>
                    )
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-info">
                    {/* Shows real name and role from the Database */}
                    <p className="user-name">{user?.username}</p>
                    <p className="user-role">{user?.role}</p>
                </div>
                <button onClick={logout} className="logout-btn">
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;