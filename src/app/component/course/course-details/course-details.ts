import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from '../../../services/course-service';
import { Course } from '../../../core/models/course.model';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-details.html',
  styleUrl: './course-details.scss'
})
export class CourseDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private courseService = inject(CourseService);

  course: Course | null = null;
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get('id');
    if (courseId) {
      this.loadCourseDetails(courseId);
    } else {
      this.router.navigate(['/courses']);
    }
  }

  private loadCourseDetails(courseId: string): void {
    this.loading = true;
    this.courseService.getCourseById(courseId).subscribe({
      next: (response) => {
        this.course = response.data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load course details. Please try again later.';
        this.loading = false;
        console.error('Error loading course:', error);
      }
    });
  }

  getFormattedDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getFormattedDuration(duration: number): string {
    const hours = Math.floor(duration / 3600);
    const minutes = Math.floor((duration % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  }

  goBack(): void {
    this.router.navigate(['/courses']);
  }
}
