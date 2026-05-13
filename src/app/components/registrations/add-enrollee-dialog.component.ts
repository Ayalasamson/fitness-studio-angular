import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DataService } from '../../services/data.service';
import { Enrollee } from '../../models/models';

@Component({
    selector: 'app-add-enrollee-dialog',
    templateUrl: './add-enrollee-dialog.component.html',
    styleUrls: ['./add-enrollee-dialog.component.scss']
})
export class AddEnrolleeDialogComponent implements OnInit {
    enrolleeForm: FormGroup;
    lessons: string[] = [];

    constructor(
        private fb: FormBuilder,
        private dialogRef: MatDialogRef<AddEnrolleeDialogComponent>,
        private dataService: DataService
    ) {
        this.enrolleeForm = this.fb.group({
            firstName: ['', Validators.required],
            lastName: ['', Validators.required],
            phone: ['', [Validators.required, Validators.minLength(7)]],
            idNumber: ['', Validators.required],
            lesson: ['', Validators.required],
            price: [0, [Validators.required, Validators.min(1)]],
            paid: [false]
        });
    }

    ngOnInit(): void {
        this.lessons = this.dataService.getLessons().map(l => l.name);
    }

    save(): void {
        if (this.enrolleeForm.valid) {
            const enrollee: Enrollee = {
                id: 0,
                firstName: this.enrolleeForm.value.firstName,
                lastName: this.enrolleeForm.value.lastName,
                phone: this.enrolleeForm.value.phone,
                idNumber: this.enrolleeForm.value.idNumber,
                lesson: this.enrolleeForm.value.lesson,
                price: this.enrolleeForm.value.price,
                paid: this.enrolleeForm.value.paid
            };
            this.dialogRef.close(enrollee);
        } else {
            this.enrolleeForm.markAllAsTouched();
        }
    }

    cancel(): void {
        this.dialogRef.close();
    }
}
