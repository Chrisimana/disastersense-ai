export interface LocationData {
  lat: number;
  lon: number;
  cityName: string;
  source: 'gps' | 'manual';
}

export interface WeatherData {
  rainfall: number;       // mm/jam
  windSpeed: number;      // km/jam
  humidity: number;       // %
  temperature: number;    // °C 
  weatherCode: number;    // kode cuaca WMO 
  timestamp: number;      // Unix timestamp
  isStale: boolean;
}

export type RiskStatus = 'Aman' | 'Waspada' | 'Bahaya';

export interface RiskResult {
  status: RiskStatus;
  triggeringFactors: string[];
  recommendations: string[];
  calculatedAt: number;
  isStale: boolean;
}

export interface AlertEntry {
  id: string;
  timestamp: number;
  location: string;
  previousStatus: RiskStatus;
  newStatus: RiskStatus;
  weatherSnapshot: WeatherData;
}

export interface AppState {
  location: LocationData | null;
  weather: WeatherData | null;
  riskResult: RiskResult | null;
  alerts: AlertEntry[];
  isLoadingWeather: boolean;
  weatherError: string | null;
}

export interface MapMarker {
  lat: number;
  lon: number;
  status: RiskStatus;
  label: string;
  weatherSummary: string;
}
