

import { Routes } from '@angular/router';
import { authGuard } from './core/guard/auth-guard';
import { loginGuard } from './core/guard/login-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'courses',
        pathMatch: 'full'
    },
   {
        path:'courses',
        loadComponent: ()=> import('./component/course/course-list/course-list').then(m=>m.CourseList),
        canActivate: [authGuard]
    },
    {
        path:'course/:id',
        loadComponent: ()=> import('./component/course/course-details/course-details').then(m=>m.CourseDetails),
        canActivate: [authGuard]
    },
    {
        path: 'login',
        loadComponent: () => import('./component/login/login').then(m => m.Login),
        canActivate: [loginGuard]
    }
];
