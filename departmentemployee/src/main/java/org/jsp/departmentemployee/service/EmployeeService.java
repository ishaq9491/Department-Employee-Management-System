package org.jsp.departmentemployee.service;

import java.util.List;

import org.jsp.departmentemployee.dao.EmployeeDao;
import org.jsp.departmentemployee.dto.Employeedto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EmployeeService {
	@Autowired
	private EmployeeDao dao;
	
	public Employeedto saveEmployee(Employeedto employeedto) {
		return dao.saveEmployee(employeedto);
	}

	public Employeedto findEmployee(int empId) {
		return dao.findEmployee(empId);
	}

	public List<Employeedto> getAllEmployees() {
		return dao.getAllEmployees();
	}

	public void deleteEmployee(int empId) {
		dao.deleteEmployee(empId);
	}

	public List<Employeedto> findByDepartmentId(int deptId) {
		return dao.findByDepartmentId(deptId);

	}

	
}
