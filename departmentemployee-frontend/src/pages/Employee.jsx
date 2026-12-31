import { useEffect, useState } from "react";

import {
    Users,
    Plus,
    Search,
    Trash2,
    X,
    RefreshCw,
    UserPlus
} from "lucide-react";

import {
    getAllEmployees,
    getAllDepartments,
    saveEmployee,
    deleteEmployee
} from "../services/api";

import "./Employee.css";

const Employee = () => {

    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [ename, setEname] = useState("");
    const [salary, setSalary] = useState("");
    const [deptId, setDeptId] = useState("");

    const [searchTerm, setSearchTerm] = useState("");

    const [showModal, setShowModal] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch employees and departments
    const fetchData = async () => {

        try {
            setLoading(true);
            setError("");

            const [employeeResponse, departmentResponse] =
                await Promise.all([
                    getAllEmployees(),
                    getAllDepartments()
                ]);

            setEmployees(employeeResponse.data || []);
            setDepartments(departmentResponse.data || []);

        } catch (err) {

            console.error(err);

            setError("Unable to load employee information.");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Add employee
    const handleAddEmployee = async (e) => {

        e.preventDefault();

        if (!ename.trim() || !salary || !deptId) {
            setError("Please fill all employee details.");
            return;
        }

        if (Number(salary) <= 0) {
            setError("Salary must be greater than zero.");
            return;
        }

        try {

            setSaving(true);
            setError("");
            setMessage("");

            const employee = {
                ename: ename.trim(),
                salary: Number(salary),
                departmentdto: {
                    deptId: Number(deptId)
                }
            };

            await saveEmployee(employee);

            setEname("");
            setSalary("");
            setDeptId("");

            setShowModal(false);

            setMessage("Employee added successfully!");

            await fetchData();

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data ||
                "Unable to add employee."
            );

        } finally {
            setSaving(false);
        }
    };

    // Delete employee
    const handleDeleteEmployee = async (empId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) return;

        try {

            setError("");
            setMessage("");

            await deleteEmployee(empId);

            setMessage("Employee deleted successfully!");

            await fetchData();

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data ||
                "Unable to delete employee."
            );
        }
    };

    // Search employees
    const filteredEmployees = employees.filter((employee) => {

        const name = employee.ename?.toLowerCase() || "";

        const department =
            employee.departmentdto?.deptName?.toLowerCase() || "";

        const search = searchTerm.toLowerCase();

        return name.includes(search) || department.includes(search);
    });

    return (

        <div className="employee-page">

            {/* Header */}
            <div className="employee-header">

                <div>
                    <h1>Employees</h1>

                    <p>
                        Manage your organization's employee information.
                    </p>
                </div>

                <button
                    className="add-employee-btn"
                    onClick={() => {
                        setError("");
                        setShowModal(true);
                    }}
                >
                    <Plus size={19} />
                    Add Employee
                </button>

            </div>

            {/* Notifications */}
            {message && (
                <div className="employee-success">
                    {message}
                    <button onClick={() => setMessage("")}>
                        <X size={16} />
                    </button>
                </div>
            )}

            {error && (
                <div className="employee-error">
                    {error}
                    <button onClick={() => setError("")}>
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Statistics */}
            <div className="employee-stats">

                <div className="employee-stat-card">

                    <div className="employee-stat-icon">
                        <Users size={24} />
                    </div>

                    <div>
                        <p>Total Employees</p>
                        <h2>{employees.length}</h2>
                        <span>Registered employees</span>
                    </div>

                </div>

                <div className="employee-stat-card">

                    <div className="employee-stat-icon purple">
                        <UserPlus size={24} />
                    </div>

                    <div>
                        <p>Total Departments</p>
                        <h2>{departments.length}</h2>
                        <span>Available departments</span>
                    </div>

                </div>

            </div>

            {/* Employee Table */}
            <div className="employee-table-container">

                <div className="employee-table-header">

                    <div>
                        <h2>All Employees</h2>
                        <p>View and manage your employees.</p>
                    </div>

                    <div className="employee-table-actions">

                        <div className="employee-search">

                            <Search size={18} />

                            <input
                                type="text"
                                placeholder="Search employee..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />

                        </div>

                        <button
                            className="employee-refresh-btn"
                            onClick={fetchData}
                            title="Refresh"
                        >
                            <RefreshCw size={18} />
                        </button>

                    </div>

                </div>

                <div className="employee-table-wrapper">

                    <table className="employee-table">

                        <thead>
                            <tr>
                                <th>EMPLOYEE ID</th>
                                <th>EMPLOYEE NAME</th>
                                <th>SALARY</th>
                                <th>DEPARTMENT</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="5" className="employee-table-message">
                                        Loading employees...
                                    </td>
                                </tr>

                            ) : filteredEmployees.length === 0 ? (

                                <tr>
                                    <td colSpan="5" className="employee-table-message">
                                        No employees found.
                                    </td>
                                </tr>

                            ) : (

                                filteredEmployees.map((employee) => (

                                    <tr key={employee.empId}>

                                        <td>
                                            #{employee.empId}
                                        </td>

                                        <td>
                                            <div className="employee-name-cell">

                                                <div className="employee-avatar">
                                                    {employee.ename?.charAt(0).toUpperCase()}
                                                </div>

                                                <span>{employee.ename}</span>

                                            </div>
                                        </td>

                                        <td>
                                            <strong>
                                                ₹{Number(employee.salary || 0).toLocaleString("en-IN")}
                                            </strong>
                                        </td>

                                        <td>
                                            <span className="employee-department-badge">
                                                {employee.departmentdto?.deptName ||
                                                    "Not Assigned"}
                                            </span>
                                        </td>

                                        <td>

                                            <button
                                                className="employee-delete-btn"
                                                title="Delete Employee"
                                                onClick={() =>
                                                    handleDeleteEmployee(
                                                        employee.empId
                                                    )
                                                }
                                            >
                                                <Trash2 size={17} />
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

                <div className="employee-table-footer">
                    Showing {filteredEmployees.length} of {employees.length} employees
                </div>

            </div>

            {/* Add Employee Modal */}
            {showModal && (

                <div className="employee-modal-overlay">

                    <div className="employee-modal">

                        <div className="employee-modal-header">

                            <div className="employee-modal-icon">
                                <UserPlus size={24} />
                            </div>

                            <button
                                className="employee-modal-close"
                                onClick={() => setShowModal(false)}
                            >
                                <X size={20} />
                            </button>

                        </div>

                        <h2>Add New Employee</h2>

                        <p className="employee-modal-description">
                            Enter employee information and assign a department.
                        </p>

                        <form onSubmit={handleAddEmployee}>

                            <label>Employee Name</label>

                            <input
                                type="text"
                                placeholder="Enter employee name"
                                value={ename}
                                onChange={(e) => setEname(e.target.value)}
                            />

                            <label>Salary (₹)</label>

                            <input
                                type="number"
                                placeholder="Enter salary"
                                min="1"
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                            />

                            <label>Department</label>

                            <select
                                value={deptId}
                                onChange={(e) => setDeptId(e.target.value)}
                            >

                                <option value="">
                                    Select Department
                                </option>

                                {departments.map((department) => (

                                    <option
                                        key={department.deptId}
                                        value={department.deptId}
                                    >
                                        {department.deptName}
                                    </option>

                                ))}

                            </select>

                            {departments.length === 0 && (
                                <p className="employee-no-department">
                                    Create a department before adding employees.
                                </p>
                            )}

                            <div className="employee-modal-buttons">

                                <button
                                    type="button"
                                    className="employee-cancel-btn"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="employee-save-btn"
                                    disabled={saving || departments.length === 0}
                                >
                                    {saving ? "Saving..." : "Create Employee"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Employee;