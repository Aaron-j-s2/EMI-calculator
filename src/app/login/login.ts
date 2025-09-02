import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

   loginData = { email: '', password: '' };

  constructor(private router: Router) {}

  loginUser() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    let user = users.find((u: any) => u.email === this.loginData.email && u.password === this.loginData.password);

    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      alert('Login successful!');
      this.router.navigate(['/']);
    } else {
      alert('Invalid email or password');
    }
  }

}
