import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  salary: number;
  hireDate?: string;   // ISO string from backend
  isActive?: boolean;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private http = inject(HttpClient);
  private base = `/api/employees`;

  list() {
    return this.http.get<Employee[]>(this.base);
  }
  get(id: number) {
    return this.http.get<Employee>(`${this.base}/${id}`);
  }
  create(dto: Omit<Employee, 'id'>) {
    return this.http.post<Employee>(this.base, dto);
  }
  update(id: number, dto: Employee) {
    return this.http.put(`${this.base}/${id}`, dto);
  }
  remove(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }

  import(file: File) {
    const fd = new FormData();
    fd.append('file', file);
    return this.http.post<{ message: string }>(`${this.base}/import`, fd);
  }

  exportCsv() {
    return this.http.get(`${this.base}/export`, { responseType: 'blob' });
  }
}
