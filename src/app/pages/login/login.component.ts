import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="login-pagina">
      <div class="targeta-login">
        <h2>Accés a l'àrea de gestió</h2>
        <p class="descripcio">
          Identifica't per poder afegir noves receptes al receptari tradicional.
        </p>

        <div class="pista-credencials" role="note">
          <strong>Credencials de prova:</strong>
          <span>iaia&#64;receptes.cat</span> · <code>receptes2026</code>
        </div>

        @if (missatgeError()) {
          <p class="banner-error" role="alert">{{ missatgeError() }}</p>
        }

        <form (ngSubmit)="enviarLogin()" #formLogin="ngForm">
          <div class="camp">
            <label for="login-correu">Correu electrònic</label>
            <input
              id="login-correu"
              name="correu"
              type="email"
              [(ngModel)]="correu"
              required
              placeholder="iaia@receptes.cat"
            />
          </div>

          <div class="camp">
            <label for="login-pass">Contrasenya</label>
            <input
              id="login-pass"
              name="contrasenya"
              type="password"
              [(ngModel)]="contrasenya"
              required
              placeholder="••••••••••••"
            />
          </div>

          <button type="submit" class="btn-primari" [disabled]="formLogin.invalid">
            Iniciar sessió
          </button>
        </form>
      </div>
    </section>
  `,
  styles: `
    .login-pagina {
      display: flex;
      justify-content: center;
      padding: 16px 0;
    }

    .targeta-login {
      width: 100%;
      max-width: 460px;
      background: #fffefa;
      border: 1px solid #e7e2d5;
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 3px 12px rgba(60, 60, 40, 0.06);

      h2 {
        margin-top: 0;
        color: #526344;
        font-family: Georgia, serif;
      }

      .descripcio {
        color: #6b6b5c;
      }
    }

    .pista-credencials {
      background: #eef2e6;
      border: 1px solid #c9d3bc;
      border-radius: 10px;
      padding: 12px 14px;
      font-size: 0.9rem;
      margin-bottom: 18px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .camp {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 16px;

      label {
        font-weight: bold;
        color: #526344;
      }

      input {
        padding: 10px 12px;
        border: 1px solid #cfc9b8;
        border-radius: 8px;
        font-size: 1rem;
      }
    }

    .btn-primari {
      width: 100%;
      border-radius: 20px;
      padding: 12px 18px;
      font-weight: bold;
      border: none;
      background: #71845d;
      color: white;
      cursor: pointer;

      &:hover:not(:disabled) {
        background: #526344;
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .banner-error {
      padding: 12px 16px;
      margin-bottom: 16px;
      background: #fdf2f2;
      border-left: 5px solid #b53838;
      border-radius: 8px;
      color: #7d2020;
      font-weight: bold;
    }
  `,
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  correu = '';
  contrasenya = '';
  readonly missatgeError = signal<string>('');

  enviarLogin(): void {
    this.missatgeError.set('');

    const ok = this.authService.iniciarSessio(this.correu, this.contrasenya);
    if (!ok) {
      this.missatgeError.set('Credencials incorrectes. Revisa el correu i la contrasenya.');
      return;
    }

    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/gestio/nova';
    this.router.navigateByUrl(returnUrl);
  }
}
