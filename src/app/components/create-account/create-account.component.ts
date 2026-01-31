import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FormBuilder,
  Validators,
  FormGroup,
  FormControl,
  ReactiveFormsModule
} from '@angular/forms';

import { AuthService } from '../../services/auth.service';
import { InputComponent } from '../input/input.component';

@Component({
  selector: 'app-create-account',
  standalone: true,              // 👈 必须有
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.scss',
  imports: [InputComponent, ReactiveFormsModule, RouterLink]
})
export class CreateAccountComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  loading = false;
  error: string | null = null;

  form: FormGroup<{
    email: FormControl<string>;
    password: FormControl<string>;
  }> = this.fb.nonNullable.group({
    email: ['', Validators.required],
    password: ['', Validators.required],
  });

  submit(): void {
    console.log('submit called');

    if (this.form.invalid || this.loading) return;

    this.loading = true;
    this.error = null;

    this.authService.register(this.form.getRawValue())
      .subscribe({
        next: (res) => {
          console.log('backend response:', res);
          this.loading = false;
        },
        error: (err) => {
          console.log('backend error:', err);
          this.loading = false;
          this.error = err?.error?.message ?? 'Register failed';
        }
      });
  }
}
