import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.page.html',
  styleUrls: ['./add-task.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AddTaskPage {

  title = '';
  description = '';

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  saveTask() {

    const newTask = {
      id: Date.now(),
      title: this.title,
      description: this.description,
      completed: false
    };

    this.taskService.addTask(newTask);

    this.router.navigate(['/home']);
  }
}