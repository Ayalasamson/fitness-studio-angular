import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    loginForm: FormGroup;
    errorMessage: string = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            username: ['', Validators.required],
            password: ['', Validators.required]
        });
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            const { username, password } = this.loginForm.value;
            const user = this.authService.login(username, password);

            if (user) {
                this.errorMessage = '';
                if (user.role === 'Teacher') {
                    this.router.navigate(['/lessons']);
                } else if (user.role === 'Secretary') {
                    this.router.navigate(['/registrations']);
                }
            } else {
                this.errorMessage = 'שם או סיסמא שגויים';
            }
        }
    }
}