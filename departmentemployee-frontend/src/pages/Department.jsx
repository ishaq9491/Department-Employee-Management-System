import { useEffect, useState } from "react";

import {
    Plus,
    Search,
    Building2,
    Trash2,
    X,
    RefreshCw,
    Pencil,
    Users
} from "lucide-react";

import {
    getAllDepartments,
    saveDepartment,
    deleteDepartment
} from "../services/api";

import "./Department.css";

const Department = () => {

    const [departments, setDepartments] = useState([]);
    const [departmentName, setDepartmentName] = useState("");

    const [searchTerm, setSearchTerm] = useState("");

    const [showModal, setShowModal] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch all departments
    const fetchDepartments = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await getAllDepartments();

            setDepartments(response.data || []);

        } catch (err) {

            console.error(err);

            setError(
                "Unable to load departments. Please check your backend server."
            );

        } finally {
            setLoading(false);
        }
    };

    // Load departments when component opens
    useEffect(() => {
        fetchDepartments();
    }, []);

    // Add department
    const handleAddDepartment = async (e) => {

        e.preventDefault();

        if (!departmentName.trim()) {
            setError("Please enter a department name.");
            return;
        }

        try {

            setSaving(true);
            setError("");
            setMessage("");

            await saveDepartment({
                deptName: departmentName.trim()
            });

            setDepartmentName("");
            setShowModal(false);

            setMessage("Department added successfully!");

            await fetchDepartments();

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data ||
                "Unable to add department. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    // Delete department
    const handleDeleteDepartment = async (deptId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this department?"
        );

        if (!confirmDelete) return;

        try {

            setError("");
            setMessage("");

            await deleteDepartment(deptId);

            setMessage("Department deleted successfully!");

            await fetchDepartments();

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data ||
                "Unable to delete department. It may have employees assigned."
            );
        }
    };

    // Search departments
    const filteredDepartments = departments.filter((department) =>
        department.deptName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    return (

        <div className="department-page">

            {/* Page Header */}
            <div className="department-header">

                <div>
                    <h1>Departments</h1>

                    <p>
                        Manage your organization's departments and teams.
                    </p>
                </div>

                <button
                    className="add-department-btn"
                    onClick={() => {
                        setError("");
                        setShowModal(true);
                    }}
                >
                    <Plus size={19} />
                    Add Department
                </button>

            </div>

            {/* Notification Messages */}
            {message && (
                <div className="department-success">
                    {message}
                    <button onClick={() => setMessage("")}>
                        <X size={16} />
                    </button>
                </div>
            )}

            {error && (
                <div className="department-error">
                    {error}
                    <button onClick={() => setError("")}>
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Statistics */}
            <div className="department-stats">

                <div className="department-stat-card">

                    <div className="department-stat-icon">
                        <Building2 size={24} />
                    </div>

                    <div>
                        <p>Total Departments</p>
                        <h2>{departments.length}</h2>
                        <span>Registered departments</span>
                    </div>

                </div>

                <div className="department-stat-card">

                    <div className="department-stat-icon purple">
                        <Users size={24} />
                    </div>

                    <div>
                        <p>Matching Results</p>
                        <h2>{filteredDepartments.length}</h2>
                        <span>Based on your search</span>
                    </div>

                </div>

            </div>

            {/* Department Table */}
            <div className="department-table-container">

                <div className="department-table-header">

                    <div>
                        <h2>All Departments</h2>
                        <p>View and manage all registered departments.</p>
                    </div>

                    <div className="department-table-actions">

                        <div className="department-search">
                            <Search size={18} />

                            <input
                                type="text"
                                placeholder="Search department..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />

                        </div>

                        <button
                            className="refresh-btn"
                            onClick={fetchDepartments}
                            title="Refresh"
                        >
                            <RefreshCw size={18} />
                        </button>

                    </div>

                </div>

                <div className="department-table-wrapper">

                    <table className="department-table">

                        <thead>
                            <tr>
                                <th>DEPARTMENT ID</th>
                                <th>DEPARTMENT NAME</th>
                                <th>STATUS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="4" className="table-message">
                                        Loading departments...
                                    </td>
                                </tr>

                            ) : filteredDepartments.length === 0 ? (

                                <tr>
                                    <td colSpan="4" className="table-message">
                                        No departments found.
                                    </td>
                                </tr>

                            ) : (

                                filteredDepartments.map((department) => (

                                    <tr key={department.deptId}>

                                        <td>
                                            <span className="department-id">
                                                #{department.deptId}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="department-name-cell">

                                                <div className="department-row-icon">
                                                    <Building2 size={19} />
                                                </div>

                                                <span>
                                                    {department.deptName}
                                                </span>

                                            </div>
                                        </td>

                                        <td>
                                            <span className="status-badge">
                                                Active
                                            </span>
                                        </td>

                                        <td>
                                            <div className="department-actions">

                                                <button
                                                    className="delete-action"
                                                    title="Delete Department"
                                                    onClick={() =>
                                                        handleDeleteDepartment(
                                                            department.deptId
                                                        )
                                                    }
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

                <div className="department-table-footer">
                    Showing {filteredDepartments.length} of {departments.length} departments
                </div>

            </div>

            {/* Add Department Modal */}
            {showModal && (

                <div className="department-modal-overlay">

                    <div className="department-modal">

                        <div className="modal-header">

                            <div className="modal-title-icon">
                                <Building2 size={23} />
                            </div>

                            <button
                                className="modal-close"
                                onClick={() => setShowModal(false)}
                            >
                                <X size={21} />
                            </button>

                        </div>

                        <h2>Add New Department</h2>

                        <p className="modal-description">
                            Create a new department for your organization.
                        </p>

                        <form onSubmit={handleAddDepartment}>

                            <label>Department Name</label>

                            <input
                                type="text"
                                placeholder="Enter department name"
                                value={departmentName}
                                onChange={(e) =>
                                    setDepartmentName(e.target.value)
                                }
                                autoFocus
                            />

                            <div className="modal-buttons">

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-btn"
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Create Department"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Department;