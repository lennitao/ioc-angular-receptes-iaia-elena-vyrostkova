# Receptes de la iaia

Aplicació web desenvolupada amb Angular 22 (standalone components, signals i RxJS) per consultar, cercar, filtrar i gestionar receptes tradicionals connectant-se a una API REST local (json-server).

Aquest projecte correspon al desenvolupament de l'EAC4 (Unitat 4 — Navegació, arquitectura i optimització, RA4) de l'assignatura DA2_OA01 - Programació Avançada amb Angular (IOC).

## Requisits previs

- Node.js 24.15.0 LTS o superior
- npm 11.x
- Angular CLI 22.x

## Branca de desenvolupament

`ra4-navegacio`

## Instal·lació i execució en local

Clonar el repositori i situa't a la branca de l'EAC4 abans d'instal·lar dependències:

```bash
git clone https://github.com/lennitao/ioc-angular-receptes-iaia-elena-vyrostkova.git
cd ioc-angular-receptes-iaia-elena-vyrostkova
git switch ra4-navegacio
```

Instal·lar les dependències del projecte (inclou @angular/cdk):

```bash
npm install
```

Arrencar el servidor API local (json-server al port 4301):

```bash
npm run api
```

En un segon terminal, arrencar l'aplicació Angular:

```bash
ng serve
```

Obrir el navegador a `http://localhost:4200/`.

## Construcció del projecte

Per compilar l'aplicació:

```bash
npm run build
```

## Mapa de rutes i navegació

L'aplicació utilitza Angular Router standalone (provideRouter a src/app/app.config.ts) amb navegació principal (RouterLink i RouterLinkActive) i fil d'Ariadna dinàmic (FilAriadnaComponent).

- `''` → Redirecció a /receptes (Pública): Redirigeix l'arrel cap al catàleg principal.

  - receptes → CatalegReceptesComponent (Pública): Catàleg amb cerca reactiva, filtre per categoria sincronitzat amb queryParams (?q=...&categoria=...) i llista virtualitzada.

  - receptes/:id → DetallReceptaComponent (Pública): Fitxa de detall parametritzada (ActivatedRoute), pestanyes navegables amb queryParams (?tab=resum|valoracio|consells) i càrrega diferida amb @defer.

  - login → LoginComponent (Pública): Formulari d'autenticació simulada; llegeix returnUrl per tornar a la ruta protegida un cop validat l'accés.

  - gestio (gestio/nova) → GESTIO_ROUTES / NovaReceptaComponent (Protegida amb authGuard + Lazy amb loadChildren): Formulari d'alta de noves receptes via POST a l'API.

- `**` → Redirecció a /receptes (Pública): Ruta comodí que redirigeix qualsevol URL no reconeguda cap al catàleg.

## Credencials simulades per provar la ruta protegida (/gestio/nova)

Si s'intenta accedir a /gestio/nova sense sessió iniciada, el guard funcional authGuard redirigeix a /login?returnUrl=%2Fgestio%2Fnova.

- Correu electrònic: iaia@receptes.cat

- Contrasenya: receptes2026

## Arquitectura i estructura de carpetes

- `src/app/adaptadors/` — Normalització de dades entre l'API REST i el model intern.
- `src/app/components/` — Components reutilitzables de UI:
  - `barra-filtres/` — Formulari reactiu de cerca i filtratge per categoria.
  - `etiqueta-recepta/` — Etiqueta de categoria i distintiu de recepta destacada.
  - `fil-ariadna/` — Indicador dinàmic de navegació jeràrquica.
  - `llista-receptes/` — Llista virtualitzada amb Angular CDK i gestió de resultats.
  - `targeta-recepta/` — Targeta de resum de cada recepta al catàleg.
- `src/app/guards/` — Guards funcionals de protecció de rutes (`auth.guard.ts`).
- `src/app/mocks/` — Dades simulades de suport.
- `src/app/models/` — Tipus i interfícies del domini (`recepta.model.ts`, `usuari.model.ts`).
- `src/app/pages/` — Vistes principals associades a cada ruta:
  - `cataleg-receptes/` — Vista del catàleg i gestió de `queryParams`.
  - `detall-recepta/` — Vista de detall (`:id`) amb pestanyes i `@defer`.
  - `login/` — Vista d'accés simulat.
  - `gestio/` — Secció lazy protegida (`gestio.routes.ts` i `nova-recepta.component.ts`).
- `src/app/services/` — Serveis d'estat i comunicació (`ReceptesService`, `AuthService`, `HistorialCerquesService`).
- `src/app/validadors/` — Validadors personalitzats per a la cerca.
- `src/app/app.component.*` — Contenidor arrel, barra de navegació principal i `router-outlet`.
- `src/app/app.config.ts` — Configuració de providers (`provideRouter`, `withPreloading(PreloadAllModules)`, `provideHttpClient`).
- `src/app/app.routes.ts` — Definició principal del mapa de rutes.

## Decisions d'optimització i rendiment

Lazy Loading i Preloading: La secció /gestio es carrega de manera diferida mitjançant loadChildren (gestio.routes.ts) i es precarrega en segon pla amb withPreloading(PreloadAllModules) per evitar esperes en navegar-hi.

Detecció de canvis OnPush: Declarada explícitament a LlistaReceptesComponent, TargetaReceptaComponent i FilAriadnaComponent, combinada amb input() i signal().

Virtualització amb Angular CDK: LlistaReceptesComponent utilitza <cdk-virtual-scroll-viewport itemSize="270"> i *cdkVirtualFor amb trackBy per renderitzar únicament els elements visibles.

Càrrega diferida amb @defer: A DetallReceptaComponent, el bloc complementari de Notes històriques del receptari utilitza @defer (on viewport) amb @placeholder i @loading (minimum 200ms).

## Resultats del build de producció (ng build)

Initial total: 419.40 kB raw size (109.39 kB estimated transfer size)

- chunk-KPF6VZ34.js: 357.45 kB (93.50 kB transfer)

- main-4ZAW5WBN.js (main): 61.95 kB (15.88 kB transfer)

- styles-5INURTSO.css (styles): 0 bytes

Lazy chunk files:

- chunk-X4CQ2BKU.js (gestio-routes): 7.05 kB (2.23 kB transfer)

## Repositori i lliurament

- **Repositori GitHub:** https://github.com/lennitao/ioc-angular-receptes-iaia-elena-vyrostkova
- **Branca de treball:** `ra4-navegacio`
- **Branca publicada:** https://github.com/lennitao/ioc-angular-receptes-iaia-elena-vyrostkova/tree/ra4-navegacio

Per consultar l'historial de canvis:

```bash
git log --oneline --decorate --max-count=5
```
