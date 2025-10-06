import { Injectable, UnauthorizedException } from '@nestjs/common';

interface User {
    username: string;
    password: string;
}

@Injectable()
export class AuthService {
    private users: User[] = [];
    private loggedInUsers = new Set<string>();

    register(username: string, password: string): any {
        const exists = this.users.find(u => u.username === username);
        if (exists) throw new UnauthorizedException('User already exists');
        this.users.push({ username, password });
        return { message: 'User registered successfully' };
    }

    login(username: string, password: string): any {
        const user = this.users.find(u => u.username === username && u.password === password);
        if (!user) throw new UnauthorizedException('Invalid credentials');
        this.loggedInUsers.add(username);
        return {message: 'Login successful'};
    }

    logout(username: string): any {
        this.loggedInUsers.delete(username);
        return {message: 'Logout successful'};
    }

    isLoggedIn(username: string): boolean {
        return this.loggedInUsers.has(username);
    }
}
