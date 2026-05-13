import { Component, Input, OnInit } from '@angular/core';
import { Lesson } from '../../models/models';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-lesson-item',
    templateUrl: './lesson-item.component.html',
    styleUrls: ['./lesson-item.component.scss']
})
export class LessonItemComponent implements OnInit {
    @Input() lesson!: Lesson;
    isStarted: boolean = false;
    isFullGroup: boolean = false;

    constructor(private dataService: DataService) { }

    ngOnInit(): void {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const lessonStartDate = new Date(this.lesson.startDate);
        lessonStartDate.setHours(0, 0, 0, 0);
        this.isStarted = lessonStartDate < today;
        this.isFullGroup = this.dataService.getEnrolleeCountForLesson(this.lesson.name) > 10;
    }
}