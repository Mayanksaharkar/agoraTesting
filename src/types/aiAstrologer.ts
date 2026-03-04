export interface BirthDetails {
  date: string;
  time: string;
  lat: number;
  lon: number;
  timezone?: string;
  tz_offset?: number;
}

export interface ChartRequest {
  birth_details: BirthDetails;
  chart_type?: 'western' | 'vedic';
}

export interface PlanetInfo {
  sign: string;
  degree: number;
  house: number;
  retrograde: boolean;
}

export interface ChartData {
  type: 'western' | 'vedic';
  datetime: string;
  location: Record<string, unknown>;
  planets: Record<string, PlanetInfo>;
  houses?: Record<string, unknown>;
  aspects?: Array<Record<string, unknown>>;
  ascendant?: Record<string, unknown>;
  midheaven?: Record<string, unknown>;
}

export interface UserContext {
  name?: string;
  birth_date?: string;
  birth_time?: string;
  birth_place?: string;
}

export interface ChatRequest {
  session_id: string;
  message: string;
  user_context?: UserContext;
  chart_data?: ChartData | null;
}

export interface ChatResponse {
  response: string;
  session_id: string;
  agent_used: string;
  agent_display_name: string;
  agent_emoji: string;
  confidence: number;
  safe: boolean;
  sanitized: boolean;
  isFallback?: boolean;
}

export interface InterpretRequest {
  chart_data: ChartData;
  focus?: 'career' | 'love' | 'health' | 'general';
}

export interface InterpretResponse {
  interpretation: string;
  focus: 'career' | 'love' | 'health' | 'general';
  isFallback?: boolean;
}

export interface ApiErrorShape {
  error?: string;
  message?: string;
  details?: Record<string, unknown>;
}
