import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FilAriadnaComponent } from './components/fil-ariadna/fil-ariadna.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FilAriadnaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class App {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  tancarSessio(): void {
    this.authService.tancarSessio();
    this.router.navigate(['/receptes']);
  }
}
