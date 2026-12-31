import {
    LayoutDashboard,
    Building2,
    Users,
    Settings,
    LogOut,
    BriefcaseBusiness
} from "lucide-react";

import "./Sidebar.css";

const Sidebar = ({ activePage, setActivePage }) => {

    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard },
        { name: "Departments", icon: Building2 },
        { name: "Employees", icon: Users }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <div className="logo-icon">
                    <BriefcaseBusiness size={24} />
                </div>

                <div>
                    <h2>WorkSphere</h2>
                    <span>Management System</span>
                </div>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-heading">MAIN MENU</p>

                <nav className="sidebar-menu">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.name}
                                className={`sidebar-link ${
                                    activePage === item.name ? "active" : ""
                                }`}
                                onClick={() => setActivePage(item.name)}
                            >
                                <Icon size={20} />
                                <span>{item.name}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>

            <div className="sidebar-bottom">

                <button
                    className={`sidebar-link ${
                        activePage === "Settings" ? "active" : ""
                    }`}
                    onClick={() => setActivePage("Settings")}
                >
                    <Settings size={20} />
                    <span>Settings</span>
                </button>

                <div className="sidebar-user">
                    <div className="user-avatar">I</div>

                    <div className="user-details">
                        <h4>Administrator</h4>
                        <span>Admin Account</span>
                    </div>

                    <LogOut size={18} className="logout-icon" />
                </div>

            </div>

        </aside>
    );
};

export default Sidebar;