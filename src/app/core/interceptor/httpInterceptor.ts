import { HttpHandlerFn, HttpRequest, HttpEvent } from "@angular/common/http";
import { Observable } from "rxjs";

const publicEndpoints = [
    '/login',
    '/register',
    '/forgot-password'
];

export function authInterceptor(
    req: HttpRequest<unknown>, 
    next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
    const token = localStorage.getItem("accessToken");
    
    const isPublicEndpoint = publicEndpoints.some(endpoint => 
        req.url.includes(endpoint)
    );

    if (token && !isPublicEndpoint) {
        const authReq = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${token}`)
        });
        return next(authReq);
    }

    return next(req);
}