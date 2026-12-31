import {
    Search,
    Bell,
    ChevronDown,
    LogOut
} from "lucide-react";

import "./Navbar.css";

const Navbar = ({ activePage, onLogout }) => {

    return (
        <header className="navbar">

            <div className="navbar-title">
                <h2>{activePage}</h2>
                <p>Welcome back! Here's what's happening today.</p>
            </div>

            <div className="navbar-actions">

                <div className="navbar-search">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search anything..."
                    />

                    <span>⌘ K</span>
                </div>

                <button className="notification-button">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>

                <div className="navbar-profile">

                    <div className="profile-avatar">I</div>

                    <div className="profile-info">
                        <h4>Administrator</h4>
                        <span>Admin</span>
                    </div>

                    <ChevronDown size={17} />

                </div>

                <button
                    className="logout-button"
                    onClick={onLogout}
                    title="Logout"
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>

            </div>

        </header>
    );
};

export default Navbar;