package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Student;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Page<Student> findByNameContainingIgnoreCase(String name, Pageable pageable);

    boolean existsByEmail(String email);

    Optional<Student> findByEmail(String email);
}
