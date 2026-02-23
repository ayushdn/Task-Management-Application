package com.taskmanagement.service;

import com.taskmanagement.dto.TaskDto;
import com.taskmanagement.entity.Task;
import com.taskmanagement.exception.TaskNotFoundException;
import com.taskmanagement.repository.TaskRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TaskServiceTest {
    
    @Mock
    private TaskRepository taskRepository;
    
    @InjectMocks
    private TaskService taskService;
    
    private Task testTask;
    private TaskDto testTaskDto;
    
    @BeforeEach
    void setUp() {
        testTask = new Task();
        testTask.setId(1);
        testTask.setTitle("Test Task");
        testTask.setDescription("Test Description");
        testTask.setIsCompleted(false);
        testTask.setDueDate(LocalDateTime.now().plusDays(1));
        
        testTaskDto = new TaskDto();
        testTaskDto.setTitle("Test Task");
        testTaskDto.setDescription("Test Description");
        testTaskDto.setIsCompleted(false);
        testTaskDto.setDueDate(LocalDateTime.now().plusDays(1));
    }
    
    @Test
    void getAllTasks_ShouldReturnAllTasks() {
        // Arrange
        Task task2 = new Task();
        task2.setId(2);
        task2.setTitle("Task 2");
        task2.setIsCompleted(true);
        
        when(taskRepository.findAll()).thenReturn(Arrays.asList(testTask, task2));
        
        // Act
        List<TaskDto> result = taskService.getAllTasks();
        
        // Assert
        assertNotNull(result);
        assertEquals(2, result.size());
        verify(taskRepository, times(1)).findAll();
    }
    
    @Test
    void getTaskById_WhenTaskExists_ShouldReturnTask() {
        // Arrange
        when(taskRepository.findById(1)).thenReturn(Optional.of(testTask));
        
        // Act
        TaskDto result = taskService.getTaskById(1);
        
        // Assert
        assertNotNull(result);
        assertEquals("Test Task", result.getTitle());
        verify(taskRepository, times(1)).findById(1);
    }
    
    @Test
    void getTaskById_WhenTaskNotFound_ShouldThrowException() {
        // Arrange
        when(taskRepository.findById(999)).thenReturn(Optional.empty());
        
        // Act & Assert
        assertThrows(TaskNotFoundException.class, () -> taskService.getTaskById(999));
        verify(taskRepository, times(1)).findById(999);
    }
    
    @Test
    void createTask_ShouldSaveAndReturnTask() {
        // Arrange
        when(taskRepository.save(any(Task.class))).thenReturn(testTask);
        
        // Act
        TaskDto result = taskService.createTask(testTaskDto);
        
        // Assert
        assertNotNull(result);
        verify(taskRepository, times(1)).save(any(Task.class));
    }
    
    @Test
    void toggleTaskCompletion_ShouldToggleStatus() {
        // Arrange
        testTask.setIsCompleted(false);
        when(taskRepository.findById(1)).thenReturn(Optional.of(testTask));
        when(taskRepository.save(any(Task.class))).thenAnswer(invocation -> {
            Task saved = invocation.getArgument(0);
            saved.setIsCompleted(true);
            return saved;
        });
        
        // Act
        TaskDto result = taskService.toggleTaskCompletion(1);
        
        // Assert
        assertTrue(result.getIsCompleted());
        verify(taskRepository, times(1)).findById(1);
        verify(taskRepository, times(1)).save(any(Task.class));
    }
}
