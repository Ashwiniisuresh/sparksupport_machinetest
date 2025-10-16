import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CourseService } from '../../../services/course-service';
import { Course } from '../../../core/models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss'
})
export class CourseList implements OnInit {
  private courseService = inject(CourseService);
  private router = inject(Router);
  
  courses: Course[] = [];
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.loadCourses();
  }

  private loadCourses(): void {
    this.loading = true;
    this.courseService.getCourses().subscribe({
      next: (response) => {
        this.courses = response.data.results;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load courses. Please try again later.';
        this.loading = false;
        console.error('Error loading courses:', error);
      }
    });
  }

  navigateToCourseDetails(courseId: string): void {
    this.router.navigate(['/course', courseId]);
  }

  getFormattedDuration(duration: number): string {
    const hours = Math.floor(duration / 3600);
    const minutes = Math.floor((duration % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  }
}
