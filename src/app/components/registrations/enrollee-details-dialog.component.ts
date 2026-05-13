import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Enrollee } from '../../models/models';

@Component({
    selector: 'app-enrollee-details-dialog',
    templateUrl: './enrollee-details-dialog.component.html'
})
export class EnrolleeDetailsDialogComponent {
    constructor(@Inject(MAT_DIALOG_DATA) public data: Enrollee) { }
}