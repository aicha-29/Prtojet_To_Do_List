export interface SubTask {
  id?: number;
  title: string;
  completed: boolean;
  createdAt?: Date;
}

export interface Todo {
  id?: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt?: Date;
  tags: string[];
  subTasks: SubTask[];
}
