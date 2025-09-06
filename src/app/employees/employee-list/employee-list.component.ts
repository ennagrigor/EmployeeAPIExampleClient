import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Employee, EmployeeService } from '../../core/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit {
  data: Employee[] = [];
  loading = false;
  msg = '';

  constructor(private api: EmployeeService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.api.list().subscribe({
      next: d => { this.data = d; this.loading = false; },
      error: err => { this.msg = 'Failed to load employees'; this.loading = false; console.error(err); }
    });
  }

  remove(id: number) {
    if (!confirm('Delete employee?')) return;
    this.api.remove(id).subscribe({
      next: () => this.load(),
      error: err => console.error(err)
    });
  }

  onFile(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.api.import(file).subscribe({
      next: r => { this.msg = r.message; this.load(); input.value = ''; },
      error: err => { this.msg = 'Import failed'; console.error(err); }
    });
  }

  exportCsv() {
    this.api.exportCsv().subscribe({
      next: blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'employees.csv'; a.click();
        URL.revokeObjectURL(url);
      },
      error: err => console.error(err)
    });
  }
}
