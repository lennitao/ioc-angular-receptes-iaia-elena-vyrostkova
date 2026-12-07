import { Routes } from '@angular/router';
import { NovaReceptaComponent } from './nova-recepta.component';

export const GESTIO_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'nova',
    pathMatch: 'full',
  },
  {
    path: 'nova',
    component: NovaReceptaComponent,
    title: 'Nova recepta | Receptes de la iaia',
  },
];
