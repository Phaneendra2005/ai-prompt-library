import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PromptService } from '../../services/prompt.service';
import { Prompt } from '../../models/prompt.model';

@Component({
  selector: 'app-prompt-detail',
  templateUrl: './prompt-detail.component.html'
})
export class PromptDetailComponent implements OnInit {
  prompt?: Prompt;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private promptService: PromptService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.promptService.getPrompt(id).subscribe({
        next: (data) => {
          this.prompt = data;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
    }
  }

  getBadgeColor(complexity: number): string {
    if (complexity <= 3) return 'green';
    if (complexity <= 6) return 'orange';
    return 'red';
  }
}
