import { Component, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employeeservice } from '../employeeservice';
import { EventEmitter } from '@angular/core';
@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee {
  @Output() close = new EventEmitter<void>();

  employee = {
    id: '',
    name: '',
    department: '',
    designation: '',
    salary: ''
  };

  constructor(public  empService:Employeeservice){}

  onSubmit(){
    this.empService.addEmployee({...this.employee});

    console.log("Saved", this.employee);
    
    this.close.emit();  

    //reset form
    this.employee = {
    id: '',
    name: '',
    department: '',
    designation: '',
    salary: ''
    };

    //this component will not pop-up close  directly
  }
}
