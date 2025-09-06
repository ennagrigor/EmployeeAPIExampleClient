import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../core/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent {
  form: FormGroup;
  saving = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private api: EmployeeService,
    private router: Router
  ) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      salary: [0, [Validators.required, Validators.min(0)]],
      hireDate: [new Date().toISOString().substring(0, 10)],
      isActive: [true]
    });
  }

  submit() {
  console.log('submit clicked');         // <— should appear in console
  if (this.form.invalid) { this.form.markAllAsTouched(); return; }

  this.saving = true;
  const dto = { ...this.form.value, salary: Number(this.form.value.salary) } as any;

  this.api.create(dto).subscribe({
    next: _ => { console.log('created'); this.router.navigateByUrl('/'); },
    error: err => { console.error('create failed', err); this.saving = false; }
  });
}
}
