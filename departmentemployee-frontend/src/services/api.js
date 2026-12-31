import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080"
});

// Department APIs
export const saveDepartment = (department) =>
    API.post("/department/save", department);

export const getAllDepartments = () =>
    API.get("/department/all");

export const findDepartment = (deptId) =>
    API.get("/department/find", {
        params: { deptId }
    });

export const deleteDepartment = (deptId) =>
    API.delete("/department/delete", {
        params: { deptId }
    });

// Employee APIs
export const saveEmployee = (employee) =>
    API.post("/employee/save", employee);

export const getAllEmployees = () =>
    API.get("/employee/all");

export const findEmployee = (empId) =>
    API.get("/employee/find", {
        params: { empId }
    });

export const deleteEmployee = (empId) =>
    API.delete("/employee/delete", {
        params: { empId }
    });

export const getEmployeesByDepartment = (deptId) =>
    API.get("/employee/department", {
        params: { deptId }
    });

export default API;