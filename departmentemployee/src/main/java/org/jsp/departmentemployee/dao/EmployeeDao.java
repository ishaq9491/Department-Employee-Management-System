package org.jsp.departmentemployee.dao;

import java.util.List;

import org.jsp.departmentemployee.dto.Employeedto;
import org.jsp.departmentemployee.exception.ResourceNotFoundException;
import org.jsp.departmentemployee.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository
public class EmployeeDao {
	@Autowired
	private EmployeeRepository repository;

	public Employeedto saveEmployee(Employeedto employeedto) {
		return repository.save(employeedto);
	}

	public Employeedto findEmployee(int empId) {
		  return repository.findById(empId).orElseThrow(() ->
		                new ResourceNotFoundException("Employee not found with ID: " + empId)
		            );
	}

	public List<Employeedto> getAllEmployees() {
		return repository.findAll();
	}

	public void deleteEmployee(int empId) {
		 if (!repository.existsById(empId)) {
		        throw new ResourceNotFoundException(
		            "Employee not found with ID: " + empId
		        );
		    }

		    repository.deleteById(empId);
	}

	public List<Employeedto> findByDepartmentId(int deptId) {
		return repository.findByDept_Id(deptId); 

	}

}
