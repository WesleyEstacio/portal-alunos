export interface Student {
  id: string;
  name: string;
  email: string;
  age: number;
  course: string;
  createdAt?: number;
  updatedAt?: number;
}

export type StudentInput = Omit<Student, 'id' | 'createdAt' | 'updatedAt'>;
