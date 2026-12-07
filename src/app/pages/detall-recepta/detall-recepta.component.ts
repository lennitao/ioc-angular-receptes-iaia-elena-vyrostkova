import { DatePipe } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { EtiquetaReceptaComponent } from '../../components/etiqueta-recepta/etiqueta-recepta.component';
import { Recepta } from '../../models/recepta.model';
import { ReceptesService } from '../../services/receptes.service';

export type PestanyaDetall = 'resum' | 'valoracio' | 'consells';

@Component({
  selector: 'app-detall-recepta',
  standalone: true,
  imports: [DatePipe, RouterLink, EtiquetaReceptaComponent],
  template: `
    <section class="detall-pagina">
      <div class="barra-superior">
        <button type="button" class="btn-tornar" (click)="tornarAlCataleg()">
          ← Tornar al catàleg
        </button>
      </div>

      @if (carregant()) {
        <div class="estat-carrega" role="status">Carregant fitxa de la recepta...</div>
      } @else if (error()) {
        <div class="banner-error" role="alert">
          <p>{{ error() }}</p>
          <button type="button" class="btn-tornar" (click)="tornarAlCataleg()">
            Anar al catàleg
          </button>
        </div>
      } @else if (recepta(); as item) {
        <article class="fitxa-recepta">
          <app-etiqueta-recepta
            [categoria]="item.categoria"
            [destacada]="item.destacada ?? false"
          />

          <h2>{{ item.titol }}</h2>
          <p class="subtitol">Identificador #{{ item.id }} · Estat: {{ item.estat }}</p>

          <nav class="pestanyes" aria-label="Seccions del detall de la recepta">
            <a
              [routerLink]="[]"
              [queryParams]="{ tab: 'resum' }"
              queryParamsHandling="merge"
              [class.activa]="pestanyaActiva() === 'resum'"
            >
              Resum i elaboració
            </a>
            <a
              [routerLink]="[]"
              [queryParams]="{ tab: 'valoracio' }"
              queryParamsHandling="merge"
              [class.activa]="pestanyaActiva() === 'valoracio'"
            >
              Valoració i dates
            </a>
            <a
              [routerLink]="[]"
              [queryParams]="{ tab: 'consells' }"
              queryParamsHandling="merge"
              [class.activa]="pestanyaActiva() === 'consells'"
            >
              Consells de conservació
            </a>
          </nav>

          <div class="contingut-pestanya">
            @if (pestanyaActiva() === 'resum') {
              <h3>Descripció tradicional</h3>
              <p>{{ item.descripcio }}</p>
              <p><strong>Categoria gastronòmica:</strong> {{ item.categoria }}</p>
            } @else if (pestanyaActiva() === 'valoracio') {
              <h3>Fitxa tècnica i valoració</h3>
              <p><strong>Valoració mitjana:</strong> ★ {{ item.valoracio }} / 5</p>
              <p>
                <strong>Última actualització:</strong>
                {{ item.dataActualitzacio | date: 'dd/MM/yyyy' }}
              </p>
              <p>
                <strong>Recepta destacada:</strong>
                {{ item.destacada ? 'Sí, recomanada de la casa' : 'Estàndard del receptari' }}
              </p>
            } @else {
              <h3>Consells de la iaia per servir i conservar</h3>
              <p>
                Prepara aquesta recepta de <strong>{{ item.categoria.toLowerCase() }}</strong> amb
                producte de proximitat i deixa-la reposar uns minuts abans de servir per potenciar
                tots els matisos tradicionals.
              </p>
            }
          </div>
        </article>

        @defer (on viewport) {
          <!-- Informació complementària carregada només en entrar al viewport -->
          <aside class="bloc-diferit">
            <h3>Notes històriques del receptari</h3>
            <p>
              Fitxa conservada a l'arxiu tradicional de la família dins la secció de
              {{ item.categoria.toLowerCase() }}.
            </p>
            <ul>
              <li>Categoria arxivada: {{ item.categoria }}</li>
              <li>Referència interna: {{ item.id }}</li>
            </ul>
          </aside>
        } @placeholder {
          <div class="placeholder-defer">
            Desplaça't avall per carregar les notes històriques del receptari...
          </div>
        } @loading (minimum 200ms) {
          <div class="placeholder-defer">Carregant notes històriques...</div>
        }
      }
    </section>
  `,
  styles: `
    .barra-superior {
      margin-bottom: 18px;
    }

    .btn-tornar {
      border-radius: 20px;
      padding: 10px 18px;
      font-weight: bold;
      background: #e8eddf;
      color: #526344;
      border: 1px solid #c9d3bc;
      cursor: pointer;

      &:hover {
        background: #dce4cf;
      }
    }

    .fitxa-recepta {
      background: #fffefa;
      border: 1px solid #e7e2d5;
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 3px 12px rgba(60, 60, 40, 0.06);

      h2 {
        color: #526344;
        font-family: Georgia, serif;
        font-size: 2rem;
        margin: 12px 0 6px;
      }

      .subtitol {
        color: #777766;
        margin-top: 0;
      }
    }

    .pestanyes {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin: 22px 0;
      border-bottom: 2px solid #e7e2d5;
      padding-bottom: 12px;

      a {
        padding: 8px 16px;
        border-radius: 20px;
        text-decoration: none;
        font-weight: bold;
        color: #526344;
        background: #f2efe4;

        &.activa {
          background: #526344;
          color: white;
        }
      }
    }

    .contingut-pestanya {
      line-height: 1.6;

      h3 {
        color: #526344;
        font-family: Georgia, serif;
        margin-top: 0;
      }
    }

    .bloc-diferit {
      margin-top: 24px;
      padding: 20px 24px;
      background: #eef2e6;
      border: 1px solid #c9d3bc;
      border-radius: 14px;

      h3 {
        margin-top: 0;
        color: #526344;
        font-family: Georgia, serif;
      }
    }

    .placeholder-defer {
      margin-top: 24px;
      padding: 16px;
      border: 1px dashed #b9c4ab;
      border-radius: 12px;
      color: #6b725e;
      text-align: center;
    }

    .estat-carrega {
      padding: 18px;
      background: #e8eddf;
      color: #526344;
      border-radius: 10px;
      font-weight: bold;
    }

    .banner-error {
      padding: 18px;
      background: #fdf2f2;
      border-left: 5px solid #b53838;
      border-radius: 10px;
      color: #7d2020;
    }
  `,
})
export class DetallReceptaComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly receptesService = inject(ReceptesService);
  private readonly destroyRef = inject(DestroyRef);

  readonly recepta = signal<Recepta | null>(null);
  readonly carregant = signal<boolean>(true);
  readonly error = signal<string>('');
  readonly pestanyaActiva = signal<PestanyaDetall>('resum');

  ngOnInit(): void {
    // Llegim la pestanya activa des dels queryParams (?tab=...)
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const tab = params.get('tab');
      if (tab === 'valoracio' || tab === 'consells' || tab === 'resum') {
        this.pestanyaActiva.set(tab);
      } else {
        this.pestanyaActiva.set('resum');
      }
    });

    // Carreguem el detall de la recepta cada vegada que canvia el paràmetre :id
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const id = params.get('id') ?? '';
          this.carregant.set(true);
          this.error.set('');
          return this.receptesService.obtenirReceptaPerId(id);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (dades) => {
          this.recepta.set(dades);
          this.carregant.set(false);
        },
        error: (err: Error) => {
          this.error.set(err.message);
          this.carregant.set(false);
        },
      });
  }

  tornarAlCataleg(): void {
    this.router.navigate(['/receptes']);
  }
}
