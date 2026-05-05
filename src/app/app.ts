import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // ✅ ADD
import { CommonModule } from '@angular/common'; // ✅ ADD

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],  // ✅ IMPORTANT
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  task: string = '';
  tasks: string[] = [];
  editIndex: number = -1;

  addTask() {
    if (this.task.trim() === '') return;

    if (this.editIndex === -1) {
      this.tasks.push(this.task);
    } else {
      this.tasks[this.editIndex] = this.task;
      this.editIndex = -1;
    }

    this.task = '';
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  editTask(index: number) {
    this.task = this.tasks[index];
    this.editIndex = index;
  }
}