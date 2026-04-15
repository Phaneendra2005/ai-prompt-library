import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PromptService } from '../../services/prompt.service';

@Component({
  selector: 'app-add-prompt',
  templateUrl: './add-prompt.component.html'
})
export class AddPromptComponent implements OnInit {
  promptForm!: FormGroup;
  loading = false;
  apiError = '';

  constructor(
    private fb: FormBuilder,
    private promptService: PromptService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.promptForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(20)]],
      complexity: [1, [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  onSubmit(): void {
    if (this.promptForm.invalid) {
      this.promptForm.markAllAsTouched();
      return;
    }
    
    this.loading = true;
    this.apiError = '';
    
    this.promptService.createPrompt(this.promptForm.value).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/prompts']);
      },
      error: (err) => {
        this.loading = false;
        if (err.error && err.error.errors) {
          this.apiError = Object.values(err.error.errors).join(' ');
        } else {
          this.apiError = 'An error occurred while creating the prompt.';
        }
      }
    });
  }
}
