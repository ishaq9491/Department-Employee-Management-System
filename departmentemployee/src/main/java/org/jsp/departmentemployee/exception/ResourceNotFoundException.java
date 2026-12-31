package org.jsp.departmentemployee.exception;

public class ResourceNotFoundException extends RuntimeException{

	private String msg;
	
	public ResourceNotFoundException(String msg) {
		this.msg = msg;
	}
	
	@Override
	public String getMessage() {
		// TODO Auto-generated method stub
		return msg;
	}
}
