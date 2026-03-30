export interface Task {
  id: string;
  title: string;
  dateTime: Date;
  duration: number;
  alert: number[];
  repeat: string;
  optional?: string;
  isDone: boolean;
};