
export enum AppTab {
  DASHBOARD = 'dashboard',
  WEATHER = 'weather',
  CROPS = 'crops',
  WATER = 'water',
  SCHEMES = 'schemes'
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  advice: string;
}

export interface CropSuggestion {
  name: string;
  suitability: string;
}
