export enum NotificationType {
  Error = "error",
  Success = "success",
}

export interface Diary {
  id: number;
  date: string;
  weather: string;
  visibility: string;
}

export interface ExtendedDiary extends Diary {
  comment: string;
}

export type NewDiary = Omit<ExtendedDiary, "id">;
