import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Recepta } from '../../models/recepta.model';
import { TargetaReceptaComponent } from '../targeta-recepta/targeta-recepta.component';

@Component({
  selector: 'app-llista-receptes',
  standalone: true,
  imports: [ScrollingModule, TargetaReceptaComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './llista-receptes.component.html',
  styleUrl: './llista-receptes.component.scss',
})
export class LlistaReceptesComponent {
  readonly receptes = input.required<Recepta[]>();
  readonly receptaSeleccionada = input<Recepta | null>(null);

  readonly seleccionada = output<Recepta>();

  trackByReceptaId(_index: number, recepta: Recepta): string {
    return recepta.id;
  }
}
