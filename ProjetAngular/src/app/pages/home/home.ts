import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor, NgClass } from '@angular/common';
import { WeatherService } from '../../services/weather';
import { WeatherCardComponent } from '../../components/weather-card/weather-card';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  imports: [FormsModule, NgIf, NgFor, NgClass, WeatherCardComponent]
})
export class HomeComponent {
  city = '';
  weatherData: any = null;
  loading = false;
  errorMessage = '';

  searchHistory: string[] = [];
  backgroundClass = 'bg-clear';

  weatherImage: string = '';

  constructor(
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef
  ) {
    this.loadHistory();
  }

  loadHistory() {
    const saved = localStorage.getItem('weather_history');
    this.searchHistory = saved ? JSON.parse(saved) : [];
  }

  saveHistory(city: string) {
    const clean = city.trim();

    if (!this.searchHistory.includes(clean)) {
      this.searchHistory.unshift(clean);

      if (this.searchHistory.length > 5) {
        this.searchHistory.pop();
      }

      localStorage.setItem('weather_history', JSON.stringify(this.searchHistory));
    }
  }

  applyHistory(city: string) {
    this.city = city;
    this.searchWeather();
  }

  clearHistory() {
    this.searchHistory = [];
    localStorage.removeItem('weather_history');
  }

setWeatherBackground(type: string) {
  type = type.toLowerCase();

  if (type.includes('clear')) this.backgroundClass = 'bg-clear';
  else if (type.includes('cloud')) this.backgroundClass = 'bg-clouds';
  else if (type.includes('rain') || type.includes('drizzle')) this.backgroundClass = 'bg-rain';
  else if (type.includes('storm') || type.includes('thunder')) this.backgroundClass = 'bg-thunder';
  else if (type.includes('snow')) this.backgroundClass = 'bg-snow';
  else if (type.includes('mist') || type.includes('fog') || type.includes('haze')) this.backgroundClass = 'bg-mist';
  else this.backgroundClass = 'bg-default';

  const bg = document.getElementById('app-bg');
  if (bg) {
    bg.classList.remove(
      'bg-clear','bg-clouds','bg-rain','bg-thunder','bg-snow','bg-mist','bg-default'
    );

    bg.classList.add('transition-bg');  
    bg.classList.add(this.backgroundClass);

    setTimeout(() => {
      bg.classList.remove('transition-bg');
    }, 700);
  }
}


  getWeatherImage(type: string): string {
    const key = type.toLowerCase();

    if (key.includes('clear')) return 'assets/weather/clear.gif';
    if (key.includes('cloud')) return 'assets/weather/clouds.gif';
    if (key.includes('rain') || key.includes('drizzle')) return 'assets/weather/rain.gif';
    if (key.includes('storm') || key.includes('thunder')) return 'assets/weather/thunderstorm.gif';
    if (key.includes('snow')) return 'assets/weather/snow.gif';
    if (key.includes('mist') || key.includes('fog') || key.includes('haze')) return 'assets/weather/mist.gif';

    return 'assets/weather/default.gif';
  }

  searchWeather() {
    if (!this.city.trim()) return;

    this.loading = true;
    this.errorMessage = '';
    this.weatherData = null;
    this.cdr.detectChanges();

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;

        this.saveHistory(this.city);

        const main = data.weather[0].main;

        this.setWeatherBackground(main);
        this.weatherImage = this.getWeatherImage(main);

        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.weatherData = null;
        this.weatherImage = ''
        this.errorMessage = 'CITY NOT FOUND!';
        this.cdr.detectChanges();
      }
    });
  }
}
