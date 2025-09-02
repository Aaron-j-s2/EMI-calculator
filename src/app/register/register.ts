import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-register',
  imports: [ FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  user = { username: '', email: '', password: '' };

  constructor(private router: Router) {}

  registerUser() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(this.user);
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please login.');
    this.router.navigate(['/login']);
  }
}
