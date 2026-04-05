import { Component, signal } from '@angular/core';
import { Employee } from './employee/employee';
import { Listemployee } from './listemployee/listemployee';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Employee,
    Listemployee],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Henna_Solutions');

  showForm = false;

  openForm(){
    this.showForm = true;
  }

  closeForm(){
    this.showForm = false;
  }
}
