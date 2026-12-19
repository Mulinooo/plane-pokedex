export type Rarity = 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';

export interface FlightLog {
  id: string;
  flightNumber: string;
  route: string;
  date: string;
  registration: string;
  verified: boolean;
  rating?: number; // 1..5
  reviewNote?: string;
}

export interface AircraftCard {
  id: string;
  code: string;
  model: string;
  airline: string;
  category: string;
  rarity: Rarity;
  fleetCountLabel: string;
  history: string;
  imageUrl: string;
  unlocked: boolean;
  logs: FlightLog[];
}
