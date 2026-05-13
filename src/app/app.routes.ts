import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
  },

  {
    path: 'add-task',
    loadComponent: () =>
      import('./pages/add-task/add-task.page').then(
        (m) => m.AddTaskPage
      ),
  },

  {
    path: 'edit-task/:id',
    loadComponent: () =>
      import('./pages/edit-task/edit-task.page').then(
        (m) => m.EditTaskPage
      ),
  },
];
