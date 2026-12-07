import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

export interface ElementAriadna {
  etiqueta: string;
  url?: string;
}

@Component({
  selector: 'app-fil-ariadna',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="fil-ariadna" aria-label="Fil d'Ariadna">
      <ol>
        @for (pas of passos(); track pas.etiqueta; let ultim = $last) {
          <li>
            @if (!ultim && pas.url) {
              <a [routerLink]="pas.url">{{ pas.etiqueta }}</a>
              <span class="separador" aria-hidden="true">/</span>
            } @else {
              <span class="actual" aria-current="page">{{ pas.etiqueta }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    .fil-ariadna {
      margin: 16px 0 20px;
      padding: 10px 16px;
      background: #efeadd;
      border-radius: 10px;
      font-size: 0.92rem;
    }

    ol {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    a {
      color: #526344;
      font-weight: bold;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }

    .separador {
      margin-left: 8px;
      color: #8c8775;
    }

    .actual {
      color: #383c2e;
      font-weight: 600;
    }
  `,
})
export class FilAriadnaComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly passos = signal<ElementAriadna[]>([{ etiqueta: 'Inici', url: '/receptes' }]);

  ngOnInit(): void {
    this.actualitzarFil(this.router.url);

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        this.actualitzarFil(event.urlAfterRedirects);
      });
  }

  // Construeix els passos jeràrquics del fil d'Ariadna a partir dels segments de la ruta
  private actualitzarFil(urlCompleta: string): void {
    const rutaBase = urlCompleta.split('?')[0];
    const segments = rutaBase.split('/').filter(Boolean);

    const nousPassos: ElementAriadna[] = [{ etiqueta: 'Inici', url: '/receptes' }];

    if (segments[0] === 'receptes') {
      nousPassos.push({ etiqueta: 'Catàleg de receptes', url: '/receptes' });
      if (segments[1]) {
        nousPassos.push({ etiqueta: `Detall recepta #${decodeURIComponent(segments[1])}` });
      }
    } else if (segments[0] === 'login') {
      nousPassos.push({ etiqueta: 'Accés administració' });
    } else if (segments[0] === 'gestio') {
      nousPassos.push({ etiqueta: 'Gestió de receptes', url: '/gestio/nova' });
      if (segments[1] === 'nova') {
        nousPassos.push({ etiqueta: 'Nova recepta' });
      }
    }

    this.passos.set(nousPassos);
  }
}
