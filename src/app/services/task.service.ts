import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})

export class TaskService {

  tasks: Task[] = [];

  constructor() {}

  getTasks() {
    return this.tasks;
  }

  addTask(task: Task) {
    this.tasks.push(task);
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(
      task => task.id !== id
    );
  }

  getTask(id: number) {
    return this.tasks.find(
      task => task.id === id
    );
  }

  updateTask(updatedTask: Task) {

    const index = this.tasks.findIndex(
      task => task.id === updatedTask.id
    );

    if (index !== -1) {
      this.tasks[index] = updatedTask;
    }
  }
}