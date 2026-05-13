import { Component, OnInit } from '@angular/core';
import { Lesson } from '../../models/models';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-lessons-list',
    templateUrl: './lessons-list.component.html',
    styleUrls: ['./lessons-list.component.scss']
})
export class LessonsListComponent implements OnInit {
    lessons: Lesson[] = [];

    constructor(private dataService: DataService) { }

    ngOnInit(): void {
        this.lessons = this.dataService.getLessons();
    }
}