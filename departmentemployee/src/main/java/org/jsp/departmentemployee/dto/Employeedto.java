package org.jsp.departmentemployee.dto;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Employeedto {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int empId;
	private String ename;
	private double salary;
	@ManyToOne
	@JoinColumn(name="dept_id")
	private Departmentdto departmentdto;
	public int getEmpId() {
		return empId;
	}
	public void setEmpId(int empId) {
		this.empId = empId;
	}
	public String getEname() {
		return ename;
	}
	public void setEname(String ename) {
		this.ename = ename;
	}
	public double getSalary() {
		return salary;
	}
	public void setSalary(double salary) {
		this.salary = salary;
	}
	public Departmentdto getDepartmentdto() {
		return departmentdto;
	}
	public void setDepartmentdto(Departmentdto departmentdto) {
		this.departmentdto = departmentdto;
	}
	
	
	
}
