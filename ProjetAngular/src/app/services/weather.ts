import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout, retry, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private apiKey = '78e37d195953353354ac9474b1075476';
  private baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {
    return this.http
      .get(`${this.baseUrl}?q=${city}&units=metric&appid=${this.apiKey}`)
      .pipe(
        timeout(4000),
        retry(1),
        catchError(err => {
          return throwError(() => err);
        })
      );
  }
}
