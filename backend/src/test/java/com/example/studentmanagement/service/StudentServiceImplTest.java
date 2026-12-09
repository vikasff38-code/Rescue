package com.example.studentmanagement.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.example.studentmanagement.dto.PageResponseDTO;
import com.example.studentmanagement.dto.StudentRequestDTO;
import com.example.studentmanagement.dto.StudentResponseDTO;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.DuplicateEmailException;
import com.example.studentmanagement.exception.ResourceNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.service.impl.StudentServiceImpl;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

@ExtendWith(MockitoExtension.class)
class StudentServiceImplTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentServiceImpl studentService;

    @Test
    void create_success() {
        StudentRequestDTO request = sampleRequest();
        when(studentRepository.existsByEmail(request.getEmail())).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenAnswer(invocation -> {
            Student student = invocation.getArgument(0);
            student.setId(1L);
            return student;
        });

        StudentResponseDTO response = studentService.create(request);

        assertEquals(1L, response.getId());
        assertEquals(request.getName(), response.getName());
        assertEquals(request.getEmail(), response.getEmail());
        assertEquals(request.getAge(), response.getAge());
        assertEquals(request.getCourse(), response.getCourse());
        verify(studentRepository).existsByEmail(request.getEmail());
        verify(studentRepository).save(any(Student.class));
    }

    @Test
    void create_duplicateEmail_throwsDuplicateEmailException() {
        StudentRequestDTO request = sampleRequest();
        when(studentRepository.existsByEmail(request.getEmail())).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> studentService.create(request));
    }

    @Test
    void getById_found() {
        Student student = sampleStudent();
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));

        StudentResponseDTO response = studentService.getById(1L);

        assertEquals(student.getId(), response.getId());
        assertEquals(student.getName(), response.getName());
        assertEquals(student.getEmail(), response.getEmail());
    }

    @Test
    void getById_notFound_throwsResourceNotFoundException() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> studentService.getById(99L));
    }

    @Test
    void update_success() {
        Student existingStudent = sampleStudent();
        StudentRequestDTO request = StudentRequestDTO.builder()
                .name("Aarav Sharma")
                .email("aarav.sharma@example.com")
                .age(21)
                .course("Software Engineering")
                .build();
        when(studentRepository.findById(1L)).thenReturn(Optional.of(existingStudent));
        when(studentRepository.findByEmail(request.getEmail())).thenReturn(Optional.of(existingStudent));
        when(studentRepository.save(any(Student.class))).thenAnswer(invocation -> invocation.getArgument(0));

        StudentResponseDTO response = studentService.update(1L, request);

        assertEquals(1L, response.getId());
        assertEquals("Aarav Sharma", response.getName());
        assertEquals("aarav.sharma@example.com", response.getEmail());
        assertEquals(21, response.getAge());
        assertEquals("Software Engineering", response.getCourse());
        verify(studentRepository).save(existingStudent);
    }

    @Test
    void delete_success() {
        Student student = sampleStudent();
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));

        studentService.delete(1L);

        verify(studentRepository).delete(student);
    }

    @Test
    void searchByName_returnsPagedResults() {
        Student student = sampleStudent();
        PageRequest pageable = PageRequest.of(0, 10);
        when(studentRepository.findByNameContainingIgnoreCase("Aarav", pageable))
                .thenReturn(new PageImpl<>(List.of(student), pageable, 1));

        PageResponseDTO<StudentResponseDTO> response = studentService.searchByName("Aarav", 0, 10);

        assertNotNull(response.getContent());
        assertEquals(1, response.getContent().size());
        assertEquals(0, response.getPageNumber());
        assertEquals(10, response.getPageSize());
        assertEquals(1, response.getTotalElements());
        assertEquals(1, response.getTotalPages());
        assertEquals(student.getId(), response.getContent().get(0).getId());
    }

    private StudentRequestDTO sampleRequest() {
        return StudentRequestDTO.builder()
                .name("Aarav Sharma")
                .email("aarav.sharma@example.com")
                .age(20)
                .course("Computer Science")
                .build();
    }

    private Student sampleStudent() {
        return Student.builder()
                .id(1L)
                .name("Aarav Sharma")
                .email("aarav.sharma@example.com")
                .age(20)
                .course("Computer Science")
                .build();
    }
}
