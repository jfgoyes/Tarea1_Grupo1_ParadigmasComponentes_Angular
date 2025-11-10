import { Component, signal } from '@angular/core';
import { UserCardCustom } from './user-card-custom/user-card-custom';
import { UserListCustom } from './user-list-custom/user-list-custom';

@Component({
  selector: 'app-root',
  imports: [UserListCustom],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tarea1-angular');
}
