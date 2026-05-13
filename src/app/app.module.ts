import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { AgGridModule } from 'ag-grid-angular';

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { LessonsListComponent } from './components/lessons-list/lessons-list.component';
import { LessonItemComponent } from './components/lesson-item/lesson-item.component';
import { RegistrationsComponent } from './components/registrations/registrations.component';
import { EnrolleeDetailsDialogComponent } from './components/registrations/enrollee-details-dialog.component';
import { AddEnrolleeDialogComponent } from './components/registrations/add-enrollee-dialog.component';
import { EmptyFieldHighlightDirective } from './directives/empty-field-highlight.directive';

import { AuthGuard, TeacherGuard, SecretaryGuard } from './guards/auth.guard';

@NgModule({
    declarations: [
        AppComponent,
        LoginComponent,
        LessonsListComponent,
        LessonItemComponent,
        RegistrationsComponent,
        EnrolleeDetailsDialogComponent,
        AddEnrolleeDialogComponent,
        EmptyFieldHighlightDirective
    ],
    imports: [
        BrowserModule,
        CommonModule,
        BrowserAnimationsModule,
        ReactiveFormsModule,
        RouterModule.forRoot([
            { path: '', redirectTo: '/login', pathMatch: 'full' },
            { path: 'login', component: LoginComponent },
            { path: 'lessons', component: LessonsListComponent, canActivate: [AuthGuard, TeacherGuard] },
            { path: 'registrations', component: RegistrationsComponent, canActivate: [AuthGuard, SecretaryGuard] }
        ]),
        MatToolbarModule,
        MatButtonModule,
        MatCardModule,
        MatInputModule,
        MatFormFieldModule,
        MatDialogModule,
        MatSelectModule,
        MatTableModule,
        MatIconModule,
        MatCheckboxModule,
        AgGridModule
    ],
    providers: [
        AuthGuard,
        TeacherGuard,
        SecretaryGuard
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }