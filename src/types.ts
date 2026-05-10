export type PlaceCategory = 'Музеи' | 'Парки' | 'Каналы';

export type EntertainmentFilter = 'Все' | PlaceCategory;

export interface Achievement {
  id: number;
  title: string;
  value: string;
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  description: string;
}

export interface EntertainmentPlace {
  id: number;
  name: string;
  category: PlaceCategory;
  description: string;
  address: string;
}

export interface Monument {
  id: number;
  name: string;
  year: string;
  description: string;
}

export interface HistoryFactItem {
  id: number;
  title: string;
  shortText: string;
  fullText: string;
}

export interface CityData {
  name: string;
  country: string;
  slogan: string;
  description: string;
  heroImage: string;
  achievements: Achievement[];
  events: EventItem[];
  entertainmentPlaces: EntertainmentPlace[];
  monuments: Monument[];
  historyFacts: HistoryFactItem[];
  footerText: string;
}
