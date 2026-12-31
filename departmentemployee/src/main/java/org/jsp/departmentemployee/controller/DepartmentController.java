package org.jsp.departmentemployee.controller;

import java.util.List;

import org.jsp.departmentemployee.dto.Departmentdto;
import org.jsp.departmentemployee.service.DepartmentService;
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
public class DepartmentController {

	@Autowired
	private DepartmentService service;
	
    @PostMapping("/department/save")
    public Departmentdto saveDepartment(@RequestBody Departmentdto department) {
        return service.saveDepartment(department);
    }

    @GetMapping("/department/find")
    public Departmentdto findDepartmentById(@RequestParam int deptId) {
        return service.findDepartmentById(deptId);
    }

    @GetMapping("/department/all")
    public List<Departmentdto> getAllDepartments() {
        return service.getAllDepartments();
    }

    @DeleteMapping("/department/delete")
    public void deleteDepartment(@RequestParam int deptId) {
        service.deleteDepartment(deptId);
    }
	
}
