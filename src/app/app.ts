import { Component } from '@angular/core';
import { User } from './user/user';
import { Product } from './services/product';
import { users } from './interface/interface';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [User, FormsModule,RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  constructor(private userService: Product) { }

  users: users[] = [];
  singleuser: users | undefined
  ngOnInit() {
    this.fetchUsers()
  }
  fetchUsers() {
    this.userService.getUserListService().subscribe((data: users[]) => {
      this.users = data;
    });
  }

  fetchSingleUser(userid: string) {
    this.userService.getSingleUserService(userid).subscribe((data: users) => {
      this.singleuser = data;
    
    });
  }

  addUser(formVal: users) {
    console.log(formVal)
    this.userService.saveUserService(formVal).subscribe((data: users) => {
      console.log(data)
      if (data) {
        this.fetchUsers()
      }
    })
  }

  UpdateUser(userForm: users) {
    this.userService.updateUserService(userForm, this.singleuser?.id).subscribe((data: users) => {
      console.log(data)
      if (data) {
        this.fetchUsers()
      }
    })
  }

  deleteUser(userid: string) {
    this.userService.deleteUserService(userid).subscribe((data: users) => {
      console.log(data)
      if (data) {
        this.fetchUsers()
      }
    })
  }
}
