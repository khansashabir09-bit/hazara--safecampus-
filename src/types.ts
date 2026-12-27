export type NavSection =
  | "dashboard"
  | "alerts"
  | "routes"
  | "assistant"
  | "contacts"
  | "lost-found"
  | "first-aid";

export interface StudentProfile {
  name: string;
  rollNo: string;
  department: string;
  hostelOrBlock: string;
  familyName: string;
  familyPhone: string;
}

export interface EarthquakeEvent {
  id: string;
  magnitude: number;
  location: string;
  distanceFromCampus: string;
  depthKm: number;
  occurredAt: string;
  intensity: "Minor" | "Light" | "Moderate" | "Strong";
  advisory: string;
  coordinates: string;
}

export interface HourlyRainPoint {
  hour: string;
  mm: number;
  tempC: number;
}

export interface CityWeather {
  id: "mansehra" | "abbottabad" | "balakot";
  name: string;
  riverName: string;
  riverLevel: "Normal" | "Elevated" | "High Watch";
  floodStatus: "Normal" | "Watch" | "High Alert";
  condition: string;
  tempC: number;
  feelsLikeC: number;
  humidityPct: number;
  windKmh: number;
  rain24hMm: number;
  updatedAt: string;
  advisoryNote: string;
  forecast: HourlyRainPoint[];
}

export interface CampusBuilding {
  id: string;
  name: string;
  shortLabel: string;
  zone: string;
  x: number;
  y: number;
  w: number;
  h: number;
  assemblyId: string;
  walkTimeMin: number;
  distanceMeters: number;
  floodAssemblyId: string;
  floodWalkMin: number;
  floodDistanceMeters: number;
  earthquakeSteps: string[];
  floodSteps: string[];
  hazardNote: string;
  pathToAssembly: string;
  pathToFloodSafe: string;
}

export interface AssemblyPoint {
  id: string;
  name: string;
  x: number;
  y: number;
  capacity: string;
  elevationNote: string;
  description: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  number: string;
  category: "emergency" | "campus" | "hostel" | "medical";
  availability: string;
  note: string;
}

export interface LostFoundItem {
  id: string;
  type: "lost" | "found" | "missing";
  title: string;
  description: string;
  location: string;
  contactName: string;
  contactPhone: string;
  postedAt: string;
  status: "open" | "resolved";
  isUserCreated?: boolean;
}

export interface FirstAidStep {
  title: string;
  en: string;
  ur: string;
}

export interface FirstAidGuide {
  id: string;
  title: string;
  titleUr: string;
  summary: string;
  urgentIf: string[];
  steps: FirstAidStep[];
  doNot: string[];
}

export interface SosLogEntry {
  id: string;
  timestamp: string;
  locationLabel: string;
  coordinates: string;
  studentName: string;
  recipients: string[];
  status: "Dispatched" | "Resolved — Safe";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  isError?: boolean;
}
