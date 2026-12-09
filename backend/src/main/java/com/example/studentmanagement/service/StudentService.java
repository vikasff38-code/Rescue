package com.example.studentmanagement.service;

import com.example.studentmanagement.dto.PageResponseDTO;
import com.example.studentmanagement.dto.StudentRequestDTO;
import com.example.studentmanagement.dto.StudentResponseDTO;

public interface StudentService {

    StudentResponseDTO create(StudentRequestDTO dto);

    PageResponseDTO<StudentResponseDTO> getAll(int page, int size, String sortBy, String sortDir);

    StudentResponseDTO getById(Long id);

    StudentResponseDTO update(Long id, StudentRequestDTO dto);

    void delete(Long id);

    PageResponseDTO<StudentResponseDTO> searchByName(String name, int page, int size);
}
