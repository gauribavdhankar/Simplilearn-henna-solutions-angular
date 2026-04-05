import { Component } from '@angular/core';
import { Employeeservice } from '../employeeservice';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-listemployee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listemployee.html',
  styleUrl: './listemployee.scss',
})
export class Listemployee {

  constructor(public empService:Employeeservice){}

}
