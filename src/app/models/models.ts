export interface User {
    id: number;
    username: string;
    password: string;
    role: 'Teacher' | 'Secretary';
}

export interface Lesson {
    id: number;
    name: string;
    teacher: string;
    meetings: number;
    startDate: Date;
    price: number;
    day: string;
    time: string;
}

export interface Enrollee {
    id: number;
    firstName: string;
    lastName: string;
    phone: string;
    idNumber: string;
    lesson: string;
    price: number;
    paid: boolean;
}