export enum NotificationType {
  Error = "error",
  Success = "success",
}

export enum Weather {
  Sunny = "sunny",
  Rainy = "rainy",
  Cloudy = "cloudy",
  Stormy = "stormy",
  Windy = "windy",
}

export enum Visibility {
  Great = "great",
  Good = "good",
  Ok = "ok",
  Poor = "poor",
}

export interface Diary {
  id: number;
  date: string;
  weather: Weather;
  visibility: Visibility;
}

export interface ExtendedDiary extends Diary {
  comment: string;
}

export type NewDiary = Omit<ExtendedDiary, "id">;
