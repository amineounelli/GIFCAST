export function getWeatherImage(main: string): string {
  const map: Record<string, string> = {
    Clear: 'assets/weather/clear.gif',
    Clouds: 'assets/weather/clouds.gif',
    Rain: 'assets/weather/rainy.gif',
    Drizzle: 'assets/weather/rain.gif',
    Thunderstorm: 'assets/weather/thunderstorm.gif',
    Snow: 'assets/weather/snow.gif',
    Mist: 'assets/weather/mist.gif'
  };

  return map[main] || 'assets/weather/default.gif';
}
