import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Department from "./pages/Department";
import Employee from "./pages/Employee";

import "./App.css";

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [showRegister, setShowRegister] = useState(false);

    const [activePage, setActivePage] = useState("Dashboard");

    // Show Login or Register page
    if (!isLoggedIn) {

        if (showRegister) {
            return (
                <Register
                    onLogin={() => setShowRegister(false)}
                />
            );
        }

        return (
            <Login
                onLogin={() => setIsLoggedIn(true)}
                onRegister={() => setShowRegister(true)}
            />
        );
    }

    // Display application pages
    const renderPage = () => {

        switch (activePage) {

            case "Dashboard":
                return <Dashboard />;

            case "Departments":
                return <Department />;

            case "Employees":
                return <Employee />;

            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="app-container">

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <div className="main-container">

                <Navbar
                    activePage={activePage}
                    onLogout={() => {
                        setIsLoggedIn(false);
                        setActivePage("Dashboard");
                    }}
                />

                <main className="page-content">
                    {renderPage()}
                </main>

            </div>

        </div>
    );
}

export default App;