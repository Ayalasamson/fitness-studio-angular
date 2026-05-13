import { Injectable } from '@angular/core';
import { User } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUser: User | null = null;

    private users: User[] = [
        { id: 1, username: 'teacher1', password: 'pass123', role: 'Teacher' },
        { id: 2, username: 'teacher2', password: 'pass123', role: 'Teacher' },
        { id: 3, username: 'teacher3', password: 'teach789', role: 'Teacher' },
        { id: 4, username: 'teacher4', password: 'yoga2026', role: 'Teacher' },
        { id: 5, username: 'secretary1', password: 'pass123', role: 'Secretary' },
        { id: 6, username: 'secretary2', password: 'pass123', role: 'Secretary' },
        { id: 7, username: 'secretary3', password: 'reg1234', role: 'Secretary' },
        { id: 8, username: 'secretary4', password: 'desk2026', role: 'Secretary' }
    ];

    constructor() { }

    login(username: string, password: string): User | null {
        const user = this.users.find(u => u.username === username && u.password === password);
        if (user) {
            this.currentUser = user;
            return user;
        }
        return null;
    }

    logout(): void {
        this.currentUser = null;
    }

    getCurrentUser(): User | null {
        return this.currentUser;
    }

    isAuthenticated(): boolean {
        return this.currentUser !== null;
    }

    hasRole(role: 'Teacher' | 'Secretary'): boolean {
        return this.currentUser?.role === role;
    }
}