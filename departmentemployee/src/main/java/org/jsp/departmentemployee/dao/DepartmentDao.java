package org.jsp.departmentemployee.dao;

import java.util.List;

import org.jsp.departmentemployee.dto.Departmentdto;
import org.jsp.departmentemployee.exception.ResourceNotFoundException;
import org.jsp.departmentemployee.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository
public class DepartmentDao {

	@Autowired
	private DepartmentRepository repository; 
	
	public Departmentdto saveDepartment(Departmentdto department) {
		return repository.save(department);
	}
	
	public Departmentdto findDepartmentById(int deptId) {
		 return repository.findById(deptId)
		            .orElseThrow(() ->
		                new ResourceNotFoundException(
		                    "Department not found with ID: " + deptId
		                )
		            );
	}
	
	public List<Departmentdto> getAllDepartments(){
		return repository.findAll();
	}
	
	public void deleteDepartment(int deptId) {
		 if (!repository.existsById(deptId)) {
		        throw new ResourceNotFoundException(
		            "Department not found with ID: " + deptId
		        );
		    }

		    repository.deleteById(deptId);
	}
}
