package org.jsp.departmentemployee.controller;

import java.util.List;

import org.jsp.departmentemployee.dto.Employeedto;
import org.jsp.departmentemployee.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
public class EmployeeController {
	@Autowired
	private EmployeeService service;
	
    @PostMapping("/employee/save")
    public Employeedto saveEmployee(@RequestBody Employeedto employeedto) {
        return service.saveEmployee(employeedto);
    }

    @GetMapping("/employee/find")
    public Employeedto findEmployee(@RequestParam int empId) {
        return service.findEmployee(empId);
    }

    @GetMapping("/employee/all")
    public List<Employeedto> getAllEmployees() {
        return service.getAllEmployees();
    }

    @DeleteMapping("/employee/delete")
    public void deleteEmployee(@RequestParam int empId) {
        service.deleteEmployee(empId);
    }

    @GetMapping("/employee/department")
    public List<Employeedto> findByDepartmentId(@RequestParam int deptId) {
        return service.findByDepartmentId(deptId);
    }
}
