import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CategoriaRecepta, NovaRecepta } from '../../models/recepta.model';
import { AuthService } from '../../services/auth.service';
import { ReceptesService } from '../../services/receptes.service';

@Component({
  selector: 'app-nova-recepta',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="gestio-pagina">
      <div class="capcalera-gestio">
        <div>
          <h2>Nova recepta de la iaia</h2>
          <p>
            Sessió activa com a <strong>{{ authService.usuariActual()?.nom }}</strong> ({{
              authService.usuariActual()?.correu
            }})
          </p>
        </div>

        <button type="button" class="btn-secundari" (click)="tancarSessio()">Tancar sessió</button>
      </div>

      @if (missatgeAlta()) {
        <p class="banner-exit" role="status">{{ missatgeAlta() }}</p>
      }

      @if (errorAlta()) {
        <p class="banner-error" role="alert">{{ errorAlta() }}</p>
      }

      <form class="form-alta" #formAlta="ngForm" (ngSubmit)="enviarNovaRecepta()">
        <div class="fila-camps">
          <div class="camp">
            <label for="nou-titol">Títol de la recepta *</label>
            <input
              id="nou-titol"
              name="titol"
              type="text"
              [(ngModel)]="novaRecepta.titol"
              required
              minlength="3"
              placeholder="Ex.: Trinxat de la Cerdanya"
            />
          </div>

          <div class="camp">
            <label for="nova-categoria">Categoria *</label>
            <select id="nova-categoria" name="categoria" [(ngModel)]="novaRecepta.categoria">
              @for (cat of categories; track cat) {
                <option [value]="cat">{{ cat }}</option>
              }
            </select>
          </div>

          <div class="camp">
            <label for="nova-valoracio">Valoració (0-5)</label>
            <input
              id="nova-valoracio"
              name="valoracio"
              type="number"
              min="0"
              max="5"
              step="0.1"
              [(ngModel)]="novaRecepta.valoracio"
            />
          </div>
        </div>

        <div class="camp">
          <label for="nova-descripcio">Descripció *</label>
          <textarea
            id="nova-descripcio"
            name="descripcio"
            rows="3"
            [(ngModel)]="novaRecepta.descripcio"
            required
            minlength="5"
            placeholder="Descriu breument els ingredients o elaboració..."
          ></textarea>
        </div>

        <label class="checkbox-inline">
          <input type="checkbox" name="destacada" [(ngModel)]="novaRecepta.destacada" />
          Marcar com a recepta destacada
        </label>

        <div class="accions-alta">
          <button type="submit" class="btn-primari" [disabled]="formAlta.invalid || desant()">
            {{ desant() ? 'Desant...' : 'Desar recepta' }}
          </button>
        </div>
      </form>
    </section>
  `,
  styles: `
    .capcalera-gestio {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 18px;

      h2 {
        margin: 0;
        color: #526344;
        font-family: Georgia, serif;
      }

      p {
        margin: 4px 0 0;
        color: #6b6b5c;
      }
    }

    .form-alta {
      padding: 24px;
      background: #fffefa;
      border: 1px solid #e7e2d5;
      border-radius: 14px;
      box-shadow: 0 3px 10px rgba(60, 60, 40, 0.06);

      .fila-camps {
        display: grid;
        grid-template-columns: 2fr 1fr 120px;
        gap: 16px;
      }

      .camp {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 14px;

        label {
          font-weight: bold;
          font-size: 0.92rem;
          color: #526344;
        }

        input,
        select,
        textarea {
          padding: 10px 12px;
          border: 1px solid #cfc9b8;
          border-radius: 8px;
          font-family: inherit;
          font-size: 1rem;
          background: white;
        }
      }

      .checkbox-inline {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 16px;
      }
    }

    .btn-primari,
    .btn-secundari {
      border-radius: 20px;
      padding: 10px 18px;
      font-weight: bold;
      border: none;
      cursor: pointer;
    }

    .btn-primari {
      background: #71845d;
      color: white;

      &:hover:not(:disabled) {
        background: #526344;
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .btn-secundari {
      background: #e8eddf;
      color: #526344;
      border: 1px solid #c9d3bc;
    }

    .banner-exit {
      padding: 14px 18px;
      margin-bottom: 16px;
      background: #e8eddf;
      border-left: 5px solid #526344;
      border-radius: 10px;
      font-weight: bold;
    }

    .banner-error {
      padding: 14px 18px;
      margin-bottom: 16px;
      background: #fdf2f2;
      border-left: 5px solid #b53838;
      border-radius: 10px;
      color: #7d2020;
    }

    @media (max-width: 768px) {
      .form-alta .fila-camps {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class NovaReceptaComponent {
  readonly authService = inject(AuthService);
  private readonly receptesService = inject(ReceptesService);
  private readonly router = inject(Router);

  readonly categories: CategoriaRecepta[] = [
    'Primers plats',
    'Segons plats',
    'Postres',
    'Aperitius',
    'Begudes',
  ];

  readonly missatgeAlta = signal<string>('');
  readonly errorAlta = signal<string>('');
  readonly desant = signal<boolean>(false);

  novaRecepta: NovaRecepta = {
    titol: '',
    descripcio: '',
    categoria: 'Primers plats',
    valoracio: 4.5,
    destacada: false,
  };

  enviarNovaRecepta(): void {
    if (!this.novaRecepta.titol.trim() || !this.novaRecepta.descripcio.trim()) {
      return;
    }

    this.missatgeAlta.set('');
    this.errorAlta.set('');
    this.desant.set(true);

    this.receptesService.crearRecepta(this.novaRecepta).subscribe({
      next: (creada) => {
        this.desant.set(false);
        this.missatgeAlta.set(`Recepta "${creada.titol}" desada correctament a l'API!`);
        this.novaRecepta = {
          titol: '',
          descripcio: '',
          categoria: 'Primers plats',
          valoracio: 4.5,
          destacada: false,
        };
      },
      error: (err: Error) => {
        this.desant.set(false);
        this.errorAlta.set(err.message);
      },
    });
  }

  tancarSessio(): void {
    this.authService.tancarSessio();
    this.router.navigate(['/receptes']);
  }
}
