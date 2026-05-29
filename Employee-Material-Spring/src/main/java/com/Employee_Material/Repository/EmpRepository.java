package com.Employee_Material.Repository;

import com.Employee_Material.Entity.EmpMaterial;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.Optional;

public interface EmpRepository extends JpaRepository<EmpMaterial,Long> {

    Optional<EmpMaterial> findByFirstNameAndDob(String firstName, LocalDate dob);

}

