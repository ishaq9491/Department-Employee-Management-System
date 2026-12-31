import { useEffect, useState } from "react";

import {
    Building2,
    Users,
    UserPlus,
    BriefcaseBusiness,
    ArrowUpRight,
    Clock
} from "lucide-react";

import {
    getAllDepartments,
    getAllEmployees
} from "../services/api";

import "./Dashboard.css";

const Dashboard = () => {

    const [departments, setDepartments] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDashboardData = async () => {

        try {
            setLoading(true);

            const [departmentResponse, employeeResponse] =
                await Promise.all([
                    getAllDepartments(),
                    getAllEmployees()
                ]);

            setDepartments(departmentResponse.data || []);
            setEmployees(employeeResponse.data || []);

        } catch (error) {
            console.error("Dashboard loading error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const stats = [
        {
            title: "Total Departments",
            value: departments.length,
            icon: Building2,
            color: "blue",
            description: "Registered departments"
        },
        {
            title: "Total Employees",
            value: employees.length,
            icon: Users,
            color: "purple",
            description: "Registered employees"
        },
        {
            title: "Average Employees",
            value: departments.length
                ? (employees.length / departments.length).toFixed(1)
                : 0,
            icon: UserPlus,
            color: "orange",
            description: "Per department"
        },
        {
            title: "Organization",
            value: "Active",
            icon: BriefcaseBusiness,
            color: "green",
            description: "Management status"
        }
    ];

    return (

        <div className="dashboard-page">

            <div className="dashboard-welcome">

                <div>
                    <span className="welcome-label">
                        OVERVIEW
                    </span>

                    <h1>Welcome to WorkSphere 👋</h1>

                    <p>
                        Manage your departments and employees
                        from one centralized dashboard.
                    </p>
                </div>

                <div className="welcome-icon">
                    <BriefcaseBusiness size={55} />
                </div>

            </div>

            <div className="dashboard-section-heading">
                <div>
                    <h2>Organization Overview</h2>
                    <p>Here is your organization's current status.</p>
                </div>
            </div>

            <div className="dashboard-stats">

                {stats.map((stat, index) => {

                    const Icon = stat.icon;

                    return (

                        <div className="dashboard-stat-card" key={index}>

                            <div className={`dashboard-stat-icon ${stat.color}`}>
                                <Icon size={24} />
                            </div>

                            <div className="dashboard-stat-content">

                                <p>{stat.title}</p>

                                <h2>
                                    {loading ? "..." : stat.value}
                                </h2>

                                <span>{stat.description}</span>

                            </div>

                            <ArrowUpRight
                                className="dashboard-stat-arrow"
                                size={18}
                            />

                        </div>

                    );

                })}

            </div>

            <div className="dashboard-bottom-grid">

                <div className="dashboard-card">

                    <div className="dashboard-card-heading">

                        <div>
                            <h2>Department Overview</h2>
                            <p>Your registered departments</p>
                        </div>

                        <Building2 size={21} />

                    </div>

                    {loading ? (

                        <p className="dashboard-empty">
                            Loading departments...
                        </p>

                    ) : departments.length === 0 ? (

                        <p className="dashboard-empty">
                            No departments available. Add your first department.
                        </p>

                    ) : (

                        <div className="dashboard-department-list">

                            {departments.slice(0, 5).map((department) => (

                                <div
                                    className="dashboard-department-item"
                                    key={department.deptId}
                                >

                                    <div className="dashboard-dept-icon">
                                        <Building2 size={19} />
                                    </div>

                                    <div>
                                        <h4>{department.deptName}</h4>
                                        <span>
                                            Department #{department.deptId}
                                        </span>
                                    </div>

                                    <span className="dashboard-active-badge">
                                        Active
                                    </span>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

                <div className="dashboard-card">

                    <div className="dashboard-card-heading">

                        <div>
                            <h2>Recent Employees</h2>
                            <p>Recently registered employees</p>
                        </div>

                        <Clock size={21} />

                    </div>

                    {loading ? (

                        <p className="dashboard-empty">
                            Loading employees...
                        </p>

                    ) : employees.length === 0 ? (

                        <p className="dashboard-empty">
                            No employees registered yet.
                        </p>

                    ) : (

                        <div className="dashboard-employee-list">

                            {employees.slice(-5).reverse().map((employee) => (

                                <div
                                    className="dashboard-employee-item"
                                    key={employee.empId}
                                >

                                    <div className="dashboard-employee-avatar">
                                        {employee.ename?.charAt(0).toUpperCase()}
                                    </div>

                                    <div className="dashboard-employee-info">
                                        <h4>{employee.ename}</h4>

                                        <span>
                                            {employee.departmentdto?.deptName ||
                                                "No Department"}
                                        </span>
                                    </div>

                                    <strong>
                                        ₹{Number(employee.salary || 0).toLocaleString("en-IN")}
                                    </strong>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};

export default Dashboard;