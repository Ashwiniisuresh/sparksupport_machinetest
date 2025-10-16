import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
   http=inject(HttpClient)
    private apiurl ='https://corpbackdev.smartlearnlms.com';
  
    getCourses() {
      return this.http.get<any>(`${this.apiurl}/course/`);
    }

    getCourseById(id: string) {
      return this.http.get<any>(`${this.apiurl}/course/${id}/`);
    }
  }