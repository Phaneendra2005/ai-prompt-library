import { Component, OnInit } from '@angular/core';
import { PromptService } from '../../services/prompt.service';
import { Prompt } from '../../models/prompt.model';

@Component({
  selector: 'app-prompt-list',
  templateUrl: './prompt-list.component.html'
})
export class PromptListComponent implements OnInit {
  prompts: Prompt[] = [];
  loading = true;

  constructor(private promptService: PromptService) { }

  ngOnInit(): void {
    this.promptService.getPrompts().subscribe({
      next: (data) => {
        this.prompts = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getBadgeColor(complexity: number): string {
    if (complexity <= 3) return 'green';
    if (complexity <= 6) return 'orange';
    return 'red';
  }
}
