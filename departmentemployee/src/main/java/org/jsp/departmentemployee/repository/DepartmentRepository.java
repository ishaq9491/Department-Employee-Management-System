package org.jsp.departmentemployee.repository;

import org.jsp.departmentemployee.dto.Departmentdto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Departmentdto, Integer> {

}
