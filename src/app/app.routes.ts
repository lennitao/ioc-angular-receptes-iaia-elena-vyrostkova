import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { CatalegReceptesComponent } from './pages/cataleg-receptes/cataleg-receptes.component';
import { DetallReceptaComponent } from './pages/detall-recepta/detall-recepta.component';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'receptes',
    pathMatch: 'full',
  },
  {
    path: 'receptes',
    component: CatalegReceptesComponent,
    title: 'Catàleg | Receptes de la iaia',
  },
  {
    path: 'receptes/:id',
    component: DetallReceptaComponent,
    title: 'Detall de recepta | Receptes de la iaia',
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Accés | Receptes de la iaia',
  },
  {
    // Secció carregada sota demanda i protegida pel guard d'autenticació
    path: 'gestio',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/gestio/gestio.routes').then((m) => m.GESTIO_ROUTES),
  },
  {
    // Qualsevol ruta no reconeguda torna al catàleg principal
    path: '**',
    redirectTo: 'receptes',
  },
];
