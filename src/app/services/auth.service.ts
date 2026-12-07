import { Injectable, computed, signal } from '@angular/core';
import { UsuariAutenticat } from '../models/usuari.model';

const CLAU_SESSIO = 'receptes_iaia_usuari_v1';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly usuariSignal = signal<UsuariAutenticat | null>(this.carregarSessioInicial());

  readonly usuariActual = this.usuariSignal.asReadonly();
  readonly estaAutenticat = computed(() => this.usuariSignal() !== null);

  // Validació contra les credencials simulades de l'aplicació
  iniciarSessio(correu: string, contrasenya: string): boolean {
    const correuNet = correu.trim().toLowerCase();

    if (correuNet === 'iaia@receptes.cat' && contrasenya === 'receptes2026') {
      const usuari: UsuariAutenticat = {
        nom: 'Iaia Maria Teresa',
        correu: correuNet,
        rol: 'administradora',
      };
      this.usuariSignal.set(usuari);
      this.desarSessio(usuari);
      return true;
    }

    return false;
  }

  tancarSessio(): void {
    this.usuariSignal.set(null);
    try {
      sessionStorage.removeItem(CLAU_SESSIO);
    } catch {
      // Ignorem errors d'emmagatzematge en entorns restringits
    }
  }

  private carregarSessioInicial(): UsuariAutenticat | null {
    try {
      const dades = sessionStorage.getItem(CLAU_SESSIO);
      return dades ? (JSON.parse(dades) as UsuariAutenticat) : null;
    } catch {
      return null;
    }
  }

  private desarSessio(usuari: UsuariAutenticat): void {
    try {
      sessionStorage.setItem(CLAU_SESSIO, JSON.stringify(usuari));
    } catch {
      // Ignorem errors d'emmagatzematge
    }
  }
}
