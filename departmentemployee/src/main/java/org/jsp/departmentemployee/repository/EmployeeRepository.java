package org.jsp.departmentemployee.repository;

import java.util.List;

import org.jsp.departmentemployee.dto.Employeedto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface EmployeeRepository extends JpaRepository<Employeedto, Integer> {
	@Query("select e from Employeedto e where e.departmentdto.deptId = ?1")
	List<Employeedto> findByDept_Id(int id);
}
