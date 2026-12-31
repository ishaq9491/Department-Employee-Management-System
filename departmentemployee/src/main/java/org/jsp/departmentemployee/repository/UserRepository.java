package org.jsp.departmentemployee.repository;

import java.util.Optional;

import org.jsp.departmentemployee.dto.Userdto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<Userdto, Integer> {

    Optional<Userdto> findByEmail(String email);

    boolean existsByEmail(String email);
}