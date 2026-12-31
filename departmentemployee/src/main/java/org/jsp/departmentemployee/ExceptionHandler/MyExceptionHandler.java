package org.jsp.departmentemployee.ExceptionHandler;

import org.jsp.departmentemployee.exception.ResourceNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class MyExceptionHandler {
@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<String> resourceNotFound(ResourceNotFoundException exception){
		ResponseEntity<String> entity = new ResponseEntity<String>(exception.getMessage(),HttpStatus.NOT_FOUND);
		return entity;
}
}
