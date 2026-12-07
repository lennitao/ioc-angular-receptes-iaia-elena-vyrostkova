import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BarraFiltresComponent,
  FiltresReceptes,
} from '../../components/barra-filtres/barra-filtres.component';
import { LlistaReceptesComponent } from '../../components/llista-receptes/llista-receptes.component';
import { CategoriaRecepta, Recepta } from '../../models/recepta.model';
import { ReceptesService } from '../../services/receptes.service';

@Component({
  selector: 'app-cataleg-receptes',
  standalone: true,
  imports: [AsyncPipe, BarraFiltresComponent, LlistaReceptesComponent],
  template: `
    <section class="cataleg-pagina">
      <app-barra-filtres
        [cercaInicial]="cercaUrl"
        [categoriaInicial]="categoriaUrl"
        (filtresCanviats)="aplicarFiltres($event)"
      />

      @if (estat$ | async; as estatActual) {
        <section class="resultats">
          <h2>Les nostres receptes</h2>

          @if (estatActual.estat === 'carregant') {
            <div class="estat-carrega" role="status" aria-live="polite">
              <span class="spinner" aria-hidden="true"></span>
              <span>Carregant receptes des de l'API...</span>
            </div>
          } @else if (estatActual.estat === 'error') {
            <div class="banner-error" role="alert">
              <p>{{ estatActual.error }}</p>
              <button type="button" class="btn-reintentar" (click)="reintentarCarrega()">
                Reintentar
              </button>
            </div>
          } @else {
            <p class="comptador" aria-live="polite" aria-atomic="true">
              Receptes trobades: {{ estatActual.receptes.length }}
            </p>

            <app-llista-receptes
              [receptes]="estatActual.receptes"
              (seleccionada)="navegarADetall($event)"
            />
          }
        </section>
      }
    </section>
  `,
  styles: `
    .resultats {
      margin-top: 28px;

      h2 {
        color: #526344;
        font-family: Georgia, serif;
        font-size: 1.8rem;
        margin-top: 0;
      }

      .comptador {
        color: #777766;
        margin-bottom: 12px;
      }
    }

    .estat-carrega {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 18px 20px;
      background: #e8eddf;
      color: #526344;
      border-radius: 10px;
      font-weight: bold;
    }

    .spinner {
      width: 20px;
      height: 20px;
      border: 3px solid #c9d3bc;
      border-top-color: #526344;
      border-radius: 50%;
      animation: gir 0.8s linear infinite;
    }

    @keyframes gir {
      to {
        transform: rotate(360deg);
      }
    }

    .banner-error {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      padding: 16px 20px;
      background: #fdf2f2;
      border: 1px solid #e0a8a8;
      border-left: 5px solid #b53838;
      border-radius: 10px;
      color: #7d2020;
    }

    .btn-reintentar {
      border-radius: 20px;
      padding: 10px 18px;
      font-weight: bold;
      border: none;
      background: #b53838;
      color: white;
      cursor: pointer;
    }
  `,
})
export class CatalegReceptesComponent implements OnInit {
  private readonly receptesService = inject(ReceptesService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  readonly estat$ = this.receptesService.estat$;

  cercaUrl = '';
  categoriaUrl: CategoriaRecepta | '' = '';

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.cercaUrl = params.get('q') ?? '';
      this.categoriaUrl = (params.get('categoria') as CategoriaRecepta | null) ?? '';

      this.receptesService.cercar({
        terme: this.cercaUrl,
        categoria: this.categoriaUrl,
      });
    });
  }

  // Sincronitza els filtres actius amb els queryParams de la URL sense recarregar
  aplicarFiltres(filtres: FiltresReceptes): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: filtres.cerca || null,
        categoria: filtres.categoria || null,
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  navegarADetall(recepta: Recepta): void {
    this.router.navigate(['/receptes', recepta.id]);
  }

  reintentarCarrega(): void {
    this.receptesService.reintentarUltimaConsulta();
  }
}
