import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Employeeservice {

  employees: any[] = [];

  addEmployee(emp: any){
    this.employees.push(emp);
  }

  getEmployee(){
    return this.employees;
  }
}
