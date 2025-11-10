import { Component } from '@angular/core';
import { UserCardCustom } from "../user-card-custom/user-card-custom";
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-user-list-custom',
  imports: [UserCardCustom, NgForOf],
  templateUrl: './user-list-custom.html',
  styleUrl: './user-list-custom.css',
})
export class UserListCustom {
  // Especificamos una lista de usuarios de ejemplo.
  users = [
    { name: 'Job Goyes', email: 'jfgoyes@espe.edu.ec' },
    { name: 'Esteban Muñiz', email: 'ermuniz@espe.edu.ec' },
    { name: 'Steven Caluña', email: 'sgcaluna@espe.edu.ec' },
    { name: 'Sergio Zambrano', email: 'sazambrano@espe.edu.ec' }
  ];

}
