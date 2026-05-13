import { Injectable } from '@angular/core';
import { Lesson, Enrollee } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class DataService {
    private lessons: Lesson[] = [
        {
            id: 1,
            name: 'Yoga Basics',
            teacher: 'Sarah Johnson',
            meetings: 8,
            startDate: new Date('2026-06-01'),
            price: 150,
            day: 'Monday',
            time: '10:00'
        },
        {
            id: 2,
            name: 'Pilates Advanced',
            teacher: 'Mike Chen',
            meetings: 10,
            startDate: new Date('2026-05-15'),
            price: 200,
            day: 'Wednesday',
            time: '14:00'
        },
        {
            id: 3,
            name: 'HIIT Training',
            teacher: 'Emma Davis',
            meetings: 12,
            startDate: new Date('2026-07-01'),
            price: 180,
            day: 'Friday',
            time: '18:00'
        },
        {
            id: 4,
            name: 'Zumba Dance',
            teacher: 'Carlos Rodriguez',
            meetings: 6,
            startDate: new Date('2026-04-20'),
            price: 120,
            day: 'Tuesday',
            time: '19:00'
        }
    ];

    private enrollees: Enrollee[] = [
        {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            phone: '050-1234567',
            idNumber: '123456789',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 2,
            firstName: 'Emma',
            lastName: 'Gold',
            phone: '050-1112222',
            idNumber: '223344556',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 3,
            firstName: 'Noa',
            lastName: 'Levi',
            phone: '050-3334444',
            idNumber: '334455667',
            lesson: 'Yoga Basics',
            price: 150,
            paid: false
        },
        {
            id: 4,
            firstName: 'Daniel',
            lastName: 'Cohen',
            phone: '050-5556666',
            idNumber: '445566778',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 5,
            firstName: 'Lea',
            lastName: 'Mizrahi',
            phone: '050-7778888',
            idNumber: '556677889',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 6,
            firstName: 'Ori',
            lastName: 'Ben David',
            phone: '050-9990000',
            idNumber: '667788990',
            lesson: 'Yoga Basics',
            price: 150,
            paid: false
        },
        {
            id: 7,
            firstName: 'Maya',
            lastName: 'Arbel',
            phone: '050-1122334',
            idNumber: '778899001',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 8,
            firstName: 'Eli',
            lastName: 'Katz',
            phone: '050-2233445',
            idNumber: '889900112',
            lesson: 'Yoga Basics',
            price: 150,
            paid: false
        },
        {
            id: 9,
            firstName: 'Roni',
            lastName: 'Peretz',
            phone: '050-3344556',
            idNumber: '990011223',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 10,
            firstName: 'Amit',
            lastName: 'Bar',
            phone: '050-4455667',
            idNumber: '001122334',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 11,
            firstName: 'Lina',
            lastName: 'Nadav',
            phone: '050-5566778',
            idNumber: '112233445',
            lesson: 'Yoga Basics',
            price: 150,
            paid: true
        },
        {
            id: 12,
            firstName: 'Jane',
            lastName: 'Smith',
            phone: '052-9876543',
            idNumber: '987654321',
            lesson: 'Pilates Advanced',
            price: 200,
            paid: false
        },
        {
            id: 13,
            firstName: 'Bob',
            lastName: 'Wilson',
            phone: '053-4567890',
            idNumber: '456789123',
            lesson: 'HIIT Training',
            price: 180,
            paid: true
        },
        {
            id: 14,
            firstName: 'Alice',
            lastName: 'Brown',
            phone: '054-3210987',
            idNumber: '321098765',
            lesson: 'Zumba Dance',
            price: 120,
            paid: false
        }
    ];

    constructor() { }

    getLessons(): Lesson[] {
        return this.lessons;
    }

    getEnrollees(): Enrollee[] {
        return this.enrollees;
    }

    addEnrollee(enrollee: Enrollee): void {
        enrollee.id = this.enrollees.length + 1;
        this.enrollees.push(enrollee);
    }

    updateEnrollee(enrollee: Enrollee): void {
        const index = this.enrollees.findIndex(e => e.id === enrollee.id);
        if (index !== -1) {
            this.enrollees[index] = enrollee;
        }
    }

    deleteEnrollee(id: number): void {
        this.enrollees = this.enrollees.filter(e => e.id !== id);
    }

    getEnrolleeCountForLesson(lessonName: string): number {
        return this.enrollees.filter(e => e.lesson === lessonName).length;
    }
}