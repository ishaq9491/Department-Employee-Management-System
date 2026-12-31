package org.jsp.departmentemployee.service;


import java.util.List;

import org.jsp.departmentemployee.dao.DepartmentDao;
import org.jsp.departmentemployee.dto.Departmentdto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DepartmentService {
	@Autowired
	private DepartmentDao dao; 
	
	public Departmentdto saveDepartment(Departmentdto department) {
		return dao.saveDepartment(department);
	}
	
	public Departmentdto findDepartmentById(int deptId) {
		return dao.findDepartmentById(deptId);
	}
	
	public List<Departmentdto> getAllDepartments(){
		return dao.getAllDepartments();
	}
	
	public void deleteDepartment(int deptId) {
		dao.deleteDepartment(deptId);
	}

	
}
